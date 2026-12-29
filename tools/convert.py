"""Convert a trained Keras .h5 network for the website.

    pip install tensorflow-cpu "numpy<2.4" h5py
    python tools/convert.py path/to/EfficientNetB0_best.h5 EfficientNetB0

Writes models/<name>.json (the steps) and models/<name>.bin (the weights as 16-bit floats).
Batch normalisation after a convolution is folded into it, which gives the same answers faster.
"""
import collections, json, sys
import numpy as np
import tensorflow as tf
from tensorflow.keras import layers

path, n = sys.argv[1:3]; out = "models"
m = tf.keras.models.load_model(path, compile=False)
# Keras 3 reads the Normalization layer's mean and variance from an .h5 file but does not apply them.
# Without this, EfficientNetB0 gets wrongly scaled images and its accuracy drops.
for l in m.layers[0].layers:
    if isinstance(l, layers.Normalization): l.finalize_state()
base = m.layers[0]
nodes={};order=[]
def add(name,op,ins,attrs=None,w=None):
    nodes[name]=dict(op=op,i=ins,a=attrs or {},w=[np.asarray(x,np.float32) for x in (w or [])]);order.append(name)
for l in base.layers:
    t=type(l).__name__;c=l.get_config()
    ins=[]
    for nd in l._inbound_nodes:
        ins=[x._keras_history.operation.name for x in nd.input_tensors]
    W=[np.asarray(v) for v in l.get_weights()]
    if t=="InputLayer": add(l.name,"input",[])
    elif t=="Conv2D":
        assert c["groups"]==1 and tuple(c["dilation_rate"])==(1,1)
        add(l.name,"conv",ins,dict(s=c["strides"][0],p=c["padding"]),[W[0],W[1] if len(W)>1 else np.zeros(W[0].shape[3])])
        if c["activation"]!="linear": 
            nodes[l.name+"/raw"]=nodes.pop(l.name);order[-1]=l.name+"/raw";add(l.name,"act",[l.name+"/raw"],dict(f=c["activation"]))
    elif t=="DepthwiseConv2D":
        add(l.name,"dw",ins,dict(s=c["strides"][0],p=c["padding"]),[W[0],W[1] if len(W)>1 else np.zeros(W[0].shape[2])]);assert c["activation"]=="linear"
    elif t=="BatchNormalization":
        W=W[:];g=W.pop(0) if c["scale"] else 1.;b=W.pop(0) if c["center"] else 0.;mu,var=W
        k=g/np.sqrt(var+c["epsilon"]);add(l.name,"affine",ins,{},[k*np.ones_like(mu),b-mu*k])
    elif t in("Activation","ReLU"):
        f=c.get("activation") or ("relu6" if c.get("max_value")==6 else "relu");add(l.name,"act",ins,dict(f=f))
    elif t=="ZeroPadding2D": add(l.name,"pad",ins,dict(p=c["padding"]))
    elif t in("MaxPooling2D","AveragePooling2D"): add(l.name,"max" if t[0]=="M" else "avg",ins,dict(k=c["pool_size"][0],s=c["strides"][0],p=c["padding"]))
    elif t=="GlobalAveragePooling2D": add(l.name,"gap",ins)
    elif t=="Reshape": add(l.name,"reshape",ins,dict(s=list(c["target_shape"])))
    elif t in("Add","Multiply","Concatenate"): add(l.name,t.lower()[:3],ins)
    elif t=="Rescaling": add(l.name,"affine",ins,{},[np.ones(3)*np.asarray(c["scale"]),np.ones(3)*np.asarray(c["offset"])])
    elif t=="Normalization":
        mu=np.asarray(l.mean).ravel();v=np.asarray(l.variance).ravel();k=1/np.maximum(np.sqrt(v),1e-7);add(l.name,"affine",ins,{},[k*np.ones(3),-mu*k*np.ones(3)])
    elif t=="Dropout": add(l.name,"id",ins)
    else: raise SystemExit(t)
last=order[-1]
add("gap_","gap",[last])
bn,de=m.layers[2],m.layers[4]
g,b,mu,var=[np.asarray(v) for v in bn.get_weights()];k=g/np.sqrt(var+bn.epsilon);kk,bb=[np.asarray(v) for v in de.get_weights()]
add("out","dense",["gap_"],{},[k[:,None]*kk, bb+(b-mu*k)@kk])
# fold
cons=collections.defaultdict(list)
for o in order:
    for i in nodes[o]["i"]:cons[i].append(o)
al={}
for o in order:
    nd=nodes[o]
    if nd["op"]=="id": al[o]=nd["i"][0];continue
    if nd["op"]=="affine":
        p=nd["i"][0]
        while p in al:p=al[p]
        if nodes[p]["op"] in("conv","dw","affine") and len(cons[p])==1:
            k,b=nd["w"];w=nodes[p]["w"]
            w[0]=w[0]*(k[None,None,:,None] if nodes[p]["op"]=="dw" else k);w[1]=w[1]*k+b;al[o]=p
def r(x):
    while x in al:x=al[x]
    return x
keep=[o for o in order if o not in al];ix={o:i for i,o in enumerate(keep)}
G=[];off=0;buf=[]
for o in keep:
    nd=nodes[o];e=dict(op=nd["op"],i=[ix[r(q)] for q in nd["i"]],**nd["a"])
    if nd["w"]:
        e["w"]=[]
        for w in nd["w"]:
            h=w.astype(np.float16);assert np.isfinite(h).all(),o
            e["w"].append([off,list(w.shape)]);off+=h.size;buf.append(h.ravel())
    G.append(e)
np.concatenate(buf).tofile(f"{out}/{n}.bin");json.dump(dict(name=n,bytes=off*2,nodes=G),open(f"{out}/{n}.json","w"),separators=(",",":"))
print(n,len(G),off*2/1e6,collections.Counter(e["op"] for e in G))
