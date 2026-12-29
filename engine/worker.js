(()=>{var FA=Object.create;var ih=Object.defineProperty;var DA=Object.getOwnPropertyDescriptor;var PA=Object.getOwnPropertyNames;var MA=Object.getPrototypeOf,OA=Object.prototype.hasOwnProperty;var gn=(r=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(r,{get:(e,t)=>(typeof require<"u"?require:e)[t]}):r)(function(r){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+r+'" is not supported')});var ti=(r,e)=>()=>{try{return e||r((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},Jt=(r,e)=>{for(var t in e)ih(r,t,{get:e[t],enumerable:!0})},BA=(r,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let o of PA(e))!OA.call(r,o)&&o!==t&&ih(r,o,{get:()=>e[o],enumerable:!(n=DA(e,o))||n.enumerable});return r};var dl=(r,e,t)=>(t=r!=null?FA(MA(r)):{},BA(e||!r||!r.__esModule?ih(t,"default",{value:r,enumerable:!0}):t,r));var Tb=ti((zV,kb)=>{kb.exports=Me;var Kt=null;try{Kt=new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([0,97,115,109,1,0,0,0,1,13,2,96,0,1,127,96,4,127,127,127,127,1,127,3,7,6,0,1,1,1,1,1,6,6,1,127,1,65,0,11,7,50,6,3,109,117,108,0,1,5,100,105,118,95,115,0,2,5,100,105,118,95,117,0,3,5,114,101,109,95,115,0,4,5,114,101,109,95,117,0,5,8,103,101,116,95,104,105,103,104,0,0,10,191,1,6,4,0,35,0,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,126,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,127,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,128,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,129,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,130,34,4,66,32,135,167,36,0,32,4,167,11])),{}).exports}catch{}function Me(r,e,t){this.low=r|0,this.high=e|0,this.unsigned=!!t}Me.prototype.__isLong__;Object.defineProperty(Me.prototype,"__isLong__",{value:!0});function At(r){return(r&&r.__isLong__)===!0}Me.isLong=At;var xb={},bb={};function $o(r,e){var t,n,o;return e?(r>>>=0,(o=0<=r&&r<256)&&(n=bb[r],n)?n:(t=Oe(r,(r|0)<0?-1:0,!0),o&&(bb[r]=t),t)):(r|=0,(o=-128<=r&&r<128)&&(n=xb[r],n)?n:(t=Oe(r,r<0?-1:0,!1),o&&(xb[r]=t),t))}Me.fromInt=$o;function Xt(r,e){if(isNaN(r))return e?Ro:jt;if(e){if(r<0)return Ro;if(r>=vb)return _b}else{if(r<=-Cb)return Nt;if(r+1>=Cb)return Sb}return r<0?Xt(-r,e).neg():Oe(r%sa|0,r/sa|0,e)}Me.fromNumber=Xt;function Oe(r,e,t){return new Me(r,e,t)}Me.fromBits=Oe;var Ol=Math.pow;function yh(r,e,t){if(r.length===0)throw Error("empty string");if(r==="NaN"||r==="Infinity"||r==="+Infinity"||r==="-Infinity")return jt;if(typeof e=="number"?(t=e,e=!1):e=!!e,t=t||10,t<2||36<t)throw RangeError("radix");var n;if((n=r.indexOf("-"))>0)throw Error("interior hyphen");if(n===0)return yh(r.substring(1),e,t).neg();for(var o=Xt(Ol(t,8)),s=jt,i=0;i<r.length;i+=8){var u=Math.min(8,r.length-i),l=parseInt(r.substring(i,i+u),t);if(u<8){var a=Xt(Ol(t,u));s=s.mul(a).add(Xt(l))}else s=s.mul(o),s=s.add(Xt(l))}return s.unsigned=e,s}Me.fromString=yh;function or(r,e){return typeof r=="number"?Xt(r,e):typeof r=="string"?yh(r,e):Oe(r.low,r.high,typeof e=="boolean"?e:r.unsigned)}Me.fromValue=or;var yb=65536,pR=1<<24,sa=yb*yb,vb=sa*sa,Cb=vb/2,wb=$o(pR),jt=$o(0);Me.ZERO=jt;var Ro=$o(0,!0);Me.UZERO=Ro;var oa=$o(1);Me.ONE=oa;var Ib=$o(1,!0);Me.UONE=Ib;var bh=$o(-1);Me.NEG_ONE=bh;var Sb=Oe(-1,2147483647,!1);Me.MAX_VALUE=Sb;var _b=Oe(-1,-1,!0);Me.MAX_UNSIGNED_VALUE=_b;var Nt=Oe(0,-2147483648,!1);Me.MIN_VALUE=Nt;var V=Me.prototype;V.toInt=function(){return this.unsigned?this.low>>>0:this.low};V.toNumber=function(){return this.unsigned?(this.high>>>0)*sa+(this.low>>>0):this.high*sa+(this.low>>>0)};V.toString=function(e){if(e=e||10,e<2||36<e)throw RangeError("radix");if(this.isZero())return"0";if(this.isNegative())if(this.eq(Nt)){var t=Xt(e),n=this.div(t),o=n.mul(t).sub(this);return n.toString(e)+o.toInt().toString(e)}else return"-"+this.neg().toString(e);for(var s=Xt(Ol(e,6),this.unsigned),i=this,u="";;){var l=i.div(s),a=i.sub(l.mul(s)).toInt()>>>0,c=a.toString(e);if(i=l,i.isZero())return c+u;for(;c.length<6;)c="0"+c;u=""+c+u}};V.getHighBits=function(){return this.high};V.getHighBitsUnsigned=function(){return this.high>>>0};V.getLowBits=function(){return this.low};V.getLowBitsUnsigned=function(){return this.low>>>0};V.getNumBitsAbs=function(){if(this.isNegative())return this.eq(Nt)?64:this.neg().getNumBitsAbs();for(var e=this.high!=0?this.high:this.low,t=31;t>0&&(e&1<<t)==0;t--);return this.high!=0?t+33:t+1};V.isZero=function(){return this.high===0&&this.low===0};V.eqz=V.isZero;V.isNegative=function(){return!this.unsigned&&this.high<0};V.isPositive=function(){return this.unsigned||this.high>=0};V.isOdd=function(){return(this.low&1)===1};V.isEven=function(){return(this.low&1)===0};V.equals=function(e){return At(e)||(e=or(e)),this.unsigned!==e.unsigned&&this.high>>>31===1&&e.high>>>31===1?!1:this.high===e.high&&this.low===e.low};V.eq=V.equals;V.notEquals=function(e){return!this.eq(e)};V.neq=V.notEquals;V.ne=V.notEquals;V.lessThan=function(e){return this.comp(e)<0};V.lt=V.lessThan;V.lessThanOrEqual=function(e){return this.comp(e)<=0};V.lte=V.lessThanOrEqual;V.le=V.lessThanOrEqual;V.greaterThan=function(e){return this.comp(e)>0};V.gt=V.greaterThan;V.greaterThanOrEqual=function(e){return this.comp(e)>=0};V.gte=V.greaterThanOrEqual;V.ge=V.greaterThanOrEqual;V.compare=function(e){if(At(e)||(e=or(e)),this.eq(e))return 0;var t=this.isNegative(),n=e.isNegative();return t&&!n?-1:!t&&n?1:this.unsigned?e.high>>>0>this.high>>>0||e.high===this.high&&e.low>>>0>this.low>>>0?-1:1:this.sub(e).isNegative()?-1:1};V.comp=V.compare;V.negate=function(){return!this.unsigned&&this.eq(Nt)?Nt:this.not().add(oa)};V.neg=V.negate;V.add=function(e){At(e)||(e=or(e));var t=this.high>>>16,n=this.high&65535,o=this.low>>>16,s=this.low&65535,i=e.high>>>16,u=e.high&65535,l=e.low>>>16,a=e.low&65535,c=0,p=0,m=0,d=0;return d+=s+a,m+=d>>>16,d&=65535,m+=o+l,p+=m>>>16,m&=65535,p+=n+u,c+=p>>>16,p&=65535,c+=t+i,c&=65535,Oe(m<<16|d,c<<16|p,this.unsigned)};V.subtract=function(e){return At(e)||(e=or(e)),this.add(e.neg())};V.sub=V.subtract;V.multiply=function(e){if(this.isZero())return jt;if(At(e)||(e=or(e)),Kt){var t=Kt.mul(this.low,this.high,e.low,e.high);return Oe(t,Kt.get_high(),this.unsigned)}if(e.isZero())return jt;if(this.eq(Nt))return e.isOdd()?Nt:jt;if(e.eq(Nt))return this.isOdd()?Nt:jt;if(this.isNegative())return e.isNegative()?this.neg().mul(e.neg()):this.neg().mul(e).neg();if(e.isNegative())return this.mul(e.neg()).neg();if(this.lt(wb)&&e.lt(wb))return Xt(this.toNumber()*e.toNumber(),this.unsigned);var n=this.high>>>16,o=this.high&65535,s=this.low>>>16,i=this.low&65535,u=e.high>>>16,l=e.high&65535,a=e.low>>>16,c=e.low&65535,p=0,m=0,d=0,f=0;return f+=i*c,d+=f>>>16,f&=65535,d+=s*c,m+=d>>>16,d&=65535,d+=i*a,m+=d>>>16,d&=65535,m+=o*c,p+=m>>>16,m&=65535,m+=s*a,p+=m>>>16,m&=65535,m+=i*l,p+=m>>>16,m&=65535,p+=n*c+o*a+s*l+i*u,p&=65535,Oe(d<<16|f,p<<16|m,this.unsigned)};V.mul=V.multiply;V.divide=function(e){if(At(e)||(e=or(e)),e.isZero())throw Error("division by zero");if(Kt){if(!this.unsigned&&this.high===-2147483648&&e.low===-1&&e.high===-1)return this;var t=(this.unsigned?Kt.div_u:Kt.div_s)(this.low,this.high,e.low,e.high);return Oe(t,Kt.get_high(),this.unsigned)}if(this.isZero())return this.unsigned?Ro:jt;var n,o,s;if(this.unsigned){if(e.unsigned||(e=e.toUnsigned()),e.gt(this))return Ro;if(e.gt(this.shru(1)))return Ib;s=Ro}else{if(this.eq(Nt)){if(e.eq(oa)||e.eq(bh))return Nt;if(e.eq(Nt))return oa;var i=this.shr(1);return n=i.div(e).shl(1),n.eq(jt)?e.isNegative()?oa:bh:(o=this.sub(e.mul(n)),s=n.add(o.div(e)),s)}else if(e.eq(Nt))return this.unsigned?Ro:jt;if(this.isNegative())return e.isNegative()?this.neg().div(e.neg()):this.neg().div(e).neg();if(e.isNegative())return this.div(e.neg()).neg();s=jt}for(o=this;o.gte(e);){n=Math.max(1,Math.floor(o.toNumber()/e.toNumber()));for(var u=Math.ceil(Math.log(n)/Math.LN2),l=u<=48?1:Ol(2,u-48),a=Xt(n),c=a.mul(e);c.isNegative()||c.gt(o);)n-=l,a=Xt(n,this.unsigned),c=a.mul(e);a.isZero()&&(a=oa),s=s.add(a),o=o.sub(c)}return s};V.div=V.divide;V.modulo=function(e){if(At(e)||(e=or(e)),Kt){var t=(this.unsigned?Kt.rem_u:Kt.rem_s)(this.low,this.high,e.low,e.high);return Oe(t,Kt.get_high(),this.unsigned)}return this.sub(this.div(e).mul(e))};V.mod=V.modulo;V.rem=V.modulo;V.not=function(){return Oe(~this.low,~this.high,this.unsigned)};V.and=function(e){return At(e)||(e=or(e)),Oe(this.low&e.low,this.high&e.high,this.unsigned)};V.or=function(e){return At(e)||(e=or(e)),Oe(this.low|e.low,this.high|e.high,this.unsigned)};V.xor=function(e){return At(e)||(e=or(e)),Oe(this.low^e.low,this.high^e.high,this.unsigned)};V.shiftLeft=function(e){return At(e)&&(e=e.toInt()),(e&=63)===0?this:e<32?Oe(this.low<<e,this.high<<e|this.low>>>32-e,this.unsigned):Oe(0,this.low<<e-32,this.unsigned)};V.shl=V.shiftLeft;V.shiftRight=function(e){return At(e)&&(e=e.toInt()),(e&=63)===0?this:e<32?Oe(this.low>>>e|this.high<<32-e,this.high>>e,this.unsigned):Oe(this.high>>e-32,this.high>=0?0:-1,this.unsigned)};V.shr=V.shiftRight;V.shiftRightUnsigned=function(e){if(At(e)&&(e=e.toInt()),e&=63,e===0)return this;var t=this.high;if(e<32){var n=this.low;return Oe(n>>>e|t<<32-e,t>>>e,this.unsigned)}else return e===32?Oe(t,0,this.unsigned):Oe(t>>>e-32,0,this.unsigned)};V.shru=V.shiftRightUnsigned;V.shr_u=V.shiftRightUnsigned;V.toSigned=function(){return this.unsigned?Oe(this.low,this.high,!1):this};V.toUnsigned=function(){return this.unsigned?this:Oe(this.low,this.high,!0)};V.toBytes=function(e){return e?this.toBytesLE():this.toBytesBE()};V.toBytesLE=function(){var e=this.high,t=this.low;return[t&255,t>>>8&255,t>>>16&255,t>>>24,e&255,e>>>8&255,e>>>16&255,e>>>24]};V.toBytesBE=function(){var e=this.high,t=this.low;return[e>>>24,e>>>16&255,e>>>8&255,e&255,t>>>24,t>>>16&255,t>>>8&255,t&255]};Me.fromBytes=function(e,t,n){return n?Me.fromBytesLE(e,t):Me.fromBytesBE(e,t)};Me.fromBytesLE=function(e,t){return new Me(e[0]|e[1]<<8|e[2]<<16|e[3]<<24,e[4]|e[5]<<8|e[6]<<16|e[7]<<24,t)};Me.fromBytesBE=function(e,t){return new Me(e[4]<<24|e[5]<<16|e[6]<<8|e[7],e[0]<<24|e[1]<<16|e[2]<<8|e[3],t)}});var iv=ti(()=>{});var A2=ti((Cm,Ax)=>{var Nx=(()=>{var r=typeof document<"u"&&document.currentScript?document.currentScript.src:void 0;return typeof __filename<"u"&&(r=r||__filename),(function(e){e=e||{};function t(){return Ne.buffer!=it&&ut(Ne.buffer),Au}function n(){return Ne.buffer!=it&&ut(Ne.buffer),Ru}function o(){return Ne.buffer!=it&&ut(Ne.buffer),$u}function s(){return Ne.buffer!=it&&ut(Ne.buffer),Fu}function i(){return Ne.buffer!=it&&ut(Ne.buffer),Du}function u(){return Ne.buffer!=it&&ut(Ne.buffer),Pu}function l(){return Ne.buffer!=it&&ut(Ne.buffer),Mu}var a=typeof e<"u"?e:{},c,p;a.ready=new Promise(function(I,N){c=I,p=N});var m;typeof process<"u"&&process.listeners&&(m={uncaughtException:process.listeners("uncaughtException"),unhandledRejection:process.listeners("unhandledRejection")});var d=Object.assign({},a),f=[],h="./this.program",g=(I,N)=>{throw N},x=typeof window=="object",y=typeof importScripts=="function",w=typeof process=="object"&&typeof process.versions=="object"&&typeof process.versions.node=="string",v=a.ENVIRONMENT_IS_PTHREAD||!1,_="";function A(I){return a.locateFile?a.locateFile(I,_):_+I}var F,P,M,B;function U(I){if(I instanceof io)return;ae("exiting due to exception: "+I)}if(w){var z=gn("fs"),ne=gn("path");y?_=ne.dirname(_)+"/":_=__dirname+"/",F=(N,W)=>(N=ms(N)?new URL(N):ne.normalize(N),z.readFileSync(N,W?void 0:"utf8")),M=N=>{var W=F(N,!0);return W.buffer||(W=new Uint8Array(W)),W},P=(N,W,oe)=>{N=ms(N)?new URL(N):ne.normalize(N),z.readFile(N,function(ce,le){ce?oe(ce):W(le.buffer)})},process.argv.length>1&&(h=process.argv[1].replace(/\\/g,"/")),f=process.argv.slice(2),process.on("uncaughtException",function(N){if(!(N instanceof io))throw N}),process.on("unhandledRejection",function(N){throw N}),g=(N,W)=>{if(so())throw process.exitCode=N,W;U(W),process.exit(N)},a.inspect=function(){return"[Emscripten Module object]"};let I;try{I=gn("worker_threads")}catch(N){throw console.error('The "worker_threads" module is not supported in this node.js build - perhaps a newer version is needed?'),N}global.Worker=I.Worker}else(x||y)&&(y?_=self.location.href:typeof document<"u"&&document.currentScript&&(_=document.currentScript.src),typeof r<"u"&&r&&(_=r),_.indexOf("blob:")!==0?_=_.substr(0,_.replace(/[?#].*/,"").lastIndexOf("/")+1):_="",w||(F=I=>{var N=new XMLHttpRequest;return N.open("GET",I,!1),N.send(null),N.responseText},y&&(M=I=>{var N=new XMLHttpRequest;return N.open("GET",I,!1),N.responseType="arraybuffer",N.send(null),new Uint8Array(N.response)}),P=(I,N,W)=>{var oe=new XMLHttpRequest;oe.open("GET",I,!0),oe.responseType="arraybuffer",oe.onload=()=>{if(oe.status==200||oe.status==0&&oe.response){N(oe.response);return}W()},oe.onerror=W,oe.send(null)}),B=I=>document.title=I);w&&typeof performance>"u"&&(global.performance=gn("perf_hooks").performance);var ie=console.log.bind(console),me=console.warn.bind(console);w&&(ie=I=>z.writeSync(1,I+`
`),me=I=>z.writeSync(2,I+`
`));var Ie=a.print||ie,ae=a.printErr||me;Object.assign(a,d),d=null,a.arguments&&(f=a.arguments),a.thisProgram&&(h=a.thisProgram),a.quit&&(g=a.quit);var _e=4,Ve=Atomics.load,et=Atomics.store,ft=Atomics.compareExchange,qe;a.wasmBinary&&(qe=a.wasmBinary);var Xe=a.noExitRuntime||!0;typeof WebAssembly!="object"&&ao("no native wasm support detected");var Ne,qt,Ot=!1,$r;function qa(I,N){I||ao(N)}var Ka=typeof TextDecoder<"u"?new TextDecoder("utf8"):void 0;function Sm(I,N,W){N>>>=0;for(var oe=N+W,ce=N;I[ce]&&!(ce>=oe);)++ce;if(ce-N>16&&I.buffer&&Ka)return Ka.decode(I.buffer instanceof SharedArrayBuffer?I.slice(N,ce):I.subarray(N,ce));for(var le="";N<ce;){var K=I[N++];if(!(K&128)){le+=String.fromCharCode(K);continue}var J=I[N++]&63;if((K&224)==192){le+=String.fromCharCode((K&31)<<6|J);continue}var ze=I[N++]&63;if((K&240)==224?K=(K&15)<<12|J<<6|ze:K=(K&7)<<18|J<<12|ze<<6|I[N++]&63,K<65536)le+=String.fromCharCode(K);else{var Lt=K-65536;le+=String.fromCharCode(55296|Lt>>10,56320|Lt&1023)}}return le}function Tu(I,N){return I>>>=0,I?Sm(n(),I,N):""}function Eu(I,N,W,oe){if(W>>>=0,!(oe>0))return 0;for(var ce=W,le=W+oe-1,K=0;K<I.length;++K){var J=I.charCodeAt(K);if(J>=55296&&J<=57343){var ze=I.charCodeAt(++K);J=65536+((J&1023)<<10)|ze&1023}if(J<=127){if(W>=le)break;N[W++>>>0]=J}else if(J<=2047){if(W+1>=le)break;N[W++>>>0]=192|J>>6,N[W++>>>0]=128|J&63}else if(J<=65535){if(W+2>=le)break;N[W++>>>0]=224|J>>12,N[W++>>>0]=128|J>>6&63,N[W++>>>0]=128|J&63}else{if(W+3>=le)break;N[W++>>>0]=240|J>>18,N[W++>>>0]=128|J>>12&63,N[W++>>>0]=128|J>>6&63,N[W++>>>0]=128|J&63}}return N[W>>>0]=0,W-ce}function Nu(I,N,W){return Eu(I,n(),N,W)}var it,Au,Ru,$u,_m,Fu,Du,Pu,Mu;v&&(it=a.buffer);function ut(I){it=I,a.HEAP8=Au=new Int8Array(I),a.HEAP16=$u=new Int16Array(I),a.HEAP32=Fu=new Int32Array(I),a.HEAPU8=Ru=new Uint8Array(I),a.HEAPU16=_m=new Uint16Array(I),a.HEAPU32=Du=new Uint32Array(I),a.HEAPF32=Pu=new Float32Array(I),a.HEAPF64=Mu=new Float64Array(I)}var ls=a.INITIAL_MEMORY||16777216;if(v)Ne=a.wasmMemory,it=a.buffer;else if(a.wasmMemory)Ne=a.wasmMemory;else if(Ne=new WebAssembly.Memory({initial:ls/65536,maximum:65536,shared:!0}),!(Ne.buffer instanceof SharedArrayBuffer))throw ae("requested a shared WebAssembly.Memory but the returned buffer is not a SharedArrayBuffer, indicating that while the browser has SharedArrayBuffer it does not have WebAssembly threads support - you may need to set a flag"),w&&ae("(on node you may need: --experimental-wasm-threads --experimental-wasm-bulk-memory and/or recent version)"),Error("bad memory");Ne&&(it=Ne.buffer),ls=it.byteLength,ut(it);var pn,Ou=[],Bu=[],mn=[],km=!1;function so(){return Xe}function cs(){if(a.preRun)for(typeof a.preRun=="function"&&(a.preRun=[a.preRun]);a.preRun.length;)Tm(a.preRun.shift());ja(Ou)}function lt(){km=!0,!v&&ja(Bu)}function Lu(){if(!v){if(a.postRun)for(typeof a.postRun=="function"&&(a.postRun=[a.postRun]);a.postRun.length;)Ux(a.postRun.shift());ja(mn)}}function Tm(I){Ou.unshift(I)}function Em(I){Bu.unshift(I)}function Ux(I){mn.unshift(I)}var dn=0,ps=null,Fr=null;function Nm(I){dn++,a.monitorRunDependencies&&a.monitorRunDependencies(dn)}function Gu(I){if(dn--,a.monitorRunDependencies&&a.monitorRunDependencies(dn),dn==0&&(ps!==null&&(clearInterval(ps),ps=null),Fr)){var N=Fr;Fr=null,N()}}function ao(I){a.onAbort&&a.onAbort(I),I="Aborted("+I+")",ae(I),Ot=!0,$r=1,I+=". Build with -sASSERTIONS for more info.";var N=new WebAssembly.RuntimeError(I);throw p(N),N}var Am="data:application/octet-stream;base64,";function Uu(I){return I.startsWith(Am)}function ms(I){return I.startsWith("file://")}var ct;ct="tfjs-backend-wasm-threaded-simd.wasm",Uu(ct)||(ct=A(ct));function Wu(I){try{if(I==ct&&qe)return new Uint8Array(qe);if(M)return M(I);throw"both async and sync fetching of the wasm failed"}catch(N){ao(N)}}function Rm(){if(!qe&&(x||y)){if(typeof fetch=="function"&&!ms(ct))return fetch(ct,{credentials:"same-origin"}).then(function(I){if(!I.ok)throw"failed to load wasm binary file at '"+ct+"'";return I.arrayBuffer()}).catch(function(){return Wu(ct)});if(P)return new Promise(function(I,N){P(ct,function(W){I(new Uint8Array(W))},N)})}return Promise.resolve().then(function(){return Wu(ct)})}function $m(){var I={env:tl,wasi_snapshot_preview1:tl};function N(K,J){var ze=K.exports;if(a.asm=ze,Um(a.asm._emscripten_tls_init),pn=a.asm.__indirect_function_table,Em(a.asm.__wasm_call_ctors),qt=J,!v){var Lt=ue.unusedWorkers.length;ue.unusedWorkers.forEach(function(Pr){ue.loadWasmModuleToWorker(Pr,function(){--Lt||Gu("wasm-instantiate")})})}}v||Nm("wasm-instantiate");function W(K){N(K.instance,K.module)}function oe(K){return Rm().then(function(J){return WebAssembly.instantiate(J,I)}).then(function(J){return J}).then(K,function(J){ae("failed to asynchronously prepare wasm: "+J),ao(J)})}function ce(){return!qe&&typeof WebAssembly.instantiateStreaming=="function"&&!Uu(ct)&&!ms(ct)&&!w&&typeof fetch=="function"?fetch(ct,{credentials:"same-origin"}).then(function(K){var J=WebAssembly.instantiateStreaming(K,I);return J.then(W,function(ze){return ae("wasm streaming compile failed: "+ze),ae("falling back to ArrayBuffer instantiation"),oe(W)})}):oe(W)}if(a.instantiateWasm)try{var le=a.instantiateWasm(I,N);return le}catch(K){ae("Module.instantiateWasm callback failed with error: "+K),p(K)}return ce().catch(p),{}}var Wx,Vx,Vu={};function io(I){this.name="ExitStatus",this.message="Program terminated with exit("+I+")",this.status=I}function Fm(I){var N=ue.pthreads[I];delete ue.pthreads[I],N.terminate(),oh(I),ue.runningWorkers.splice(ue.runningWorkers.indexOf(N),1),N.pthread_ptr=0}function Dm(I){var N=ue.pthreads[I];N.postMessage({cmd:"cancel"})}function Xa(I){var N=ue.pthreads[I];qa(N),ue.returnWorkerToPool(N)}function Pm(I){var N=ue.getNewWorker();if(!N)return 6;ue.runningWorkers.push(N),ue.pthreads[I.pthread_ptr]=N,N.pthread_ptr=I.pthread_ptr;var W={cmd:"run",start_routine:I.startRoutine,arg:I.arg,pthread_ptr:I.pthread_ptr};return N.runPthread=()=>{w&&N.ref(),N.postMessage(W,I.transferList),delete N.runPthread},N.loaded&&N.runPthread(),0}var zu={varargs:void 0,get:function(){zu.varargs+=4;var I=s()[zu.varargs-4>>>2];return I},getStr:function(I){var N=Tu(I);return N}};function Hu(I){if(v)return fn(1,1,I);$r=I,so()||(ue.terminateAllThreads(),a.onExit&&a.onExit(I),Ot=!0),g(I,new io(I))}function Mm(I,N){if($r=I,!N&&v)throw Ku(I),"unwind";Hu(I)}var qu=Mm;function Om(I){if(I instanceof io||I=="unwind")return $r;g(1,I)}var ue={unusedWorkers:[],runningWorkers:[],tlsInitFunctions:[],pthreads:{},init:function(){v?ue.initWorker():ue.initMainThread()},initMainThread:function(){for(var I=8;I--;)ue.allocateUnusedWorker()},initWorker:function(){Xe=!1},setExitStatus:function(I){$r=I},terminateAllThreads:function(){for(var I of Object.values(ue.pthreads))ue.returnWorkerToPool(I);for(var I of ue.unusedWorkers)I.terminate();ue.unusedWorkers=[]},returnWorkerToPool:function(I){var N=I.pthread_ptr;delete ue.pthreads[N],ue.unusedWorkers.push(I),ue.runningWorkers.splice(ue.runningWorkers.indexOf(I),1),I.pthread_ptr=0,w&&I.unref(),oh(N)},receiveObjectTransfer:function(I){},threadInitTLS:function(){ue.tlsInitFunctions.forEach(I=>I())},loadWasmModuleToWorker:function(I,N){I.onmessage=le=>{var K=le.data,J=K.cmd;if(I.pthread_ptr&&(ue.currentProxiedOperationCallerThread=I.pthread_ptr),K.targetThread&&K.targetThread!=il()){var ze=ue.pthreads[K.targetThread];ze?ze.postMessage(K,K.transferList):ae('Internal error! Worker sent a message "'+J+'" to target pthread '+K.targetThread+", but that thread no longer exists!"),ue.currentProxiedOperationCallerThread=void 0;return}J==="processProxyingQueue"?Ya(K.queue):J==="spawnThread"?Pm(K):J==="cleanupThread"?Xa(K.thread):J==="killThread"?Fm(K.thread):J==="cancelThread"?Dm(K.thread):J==="loaded"?(I.loaded=!0,w&&I.unref(),N&&N(I),I.runPthread&&I.runPthread()):J==="print"?Ie("Thread "+K.threadId+": "+K.text):J==="printErr"?ae("Thread "+K.threadId+": "+K.text):J==="alert"?alert("Thread "+K.threadId+": "+K.text):K.target==="setimmediate"?I.postMessage(K):J==="callHandler"?a[K.handler](...K.args):J&&ae("worker sent an unknown command "+J),ue.currentProxiedOperationCallerThread=void 0},I.onerror=le=>{var K="worker sent an error!";throw ae(K+" "+le.filename+":"+le.lineno+": "+le.message),le},w&&(I.on("message",function(le){I.onmessage({data:le})}),I.on("error",function(le){I.onerror(le)}),I.on("detachedExit",function(){}));var W=[],oe=["onExit","onAbort","print","printErr"];for(var ce of oe)a.hasOwnProperty(ce)&&W.push(ce);I.postMessage({cmd:"load",handlers:W,urlOrBlob:a.mainScriptUrlOrBlob||r,wasmMemory:Ne,wasmModule:qt})},allocateUnusedWorker:function(){var I,N=A("tfjs-backend-wasm-threaded-simd.worker.js");I=new Worker(N),ue.unusedWorkers.push(I)},getNewWorker:function(){return ue.unusedWorkers.length==0&&(ue.allocateUnusedWorker(),ue.loadWasmModuleToWorker(ue.unusedWorkers[0])),ue.unusedWorkers.pop()}};a.PThread=ue;function ja(I){for(;I.length>0;)I.shift()(a)}function Bm(){var I=il(),N=s()[I+52>>>2],W=s()[I+56>>>2],oe=N-W;jx(N,oe),ul(N)}a.establishStackSpace=Bm;function Ku(I){if(v)return fn(2,0,I);try{qu(I)}catch(N){Om(N)}}var ds=[];function Lm(I){var N=ds[I];return N||(I>=ds.length&&(ds.length=I+1),ds[I]=N=pn.get(I)),N}function Gm(I,N){var W=Lm(I)(N);so()?ue.setExitStatus(W):Xx(W)}a.invokeEntryPoint=Gm;function Um(I){ue.tlsInitFunctions.push(I)}function Wm(I){Hx(I,!y,1,!x),ue.threadInitTLS()}function Vm(I){v?postMessage({cmd:"cleanupThread",thread:I}):Xa(I)}function Xu(I,N,W,oe){return v?fn(3,1,I,N,W,oe):ju(I,N,W,oe)}function ju(I,N,W,oe){if(typeof SharedArrayBuffer>"u")return ae("Current environment does not support SharedArrayBuffer, pthreads are not available!"),6;var ce=[],le=0;if(v&&(ce.length===0||le))return Xu(I,N,W,oe);if(le)return le;var K={startRoutine:W,pthread_ptr:I,arg:oe,transferList:ce};return v?(K.cmd="spawnThread",postMessage(K,ce),0):Pm(K)}function zm(){return 65536}var Hm=!0;function qm(){return Hm}function Ya(I){Atomics.store(s(),I>>2,1),il()&&Kx(I),Atomics.compareExchange(s(),I>>2,1,0)}a.executeNotifiedProxyingQueue=Ya;function Km(I,N,W,oe){if(I==N)setTimeout(()=>Ya(oe));else if(v)postMessage({targetThread:I,cmd:"processProxyingQueue",queue:oe});else{var ce=ue.pthreads[I];if(!ce)return;ce.postMessage({cmd:"processProxyingQueue",queue:oe})}return 1}function Xm(I,N,W){return-1}function jm(){ao("")}function uo(I){uo.shown||(uo.shown={}),uo.shown[I]||(uo.shown[I]=1,w&&(I="warning: "+I),ae(I))}function Ym(){w||y||uo("Blocking on the main thread is very dangerous, see https://emscripten.org/docs/porting/pthreads.html#blocking-on-the-main-browser-thread")}function Zm(){return Date.now()}function Yu(){return 4294901760}function Qm(){return Yu()}var Za;w?Za=()=>{var I=process.hrtime();return I[0]*1e3+I[1]/1e6}:Za=()=>performance.timeOrigin+performance.now();function Jm(I,N,W){n().copyWithin(I>>>0,N>>>0,N+W>>>0)}function ed(){return w?gn("os").cpus().length:navigator.hardwareConcurrency}function td(I){var N=sh(),W=I();return ul(N),W}function fn(I,N){var W=arguments.length-2,oe=arguments;return td(()=>{for(var ce=W,le=ll(ce*8),K=le>>3,J=0;J<W;J++){var ze=oe[2+J];l()[K+J>>>0]=ze}return qx(I,ce,le,N)})}var Qa=[];function rd(I,N,W){Qa.length=N;for(var oe=W>>3,ce=0;ce<N;ce++)Qa[ce]=l()[oe+ce>>>0];var le=I<0,K=le?Vu[-I-1]:pd[I];return K.apply(null,Qa)}function nd(I){try{return Ne.grow(I-it.byteLength+65535>>>16),ut(Ne.buffer),1}catch{}}function od(I){var N=n().length;if(I=I>>>0,I<=N)return!1;var W=Yu();if(I>W)return!1;let oe=(ze,Lt)=>ze+(Lt-ze%Lt)%Lt;for(var ce=1;ce<=4;ce*=2){var le=N*(1+.2/ce);le=Math.min(le,I+100663296);var K=Math.min(W,oe(Math.max(I,le),65536)),J=nd(K);if(J)return!0}return!1}function sd(){throw"unwind"}function Zu(I){return v?fn(4,1,I):52}function Qu(I,N,W,oe,ce){return v?fn(5,1,I,N,W,oe,ce):70}var ad=[null,[],[]];function id(I,N){var W=ad[I];N===0||N===10?((I===1?Ie:ae)(Sm(W,0)),W.length=0):W.push(N)}function Ju(I,N,W,oe){if(v)return fn(6,1,I,N,W,oe);for(var ce=0,le=0;le<W;le++){var K=i()[N>>>2],J=i()[N+4>>>2];N+=8;for(var ze=0;ze<J;ze++)id(I,n()[K+ze>>>0]);ce+=J}return i()[oe>>>2]=ce,0}function el(I){var N=a["_"+I];return N}function ud(I,N){t().set(I,N>>>0)}function ld(I,N,W,oe,ce){var le={string:Tt=>{var xs=0;if(Tt!=null&&Tt!==0){var Qx=(Tt.length<<2)+1;xs=ll(Qx),Nu(Tt,xs,Qx)}return xs},array:Tt=>{var xs=ll(Tt.length);return ud(Tt,xs),xs}};function K(Tt){return N==="string"?Tu(Tt):N==="boolean"?!!Tt:Tt}var J=el(I),ze=[],Lt=0;if(oe)for(var Pr=0;Pr<oe.length;Pr++){var Zx=le[W[Pr]];Zx?(Lt===0&&(Lt=sh()),ze[Pr]=Zx(oe[Pr])):ze[Pr]=oe[Pr]}var ah=J.apply(null,ze);function $A(Tt){return Lt!==0&&ul(Lt),K(Tt)}return ah=$A(ah),ah}function cd(I,N,W,oe){W=W||[];var ce=W.every(K=>K==="number"||K==="boolean"),le=N!=="string";return le&&ce&&!oe?el(I):function(){return ld(I,N,W,arguments,oe)}}ue.init();var pd=[null,Hu,Ku,Xu,Zu,Qu,Ju],tl={__emscripten_init_main_thread_js:Wm,__emscripten_thread_cleanup:Vm,__pthread_create_js:ju,_emscripten_default_pthread_stack_size:zm,_emscripten_get_now_is_monotonic:qm,_emscripten_notify_task_queue:Km,_emscripten_set_offscreencanvas_size:Xm,abort:jm,emscripten_check_blocking_allowed:Ym,emscripten_date_now:Zm,emscripten_get_heap_max:Qm,emscripten_get_now:Za,emscripten_memcpy_big:Jm,emscripten_num_logical_cores:ed,emscripten_receive_on_main_thread_js:rd,emscripten_resize_heap:od,emscripten_unwind_to_js_event_loop:sd,exit:qu,fd_close:Zu,fd_seek:Qu,fd_write:Ju,memory:Ne||a.wasmMemory},zx=$m(),md=a.___wasm_call_ctors=function(){return(md=a.___wasm_call_ctors=a.asm.__wasm_call_ctors).apply(null,arguments)},dd=a._init=function(){return(dd=a._init=a.asm.init).apply(null,arguments)},fd=a._init_with_threads_count=function(){return(fd=a._init_with_threads_count=a.asm.init_with_threads_count).apply(null,arguments)},hd=a._get_threads_count=function(){return(hd=a._get_threads_count=a.asm.get_threads_count).apply(null,arguments)},gd=a._register_tensor=function(){return(gd=a._register_tensor=a.asm.register_tensor).apply(null,arguments)},xd=a._dispose_data=function(){return(xd=a._dispose_data=a.asm.dispose_data).apply(null,arguments)},bd=a._dispose=function(){return(bd=a._dispose=a.asm.dispose).apply(null,arguments)},yd=a._Abs=function(){return(yd=a._Abs=a.asm.Abs).apply(null,arguments)},Cd=a._Acos=function(){return(Cd=a._Acos=a.asm.Acos).apply(null,arguments)},wd=a._Acosh=function(){return(wd=a._Acosh=a.asm.Acosh).apply(null,arguments)},vd=a._Add=function(){return(vd=a._Add=a.asm.Add).apply(null,arguments)},Id=a._AddN=function(){return(Id=a._AddN=a.asm.AddN).apply(null,arguments)},Sd=a._All=function(){return(Sd=a._All=a.asm.All).apply(null,arguments)},_d=a._Any=function(){return(_d=a._Any=a.asm.Any).apply(null,arguments)},kd=a._ArgMax=function(){return(kd=a._ArgMax=a.asm.ArgMax).apply(null,arguments)},Td=a._ArgMin=function(){return(Td=a._ArgMin=a.asm.ArgMin).apply(null,arguments)},Ed=a._Asin=function(){return(Ed=a._Asin=a.asm.Asin).apply(null,arguments)},Nd=a._Asinh=function(){return(Nd=a._Asinh=a.asm.Asinh).apply(null,arguments)},Ad=a._Atan=function(){return(Ad=a._Atan=a.asm.Atan).apply(null,arguments)},Rd=a._Atan2=function(){return(Rd=a._Atan2=a.asm.Atan2).apply(null,arguments)},$d=a._Atanh=function(){return($d=a._Atanh=a.asm.Atanh).apply(null,arguments)},Fd=a._AvgPool=function(){return(Fd=a._AvgPool=a.asm.AvgPool).apply(null,arguments)},Dd=a._AvgPool3D=function(){return(Dd=a._AvgPool3D=a.asm.AvgPool3D).apply(null,arguments)},Pd=a._AvgPool3DGrad=function(){return(Pd=a._AvgPool3DGrad=a.asm.AvgPool3DGrad).apply(null,arguments)},Md=a._AvgPoolGrad=function(){return(Md=a._AvgPoolGrad=a.asm.AvgPoolGrad).apply(null,arguments)},Od=a._BatchMatMul=function(){return(Od=a._BatchMatMul=a.asm.BatchMatMul).apply(null,arguments)},Bd=a._Bincount=function(){return(Bd=a._Bincount=a.asm.Bincount).apply(null,arguments)},Ld=a._BitwiseAnd=function(){return(Ld=a._BitwiseAnd=a.asm.BitwiseAnd).apply(null,arguments)},Gd=a._Ceil=function(){return(Gd=a._Ceil=a.asm.Ceil).apply(null,arguments)},Ud=a._ClipByValue=function(){return(Ud=a._ClipByValue=a.asm.ClipByValue).apply(null,arguments)},Wd=a._Conv2D=function(){return(Wd=a._Conv2D=a.asm.Conv2D).apply(null,arguments)},Vd=a._Conv2DBackpropInput=function(){return(Vd=a._Conv2DBackpropInput=a.asm.Conv2DBackpropInput).apply(null,arguments)},zd=a._Conv3D=function(){return(zd=a._Conv3D=a.asm.Conv3D).apply(null,arguments)},Hd=a._Conv3DBackpropFilterV2=function(){return(Hd=a._Conv3DBackpropFilterV2=a.asm.Conv3DBackpropFilterV2).apply(null,arguments)},qd=a._Conv3DBackpropInputV2=function(){return(qd=a._Conv3DBackpropInputV2=a.asm.Conv3DBackpropInputV2).apply(null,arguments)},Kd=a._Cos=function(){return(Kd=a._Cos=a.asm.Cos).apply(null,arguments)},Xd=a._Cosh=function(){return(Xd=a._Cosh=a.asm.Cosh).apply(null,arguments)},jd=a._CropAndResize=function(){return(jd=a._CropAndResize=a.asm.CropAndResize).apply(null,arguments)},Yd=a._Cumprod=function(){return(Yd=a._Cumprod=a.asm.Cumprod).apply(null,arguments)},Zd=a._Cumsum=function(){return(Zd=a._Cumsum=a.asm.Cumsum).apply(null,arguments)},Qd=a._DenseBincount=function(){return(Qd=a._DenseBincount=a.asm.DenseBincount).apply(null,arguments)},Jd=a._DepthToSpace=function(){return(Jd=a._DepthToSpace=a.asm.DepthToSpace).apply(null,arguments)},ef=a._DepthwiseConv2dNative=function(){return(ef=a._DepthwiseConv2dNative=a.asm.DepthwiseConv2dNative).apply(null,arguments)},tf=a._Diag=function(){return(tf=a._Diag=a.asm.Diag).apply(null,arguments)},rf=a._Dilation2D=function(){return(rf=a._Dilation2D=a.asm.Dilation2D).apply(null,arguments)},nf=a._Dilation2DBackpropFilter=function(){return(nf=a._Dilation2DBackpropFilter=a.asm.Dilation2DBackpropFilter).apply(null,arguments)},of=a._Dilation2DBackpropInput=function(){return(of=a._Dilation2DBackpropInput=a.asm.Dilation2DBackpropInput).apply(null,arguments)},sf=a._Elu=function(){return(sf=a._Elu=a.asm.Elu).apply(null,arguments)},af=a._EluGrad=function(){return(af=a._EluGrad=a.asm.EluGrad).apply(null,arguments)},uf=a._Equal=function(){return(uf=a._Equal=a.asm.Equal).apply(null,arguments)},lf=a._Erf=function(){return(lf=a._Erf=a.asm.Erf).apply(null,arguments)},cf=a._Exp=function(){return(cf=a._Exp=a.asm.Exp).apply(null,arguments)},pf=a._Expm1=function(){return(pf=a._Expm1=a.asm.Expm1).apply(null,arguments)},mf=a._FlipLeftRight=function(){return(mf=a._FlipLeftRight=a.asm.FlipLeftRight).apply(null,arguments)},df=a._Floor=function(){return(df=a._Floor=a.asm.Floor).apply(null,arguments)},ff=a._FloorDiv=function(){return(ff=a._FloorDiv=a.asm.FloorDiv).apply(null,arguments)},hf=a._FusedBatchNorm=function(){return(hf=a._FusedBatchNorm=a.asm.FusedBatchNorm).apply(null,arguments)},gf=a._FusedConv2D=function(){return(gf=a._FusedConv2D=a.asm.FusedConv2D).apply(null,arguments)},xf=a._FusedDepthwiseConv2D=function(){return(xf=a._FusedDepthwiseConv2D=a.asm.FusedDepthwiseConv2D).apply(null,arguments)},bf=a._Gather=function(){return(bf=a._Gather=a.asm.Gather).apply(null,arguments)},yf=a._GatherNd=function(){return(yf=a._GatherNd=a.asm.GatherNd).apply(null,arguments)},Cf=a._Greater=function(){return(Cf=a._Greater=a.asm.Greater).apply(null,arguments)},wf=a._GreaterEqual=function(){return(wf=a._GreaterEqual=a.asm.GreaterEqual).apply(null,arguments)},vf=a._IsFinite=function(){return(vf=a._IsFinite=a.asm.IsFinite).apply(null,arguments)},If=a._IsInf=function(){return(If=a._IsInf=a.asm.IsInf).apply(null,arguments)},Sf=a._IsNan=function(){return(Sf=a._IsNan=a.asm.IsNan).apply(null,arguments)},_f=a._LRN=function(){return(_f=a._LRN=a.asm.LRN).apply(null,arguments)},kf=a._LRNGrad=function(){return(kf=a._LRNGrad=a.asm.LRNGrad).apply(null,arguments)},Tf=a._LeakyRelu=function(){return(Tf=a._LeakyRelu=a.asm.LeakyRelu).apply(null,arguments)},Ef=a._Less=function(){return(Ef=a._Less=a.asm.Less).apply(null,arguments)},Nf=a._LessEqual=function(){return(Nf=a._LessEqual=a.asm.LessEqual).apply(null,arguments)},Af=a._LinSpace=function(){return(Af=a._LinSpace=a.asm.LinSpace).apply(null,arguments)},Rf=a._Log=function(){return(Rf=a._Log=a.asm.Log).apply(null,arguments)},$f=a._Log1p=function(){return($f=a._Log1p=a.asm.Log1p).apply(null,arguments)},Ff=a._LogicalAnd=function(){return(Ff=a._LogicalAnd=a.asm.LogicalAnd).apply(null,arguments)},Df=a._LogicalNot=function(){return(Df=a._LogicalNot=a.asm.LogicalNot).apply(null,arguments)},Pf=a._LogicalOr=function(){return(Pf=a._LogicalOr=a.asm.LogicalOr).apply(null,arguments)},Mf=a._LogicalXor=function(){return(Mf=a._LogicalXor=a.asm.LogicalXor).apply(null,arguments)},Of=a._Max=function(){return(Of=a._Max=a.asm.Max).apply(null,arguments)},Bf=a._MaxPool=function(){return(Bf=a._MaxPool=a.asm.MaxPool).apply(null,arguments)},Lf=a._MaxPool3D=function(){return(Lf=a._MaxPool3D=a.asm.MaxPool3D).apply(null,arguments)},Gf=a._MaxPool3DGrad=function(){return(Gf=a._MaxPool3DGrad=a.asm.MaxPool3DGrad).apply(null,arguments)},Uf=a._MaxPoolGrad=function(){return(Uf=a._MaxPoolGrad=a.asm.MaxPoolGrad).apply(null,arguments)},Wf=a._MaxPoolWithArgmax=function(){return(Wf=a._MaxPoolWithArgmax=a.asm.MaxPoolWithArgmax).apply(null,arguments)},Vf=a._Maximum=function(){return(Vf=a._Maximum=a.asm.Maximum).apply(null,arguments)},zf=a._Mean=function(){return(zf=a._Mean=a.asm.Mean).apply(null,arguments)},Hf=a._Min=function(){return(Hf=a._Min=a.asm.Min).apply(null,arguments)},qf=a._Minimum=function(){return(qf=a._Minimum=a.asm.Minimum).apply(null,arguments)},Kf=a._MirrorPad=function(){return(Kf=a._MirrorPad=a.asm.MirrorPad).apply(null,arguments)},Xf=a._Mod=function(){return(Xf=a._Mod=a.asm.Mod).apply(null,arguments)},jf=a._Multinomial=function(){return(jf=a._Multinomial=a.asm.Multinomial).apply(null,arguments)},Yf=a._Multiply=function(){return(Yf=a._Multiply=a.asm.Multiply).apply(null,arguments)},Zf=a._Neg=function(){return(Zf=a._Neg=a.asm.Neg).apply(null,arguments)},Qf=a._NonMaxSuppressionV3=function(){return(Qf=a._NonMaxSuppressionV3=a.asm.NonMaxSuppressionV3).apply(null,arguments)},Jf=a._NonMaxSuppressionV4=function(){return(Jf=a._NonMaxSuppressionV4=a.asm.NonMaxSuppressionV4).apply(null,arguments)},rl=a._NonMaxSuppressionV5=function(){return(rl=a._NonMaxSuppressionV5=a.asm.NonMaxSuppressionV5).apply(null,arguments)},nl=a._NotEqual=function(){return(nl=a._NotEqual=a.asm.NotEqual).apply(null,arguments)},Ja=a._OneHot=function(){return(Ja=a._OneHot=a.asm.OneHot).apply(null,arguments)},eh=a._PadV2=function(){return(eh=a._PadV2=a.asm.PadV2).apply(null,arguments)},th=a._Pow=function(){return(th=a._Pow=a.asm.Pow).apply(null,arguments)},fs=a._Prelu=function(){return(fs=a._Prelu=a.asm.Prelu).apply(null,arguments)},ol=a._Prod=function(){return(ol=a._Prod=a.asm.Prod).apply(null,arguments)},hs=a._RealDiv=function(){return(hs=a._RealDiv=a.asm.RealDiv).apply(null,arguments)},gs=a._Reciprocal=function(){return(gs=a._Reciprocal=a.asm.Reciprocal).apply(null,arguments)},rh=a._Relu=function(){return(rh=a._Relu=a.asm.Relu).apply(null,arguments)},D=a._Relu6=function(){return(D=a._Relu6=a.asm.Relu6).apply(null,arguments)},G=a._ResizeBilinear=function(){return(G=a._ResizeBilinear=a.asm.ResizeBilinear).apply(null,arguments)},ee=a._ResizeBilinearGrad=function(){return(ee=a._ResizeBilinearGrad=a.asm.ResizeBilinearGrad).apply(null,arguments)},we=a._ResizeNearestNeighbor=function(){return(we=a._ResizeNearestNeighbor=a.asm.ResizeNearestNeighbor).apply(null,arguments)},Be=a._ResizeNearestNeighborGrad=function(){return(Be=a._ResizeNearestNeighborGrad=a.asm.ResizeNearestNeighborGrad).apply(null,arguments)},Le=a._Reverse=function(){return(Le=a._Reverse=a.asm.Reverse).apply(null,arguments)},be=a._RotateWithOffset=function(){return(be=a._RotateWithOffset=a.asm.RotateWithOffset).apply(null,arguments)},ge=a._Round=function(){return(ge=a._Round=a.asm.Round).apply(null,arguments)},Qe=a._Rsqrt=function(){return(Qe=a._Rsqrt=a.asm.Rsqrt).apply(null,arguments)},Bt=a._ScatterNd=function(){return(Bt=a._ScatterNd=a.asm.ScatterNd).apply(null,arguments)},Dr=a._SearchSorted=function(){return(Dr=a._SearchSorted=a.asm.SearchSorted).apply(null,arguments)},sl=a._SelectV2=function(){return(sl=a._SelectV2=a.asm.SelectV2).apply(null,arguments)},ei=a._Selu=function(){return(ei=a._Selu=a.asm.Selu).apply(null,arguments)},nh=a._Sigmoid=function(){return(nh=a._Sigmoid=a.asm.Sigmoid).apply(null,arguments)},ht=a._Sign=function(){return(ht=a._Sign=a.asm.Sign).apply(null,arguments)},hn=a._Sin=function(){return(hn=a._Sin=a.asm.Sin).apply(null,arguments)},al=a._Sinh=function(){return(al=a._Sinh=a.asm.Sinh).apply(null,arguments)},eA=a._Softmax=function(){return(eA=a._Softmax=a.asm.Softmax).apply(null,arguments)},tA=a._Softplus=function(){return(tA=a._Softplus=a.asm.Softplus).apply(null,arguments)},rA=a._SparseFillEmptyRows=function(){return(rA=a._SparseFillEmptyRows=a.asm.SparseFillEmptyRows).apply(null,arguments)},nA=a._SparseReshape=function(){return(nA=a._SparseReshape=a.asm.SparseReshape).apply(null,arguments)},oA=a._SparseSegmentReduction=function(){return(oA=a._SparseSegmentReduction=a.asm.SparseSegmentReduction).apply(null,arguments)},sA=a._SparseToDense=function(){return(sA=a._SparseToDense=a.asm.SparseToDense).apply(null,arguments)},aA=a._Sqrt=function(){return(aA=a._Sqrt=a.asm.Sqrt).apply(null,arguments)},iA=a._Square=function(){return(iA=a._Square=a.asm.Square).apply(null,arguments)},uA=a._SquaredDifference=function(){return(uA=a._SquaredDifference=a.asm.SquaredDifference).apply(null,arguments)},lA=a._Step=function(){return(lA=a._Step=a.asm.Step).apply(null,arguments)},cA=a._StridedSlice=function(){return(cA=a._StridedSlice=a.asm.StridedSlice).apply(null,arguments)},pA=a._Sub=function(){return(pA=a._Sub=a.asm.Sub).apply(null,arguments)},mA=a._Sum=function(){return(mA=a._Sum=a.asm.Sum).apply(null,arguments)},dA=a._Tan=function(){return(dA=a._Tan=a.asm.Tan).apply(null,arguments)},fA=a._Tanh=function(){return(fA=a._Tanh=a.asm.Tanh).apply(null,arguments)},hA=a._TensorScatterUpdate=function(){return(hA=a._TensorScatterUpdate=a.asm.TensorScatterUpdate).apply(null,arguments)},gA=a._Tile=function(){return(gA=a._Tile=a.asm.Tile).apply(null,arguments)},xA=a._TopK=function(){return(xA=a._TopK=a.asm.TopK).apply(null,arguments)},bA=a._Transform=function(){return(bA=a._Transform=a.asm.Transform).apply(null,arguments)},yA=a._Transpose=function(){return(yA=a._Transpose=a.asm.Transpose).apply(null,arguments)},CA=a.__FusedMatMul=function(){return(CA=a.__FusedMatMul=a.asm._FusedMatMul).apply(null,arguments)},wA=a._malloc=function(){return(wA=a._malloc=a.asm.malloc).apply(null,arguments)},vA=a._free=function(){return(vA=a._free=a.asm.free).apply(null,arguments)},IA=a.__emscripten_tls_init=function(){return(IA=a.__emscripten_tls_init=a.asm._emscripten_tls_init).apply(null,arguments)},il=a._pthread_self=function(){return(il=a._pthread_self=a.asm.pthread_self).apply(null,arguments)},SA=a.___errno_location=function(){return(SA=a.___errno_location=a.asm.__errno_location).apply(null,arguments)},Hx=a.__emscripten_thread_init=function(){return(Hx=a.__emscripten_thread_init=a.asm._emscripten_thread_init).apply(null,arguments)},_A=a.__emscripten_thread_crashed=function(){return(_A=a.__emscripten_thread_crashed=a.asm._emscripten_thread_crashed).apply(null,arguments)},kA=a._emscripten_main_thread_process_queued_calls=function(){return(kA=a._emscripten_main_thread_process_queued_calls=a.asm.emscripten_main_thread_process_queued_calls).apply(null,arguments)},TA=a._emscripten_main_browser_thread_id=function(){return(TA=a._emscripten_main_browser_thread_id=a.asm.emscripten_main_browser_thread_id).apply(null,arguments)},qx=a._emscripten_run_in_main_runtime_thread_js=function(){return(qx=a._emscripten_run_in_main_runtime_thread_js=a.asm.emscripten_run_in_main_runtime_thread_js).apply(null,arguments)},EA=a._emscripten_dispatch_to_thread_=function(){return(EA=a._emscripten_dispatch_to_thread_=a.asm.emscripten_dispatch_to_thread_).apply(null,arguments)},Kx=a.__emscripten_proxy_execute_task_queue=function(){return(Kx=a.__emscripten_proxy_execute_task_queue=a.asm._emscripten_proxy_execute_task_queue).apply(null,arguments)},oh=a.__emscripten_thread_free_data=function(){return(oh=a.__emscripten_thread_free_data=a.asm._emscripten_thread_free_data).apply(null,arguments)},Xx=a.__emscripten_thread_exit=function(){return(Xx=a.__emscripten_thread_exit=a.asm._emscripten_thread_exit).apply(null,arguments)},jx=a._emscripten_stack_set_limits=function(){return(jx=a._emscripten_stack_set_limits=a.asm.emscripten_stack_set_limits).apply(null,arguments)},sh=a.stackSave=function(){return(sh=a.stackSave=a.asm.stackSave).apply(null,arguments)},ul=a.stackRestore=function(){return(ul=a.stackRestore=a.asm.stackRestore).apply(null,arguments)},ll=a.stackAlloc=function(){return(ll=a.stackAlloc=a.asm.stackAlloc).apply(null,arguments)},NA=a.dynCall_iijjiiii=function(){return(NA=a.dynCall_iijjiiii=a.asm.dynCall_iijjiiii).apply(null,arguments)},AA=a.dynCall_jiji=function(){return(AA=a.dynCall_jiji=a.asm.dynCall_jiji).apply(null,arguments)};a.keepRuntimeAlive=so,a.wasmMemory=Ne,a.cwrap=cd,a.ExitStatus=io,a.PThread=ue;var cl;Fr=function I(){cl||Yx(),cl||(Fr=I)};function Yx(I){if(I=I||f,dn>0)return;if(v){c(a),lt(),startWorker(a);return}if(cs(),dn>0)return;function N(){cl||(cl=!0,a.calledRun=!0,!Ot&&(lt(),c(a),a.onRuntimeInitialized&&a.onRuntimeInitialized(),Lu()))}a.setStatus?(a.setStatus("Running..."),setTimeout(function(){setTimeout(function(){a.setStatus("")},1),N()},1)):N()}if(a.preInit)for(typeof a.preInit=="function"&&(a.preInit=[a.preInit]);a.preInit.length>0;)a.preInit.pop()();Yx();var pl;m&&(pl={uncaughtException:process.listeners("uncaughtException").filter(function(I){return!m.uncaughtException.indexOf(I)>-1}),unhandledRejection:process.listeners("unhandledRejection").filter(function(I){return!m.unhandledRejection.indexOf(I)>-1})});var ml;if(typeof WasmBackendModule<"u")ml=WasmBackendModule;else if(typeof e<"u")ml=e;else throw new Error("Could not find wasm module in post.js");if(pl){var RA=ml._dispose;ml._dispose=function(){RA(),pl.uncaughtException.forEach(function(I){process.removeListener("uncaughtException",I)}),pl.unhandledRejection.forEach(function(I){process.removeListener("unhandledRejection",I)})}}return e.ready})})();typeof Cm=="object"&&typeof Ax=="object"?Ax.exports=Nx:typeof define=="function"&&define.amd?define([],function(){return Nx}):typeof Cm=="object"&&(Cm.WasmBackendModuleThreadedSimd=Nx)});var $2=ti((AVe,R2)=>{R2.exports.wasmWorkerContents=`"use strict";var Module={};var ENVIRONMENT_IS_NODE=typeof process=="object"&&typeof process.versions=="object"&&typeof process.versions.node=="string";if(ENVIRONMENT_IS_NODE){var nodeWorkerThreads=require("worker_threads");var parentPort=nodeWorkerThreads.parentPort;parentPort.on("message",data=>onmessage({data:data}));var fs=require("fs");Object.assign(global,{self:global,require:require,Module:Module,location:{href:__filename},Worker:nodeWorkerThreads.Worker,importScripts:function(f){(0,eval)(fs.readFileSync(f,"utf8")+"//# sourceURL="+f)},postMessage:function(msg){parentPort.postMessage(msg)},performance:global.performance||{now:function(){return Date.now()}}})}var initializedJS=false;var pendingNotifiedProxyingQueues=[];function threadPrintErr(){var text=Array.prototype.slice.call(arguments).join(" ");if(ENVIRONMENT_IS_NODE){fs.writeSync(2,text+"
");return}console.error(text)}function threadAlert(){var text=Array.prototype.slice.call(arguments).join(" ");postMessage({cmd:"alert",text:text,threadId:Module["_pthread_self"]()})}var err=threadPrintErr;self.alert=threadAlert;Module["instantiateWasm"]=(info,receiveInstance)=>{var instance=new WebAssembly.Instance(Module["wasmModule"],info);receiveInstance(instance);Module["wasmModule"]=null;return instance.exports};self.onunhandledrejection=e=>{throw e.reason??e};self.startWorker=instance=>{Module=instance;postMessage({"cmd":"loaded"})};self.onmessage=e=>{try{if(e.data.cmd==="load"){Module["wasmModule"]=e.data.wasmModule;for(const handler of e.data.handlers){Module[handler]=function(){postMessage({cmd:"callHandler",handler:handler,args:[...arguments]})}}Module["wasmMemory"]=e.data.wasmMemory;Module["buffer"]=Module["wasmMemory"].buffer;Module["ENVIRONMENT_IS_PTHREAD"]=true;if(typeof e.data.urlOrBlob=="string"){importScripts(e.data.urlOrBlob)}else{var objectUrl=URL.createObjectURL(e.data.urlOrBlob);importScripts(objectUrl);URL.revokeObjectURL(objectUrl)}WasmBackendModuleThreadedSimd(Module)}else if(e.data.cmd==="run"){Module["__emscripten_thread_init"](e.data.pthread_ptr,0,0,1);Module["establishStackSpace"]();Module["PThread"].receiveObjectTransfer(e.data);Module["PThread"].threadInitTLS();if(!initializedJS){pendingNotifiedProxyingQueues.forEach(queue=>{Module["executeNotifiedProxyingQueue"](queue)});pendingNotifiedProxyingQueues=[];initializedJS=true}try{Module["invokeEntryPoint"](e.data.start_routine,e.data.arg)}catch(ex){if(ex!="unwind"){if(ex instanceof Module["ExitStatus"]){if(Module["keepRuntimeAlive"]()){}else{Module["__emscripten_thread_exit"](ex.status)}}else{throw ex}}}}else if(e.data.cmd==="cancel"){if(Module["_pthread_self"]()){Module["__emscripten_thread_exit"](-1)}}else if(e.data.target==="setimmediate"){}else if(e.data.cmd==="processProxyingQueue"){if(initializedJS){Module["executeNotifiedProxyingQueue"](e.data.queue)}else{pendingNotifiedProxyingQueues.push(e.data.queue)}}else if(e.data.cmd){err("worker.js received unknown command "+e.data.cmd);err(e.data)}}catch(ex){if(Module["__emscripten_thread_crashed"]){Module["__emscripten_thread_crashed"]()}throw ex}};`});var F2=ti((wm,$x)=>{var Rx=(()=>{var r=typeof document<"u"&&document.currentScript?document.currentScript.src:void 0;return typeof __filename<"u"&&(r=r||__filename),(function(e){e=e||{};var t=typeof e<"u"?e:{},n,o;t.ready=new Promise(function(D,G){n=D,o=G});var s;typeof process<"u"&&process.listeners&&(s={uncaughtException:process.listeners("uncaughtException"),unhandledRejection:process.listeners("unhandledRejection")});var i=Object.assign({},t),u=[],l="./this.program",a=(D,G)=>{throw G},c=typeof window=="object",p=typeof importScripts=="function",m=typeof process=="object"&&typeof process.versions=="object"&&typeof process.versions.node=="string",d="";function f(D){return t.locateFile?t.locateFile(D,d):d+D}var h,g,x,y;function w(D){if(D instanceof ps)return;F("exiting due to exception: "+D)}if(m){var v=gn("fs"),_=gn("path");p?d=_.dirname(d)+"/":d=__dirname+"/",h=(D,G)=>(D=cs(D)?new URL(D):_.normalize(D),v.readFileSync(D,G?void 0:"utf8")),x=D=>{var G=h(D,!0);return G.buffer||(G=new Uint8Array(G)),G},g=(D,G,ee)=>{D=cs(D)?new URL(D):_.normalize(D),v.readFile(D,function(we,Be){we?ee(we):G(Be.buffer)})},process.argv.length>1&&(l=process.argv[1].replace(/\\/g,"/")),u=process.argv.slice(2),process.on("uncaughtException",function(D){if(!(D instanceof ps))throw D}),process.on("unhandledRejection",function(D){throw D}),a=(D,G)=>{if(Ru())throw process.exitCode=D,G;w(G),process.exit(D)},t.inspect=function(){return"[Emscripten Module object]"}}else(c||p)&&(p?d=self.location.href:typeof document<"u"&&document.currentScript&&(d=document.currentScript.src),r&&(d=r),d.indexOf("blob:")!==0?d=d.substr(0,d.replace(/[?#].*/,"").lastIndexOf("/")+1):d="",h=D=>{var G=new XMLHttpRequest;return G.open("GET",D,!1),G.send(null),G.responseText},p&&(x=D=>{var G=new XMLHttpRequest;return G.open("GET",D,!1),G.responseType="arraybuffer",G.send(null),new Uint8Array(G.response)}),g=(D,G,ee)=>{var we=new XMLHttpRequest;we.open("GET",D,!0),we.responseType="arraybuffer",we.onload=()=>{if(we.status==200||we.status==0&&we.response){G(we.response);return}ee()},we.onerror=ee,we.send(null)},y=D=>document.title=D);var A=t.print||console.log.bind(console),F=t.printErr||console.warn.bind(console);Object.assign(t,i),i=null,t.arguments&&(u=t.arguments),t.thisProgram&&(l=t.thisProgram),t.quit&&(a=t.quit);var P=4,M;t.wasmBinary&&(M=t.wasmBinary);var B=t.noExitRuntime||!0;typeof WebAssembly!="object"&&mn("no native wasm support detected");var U,z=!1,ne;function ie(D,G){D||mn(G)}var me=typeof TextDecoder<"u"?new TextDecoder("utf8"):void 0;function Ie(D,G,ee){G>>>=0;for(var we=G+ee,Be=G;D[Be]&&!(Be>=we);)++Be;if(Be-G>16&&D.buffer&&me)return me.decode(D.subarray(G,Be));for(var Le="";G<Be;){var be=D[G++];if(!(be&128)){Le+=String.fromCharCode(be);continue}var ge=D[G++]&63;if((be&224)==192){Le+=String.fromCharCode((be&31)<<6|ge);continue}var Qe=D[G++]&63;if((be&240)==224?be=(be&15)<<12|ge<<6|Qe:be=(be&7)<<18|ge<<12|Qe<<6|D[G++]&63,be<65536)Le+=String.fromCharCode(be);else{var Bt=be-65536;Le+=String.fromCharCode(55296|Bt>>10,56320|Bt&1023)}}return Le}function ae(D,G){return D>>>=0,D?Ie(qe,D,G):""}function _e(D,G,ee,we){if(ee>>>=0,!(we>0))return 0;for(var Be=ee,Le=ee+we-1,be=0;be<D.length;++be){var ge=D.charCodeAt(be);if(ge>=55296&&ge<=57343){var Qe=D.charCodeAt(++be);ge=65536+((ge&1023)<<10)|Qe&1023}if(ge<=127){if(ee>=Le)break;G[ee++>>>0]=ge}else if(ge<=2047){if(ee+1>=Le)break;G[ee++>>>0]=192|ge>>6,G[ee++>>>0]=128|ge&63}else if(ge<=65535){if(ee+2>=Le)break;G[ee++>>>0]=224|ge>>12,G[ee++>>>0]=128|ge>>6&63,G[ee++>>>0]=128|ge&63}else{if(ee+3>=Le)break;G[ee++>>>0]=240|ge>>18,G[ee++>>>0]=128|ge>>12&63,G[ee++>>>0]=128|ge>>6&63,G[ee++>>>0]=128|ge&63}}return G[ee>>>0]=0,ee-Be}function Ve(D,G,ee){return _e(D,qe,G,ee)}var et,ft,qe,Xe,Ne,qt,Ot,$r,qa;function Ka(D){et=D,t.HEAP8=ft=new Int8Array(D),t.HEAP16=Xe=new Int16Array(D),t.HEAP32=qt=new Int32Array(D),t.HEAPU8=qe=new Uint8Array(D),t.HEAPU16=Ne=new Uint16Array(D),t.HEAPU32=Ot=new Uint32Array(D),t.HEAPF32=$r=new Float32Array(D),t.HEAPF64=qa=new Float64Array(D)}var Sm=t.INITIAL_MEMORY||16777216,Tu,Eu=[],Nu=[],it=[],Au=!1;function Ru(){return B}function $u(){if(t.preRun)for(typeof t.preRun=="function"&&(t.preRun=[t.preRun]);t.preRun.length;)Du(t.preRun.shift());Fr(Eu)}function _m(){Au=!0,Fr(Nu)}function Fu(){if(t.postRun)for(typeof t.postRun=="function"&&(t.postRun=[t.postRun]);t.postRun.length;)Mu(t.postRun.shift());Fr(it)}function Du(D){Eu.unshift(D)}function Pu(D){Nu.unshift(D)}function Mu(D){it.unshift(D)}var ut=0,ls=null,pn=null;function Ou(D){ut++,t.monitorRunDependencies&&t.monitorRunDependencies(ut)}function Bu(D){if(ut--,t.monitorRunDependencies&&t.monitorRunDependencies(ut),ut==0&&(ls!==null&&(clearInterval(ls),ls=null),pn)){var G=pn;pn=null,G()}}function mn(D){t.onAbort&&t.onAbort(D),D="Aborted("+D+")",F(D),z=!0,ne=1,D+=". Build with -sASSERTIONS for more info.";var G=new WebAssembly.RuntimeError(D);throw o(G),G}var km="data:application/octet-stream;base64,";function so(D){return D.startsWith(km)}function cs(D){return D.startsWith("file://")}var lt;lt="tfjs-backend-wasm.wasm",so(lt)||(lt=f(lt));function Lu(D){try{if(D==lt&&M)return new Uint8Array(M);if(x)return x(D);throw"both async and sync fetching of the wasm failed"}catch(G){mn(G)}}function Tm(){if(!M&&(c||p)){if(typeof fetch=="function"&&!cs(lt))return fetch(lt,{credentials:"same-origin"}).then(function(D){if(!D.ok)throw"failed to load wasm binary file at '"+lt+"'";return D.arrayBuffer()}).catch(function(){return Lu(lt)});if(g)return new Promise(function(D,G){g(lt,function(ee){D(new Uint8Array(ee))},G)})}return Promise.resolve().then(function(){return Lu(lt)})}function Em(){var D={env:Xa,wasi_snapshot_preview1:Xa};function G(be,ge){var Qe=be.exports;t.asm=Qe,U=t.asm.memory,Ka(U.buffer),Tu=t.asm.__indirect_function_table,Pu(t.asm.__wasm_call_ctors),Bu("wasm-instantiate")}Ou("wasm-instantiate");function ee(be){G(be.instance)}function we(be){return Tm().then(function(ge){return WebAssembly.instantiate(ge,D)}).then(function(ge){return ge}).then(be,function(ge){F("failed to asynchronously prepare wasm: "+ge),mn(ge)})}function Be(){return!M&&typeof WebAssembly.instantiateStreaming=="function"&&!so(lt)&&!cs(lt)&&!m&&typeof fetch=="function"?fetch(lt,{credentials:"same-origin"}).then(function(be){var ge=WebAssembly.instantiateStreaming(be,D);return ge.then(ee,function(Qe){return F("wasm streaming compile failed: "+Qe),F("falling back to ArrayBuffer instantiation"),we(ee)})}):we(ee)}if(t.instantiateWasm)try{var Le=t.instantiateWasm(D,G);return Le}catch(be){F("Module.instantiateWasm callback failed with error: "+be),o(be)}return Be().catch(o),{}}var Ux,dn;function ps(D){this.name="ExitStatus",this.message="Program terminated with exit("+D+")",this.status=D}function Fr(D){for(;D.length>0;)D.shift()(t)}function Nm(){mn("")}function Gu(){return 4294901760}function ao(){return Gu()}function Am(D,G,ee){qe.copyWithin(D>>>0,G>>>0,G+ee>>>0)}function Uu(D){try{return U.grow(D-et.byteLength+65535>>>16),Ka(U.buffer),1}catch{}}function ms(D){var G=qe.length;D=D>>>0;var ee=Gu();if(D>ee)return!1;let we=(Qe,Bt)=>Qe+(Bt-Qe%Bt)%Bt;for(var Be=1;Be<=4;Be*=2){var Le=G*(1+.2/Be);Le=Math.min(Le,D+100663296);var be=Math.min(ee,we(Math.max(D,Le),65536)),ge=Uu(be);if(ge)return!0}return!1}var ct={varargs:void 0,get:function(){ct.varargs+=4;var D=qt[ct.varargs-4>>>2];return D},getStr:function(D){var G=ae(D);return G}};function Wu(D){return 52}function Rm(D,G,ee,we,Be){return 70}var $m=[null,[],[]];function Wx(D,G){var ee=$m[D];G===0||G===10?((D===1?A:F)(Ie(ee,0)),ee.length=0):ee.push(G)}function Vx(D,G,ee,we){for(var Be=0,Le=0;Le<ee;Le++){var be=Ot[G>>>2],ge=Ot[G+4>>>2];G+=8;for(var Qe=0;Qe<ge;Qe++)Wx(D,qe[be+Qe>>>0]);Be+=ge}return Ot[we>>>2]=Be,0}function Vu(D){var G=t["_"+D];return G}function io(D,G){ft.set(D,G>>>0)}function Fm(D,G,ee,we,Be){var Le={string:ht=>{var hn=0;if(ht!=null&&ht!==0){var al=(ht.length<<2)+1;hn=Ja(al),Ve(ht,hn,al)}return hn},array:ht=>{var hn=Ja(ht.length);return io(ht,hn),hn}};function be(ht){return G==="string"?ae(ht):G==="boolean"?!!ht:ht}var ge=Vu(D),Qe=[],Bt=0;if(we)for(var Dr=0;Dr<we.length;Dr++){var sl=Le[ee[Dr]];sl?(Bt===0&&(Bt=rl()),Qe[Dr]=sl(we[Dr])):Qe[Dr]=we[Dr]}var ei=ge.apply(null,Qe);function nh(ht){return Bt!==0&&nl(Bt),be(ht)}return ei=nh(ei),ei}function Dm(D,G,ee,we){ee=ee||[];var Be=ee.every(be=>be==="number"||be==="boolean"),Le=G!=="string";return Le&&Be&&!we?Vu(D):function(){return Fm(D,G,ee,arguments,we)}}var Xa={abort:Nm,emscripten_get_heap_max:ao,emscripten_memcpy_big:Am,emscripten_resize_heap:ms,fd_close:Wu,fd_seek:Rm,fd_write:Vx},Pm=Em(),zu=t.___wasm_call_ctors=function(){return(zu=t.___wasm_call_ctors=t.asm.__wasm_call_ctors).apply(null,arguments)},Hu=t._init=function(){return(Hu=t._init=t.asm.init).apply(null,arguments)},Mm=t._init_with_threads_count=function(){return(Mm=t._init_with_threads_count=t.asm.init_with_threads_count).apply(null,arguments)},qu=t._get_threads_count=function(){return(qu=t._get_threads_count=t.asm.get_threads_count).apply(null,arguments)},Om=t._register_tensor=function(){return(Om=t._register_tensor=t.asm.register_tensor).apply(null,arguments)},ue=t._dispose_data=function(){return(ue=t._dispose_data=t.asm.dispose_data).apply(null,arguments)},ja=t._dispose=function(){return(ja=t._dispose=t.asm.dispose).apply(null,arguments)},Bm=t._Abs=function(){return(Bm=t._Abs=t.asm.Abs).apply(null,arguments)},Ku=t._Acos=function(){return(Ku=t._Acos=t.asm.Acos).apply(null,arguments)},ds=t._Acosh=function(){return(ds=t._Acosh=t.asm.Acosh).apply(null,arguments)},Lm=t._Add=function(){return(Lm=t._Add=t.asm.Add).apply(null,arguments)},Gm=t._AddN=function(){return(Gm=t._AddN=t.asm.AddN).apply(null,arguments)},Um=t._All=function(){return(Um=t._All=t.asm.All).apply(null,arguments)},Wm=t._Any=function(){return(Wm=t._Any=t.asm.Any).apply(null,arguments)},Vm=t._ArgMax=function(){return(Vm=t._ArgMax=t.asm.ArgMax).apply(null,arguments)},Xu=t._ArgMin=function(){return(Xu=t._ArgMin=t.asm.ArgMin).apply(null,arguments)},ju=t._Asin=function(){return(ju=t._Asin=t.asm.Asin).apply(null,arguments)},zm=t._Asinh=function(){return(zm=t._Asinh=t.asm.Asinh).apply(null,arguments)},Hm=t._Atan=function(){return(Hm=t._Atan=t.asm.Atan).apply(null,arguments)},qm=t._Atan2=function(){return(qm=t._Atan2=t.asm.Atan2).apply(null,arguments)},Ya=t._Atanh=function(){return(Ya=t._Atanh=t.asm.Atanh).apply(null,arguments)},Km=t._AvgPool=function(){return(Km=t._AvgPool=t.asm.AvgPool).apply(null,arguments)},Xm=t._AvgPool3D=function(){return(Xm=t._AvgPool3D=t.asm.AvgPool3D).apply(null,arguments)},jm=t._AvgPool3DGrad=function(){return(jm=t._AvgPool3DGrad=t.asm.AvgPool3DGrad).apply(null,arguments)},uo=t._AvgPoolGrad=function(){return(uo=t._AvgPoolGrad=t.asm.AvgPoolGrad).apply(null,arguments)},Ym=t._BatchMatMul=function(){return(Ym=t._BatchMatMul=t.asm.BatchMatMul).apply(null,arguments)},Zm=t._Bincount=function(){return(Zm=t._Bincount=t.asm.Bincount).apply(null,arguments)},Yu=t._BitwiseAnd=function(){return(Yu=t._BitwiseAnd=t.asm.BitwiseAnd).apply(null,arguments)},Qm=t._Ceil=function(){return(Qm=t._Ceil=t.asm.Ceil).apply(null,arguments)},Za=t._ClipByValue=function(){return(Za=t._ClipByValue=t.asm.ClipByValue).apply(null,arguments)},Jm=t._Conv2D=function(){return(Jm=t._Conv2D=t.asm.Conv2D).apply(null,arguments)},ed=t._Conv2DBackpropInput=function(){return(ed=t._Conv2DBackpropInput=t.asm.Conv2DBackpropInput).apply(null,arguments)},td=t._Conv3D=function(){return(td=t._Conv3D=t.asm.Conv3D).apply(null,arguments)},fn=t._Conv3DBackpropFilterV2=function(){return(fn=t._Conv3DBackpropFilterV2=t.asm.Conv3DBackpropFilterV2).apply(null,arguments)},Qa=t._Conv3DBackpropInputV2=function(){return(Qa=t._Conv3DBackpropInputV2=t.asm.Conv3DBackpropInputV2).apply(null,arguments)},rd=t._Cos=function(){return(rd=t._Cos=t.asm.Cos).apply(null,arguments)},nd=t._Cosh=function(){return(nd=t._Cosh=t.asm.Cosh).apply(null,arguments)},od=t._CropAndResize=function(){return(od=t._CropAndResize=t.asm.CropAndResize).apply(null,arguments)},sd=t._Cumprod=function(){return(sd=t._Cumprod=t.asm.Cumprod).apply(null,arguments)},Zu=t._Cumsum=function(){return(Zu=t._Cumsum=t.asm.Cumsum).apply(null,arguments)},Qu=t._DenseBincount=function(){return(Qu=t._DenseBincount=t.asm.DenseBincount).apply(null,arguments)},ad=t._DepthToSpace=function(){return(ad=t._DepthToSpace=t.asm.DepthToSpace).apply(null,arguments)},id=t._DepthwiseConv2dNative=function(){return(id=t._DepthwiseConv2dNative=t.asm.DepthwiseConv2dNative).apply(null,arguments)},Ju=t._Diag=function(){return(Ju=t._Diag=t.asm.Diag).apply(null,arguments)},el=t._Dilation2D=function(){return(el=t._Dilation2D=t.asm.Dilation2D).apply(null,arguments)},ud=t._Dilation2DBackpropFilter=function(){return(ud=t._Dilation2DBackpropFilter=t.asm.Dilation2DBackpropFilter).apply(null,arguments)},ld=t._Dilation2DBackpropInput=function(){return(ld=t._Dilation2DBackpropInput=t.asm.Dilation2DBackpropInput).apply(null,arguments)},cd=t._Elu=function(){return(cd=t._Elu=t.asm.Elu).apply(null,arguments)},pd=t._EluGrad=function(){return(pd=t._EluGrad=t.asm.EluGrad).apply(null,arguments)},tl=t._Equal=function(){return(tl=t._Equal=t.asm.Equal).apply(null,arguments)},zx=t._Erf=function(){return(zx=t._Erf=t.asm.Erf).apply(null,arguments)},md=t._Exp=function(){return(md=t._Exp=t.asm.Exp).apply(null,arguments)},dd=t._Expm1=function(){return(dd=t._Expm1=t.asm.Expm1).apply(null,arguments)},fd=t._FlipLeftRight=function(){return(fd=t._FlipLeftRight=t.asm.FlipLeftRight).apply(null,arguments)},hd=t._Floor=function(){return(hd=t._Floor=t.asm.Floor).apply(null,arguments)},gd=t._FloorDiv=function(){return(gd=t._FloorDiv=t.asm.FloorDiv).apply(null,arguments)},xd=t._FusedBatchNorm=function(){return(xd=t._FusedBatchNorm=t.asm.FusedBatchNorm).apply(null,arguments)},bd=t._FusedConv2D=function(){return(bd=t._FusedConv2D=t.asm.FusedConv2D).apply(null,arguments)},yd=t._FusedDepthwiseConv2D=function(){return(yd=t._FusedDepthwiseConv2D=t.asm.FusedDepthwiseConv2D).apply(null,arguments)},Cd=t._Gather=function(){return(Cd=t._Gather=t.asm.Gather).apply(null,arguments)},wd=t._GatherNd=function(){return(wd=t._GatherNd=t.asm.GatherNd).apply(null,arguments)},vd=t._Greater=function(){return(vd=t._Greater=t.asm.Greater).apply(null,arguments)},Id=t._GreaterEqual=function(){return(Id=t._GreaterEqual=t.asm.GreaterEqual).apply(null,arguments)},Sd=t._IsFinite=function(){return(Sd=t._IsFinite=t.asm.IsFinite).apply(null,arguments)},_d=t._IsInf=function(){return(_d=t._IsInf=t.asm.IsInf).apply(null,arguments)},kd=t._IsNan=function(){return(kd=t._IsNan=t.asm.IsNan).apply(null,arguments)},Td=t._LRN=function(){return(Td=t._LRN=t.asm.LRN).apply(null,arguments)},Ed=t._LRNGrad=function(){return(Ed=t._LRNGrad=t.asm.LRNGrad).apply(null,arguments)},Nd=t._LeakyRelu=function(){return(Nd=t._LeakyRelu=t.asm.LeakyRelu).apply(null,arguments)},Ad=t._Less=function(){return(Ad=t._Less=t.asm.Less).apply(null,arguments)},Rd=t._LessEqual=function(){return(Rd=t._LessEqual=t.asm.LessEqual).apply(null,arguments)},$d=t._LinSpace=function(){return($d=t._LinSpace=t.asm.LinSpace).apply(null,arguments)},Fd=t._Log=function(){return(Fd=t._Log=t.asm.Log).apply(null,arguments)},Dd=t._Log1p=function(){return(Dd=t._Log1p=t.asm.Log1p).apply(null,arguments)},Pd=t._LogicalAnd=function(){return(Pd=t._LogicalAnd=t.asm.LogicalAnd).apply(null,arguments)},Md=t._LogicalNot=function(){return(Md=t._LogicalNot=t.asm.LogicalNot).apply(null,arguments)},Od=t._LogicalOr=function(){return(Od=t._LogicalOr=t.asm.LogicalOr).apply(null,arguments)},Bd=t._LogicalXor=function(){return(Bd=t._LogicalXor=t.asm.LogicalXor).apply(null,arguments)},Ld=t._Max=function(){return(Ld=t._Max=t.asm.Max).apply(null,arguments)},Gd=t._MaxPool=function(){return(Gd=t._MaxPool=t.asm.MaxPool).apply(null,arguments)},Ud=t._MaxPool3D=function(){return(Ud=t._MaxPool3D=t.asm.MaxPool3D).apply(null,arguments)},Wd=t._MaxPool3DGrad=function(){return(Wd=t._MaxPool3DGrad=t.asm.MaxPool3DGrad).apply(null,arguments)},Vd=t._MaxPoolGrad=function(){return(Vd=t._MaxPoolGrad=t.asm.MaxPoolGrad).apply(null,arguments)},zd=t._MaxPoolWithArgmax=function(){return(zd=t._MaxPoolWithArgmax=t.asm.MaxPoolWithArgmax).apply(null,arguments)},Hd=t._Maximum=function(){return(Hd=t._Maximum=t.asm.Maximum).apply(null,arguments)},qd=t._Mean=function(){return(qd=t._Mean=t.asm.Mean).apply(null,arguments)},Kd=t._Min=function(){return(Kd=t._Min=t.asm.Min).apply(null,arguments)},Xd=t._Minimum=function(){return(Xd=t._Minimum=t.asm.Minimum).apply(null,arguments)},jd=t._MirrorPad=function(){return(jd=t._MirrorPad=t.asm.MirrorPad).apply(null,arguments)},Yd=t._Mod=function(){return(Yd=t._Mod=t.asm.Mod).apply(null,arguments)},Zd=t._Multinomial=function(){return(Zd=t._Multinomial=t.asm.Multinomial).apply(null,arguments)},Qd=t._Multiply=function(){return(Qd=t._Multiply=t.asm.Multiply).apply(null,arguments)},Jd=t._Neg=function(){return(Jd=t._Neg=t.asm.Neg).apply(null,arguments)},ef=t._NonMaxSuppressionV3=function(){return(ef=t._NonMaxSuppressionV3=t.asm.NonMaxSuppressionV3).apply(null,arguments)},tf=t._NonMaxSuppressionV4=function(){return(tf=t._NonMaxSuppressionV4=t.asm.NonMaxSuppressionV4).apply(null,arguments)},rf=t._NonMaxSuppressionV5=function(){return(rf=t._NonMaxSuppressionV5=t.asm.NonMaxSuppressionV5).apply(null,arguments)},nf=t._NotEqual=function(){return(nf=t._NotEqual=t.asm.NotEqual).apply(null,arguments)},of=t._OneHot=function(){return(of=t._OneHot=t.asm.OneHot).apply(null,arguments)},sf=t._PadV2=function(){return(sf=t._PadV2=t.asm.PadV2).apply(null,arguments)},af=t._Pow=function(){return(af=t._Pow=t.asm.Pow).apply(null,arguments)},uf=t._Prelu=function(){return(uf=t._Prelu=t.asm.Prelu).apply(null,arguments)},lf=t._Prod=function(){return(lf=t._Prod=t.asm.Prod).apply(null,arguments)},cf=t._RealDiv=function(){return(cf=t._RealDiv=t.asm.RealDiv).apply(null,arguments)},pf=t._Reciprocal=function(){return(pf=t._Reciprocal=t.asm.Reciprocal).apply(null,arguments)},mf=t._Relu=function(){return(mf=t._Relu=t.asm.Relu).apply(null,arguments)},df=t._Relu6=function(){return(df=t._Relu6=t.asm.Relu6).apply(null,arguments)},ff=t._ResizeBilinear=function(){return(ff=t._ResizeBilinear=t.asm.ResizeBilinear).apply(null,arguments)},hf=t._ResizeBilinearGrad=function(){return(hf=t._ResizeBilinearGrad=t.asm.ResizeBilinearGrad).apply(null,arguments)},gf=t._ResizeNearestNeighbor=function(){return(gf=t._ResizeNearestNeighbor=t.asm.ResizeNearestNeighbor).apply(null,arguments)},xf=t._ResizeNearestNeighborGrad=function(){return(xf=t._ResizeNearestNeighborGrad=t.asm.ResizeNearestNeighborGrad).apply(null,arguments)},bf=t._Reverse=function(){return(bf=t._Reverse=t.asm.Reverse).apply(null,arguments)},yf=t._RotateWithOffset=function(){return(yf=t._RotateWithOffset=t.asm.RotateWithOffset).apply(null,arguments)},Cf=t._Round=function(){return(Cf=t._Round=t.asm.Round).apply(null,arguments)},wf=t._Rsqrt=function(){return(wf=t._Rsqrt=t.asm.Rsqrt).apply(null,arguments)},vf=t._ScatterNd=function(){return(vf=t._ScatterNd=t.asm.ScatterNd).apply(null,arguments)},If=t._SearchSorted=function(){return(If=t._SearchSorted=t.asm.SearchSorted).apply(null,arguments)},Sf=t._SelectV2=function(){return(Sf=t._SelectV2=t.asm.SelectV2).apply(null,arguments)},_f=t._Selu=function(){return(_f=t._Selu=t.asm.Selu).apply(null,arguments)},kf=t._Sigmoid=function(){return(kf=t._Sigmoid=t.asm.Sigmoid).apply(null,arguments)},Tf=t._Sign=function(){return(Tf=t._Sign=t.asm.Sign).apply(null,arguments)},Ef=t._Sin=function(){return(Ef=t._Sin=t.asm.Sin).apply(null,arguments)},Nf=t._Sinh=function(){return(Nf=t._Sinh=t.asm.Sinh).apply(null,arguments)},Af=t._Softmax=function(){return(Af=t._Softmax=t.asm.Softmax).apply(null,arguments)},Rf=t._Softplus=function(){return(Rf=t._Softplus=t.asm.Softplus).apply(null,arguments)},$f=t._SparseFillEmptyRows=function(){return($f=t._SparseFillEmptyRows=t.asm.SparseFillEmptyRows).apply(null,arguments)},Ff=t._SparseReshape=function(){return(Ff=t._SparseReshape=t.asm.SparseReshape).apply(null,arguments)},Df=t._SparseSegmentReduction=function(){return(Df=t._SparseSegmentReduction=t.asm.SparseSegmentReduction).apply(null,arguments)},Pf=t._SparseToDense=function(){return(Pf=t._SparseToDense=t.asm.SparseToDense).apply(null,arguments)},Mf=t._Sqrt=function(){return(Mf=t._Sqrt=t.asm.Sqrt).apply(null,arguments)},Of=t._Square=function(){return(Of=t._Square=t.asm.Square).apply(null,arguments)},Bf=t._SquaredDifference=function(){return(Bf=t._SquaredDifference=t.asm.SquaredDifference).apply(null,arguments)},Lf=t._Step=function(){return(Lf=t._Step=t.asm.Step).apply(null,arguments)},Gf=t._StridedSlice=function(){return(Gf=t._StridedSlice=t.asm.StridedSlice).apply(null,arguments)},Uf=t._Sub=function(){return(Uf=t._Sub=t.asm.Sub).apply(null,arguments)},Wf=t._Sum=function(){return(Wf=t._Sum=t.asm.Sum).apply(null,arguments)},Vf=t._Tan=function(){return(Vf=t._Tan=t.asm.Tan).apply(null,arguments)},zf=t._Tanh=function(){return(zf=t._Tanh=t.asm.Tanh).apply(null,arguments)},Hf=t._TensorScatterUpdate=function(){return(Hf=t._TensorScatterUpdate=t.asm.TensorScatterUpdate).apply(null,arguments)},qf=t._Tile=function(){return(qf=t._Tile=t.asm.Tile).apply(null,arguments)},Kf=t._TopK=function(){return(Kf=t._TopK=t.asm.TopK).apply(null,arguments)},Xf=t._Transform=function(){return(Xf=t._Transform=t.asm.Transform).apply(null,arguments)},jf=t._Transpose=function(){return(jf=t._Transpose=t.asm.Transpose).apply(null,arguments)},Yf=t.__FusedMatMul=function(){return(Yf=t.__FusedMatMul=t.asm._FusedMatMul).apply(null,arguments)},Zf=t._malloc=function(){return(Zf=t._malloc=t.asm.malloc).apply(null,arguments)},Qf=t._free=function(){return(Qf=t._free=t.asm.free).apply(null,arguments)},Jf=t.___errno_location=function(){return(Jf=t.___errno_location=t.asm.__errno_location).apply(null,arguments)},rl=t.stackSave=function(){return(rl=t.stackSave=t.asm.stackSave).apply(null,arguments)},nl=t.stackRestore=function(){return(nl=t.stackRestore=t.asm.stackRestore).apply(null,arguments)},Ja=t.stackAlloc=function(){return(Ja=t.stackAlloc=t.asm.stackAlloc).apply(null,arguments)},eh=t.dynCall_iijjiiii=function(){return(eh=t.dynCall_iijjiiii=t.asm.dynCall_iijjiiii).apply(null,arguments)},th=t.dynCall_jiji=function(){return(th=t.dynCall_jiji=t.asm.dynCall_jiji).apply(null,arguments)};t.cwrap=Dm;var fs;pn=function D(){fs||ol(),fs||(pn=D)};function ol(D){if(D=D||u,ut>0||($u(),ut>0))return;function G(){fs||(fs=!0,t.calledRun=!0,!z&&(_m(),n(t),t.onRuntimeInitialized&&t.onRuntimeInitialized(),Fu()))}t.setStatus?(t.setStatus("Running..."),setTimeout(function(){setTimeout(function(){t.setStatus("")},1),G()},1)):G()}if(t.preInit)for(typeof t.preInit=="function"&&(t.preInit=[t.preInit]);t.preInit.length>0;)t.preInit.pop()();ol();var hs;s&&(hs={uncaughtException:process.listeners("uncaughtException").filter(function(D){return!s.uncaughtException.indexOf(D)>-1}),unhandledRejection:process.listeners("unhandledRejection").filter(function(D){return!s.unhandledRejection.indexOf(D)>-1})});var gs;if(typeof e<"u")gs=e;else if(typeof WasmBackendModuleThreadedSimd<"u")gs=WasmBackendModuleThreadedSimd;else throw new Error("Could not find wasm module in post.js");if(hs){var rh=gs._dispose;gs._dispose=function(){rh(),hs.uncaughtException.forEach(function(D){process.removeListener("uncaughtException",D)}),hs.unhandledRejection.forEach(function(D){process.removeListener("unhandledRejection",D)})}}return e.ready})})();typeof wm=="object"&&typeof $x=="object"?$x.exports=Rx:typeof define=="function"&&define.amd?define([],function(){return Rx}):typeof wm=="object"&&(wm.WasmBackendModule=Rx)});var bs="Acos",ys="Acosh";var lo="AddN";var Cs="ArgMax",ws="ArgMin",vs="Asin",Is="Asinh",Ss="Atan",_s="Atanh",ks="Atan2",Mr="AvgPool",Ts="AvgPoolGrad",Es="AvgPool3D",Ns="AvgPool3DGrad",Or="BatchMatMul",xn="BatchToSpaceND",ri="Bincount",As="BitwiseAnd",Jx="BroadcastTo",fl="BroadcastArgs",er="Cast",bn="Ceil",co="ClipByValue",ni="Complex",Rs="ComplexAbs",yn="Concat",Br="Conv2D",hl="Conv2DBackpropFilter",Lr="Conv2DBackpropInput",po="Conv3D",mo="Conv3DBackpropFilterV2",fo="Conv3DBackpropInputV2";var Cn="Cosh",ho="Cumprod",Gr="Cumsum",oi="CropAndResize",gl="DenseBincount",si="DepthToSpace",Ur="DepthwiseConv2dNative",xl="DepthwiseConv2dNativeBackpropFilter",bl="DepthwiseConv2dNativeBackpropInput",yl="Diag",go="Dilation2D",ai="Dilation2DBackpropInput",ii="Dilation2DBackpropFilter";var wn="RealDiv",eb="Einsum";var xo="EluGrad";var vn="Equal";var In="ExpandDims",Sn="Expm1";var $s="Fill",ui="FlipLeftRight",pr="Floor",mr="FloorDiv",bo="FusedBatchNorm",_n="GatherV2",li="GatherNd",kn="Greater",dr="GreaterEqual",tr="Identity",tb="IFFT",Cl="Imag",Fs="IsFinite",Ds="IsInf",Ps="IsNan",Wr="LeakyRelu",Tn="Less",En="LessEqual",ci="LinSpace";var Ms="Log1p",Os="LogicalAnd",Bs="LogicalNot",wl="LogicalOr",rb="LogicalXor",nb="LogSoftmax";var yo="LRNGrad";var fr="Maximum",Vr="MaxPool",Ls="MaxPoolGrad",Gs="MaxPool3D",Us="MaxPool3DGrad",vl="MaxPoolWithArgmax",zr="Mean";var Nn="Minimum",Co="MirrorPad";var pi="Multinomial",hr="Multiply";var Ws="NotEqual",mi="NonMaxSuppressionV3",di="NonMaxSuppressionV4",fi="NonMaxSuppressionV5",Vs="OnesLike",Hr="OneHot",An="Pack",qr="PadV2";var Kr="Prelu",Rn="Prod",ob="RaggedGather",sb="RaggedRange",ab="RaggedTensorToTensor",Il="Range",hi="Real",zs="Reciprocal",$n="Relu",Fn="Reshape",wo="ResizeNearestNeighbor",vo="ResizeNearestNeighborGrad",Io="ResizeBilinear",So="ResizeBilinearGrad",Dn="Relu6",Xr="Reverse",Hs="Round",gr="Rsqrt",gi="ScatterNd",xi="TensorScatterUpdate",bi="SearchSorted",Pn="Select",qs="Selu",jr="Slice";var Mn="Sinh",Ks="Sign",xr="Sigmoid",Xs="Softplus",br="Sqrt";var On="SpaceToBatchND",Bn="SplitV",Yr="Softmax",Sl="SparseFillEmptyRows",yi="SparseReshape",_l="SparseSegmentMean",kl="SparseSegmentSum",Ci="SparseToDense",Ln="SquaredDifference",js="Square",Tl="StaticRegexReplace",wi="StridedSlice",El="StringNGrams",Nl="StringSplit",Al="StringToHashBucketFast";var Ys="Tanh",rr="Tile",vi="TopK",Ii="Transform",nr="Transpose",Rl="Unique",Gn="Unpack",Zs="UnsortedSegmentSum";var Un="ZerosLike",Zr="Step",ib="FromPixels",Si="RotateWithOffset",Wn="_FusedMatMul",Vn="FusedConv2D",zn="FusedDepthwiseConv2D";var _o=class{constructor(e,t){this.backend=e,this.dataMover=t,this.data=new WeakMap,this.dataIdsCount=0}get(e){return this.data.has(e)||this.dataMover.moveData(this.backend,e),this.data.get(e)}set(e,t){this.dataIdsCount++,this.data.set(e,t)}has(e){return this.data.has(e)}delete(e){return this.dataIdsCount--,this.data.delete(e)}numDataIds(){return this.dataIdsCount}},Qr=class{refCount(e){return Et("refCount")}incRef(e){return Et("incRef")}timerAvailable(){return!0}time(e){return Et("time")}read(e){return Et("read")}readSync(e){return Et("readSync")}readToGPU(e,t){return Et("readToGPU")}numDataIds(){return Et("numDataIds")}disposeData(e,t){return Et("disposeData")}write(e,t,n){return Et("write")}move(e,t,n,o,s){return Et("move")}createTensorFromGPUData(e,t,n){return Et("createTensorFromGPUData")}memory(){return Et("memory")}floatPrecision(){return Et("floatPrecision")}epsilon(){return this.floatPrecision()===32?1e-7:1e-4}dispose(){return Et("dispose")}};function Et(r){throw new Error(`'${r}' not yet implemented or not found in the registry. This kernel may not be supported by the tfjs backend you have chosen`)}function ub(r){let e=r.length,t=0;for(;e>0;)t=Math.random()*e|0,e--,$l(r,e,t)}function LA(r,e){if(r.length!==e.length)throw new Error(`Array sizes must match to be shuffled together First array length was ${r.length}Second array length was ${e.length}`);let t=r.length,n=0;for(;t>0;)n=Math.random()*t|0,t--,$l(r,t,n),$l(e,t,n)}function Qs(r,e,t){return Math.max(r,Math.min(e,t))}function GA(r){return r%2===0?r:r+1}function $l(r,e,t){let n=r[e];r[e]=r[t],r[t]=n}function UA(r){let e=0;for(let t=0;t<r.length;t++)e+=r[t];return e}function WA(r,e){let t=Math.random();return e*t+(1-t)*r}function VA(r,e){let t=0;for(let n=0;n<r.length;n++){let o=Number(r[n])-Number(e[n]);t+=o*o}return t}function T(r,e){if(!r)throw new Error(typeof e=="string"?e:e())}function _i(r,e,t=""){T(Js(r,e),()=>t+` Shapes ${r} and ${e} must match`)}function zA(r){T(r!=null,()=>"The input to the tensor constructor must be a non-null value.")}function Ae(r){if(r.length===0)return 1;let e=r[0];for(let t=1;t<r.length;t++)e*=r[t];return e}function HA(r){return r.length===0}function qA(r,e){if(r===e)return!0;if(r==null||e==null||r.length!==e.length)return!1;for(let t=0;t<r.length;t++)if(r[t]!==null&&e[t]!==null&&r[t]!==e[t])return!1;return!0}function Js(r,e){if(r===e)return!0;if(r==null||e==null||r.length!==e.length)return!1;for(let t=0;t<r.length;t++)if(r[t]!==e[t])return!1;return!0}function To(r){return r%1===0}function KA(r){if(Math.tanh!=null)return Math.tanh(r);if(r===1/0)return 1;if(r===-1/0)return-1;{let e=Math.exp(2*r);return(e-1)/(e+1)}}function XA(r){let e=Math.ceil(Math.sqrt(r));return[e,Math.ceil(r/e)]}function jA(r){let e=new Uint32Array(r);for(let t=0;t<r;++t)e[t]=t;return ub(e),e}function Eo(r,e){return e<=r.length?r:r+" ".repeat(e-r.length)}function YA(r,e=o=>0,t,n){return new Promise((o,s)=>{let i=0,u=()=>{if(r()){o();return}i++;let l=e(i);if(t!=null&&i>=t){s();return}n!=null?n(u,l):setTimeout(u,l)};u()})}function ZA(r,e){let t=1,n=-1;for(let s=0;s<r.length;++s)if(r[s]>=0)t*=r[s];else if(r[s]===-1){if(n!==-1)throw Error(`Shapes can only have 1 implicit size. Found -1 at dim ${n} and dim ${s}`);n=s}else if(r[s]<0)throw Error(`Shapes can not be < 0. Found ${r[s]} at dim ${s}`);if(n===-1){if(e>0&&e!==t)throw Error(`Size(${e}) must match the product of shape ${r}`);return r}if(t===0)throw Error(`Cannot infer the missing size in [${r}] when there are 0 elements`);if(e%t!==0)throw Error(`The implicit shape can't be a fractional number. Got ${e} / ${t}`);let o=r.slice();return o[n]=e/t,o}function gt(r,e){let t=e.length;return r=r==null?e.map((n,o)=>o):[].concat(r),T(r.every(n=>n>=-t&&n<t),()=>`All values in axis param must be in range [-${t}, ${t}) but got axis ${r}`),T(r.every(n=>To(n)),()=>`All values in axis param must be integers but got axis ${r}`),r.map(n=>n<0?t+n:n)}function QA(r,e){let t=[],n=[],o=e!=null&&Array.isArray(e)&&e.length===0,s=e==null||o?null:gt(e,r).sort(),i=0;for(let u=0;u<r.length;++u){if(s!=null){if(s[i]===u&&r[u]!==1)throw new Error(`Can't squeeze axis ${u} since its dim '${r[u]}' is not 1`);(s[i]==null||s[i]>u)&&r[u]===1&&(t.push(r[u]),n.push(u)),s[i]<=u&&i++}r[u]!==1&&(t.push(r[u]),n.push(u))}return{newShape:t,keptDims:n}}function JA(r,e){return Fl(r,e)}function Fl(r,e){let t=null;if(r==null||r==="float32")t=new Float32Array(e);else if(r==="int32")t=new Int32Array(e);else if(r==="bool")t=new Uint8Array(e);else if(r==="string")t=new Array(e);else throw new Error(`Unknown data type ${r}`);return t}function uh(r,e){for(let t=0;t<r.length;t++){let n=r[t];if(isNaN(n)||!isFinite(n))throw Error(`A tensor of type ${e} being uploaded contains ${n}.`)}}function lh(r){return r==="bool"||r==="complex64"||r==="float32"||r==="int32"||r==="string"}function eR(r,e){return!(e==="complex64"||e==="float32"&&r!=="complex64"||e==="int32"&&r!=="float32"&&r!=="complex64"||e==="bool"&&r==="bool")}function ea(r){if(r==="float32"||r==="int32")return 4;if(r==="complex64")return 8;if(r==="bool")return 1;throw new Error(`Unknown dtype ${r}`)}function ch(r){if(r==null)return 0;let e=0;return r.forEach(t=>e+=t.length),e}function ta(r){return typeof r=="string"||r instanceof String}function lb(r){return typeof r=="boolean"}function cb(r){return typeof r=="number"}function Hn(r){return Array.isArray(r)?Hn(r[0]):r instanceof Float32Array?"float32":r instanceof Int32Array||r instanceof Uint8Array||r instanceof Uint8ClampedArray?"int32":cb(r)?"float32":ta(r)?"string":lb(r)?"bool":"float32"}function No(r){return!!(r&&r.constructor&&r.call&&r.apply)}function ra(r,e){for(let t=e;t<r;++t)if(r%t===0)return t;return r}function yr(r){let e=r.length;if(e<2)return[];let t=new Array(e-1);t[e-2]=r[e-1];for(let n=e-3;n>=0;--n)t[n]=t[n+1]*r[n+1];return t}function pb(r,e,t,n=!1){let o=new Array;if(e.length===1){let s=e[0]*(n?2:1);for(let i=0;i<s;i++)o[i]=t[r+i]}else{let s=e[0],i=e.slice(1),u=i.reduce((l,a)=>l*a)*(n?2:1);for(let l=0;l<s;l++)o[l]=pb(r+l*u,i,t,n)}return o}function ko(r,e,t=!1){if(r.length===0)return e[0];let n=r.reduce((o,s)=>o*s)*(t?2:1);if(n===0)return[];if(n!==e.length)throw new Error(`[${r}] does not match the input size ${e.length}${t?" for a complex tensor":""}.`);return pb(0,r,e,t)}function tR(r,e){if(Array.isArray(r))return r;if(e==="float32")return r instanceof Float32Array?r:new Float32Array(r);if(e==="int32")return r instanceof Int32Array?r:new Int32Array(r);if(e==="bool"||e==="string")return Uint8Array.from(new Int32Array(r));throw new Error(`Unknown dtype ${e}`)}function ki(r,e){let t=na(r,e);for(let n=0;n<t.length;n++)t[n]=1;return t}function na(r,e){if(e==null||e==="float32"||e==="complex64")return new Float32Array(r);if(e==="int32")return new Int32Array(r);if(e==="bool")return new Uint8Array(r);throw new Error(`Unknown data type ${e}`)}function rR(r,e){let t=r.reduce((n,o)=>n*o,1);if(e==null||e==="float32")return ko(r,new Float32Array(t));if(e==="int32")return ko(r,new Int32Array(t));if(e==="bool")return ko(r,new Uint8Array(t));throw new Error(`Unknown data type ${e}`)}function Gt(r){r.forEach(e=>{T(Number.isInteger(e)&&e>=0,()=>`Tensor must have a shape comprised of positive integers but got shape [${r}].`)})}function nR(r,e,t){if(e===0)return 0;if(e===1)return r[0];let n=r[r.length-1];for(let o=0;o<r.length-1;++o)n+=t[o]*r[o];return n}function oR(r,e,t){if(e===0)return[];if(e===1)return[r];let n=new Array(e);for(let o=0;o<n.length-1;++o)n[o]=Math.floor(r/t[o]),r-=n[o]*t[o];return n[n.length-1]=r,n}function Ao(r){return r&&r.then&&typeof r.then=="function"}var mb="tfjsflags",Ti=class{constructor(e){this.global=e,this.flags={},this.flagRegistry={},this.urlFlags={},this.getQueryParams=aR,this.populateURLFlags()}setPlatform(e,t){this.platform!=null&&(k().getBool("IS_TEST")||k().getBool("PROD")||console.warn(`Platform ${this.platformName} has already been set. Overwriting the platform with ${e}.`)),this.platformName=e,this.platform=t}registerFlag(e,t,n){if(this.flagRegistry[e]={evaluationFn:t,setHook:n},this.urlFlags[e]!=null){let o=this.urlFlags[e];k().getBool("IS_TEST")||k().getBool("PROD")||console.warn(`Setting feature override from URL ${e}: ${o}.`),this.set(e,o)}}async getAsync(e){return e in this.flags?this.flags[e]:(this.flags[e]=await this.evaluateFlag(e),this.flags[e])}get(e){if(e in this.flags)return this.flags[e];let t=this.evaluateFlag(e);if(Ao(t))throw new Error(`Flag ${e} cannot be synchronously evaluated. Please use getAsync() instead.`);return this.flags[e]=t,this.flags[e]}getNumber(e){return this.get(e)}getBool(e){return this.get(e)}getString(e){return this.get(e)}getFlags(){return this.flags}get features(){return this.flags}set(e,t){if(this.flagRegistry[e]==null)throw new Error(`Cannot set flag ${e} as it has not been registered.`);this.flags[e]=t,this.flagRegistry[e].setHook!=null&&this.flagRegistry[e].setHook(t)}evaluateFlag(e){if(this.flagRegistry[e]==null)throw new Error(`Cannot evaluate flag '${e}': no evaluation function found.`);return this.flagRegistry[e].evaluationFn()}setFlags(e){this.flags=Object.assign({},e)}reset(){this.flags={},this.urlFlags={},this.populateURLFlags()}populateURLFlags(){if(typeof this.global>"u"||typeof this.global.location>"u"||typeof this.global.location.search>"u")return;let e=this.getQueryParams(this.global.location.search);mb in e&&e[mb].split(",").forEach(n=>{let[o,s]=n.split(":");this.urlFlags[o]=uR(o,s)})}};function aR(r){let e={};return r.replace(/[?&]([^=?&]+)(?:=([^&]*))?/g,(t,...n)=>(iR(e,n[0],n[1]),n.join("="))),e}function iR(r,e,t){r[decodeURIComponent(e)]=decodeURIComponent(t||"")}function uR(r,e){let t=e.toLowerCase();return t==="true"||t==="false"?t==="true":`${+t}`===t?+t:e}function k(){return ph}var ph=null;function db(r){ph=r}var mh;function dh(){if(mh==null){let r;if(typeof window<"u")r=window;else if(typeof global<"u")r=global;else if(typeof process<"u")r=process;else if(typeof self<"u")r=self;else throw new Error("Could not find a global object");mh=r}return mh}function lR(){let r=dh();return r._tfGlobals==null&&(r._tfGlobals=new Map),r._tfGlobals}function Ei(r,e){let t=lR();if(t.has(r))return t.get(r);{let n=e();return t.set(r,n),t.get(r)}}function Cr(...r){k().getBool("IS_TEST")||k().getBool("PROD")||console.warn(...r)}function cR(...r){k().getBool("IS_TEST")||k().getBool("PROD")||console.log(...r)}var Dl=Ei("kernelRegistry",()=>new Map),fh=Ei("gradRegistry",()=>new Map);function hh(r,e){let t=gb(r,e);return Dl.get(t)}function gh(r){return fh.get(r)}function xh(r){let e=Dl.entries(),t=[];for(;;){let{done:n,value:o}=e.next();if(n)break;let[s,i]=o,[u]=s.split("_");u===r&&t.push(i)}return t}function Pl(r){let{kernelName:e,backendName:t}=r,n=gb(e,t);Dl.has(n)&&Cr(`The kernel '${e}' for backend '${t}' is already registered`),Dl.set(n,r)}function hb(r){let{kernelName:e}=r;fh.has(e)&&k().getBool("DEBUG")&&Cr(`Overriding the gradient for '${e}'`),fh.set(e,r)}function gb(r,e){return`${e}_${r}`}var b={};Jt(b,{arraysEqual:()=>Js,arraysEqualWithNull:()=>qA,assert:()=>T,assertNonNegativeIntegerDimensions:()=>Gt,assertNonNull:()=>zA,assertShapesMatch:()=>_i,bytesFromStringArray:()=>ch,bytesPerElement:()=>ea,checkConversionForErrors:()=>uh,clamp:()=>Qs,computeStrides:()=>yr,convertBackendValuesAndArrayBuffer:()=>tR,createScalarValue:()=>xR,createShuffledIndices:()=>jA,decodeString:()=>ua,distSquared:()=>VA,encodeString:()=>ia,fetch:()=>yR,fingerPrint64:()=>gR,flatten:()=>Kn,getArrayFromDType:()=>Fl,getTypedArrayFromDType:()=>JA,hasEncodingLoss:()=>eR,hexToLong:()=>Ni,indexToLoc:()=>oR,inferDtype:()=>Hn,inferFromImplicitShape:()=>ZA,isBoolean:()=>lb,isFunction:()=>No,isInt:()=>To,isNumber:()=>cb,isPromise:()=>Ao,isScalarShape:()=>HA,isString:()=>ta,isTypedArray:()=>pt,isValidDtype:()=>lh,locToIndex:()=>nR,makeOnesTypedArray:()=>ki,makeZerosNestedTypedArray:()=>rR,makeZerosTypedArray:()=>na,nearestDivisor:()=>ra,nearestLargerEven:()=>GA,now:()=>Po,parseAxisParam:()=>gt,randUniform:()=>WA,repeatedTry:()=>YA,rightPad:()=>Eo,shuffle:()=>ub,shuffleCombo:()=>LA,sizeFromShape:()=>Ae,sizeToSquarishShape:()=>XA,squeezeShape:()=>QA,sum:()=>UA,swap:()=>$l,tanh:()=>KA,toNestedArray:()=>ko,toTypedArray:()=>aa});function Ml(r){return r instanceof Float32Array||r instanceof Int32Array||r instanceof Uint8Array||r instanceof Uint8ClampedArray}var wh=dl(Tb());var Do=wh.default||wh;function Ni(r){return Do.fromString(r,!0,16)}var Nb=Ni("c3a5c85c97cb3127"),Fo=Ni("b492b66fbe98f273"),xt=Ni("9ae16a3b2f90404f");function Ch(r){return r.xor(r.shru(47))}function Ab(r,e,t){let n=r.slice(e,e+t);return Do.fromBytes(Array.from(n),!0,!0)}function De(r,e){return Ab(r,e,8)}function Eb(r,e){return Ab(r,e,4)}function nt(r,e){return e===0?r:r.shru(e).or(r.shl(64-e))}function qn(r,e,t=Ni("9ddfea08eb382d69")){let n=r.xor(e).mul(t);n=n.xor(n.shru(47));let o=e.xor(n).mul(t);return o=o.xor(o.shru(47)),o=o.mul(t),o}function mR(r,e,t,n,o,s){o=o.add(r),s=nt(s.add(o).add(n),21);let i=o;return o=o.add(e),o=o.add(t),s=s.add(nt(o,44)),[o.add(n),s.add(i)]}function Bl(r,e,t,n){return mR(De(r,e),De(r,e+8),De(r,e+16),De(r,e+24),t,n)}function dR(r,e=r.length){if(e>=8){let t=xt.add(e*2),n=De(r,0).add(xt),o=De(r,e-8),s=nt(o,37).mul(t).add(n),i=nt(n,25).add(o).mul(t);return qn(s,i,t)}if(e>=4){let t=xt.add(e*2),n=Eb(r,0);return qn(n.shl(3).add(e),Eb(r,e-4),t)}if(e>0){let t=r[0],n=r[e>>1],o=r[e-1],s=t+(n<<8),i=e+(o<<2);return Ch(xt.mul(s).xor(Nb.mul(i))).mul(xt)}return xt}function fR(r,e=r.length){let t=xt.add(e*2),n=De(r,0).mul(Fo),o=De(r,8),s=De(r,e-8).mul(t),i=De(r,e-16).mul(xt);return qn(nt(n.add(o),43).add(nt(s,30)).add(i),n.add(nt(o.add(xt),18)).add(s),t)}function hR(r,e=r.length){let t=xt.add(e*2),n=De(r,0).mul(xt),o=De(r,8),s=De(r,e-8).mul(t),i=De(r,e-16).mul(xt),u=nt(n.add(o),43).add(nt(s,30)).add(i),l=qn(u,n.add(nt(o.add(xt),18)).add(s),t),a=De(r,16).mul(t),c=De(r,24),p=u.add(De(r,e-32)).mul(t),m=l.add(De(r,e-24)).mul(t);return qn(nt(a.add(c),43).add(nt(p,30)).add(m),a.add(nt(c.add(n),18)).add(p),t)}function gR(r,e=r.length){let t=Do.fromNumber(81,!0);if(e<=32)return e<=16?dR(r,e):fR(r,e);if(e<=64)return hR(r,e);let n=t,o=t.mul(Fo).add(113),s=Ch(o.mul(xt).add(113)).mul(xt),i=[Do.UZERO,Do.UZERO],u=[Do.UZERO,Do.UZERO];n=n.mul(xt).add(De(r,0));let l=0,a=(e-1>>6)*64,c=a+(e-1&63)-63;do n=nt(n.add(o).add(i[0]).add(De(r,l+8)),37).mul(Fo),o=nt(o.add(i[1]).add(De(r,l+48)),42).mul(Fo),n=n.xor(u[1]),o=o.add(i[0]).add(De(r,l+40)),s=nt(s.add(u[0]),33).mul(Fo),i=Bl(r,l,i[1].mul(Fo),n.add(u[0])),u=Bl(r,l+32,s.add(u[1]),o.add(De(r,l+16))),[s,n]=[n,s],l+=64;while(l!==a);let p=Fo.add(s.and(255).shl(1));return l=c,u[0]=u[0].add(e-1&63),i[0]=i[0].add(u[0]),u[0]=u[0].add(i[0]),n=nt(n.add(o).add(i[0]).add(De(r,l+8)),37).mul(p),o=nt(o.add(i[1]).add(De(r,l+48)),42).mul(p),n=n.xor(u[1].mul(9)),o=o.add(i[0].mul(9).add(De(r,l+40))),s=nt(s.add(u[0]),33).mul(p),i=Bl(r,l,i[1].mul(p),n.add(u[0])),u=Bl(r,l+32,s.add(u[1]),o.add(De(r,l+16))),[s,n]=[n,s],qn(qn(i[0],u[0],p).add(Ch(o).mul(Nb)).add(s),qn(i[1],u[1],p).add(n),p)}function xR(r,e){return e==="string"?ia(r):aa([r],e)}function bR(r,e){return r instanceof Float32Array&&e==="float32"||r instanceof Int32Array&&e==="int32"||r instanceof Uint8Array&&e==="bool"}function aa(r,e){if(e==="string")throw new Error("Cannot convert a string[] to a TypedArray");if(Array.isArray(r)&&(r=Kn(r)),k().getBool("DEBUG")&&uh(r,e),bR(r,e))return r;if(e==null||e==="float32"||e==="complex64")return new Float32Array(r);if(e==="int32")return new Int32Array(r);if(e==="bool"){let t=new Uint8Array(r.length);for(let n=0;n<t.length;++n)Math.round(r[n])!==0&&(t[n]=1);return t}else throw new Error(`Unknown data type ${e}`)}function Po(){return k().platform.now()}function yR(r,e){return k().platform.fetch(r,e)}function ia(r,e="utf-8"){return e=e||"utf-8",k().platform.encode(r,e)}function ua(r,e="utf-8"){return e=e||"utf-8",k().platform.decode(r,e)}function pt(r){return k().platform.isTypedArray!=null?k().platform.isTypedArray(r):Ml(r)}function Kn(r,e=[],t=!1){if(e==null&&(e=[]),typeof r=="boolean"||typeof r=="number"||typeof r=="string"||Ao(r)||r==null||pt(r)&&t)e.push(r);else if(Array.isArray(r)||pt(r))for(let n=0;n<r.length;++n)Kn(r[n],e,t);else{let n=-1;for(let o of Object.keys(r))/^([1-9]+[0-9]*|0)$/.test(o)&&(n=Math.max(n,Number(o)));for(let o=0;o<=n;o++)Kn(r[o],e,t)}return e}var Ll=class{constructor(e,t){this.backendTimer=e,this.logger=t,t==null&&(this.logger=new vh)}profileKernel(e,t,n){let o,s=()=>{o=n()},i,u=Po();if(this.backendTimer.timerAvailable())i=this.backendTimer.time(s);else{s();for(let a of o)a.dataSync();i=Promise.resolve({kernelMs:Po()-u})}if(k().getBool("CHECK_COMPUTATION_FOR_ERRORS"))for(let a=0;a<o.length;a++){let c=o[a];c.data().then(p=>{CR(p,c.dtype,e)})}return{kernelName:e,outputs:o,inputs:t,timeMs:i.then(a=>a.kernelMs),extraInfo:i.then(a=>a.getExtraProfileInfo!=null?a.getExtraProfileInfo():"")}}logKernelProfile(e){let{kernelName:t,outputs:n,timeMs:o,inputs:s,extraInfo:i}=e;n.forEach(u=>{Promise.all([u.data(),o,i]).then(l=>{this.logger.logKernelProfile(t,u,l[0],l[1],s,l[2])})})}};function CR(r,e,t){if(e!=="float32")return!1;for(let n=0;n<r.length;n++){let o=r[n];if(isNaN(o)||!isFinite(o))return console.warn(`Found ${o} in the result of '${t}'`),!0}return!1}var vh=class{logKernelProfile(e,t,n,o,s,i){let u=typeof o=="number"?Eo(`${o}ms`,9):o.error,l=Eo(e,25),a=t.rank,c=t.size,p=Eo(t.shape.toString(),14),m="";for(let d in s){let f=s[d];if(f!=null){let h=f.shape||t.shape,g=h.length;m+=`${d}: ${g}D ${g>0?h:""} `}}console.log(`%c${l}	%c${u}	%c${a}D ${p}	%c${c}	%c${m}	%c${i}`,"font-weight:bold","color:red","color:blue","color: orange","color: green","color: steelblue")}};function Rb(r,e,t){let n={},o={};for(let l=0;l<e.length;l++)n[e[l].id]=!0;for(let l=0;l<r.length;l++){let a=r[l],c=a.inputs;for(let p in c){let m=c[p],d=!1;for(let f=0;f<e.length;f++)if(n[m.id]){a.outputs.forEach(h=>n[h.id]=!0),d=!0,o[a.id]=!0;break}if(d)break}}let s={};s[t.id]=!0;let i={};for(let l=r.length-1;l>=0;l--){let a=r[l],c=a.inputs;for(let p=0;p<a.outputs.length;p++)if(s[a.outputs[p].id]){for(let m in c)s[c[m].id]=!0,i[a.id]=!0;break}}let u=[];for(let l=0;l<r.length;l++){let a=r[l];if(o[a.id]&&i[a.id]){let c={};for(let m in a.inputs){let d=a.inputs[m];n[d.id]&&(c[m]=d)}let p=Object.assign({},a);p.inputs=c,p.outputs=a.outputs,u.push(p)}}return u}function $b(r,e,t,n){for(let o=e.length-1;o>=0;o--){let s=e[o],i=[];if(s.outputs.forEach(l=>{let a=r[l.id];a!=null?i.push(a):i.push(null)}),s.gradient==null)throw new Error(`Cannot compute gradient: gradient function not found for ${s.kernelName}.`);let u=s.gradient(i);for(let l in s.inputs){if(!(l in u))throw new Error(`Cannot backprop through input ${l}. Available gradients found: ${Object.keys(u)}.`);let a=t(()=>u[l]());if(a.dtype!=="float32")throw new Error(`Error in gradient for op ${s.kernelName}. The gradient of input ${l} must have 'float32' dtype, but has '${a.dtype}'`);let c=s.inputs[l];if(!Js(a.shape,c.shape))throw new Error(`Error in gradient for op ${s.kernelName}. The gradient of input '${l}' has shape '${a.shape}', which does not match the shape of the input '${c.shape}'`);if(r[c.id]==null)r[c.id]=a;else{let p=r[c.id];r[c.id]=n(p,a),p.dispose()}}}}var Fb=20,Ai=3,Ih=7;function Db(r,e,t,n){let o=yr(e),s=wR(r,e,t,o),i=e.length,u=Gl(r,e,t,o,s),l=["Tensor"];return n&&(l.push(`  dtype: ${t}`),l.push(`  rank: ${i}`),l.push(`  shape: [${e}]`),l.push("  values:")),l.push(u.map(a=>"    "+a).join(`
`)),l.join(`
`)}function wR(r,e,t,n){let o=Ae(e),s=n[n.length-1],i=new Array(s).fill(0),u=e.length,l=t==="complex64"?$i(r):r;if(u>1)for(let a=0;a<o/s;a++){let c=a*s;for(let p=0;p<s;p++)i[p]=Math.max(i[p],Ri(l[c+p],0,t).length)}return i}function Ri(r,e,t){let n;return Array.isArray(r)?n=`${parseFloat(r[0].toFixed(Ih))} + ${parseFloat(r[1].toFixed(Ih))}j`:ta(r)?n=`'${r}'`:t==="bool"?n=Pb(r):n=parseFloat(r.toFixed(Ih)).toString(),Eo(n,e)}function Pb(r){return r===0?"false":"true"}function Gl(r,e,t,n,o,s=!0){let i=t==="complex64"?2:1,u=e[0],l=e.length;if(l===0){if(t==="complex64"){let h=$i(r);return[Ri(h[0],0,t)]}return t==="bool"?[Pb(r[0])]:[r[0].toString()]}if(l===1){if(u>Fb){let g=Ai*i,x=Array.from(r.slice(0,g)),y=Array.from(r.slice((u-Ai)*i,u*i));return t==="complex64"&&(x=$i(x),y=$i(y)),["["+x.map((w,v)=>Ri(w,o[v],t)).join(", ")+", ..., "+y.map((w,v)=>Ri(w,o[u-Ai+v],t)).join(", ")+"]"]}return["["+(t==="complex64"?$i(r):Array.from(r)).map((g,x)=>Ri(g,o[x],t)).join(", ")+"]"]}let a=e.slice(1),c=n.slice(1),p=n[0]*i,m=[];if(u>Fb){for(let h=0;h<Ai;h++){let g=h*p,x=g+p;m.push(...Gl(r.slice(g,x),a,t,c,o,!1))}m.push("...");for(let h=u-Ai;h<u;h++){let g=h*p,x=g+p;m.push(...Gl(r.slice(g,x),a,t,c,o,h===u-1))}}else for(let h=0;h<u;h++){let g=h*p,x=g+p;m.push(...Gl(r.slice(g,x),a,t,c,o,h===u-1))}let d=l===2?",":"";m[0]="["+(u>0?m[0]+d:"");for(let h=1;h<m.length-1;h++)m[h]=" "+m[h]+d;let f=`,
`;for(let h=2;h<l;h++)f+=`
`;return m[m.length-1]=" "+m[m.length-1]+"]"+(s?"":f),m}function $i(r){let e=[];for(let t=0;t<r.length;t+=2)e.push([r[t],r[t+1]]);return e}var wr=class{constructor(e,t,n){if(this.dtype=t,this.shape=e.slice(),this.size=Ae(e),n!=null){let o=n.length;T(o===this.size,()=>`Length of values '${o}' does not match the size inferred by the shape '${this.size}'.`)}if(t==="complex64")throw new Error("complex64 dtype TensorBuffers are not supported. Please create a TensorBuffer for the real and imaginary parts separately and call tf.complex(real, imag).");this.values=n||Fl(t,this.size),this.strides=yr(e)}set(e,...t){t.length===0&&(t=[0]),T(t.length===this.rank,()=>`The number of provided coordinates (${t.length}) must match the rank (${this.rank})`);let n=this.locToIndex(t);this.values[n]=e}get(...e){e.length===0&&(e=[0]);let t=0;for(let o of e){if(o<0||o>=this.shape[t]){let s=`Requested out of range element at ${e}.   Buffer shape=${this.shape}`;throw new Error(s)}t++}let n=e[e.length-1];for(let o=0;o<e.length-1;++o)n+=this.strides[o]*e[o];return this.values[n]}locToIndex(e){if(this.rank===0)return 0;if(this.rank===1)return e[0];let t=e[e.length-1];for(let n=0;n<e.length-1;++n)t+=this.strides[n]*e[n];return t}indexToLoc(e){if(this.rank===0)return[];if(this.rank===1)return[e];let t=new Array(this.shape.length);for(let n=0;n<t.length-1;++n)t[n]=Math.floor(e/this.strides[n]),e-=t[n]*this.strides[n];return t[t.length-1]=e,t}get rank(){return this.shape.length}toTensor(){return sr().makeTensor(this.values,this.shape,this.dtype)}},sr=null,la=null,vR=null;function Mb(r){sr=r}function Ob(r){la=r}function Bb(r){vR=r}var mt=class{constructor(e,t,n,o){this.kept=!1,this.isDisposedInternal=!1,this.shape=e.slice(),this.dtype=t||"float32",this.size=Ae(e),this.strides=yr(e),this.dataId=n,this.id=o,this.rankType=this.rank<5?this.rank.toString():"higher"}get rank(){return this.shape.length}async buffer(){let e=await this.data();return la.buffer(this.shape,this.dtype,e)}bufferSync(){return la.buffer(this.shape,this.dtype,this.dataSync())}async array(){let e=await this.data();return ko(this.shape,e,this.dtype==="complex64")}arraySync(){return ko(this.shape,this.dataSync(),this.dtype==="complex64")}async data(){this.throwIfDisposed();let e=sr().read(this.dataId);if(this.dtype==="string"){let t=await e;try{return t.map(n=>ua(n))}catch{throw new Error("Failed to decode the string bytes into utf-8. To get the original bytes, call tensor.bytes().")}}return e}dataToGPU(e){return this.throwIfDisposed(),sr().readToGPU(this.dataId,e)}dataSync(){this.throwIfDisposed();let e=sr().readSync(this.dataId);if(this.dtype==="string")try{return e.map(t=>ua(t))}catch{throw new Error("Failed to decode the string bytes into utf-8. To get the original bytes, call tensor.bytes().")}return e}async bytes(){this.throwIfDisposed();let e=await sr().read(this.dataId);return this.dtype==="string"?e:new Uint8Array(e.buffer)}dispose(){this.isDisposed||(this.kerasMask&&this.kerasMask.dispose(),sr().disposeTensor(this),this.isDisposedInternal=!0)}get isDisposed(){return this.isDisposedInternal}throwIfDisposed(){if(this.isDisposed)throw new Error("Tensor is disposed.")}print(e=!1){return la.print(this,e)}clone(){return this.throwIfDisposed(),la.clone(this)}toString(e=!1){let t=this.dataSync();return Db(t,this.shape,this.dtype,e)}cast(e){return this.throwIfDisposed(),la.cast(this,e)}variable(e=!0,t,n){return this.throwIfDisposed(),sr().makeVariable(this,e,t,n)}};Object.defineProperty(mt,Symbol.hasInstance,{value:r=>!!r&&r.data!=null&&r.dataSync!=null&&r.throwIfDisposed!=null});function Sh(){return Ei("Tensor",()=>mt)}Sh();var Jr=class extends mt{constructor(e,t,n,o){super(e.shape,e.dtype,e.dataId,o),this.trainable=t,this.name=n}assign(e){if(e.dtype!==this.dtype)throw new Error(`dtype of the new value (${e.dtype}) and previous value (${this.dtype}) must match`);if(!Js(e.shape,this.shape))throw new Error(`shape of the new value (${e.shape}) and previous value (${this.shape}) must match`);sr().disposeTensor(this),this.dataId=e.dataId,sr().incRef(this,null)}dispose(){sr().disposeVariable(this),this.isDisposedInternal=!0}};Object.defineProperty(Jr,Symbol.hasInstance,{value:r=>r instanceof mt&&r.assign!=null&&r.assign instanceof Function});var _h;(function(r){r.R0="R0",r.R1="R1",r.R2="R2",r.R3="R3",r.R4="R4",r.R5="R5",r.R6="R6"})(_h||(_h={}));var kh;(function(r){r.float32="float32",r.int32="int32",r.bool="int32",r.complex64="complex64"})(kh||(kh={}));var Th;(function(r){r.float32="float32",r.int32="int32",r.bool="bool",r.complex64="complex64"})(Th||(Th={}));var Eh;(function(r){r.float32="float32",r.int32="float32",r.bool="float32",r.complex64="complex64"})(Eh||(Eh={}));var Nh;(function(r){r.float32="complex64",r.int32="complex64",r.bool="complex64",r.complex64="complex64"})(Nh||(Nh={}));var IR={float32:Eh,int32:kh,bool:Th,complex64:Nh};function dt(r,e){if(r==="string"||e==="string"){if(r==="string"&&e==="string")return"string";throw new Error(`Can not upcast ${r} with ${e}`)}return IR[r][e]}function Mo(r){return dt(r,"int32")}function Ul(r){return r!=null&&typeof r=="object"&&"texture"in r&&r.texture instanceof WebGLTexture}function Wl(r){return typeof GPUBuffer<"u"&&r!=null&&typeof r=="object"&&"buffer"in r&&r.buffer instanceof GPUBuffer}function Se(r,e){if(r.dtype===e.dtype)return[r,e];let t=dt(r.dtype,e.dtype);return[r.cast(t),e.cast(t)]}function Vl(r){let e=[];return Lb(r,e,new Set),e}function Lb(r,e,t){if(r==null)return;if(r instanceof mt){e.push(r);return}if(!SR(r))return;let n=r;for(let o in n){let s=n[o];t.has(s)||(t.add(s),Lb(s,e,t))}}function SR(r){return Array.isArray(r)||typeof r=="object"}function Ah(r){return r.kernelName!=null}var zl=class{constructor(){this.registeredVariables={},this.nextTapeNodeId=0,this.numBytes=0,this.numTensors=0,this.numStringTensors=0,this.numDataBuffers=0,this.gradientDepth=0,this.kernelDepth=0,this.scopeStack=[],this.numDataMovesStack=[],this.nextScopeId=0,this.tensorInfo=new WeakMap,this.profiling=!1,this.activeProfile={newBytes:0,newTensors:0,peakBytes:0,kernels:[],result:null,get kernelNames(){return Array.from(new Set(this.kernels.map(e=>e.name)))}}}dispose(){for(let e in this.registeredVariables)this.registeredVariables[e].dispose()}},Fi=class r{constructor(e){this.ENV=e,this.registry={},this.registryFactory={},this.pendingBackendInitId=0,this.state=new zl}async ready(){if(this.pendingBackendInit!=null)return this.pendingBackendInit.then(()=>{});if(this.backendInstance!=null)return;let e=this.getSortedBackends();for(let t=0;t<e.length;t++){let n=e[t];if(await this.initializeBackend(n).success){await this.setBackend(n);return}}throw new Error("Could not initialize any backends, all backend initializations failed.")}get backend(){if(this.pendingBackendInit!=null)throw new Error(`Backend '${this.backendName}' has not yet been initialized. Make sure to await tf.ready() or await tf.setBackend() before calling other methods`);if(this.backendInstance==null){let{name:e,asyncInit:t}=this.initializeBackendsAndReturnBest();if(t)throw new Error(`The highest priority backend '${e}' has not yet been initialized. Make sure to await tf.ready() or await tf.setBackend() before calling other methods`);this.setBackend(e)}return this.backendInstance}backendNames(){return Object.keys(this.registryFactory)}findBackend(e){if(!(e in this.registry))if(e in this.registryFactory){let{asyncInit:t}=this.initializeBackend(e);if(t)return null}else return null;return this.registry[e]}findBackendFactory(e){return e in this.registryFactory?this.registryFactory[e].factory:null}registerBackend(e,t,n=1){return e in this.registryFactory?(Cr(`${e} backend was already registered. Reusing existing backend factory.`),!1):(this.registryFactory[e]={factory:t,priority:n},!0)}async setBackend(e){if(this.registryFactory[e]==null)throw new Error(`Backend name '${e}' not found in registry`);if(this.backendName=e,this.registry[e]==null){this.backendInstance=null;let{success:t,asyncInit:n}=this.initializeBackend(e);if(!(n?await t:t))return!1}return this.backendInstance=this.registry[e],this.setupRegisteredKernels(),this.profiler=new Ll(this.backendInstance),!0}setupRegisteredKernels(){xh(this.backendName).forEach(t=>{t.setupFunc!=null&&t.setupFunc(this.backendInstance)})}disposeRegisteredKernels(e){xh(e).forEach(n=>{n.disposeFunc!=null&&n.disposeFunc(this.registry[e])})}initializeBackend(e){let t=this.registryFactory[e];if(t==null)throw new Error(`Cannot initialize backend ${e}, no registration found.`);try{let n=t.factory();if(n&&!(n instanceof Qr)&&typeof n.then=="function"){let o=++this.pendingBackendInitId,s=n.then(i=>o<this.pendingBackendInitId?!1:(this.registry[e]=i,this.pendingBackendInit=null,!0)).catch(i=>(o<this.pendingBackendInitId||(this.pendingBackendInit=null,Cr(`Initialization of backend ${e} failed`),Cr(i.stack||i.message)),!1));return this.pendingBackendInit=s,{success:s,asyncInit:!0}}else return this.registry[e]=n,{success:!0,asyncInit:!1}}catch(n){return Cr(`Initialization of backend ${e} failed`),Cr(n.stack||n.message),{success:!1,asyncInit:!1}}}removeBackend(e){if(!(e in this.registryFactory))throw new Error(`${e} backend not found in registry`);this.backendName===e&&this.pendingBackendInit!=null&&this.pendingBackendInitId++,e in this.registry&&(this.disposeRegisteredKernels(e),this.registry[e].dispose(),delete this.registry[e]),delete this.registryFactory[e],this.backendName===e&&(this.pendingBackendInit=null,this.backendName=null,this.backendInstance=null)}getSortedBackends(){if(Object.keys(this.registryFactory).length===0)throw new Error("No backend found in registry.");return Object.keys(this.registryFactory).sort((e,t)=>this.registryFactory[t].priority-this.registryFactory[e].priority)}initializeBackendsAndReturnBest(){let e=this.getSortedBackends();for(let t=0;t<e.length;t++){let n=e[t],{success:o,asyncInit:s}=this.initializeBackend(n);if(s||o)return{name:n,asyncInit:s}}throw new Error("Could not initialize any backends, all backend initializations failed.")}moveData(e,t){let n=this.state.tensorInfo.get(t),o=n.backend,s=this.readSync(t),i=o.refCount(t);o.disposeData(t,!0),n.backend=e,e.move(t,s,n.shape,n.dtype,i),this.shouldCheckForMemLeaks()&&this.state.numDataMovesStack[this.state.numDataMovesStack.length-1]++}tidy(e,t){let n=null;if(t==null){if(typeof e!="function")throw new Error("Please provide a function to tidy()");t=e}else{if(typeof e!="string"&&!(e instanceof String))throw new Error("When calling with two arguments, the first argument to tidy() must be a string");if(typeof t!="function")throw new Error("When calling with two arguments, the 2nd argument to tidy() must be a function");n=e}let o;return this.scopedRun(()=>this.startScope(n),()=>this.endScope(o),()=>(o=t(),o instanceof Promise&&console.error("Cannot return a Promise inside of tidy."),o))}scopedRun(e,t,n){e();try{let o=n();return t(),o}catch(o){throw t(),o}}nextTensorId(){return r.nextTensorId++}nextVariableId(){return r.nextVariableId++}clone(e){let t=S.runKernel(tr,{x:e}),n={x:e},o=i=>({x:()=>{let u="float32",l={x:i},a={dtype:u};return S.runKernel(er,l,a)}}),s=[];return this.addTapeNode(this.state.activeScope.name,n,[t],o,s,{}),t}runKernel(e,t,n){if(this.backendName==null&&this.backend,!(hh(e,this.backendName)!=null))throw new Error(`Kernel '${e}' not registered for backend '${this.backendName}'`);return this.runKernelFunc({kernelName:e,inputs:t,attrs:n})}shouldCheckForMemLeaks(){return this.ENV.getBool("IS_TEST")}checkKernelForMemLeak(e,t,n){let o=this.backend.numDataIds(),s=0;n.forEach(l=>{s+=l.dtype==="complex64"?3:1});let i=this.state.numDataMovesStack[this.state.numDataMovesStack.length-1],u=o-t-s-i;if(u>0)throw new Error(`Backend '${this.backendName}' has an internal memory leak (${u} data ids) after running '${e}'`)}runKernelFunc(e){let t,n=[],o=this.isTapeOn(),s=this.state.numBytes,i=this.state.numTensors;this.shouldCheckForMemLeaks()&&this.state.numDataMovesStack.push(0);let u;this.backendName==null&&this.backend;let l,a=Ah(e)?e.kernelName:this.state.activeScope!=null?this.state.activeScope.name:"";if(Ah(e)){let{kernelName:f,inputs:h,attrs:g}=e;this.backendName==null&&this.backend;let x=hh(f,this.backendName);T(x!=null,()=>`Cannot find registered kernel '${f}' for backend '${this.backendName}'`),u=()=>{let y=this.backend.numDataIds();l=x.kernelFunc({inputs:h,attrs:g,backend:this.backend});let w=Array.isArray(l)?l:[l];this.shouldCheckForMemLeaks()&&this.checkKernelForMemLeak(f,y,w);let v=w.map(_=>_.rank!=null?_:this.makeTensorFromTensorInfo(_));if(o){let _=this.getTensorsForGradient(f,h,v);n=this.saveTensorsForBackwardMode(_)}return v}}else{let{forwardFunc:f}=e,h=g=>{o&&(n=g.map(x=>this.keep(this.clone(x))))};u=()=>{let g=this.backend.numDataIds();l=this.tidy(()=>f(this.backend,h));let x=Array.isArray(l)?l:[l];return this.shouldCheckForMemLeaks()&&this.checkKernelForMemLeak(a,g,x),x}}let{inputs:c,attrs:p}=e,m=Ah(e)?null:e.backwardsFunc,d;return this.scopedRun(()=>this.state.kernelDepth++,()=>this.state.kernelDepth--,()=>{!this.ENV.getBool("DEBUG")&&!this.state.profiling?t=u():(d=this.profiler.profileKernel(a,c,()=>u()),this.ENV.getBool("DEBUG")&&this.profiler.logKernelProfile(d),t=d.outputs)}),o&&this.addTapeNode(a,c,t,m,n,p),this.state.profiling&&this.state.activeProfile.kernels.push({name:a,bytesAdded:this.state.numBytes-s,totalBytesSnapshot:this.state.numBytes,tensorsAdded:this.state.numTensors-i,totalTensorsSnapshot:this.state.numTensors,inputShapes:Object.keys(c).map(f=>c[f]!=null?c[f].shape:null),outputShapes:t.map(f=>f.shape),kernelTimeMs:d.timeMs,extraInfo:d.extraInfo}),Array.isArray(l)?t:t[0]}saveTensorsForBackwardMode(e){return e.map(n=>this.keep(this.clone(n)))}getTensorsForGradient(e,t,n){let o=gh(e);if(o!=null){let s=o.inputsToSave||[],i=o.outputsToSave||[],u;o.saveAllInputs?(T(Array.isArray(t),()=>"saveAllInputs is true, expected inputs to be an array."),u=Object.keys(t).map(a=>t[a])):u=s.map(a=>t[a]);let l=n.filter((a,c)=>i[c]);return u.concat(l)}return[]}makeTensor(e,t,n,o){if(e==null)throw new Error("Values passed to engine.makeTensor() are null");n=n||"float32",o=o||this.backend;let s=e;n==="string"&&ta(e[0])&&(s=e.map(l=>ia(l)));let i=o.write(s,t,n),u=new mt(t,n,i,this.nextTensorId());if(this.trackTensor(u,o),n==="string"){let l=this.state.tensorInfo.get(i),a=ch(s);this.state.numBytes+=a-l.bytes,l.bytes=a}return u}makeTensorFromDataId(e,t,n,o){n=n||"float32";let s={dataId:e,shape:t,dtype:n};return this.makeTensorFromTensorInfo(s,o)}makeTensorFromTensorInfo(e,t){let{dataId:n,shape:o,dtype:s}=e,i=new mt(o,s,n,this.nextTensorId());return this.trackTensor(i,t),i}makeVariable(e,t=!0,n,o){n=n||this.nextVariableId().toString(),o!=null&&o!==e.dtype&&(e=e.cast(o));let s=new Jr(e,t,n,this.nextTensorId());if(this.state.registeredVariables[s.name]!=null)throw new Error(`Variable with name ${s.name} was already registered`);return this.state.registeredVariables[s.name]=s,this.incRef(s,this.backend),s}trackTensor(e,t){this.state.numTensors++,e.dtype==="string"&&this.state.numStringTensors++;let n=0;e.dtype!=="complex64"&&e.dtype!=="string"&&(n=e.size*ea(e.dtype)),this.state.numBytes+=n,this.state.tensorInfo.has(e.dataId)||(this.state.numDataBuffers++,this.state.tensorInfo.set(e.dataId,{backend:t||this.backend,dtype:e.dtype,shape:e.shape,bytes:n})),e instanceof Jr||this.track(e)}incRef(e,t){this.trackTensor(e,t),this.backend.incRef(e.dataId)}removeDataId(e,t){this.state.tensorInfo.has(e)&&this.state.tensorInfo.get(e).backend===t&&(this.state.tensorInfo.delete(e),this.state.numDataBuffers--)}disposeTensor(e){if(!this.state.tensorInfo.has(e.dataId))return;let t=this.state.tensorInfo.get(e.dataId);if(this.state.numTensors--,e.dtype==="string"&&(this.state.numStringTensors--,this.state.numBytes-=t.bytes),e.dtype!=="complex64"&&e.dtype!=="string"){let n=e.size*ea(e.dtype);this.state.numBytes-=n}t.backend.disposeData(e.dataId)&&this.removeDataId(e.dataId,t.backend)}disposeVariables(){for(let e in this.state.registeredVariables){let t=this.state.registeredVariables[e];this.disposeVariable(t)}}disposeVariable(e){this.disposeTensor(e),this.state.registeredVariables[e.name]!=null&&delete this.state.registeredVariables[e.name]}memory(){let e=this.backend.memory();return e.numTensors=this.state.numTensors,e.numDataBuffers=this.state.numDataBuffers,e.numBytes=this.state.numBytes,this.state.numStringTensors>0&&(e.unreliable=!0,e.reasons==null&&(e.reasons=[]),e.reasons.push("Memory usage by string tensors is approximate (2 bytes per character)")),e}async profile(e){this.state.profiling=!0;let t=this.state.numBytes,n=this.state.numTensors;this.state.activeProfile.kernels=[],this.state.activeProfile.result=await e(),this.state.profiling=!1,this.state.activeProfile.peakBytes=Math.max(...this.state.activeProfile.kernels.map(o=>o.totalBytesSnapshot)),this.state.activeProfile.newBytes=this.state.numBytes-t,this.state.activeProfile.newTensors=this.state.numTensors-n;for(let o of this.state.activeProfile.kernels)o.kernelTimeMs=await o.kernelTimeMs,o.extraInfo=await o.extraInfo;return this.state.activeProfile}isTapeOn(){return this.state.gradientDepth>0&&this.state.kernelDepth===0}addTapeNode(e,t,n,o,s,i){let u={id:this.state.nextTapeNodeId++,kernelName:e,inputs:t,outputs:n,saved:s},l=gh(e);l!=null&&(o=l.gradFunc),o!=null&&(u.gradient=a=>(a=a.map((c,p)=>{if(c==null){let m=n[p],d=na(m.size,m.dtype);return this.makeTensor(d,m.shape,m.dtype)}return c}),o(a.length>1?a:a[0],s,i))),this.state.activeTape.push(u)}keep(e){return e.kept=!0,e}startTape(){this.state.gradientDepth===0&&(this.state.activeTape=[]),this.state.gradientDepth++}endTape(){this.state.gradientDepth--}startScope(e){let t={track:[],name:"unnamed scope",id:this.state.nextScopeId++};e&&(t.name=e),this.state.scopeStack.push(t),this.state.activeScope=t}endScope(e){let t=Vl(e),n=new Set(t.map(s=>s.id));for(let s=0;s<this.state.activeScope.track.length;s++){let i=this.state.activeScope.track[s];!i.kept&&!n.has(i.id)&&i.dispose()}let o=this.state.scopeStack.pop();this.state.activeScope=this.state.scopeStack.length===0?null:this.state.scopeStack[this.state.scopeStack.length-1],t.forEach(s=>{!s.kept&&s.scopeId===o.id&&this.track(s)})}gradients(e,t,n,o=!1){if(T(t.length>0,()=>"gradients() received an empty list of xs."),n!=null&&n.dtype!=="float32")throw new Error(`dy must have 'float32' dtype, but has '${n.dtype}'`);let s=this.scopedRun(()=>this.startTape(),()=>this.endTape(),()=>this.tidy("forward",e));T(s instanceof mt,()=>"The result y returned by f() must be a tensor.");let i=Rb(this.state.activeTape,t,s);if(!o&&i.length===0&&t.length>0)throw new Error("Cannot compute gradient of y=f(x) with respect to x. Make sure that the f you passed encloses all operations that lead from x to y.");return this.tidy("backward",()=>{let u={};u[s.id]=n??_R(s.shape),$b(u,i,a=>this.tidy(a),kR);let l=t.map(a=>u[a.id]);return this.state.gradientDepth===0&&(this.state.activeTape.forEach(a=>{for(let c of a.saved)c.dispose()}),this.state.activeTape=null),{value:s,grads:l}})}customGrad(e){return T(No(e),()=>"The f passed in customGrad(f) must be a function."),(...t)=>{T(t.every(u=>u instanceof mt),()=>"The args passed in customGrad(f)(x1, x2,...) must all be tensors");let n,o={};t.forEach((u,l)=>{o[l]=u});let s=(u,l)=>(n=e(...t,l),T(n.value instanceof mt,()=>"The function f passed in customGrad(f) must return an object where `obj.value` is a tensor"),T(No(n.gradFunc),()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function."),n.value),i=(u,l)=>{let a=n.gradFunc(u,l),c=Array.isArray(a)?a:[a];T(c.length===t.length,()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function that returns the same number of tensors as inputs passed to f(...)."),T(c.every(m=>m instanceof mt),()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function that returns a list of only tensors.");let p={};return c.forEach((m,d)=>{p[d]=()=>m}),p};return this.runKernelFunc({forwardFunc:s,backwardsFunc:i,inputs:o})}}readSync(e){return this.state.tensorInfo.get(e).backend.readSync(e)}read(e){return this.state.tensorInfo.get(e).backend.read(e)}readToGPU(e,t){return this.state.tensorInfo.get(e).backend.readToGPU(e,t)}async time(e){let t=Po(),n=await this.backend.time(e);return n.wallMs=Po()-t,n}track(e){return this.state.activeScope!=null&&(e.scopeId=this.state.activeScope.id,this.state.activeScope.track.push(e)),e}get registeredVariables(){return this.state.registeredVariables}reset(){this.pendingBackendInitId++,this.state.dispose(),this.ENV.reset(),this.state=new zl;for(let e in this.registry)this.disposeRegisteredKernels(e),this.registry[e].dispose(),delete this.registry[e];this.backendName=null,this.backendInstance=null,this.pendingBackendInit=null}};Fi.nextTensorId=0;Fi.nextVariableId=0;function _R(r){let e=ki(Ae(r),"float32");return S.makeTensor(e,r,"float32")}function Rh(){let r=dh();if(r._tfengine==null){let e=new Ti(r);r._tfengine=new Fi(e)}return db(r._tfengine.ENV),Mb(()=>r._tfengine),r._tfengine}var S=Rh();function kR(r,e){let t={a:r,b:e};return S.runKernel("Add",t)}function $h(r,e){let t=r;if(pt(r))return e==="string"?[]:[r.length];if(Ul(r)){let o=r.channels||"RGBA";return[r.height,r.width*o.length]}else if(Wl(r))return[r.buffer.size/(e==null?4:ea(e))];if(!Array.isArray(r))return[];let n=[];for(;Array.isArray(t)||pt(t)&&e!=="string";)n.push(t.length),t=t[0];return Array.isArray(r)&&k().getBool("TENSORLIKE_CHECK_SHAPE_CONSISTENCY")&&Ub(r,n,[]),n}function Ub(r,e,t){if(t=t||[],!Array.isArray(r)&&!pt(r)){T(e.length===0,()=>`Element arr[${t.join("][")}] is a primitive, but should be an array/TypedArray of ${e[0]} elements`);return}T(e.length>0,()=>`Element arr[${t.join("][")}] should be a primitive, but is an array of ${r.length} elements`),T(r.length===e[0],()=>`Element arr[${t.join("][")}] should have ${e[0]} elements, but has ${r.length} elements`);let n=e.slice(1);for(let o=0;o<r.length;++o)Ub(r[o],n,t.concat(o))}function Gb(r,e,t,n){if(r!=="string_or_numeric"){if(r==null)throw new Error("Expected dtype cannot be null.");if(r!=="numeric"&&r!==e||r==="numeric"&&e==="string")throw new Error(`Argument '${t}' passed to '${n}' must be ${r} tensor, but got ${e} tensor`)}}function E(r,e,t,n="numeric"){if(r instanceof Sh())return Gb(n,r.dtype,e,t),r;let o=Hn(r);if(o!=="string"&&["bool","int32","float32"].indexOf(n)>=0&&(o=n),Gb(n,o,e,t),r==null||!pt(r)&&!Array.isArray(r)&&typeof r!="number"&&typeof r!="boolean"&&typeof r!="string"){let l=r==null?"null":r.constructor.name;throw new Error(`Argument '${e}' passed to '${t}' must be a Tensor or TensorLike, but got '${l}'`)}let s=$h(r,o);!pt(r)&&!Array.isArray(r)&&(r=[r]);let u=o!=="string"?aa(r,o):Kn(r,[],!0);return S.makeTensor(u,s,o)}function Di(r,e,t,n="numeric"){if(!Array.isArray(r))throw new Error(`Argument ${e} passed to ${t} must be a \`Tensor[]\` or \`TensorLike[]\``);return r.map((s,i)=>E(s,`${e}[${i}]`,t,n))}var TR="__op";function R(r){let e=Object.keys(r);if(e.length!==1)throw new Error(`Please provide an object with a single key (operation name) mapping to a function. Got an object with ${e.length} keys.`);let t=e[0],n=r[t];t.endsWith("_")&&(t=t.substring(0,t.length-1)),t=t+TR;let o=(...s)=>{S.startScope(t);try{let i=n(...s);return Ao(i)&&console.error("Cannot return a Promise inside of tidy."),S.endScope(i),i}catch(i){throw S.endScope(null),i}};return Object.defineProperty(o,"name",{value:t,configurable:!0}),o}function ER(r,e){let t=E(r,"x","cast");if(!lh(e))throw new Error(`Failed to cast to unknown dtype ${e}`);if(e==="string"&&t.dtype!=="string"||e!=="string"&&t.dtype==="string")throw new Error("Only strings can be casted to strings");let n={x:t},o={dtype:e};return S.runKernel(er,n,o)}var X=R({cast_:ER});function NR(r,e){let t=E(r,"a","mul"),n=E(e,"b","mul");[t,n]=Se(t,n);let o={a:t,b:n};return S.runKernel(hr,o)}var $=R({mul_:NR});function AR(r,e=0){let n={x:E(r,"x","step")},o={alpha:e};return S.runKernel(Zr,n,o)}var Xn=R({step_:AR});var Hl={kernelName:"Abs",inputsToSave:["x"],gradFunc:(r,e)=>{let[t]=e;return{x:()=>$(r,Xn(X(t,"float32"),-1))}}};function RR(r,e){let t=E(r,"a","floorDiv"),n=E(e,"b","floorDiv");[t,n]=Se(t,n);let o={a:t,b:n};return S.runKernel(mr,o)}var Wb=R({floorDiv_:RR});function $R(r,e){let t=E(r,"a","div"),n=E(e,"b","div");if([t,n]=Se(t,n),t.dtype==="int32"&&n.dtype==="int32")return Wb(t,n);let o={a:t,b:n},s={};return S.runKernel(wn,o,s)}var te=R({div_:$R});function FR(r){let t={x:E(r,"x","neg")};return S.runKernel("Neg",t)}var He=R({neg_:FR});function ql(r,e,t,n){if(n==null)n=Hn(r);else if(n==="complex64")throw new Error("Cannot construct a complex64 tensor directly. Please use tf.complex(real, imag).");if(Wl(r)||Ul(r)){if(n!=="float32"&&n!=="int32")throw new Error(`Creating tensor from GPU data only supports 'float32'|'int32' dtype, while the dtype is ${n}.`);return S.backend.createTensorFromGPUData(r,e||t,n)}if(!pt(r)&&!Array.isArray(r)&&typeof r!="number"&&typeof r!="boolean"&&typeof r!="string")throw new Error("values passed to tensor(values) must be a number/boolean/string or an array of numbers/booleans/strings, or a TypedArray");if(e!=null){Gt(e);let o=Ae(e),s=Ae(t);T(o===s,()=>`Based on the provided shape, [${e}], the tensor should have ${o} values but has ${s}`);for(let i=0;i<t.length;++i){let u=t[i],l=i===t.length-1?u!==Ae(e.slice(i)):!0;T(t[i]===e[i]||!l,()=>`Error creating a new Tensor. Inferred shape (${t}) does not match the provided shape (${e}). `)}}return!pt(r)&&!Array.isArray(r)&&(r=[r]),e=e||t,r=n!=="string"?aa(r,n):Kn(r,[],!0),S.makeTensor(r,e,n)}function de(r,e){if((pt(r)&&e!=="string"||Array.isArray(r))&&e!=="complex64")throw new Error("Error creating a new Scalar: value must be a primitive (number|boolean|string)");if(e==="string"&&pt(r)&&!(r instanceof Uint8Array))throw new Error("When making a scalar from encoded string, the value must be `Uint8Array`.");return ql(r,[],[],e)}function DR(r){let t={x:E(r,"x","sqrt","float32")};return S.runKernel(br,t)}var Je=R({sqrt_:DR});function PR(r){let e=E(r,"x","square"),t={};return S.runKernel("Square",{x:e},t)}var xe=R({square_:PR});function MR(r,e){let t=E(r,"a","sub"),n=E(e,"b","sub");[t,n]=Se(t,n);let o={a:t,b:n};return S.runKernel("Sub",o)}var ke=R({sub_:MR});var Vb={kernelName:bs,inputsToSave:["x"],gradFunc:(r,e)=>{let[t]=e;return{x:()=>{let n=xe(X(t,"float32")),o=Je(ke(de(1),n));return He(te(r,o))}}}};var zb={kernelName:ys,inputsToSave:["x"],gradFunc:(r,e)=>{let[t]=e;return{x:()=>{let n=Je(ke(xe(X(t,"float32")),1));return te(r,n)}}}};var bt={};Jt(bt,{assertAndGetBroadcastShape:()=>pe,getBroadcastDims:()=>Hb,getReductionAxes:()=>Te});function Hb(r,e){let t=r.length,n=[];for(let o=0;o<t;o++){let s=t-1-o,i=r[s]||1;(e[e.length-1-o]||1)>1&&i===1&&n.unshift(s)}return n}function Te(r,e){let t=[];for(let n=0;n<e.length;n++){let o=r[r.length-n-1],s=e.length-n-1,i=e[s];(o==null||o===1&&i>1)&&t.unshift(s)}return t}function pe(r,e){let t=Math.max(r.length,e.length),n=new Array(t);for(let o=0;o<t;o++){let s=r[r.length-o-1];s==null&&(s=1);let i=e[e.length-o-1];if(i==null&&(i=1),s===1)n[t-o-1]=i;else if(i===1)n[t-o-1]=s;else if(s!==i){let u=`Operands could not be broadcast together with shapes ${r} and ${e}.`;throw Error(u)}else n[t-o-1]=s}return n}function OR(r,e){let n={x:E(r,"x","reshape","string_or_numeric")},o={shape:e};return S.runKernel(Fn,n,o)}var O=R({reshape_:OR});function BR(r,e=null,t=!1){let n=E(r,"x","sum");n.dtype==="bool"&&(n=X(n,"int32"));let o={x:n},s={axis:e,keepDims:t};return S.runKernel("Sum",o,s)}var fe=R({sum_:BR});var qb={kernelName:"Add",inputsToSave:["a","b"],gradFunc:(r,e)=>{let[t,n]=e,o=pe(t.shape,n.shape);return{a:()=>{let u=r,l=Te(t.shape,o);return l.length>0&&(u=fe(u,l)),O(u,t.shape)},b:()=>{let u=r,l=Te(n.shape,o);return l.length>0&&(u=fe(u,l)),O(u,n.shape)}}}};var Kb={kernelName:lo,saveAllInputs:!0,gradFunc:(r,e)=>{let t={};return e.forEach((n,o)=>{t[o]=()=>r.clone()}),t}};function LR(r){let t={x:E(r,"x","zerosLike")};return S.runKernel(Un,t)}var re=R({zerosLike_:LR});var Xb={kernelName:Cs,inputsToSave:["x"],gradFunc:(r,e)=>{let[t]=e;return{x:()=>re(t)}}};var jb={kernelName:ws,inputsToSave:["x"],gradFunc:(r,e)=>{let[t]=e;return{x:()=>re(t)}}};var Yb={kernelName:vs,inputsToSave:["x"],gradFunc:(r,e)=>{let[t]=e;return{x:()=>te(r,Je(ke(de(1),xe(X(t,"float32")))))}}};function GR(r,e){let t=E(r,"a","add"),n=E(e,"b","add");[t,n]=Se(t,n);let o={a:t,b:n};return S.runKernel("Add",o)}var Q=R({add_:GR});var Zb={kernelName:Is,inputsToSave:["x"],gradFunc:(r,e)=>{let[t]=e;return{x:()=>{let n=Je(Q(de(1),xe(X(t,"float32"))));return te(r,n)}}}};var Qb={kernelName:ks,inputsToSave:["a","b"],gradFunc:(r,e)=>{let[t,n]=e,o=pe(t.shape,n.shape);return{a:()=>{let u=Q(xe(t),xe(n)),l=$(r,te(n,u)),a=Te(t.shape,o);return a.length>0&&(l=fe(l,a)),O(l,t.shape)},b:()=>{let u=Q(xe(t),xe(n)),l=He($(r,te(t,u))),a=Te(n.shape,o);return a.length>0&&(l=fe(l,a)),O(l,n.shape)}}}};var Jb={kernelName:Ss,inputsToSave:["x"],gradFunc:(r,e)=>{let[t]=e;return{x:()=>te(r,Q(xe(X(t,"float32")),1))}}};var ey={kernelName:_s,inputsToSave:["x"],gradFunc:(r,e)=>{let[t]=e;return{x:()=>te(r,ke(de(1),xe(X(t,"float32"))))}}};function UR(r,e,t,n,o="NHWC",s){let i=r[3],u=[...e,i],l=ry(o);return Lo(r,u,t,s,n,null,null,l)}function WR(r,e,t,n,o,s,i="channelsLast"){let[u,l]=Pi(e),a;if(i==="channelsLast")a=[u,l,r[3],r[3]];else if(i==="channelsFirst")a=[u,l,r[1],r[1]];else throw new Error(`Unknown dataFormat ${i}`);return Lo(r,a,t,n,o,s,!1,i)}function VR(r,e,t,n,o,s,i="NDHWC"){let[u,l,a]=Fh(e),c,p;if(i==="NDHWC")p="channelsLast",c=[u,l,a,r[4],r[4]];else if(i==="NCDHW")p="channelsFirst",c=[u,l,a,r[1],r[1]];else throw new Error(`Unknown dataFormat ${i}`);return ty(r,c,t,n,o,!1,p,s)}function Lo(r,e,t,n,o,s,i=!1,u="channelsLast"){let[l,a,c,p]=[-1,-1,-1,-1];if(u==="channelsLast")[l,a,c,p]=r;else if(u==="channelsFirst")[l,p,a,c]=r;else throw new Error(`Unknown dataFormat ${u}`);let[m,d,,f]=e,[h,g]=Pi(t),[x,y]=Pi(n),w=ma(m,x),v=ma(d,y),{padInfo:_,outHeight:A,outWidth:F}=qR(o,a,c,h,g,w,v,s,u),P=i?f*p:f,M;return u==="channelsFirst"?M=[l,P,A,F]:u==="channelsLast"&&(M=[l,A,F,P]),{batchSize:l,dataFormat:u,inHeight:a,inWidth:c,inChannels:p,outHeight:A,outWidth:F,outChannels:P,padInfo:_,strideHeight:h,strideWidth:g,filterHeight:m,filterWidth:d,effectiveFilterHeight:w,effectiveFilterWidth:v,dilationHeight:x,dilationWidth:y,inShape:r,outShape:M,filterShape:e}}function ty(r,e,t,n,o,s=!1,i="channelsLast",u){let[l,a,c,p,m]=[-1,-1,-1,-1,-1];if(i==="channelsLast")[l,a,c,p,m]=r;else if(i==="channelsFirst")[l,m,a,c,p]=r;else throw new Error(`Unknown dataFormat ${i}`);let[d,f,h,,g]=e,[x,y,w]=Fh(t),[v,_,A]=Fh(n),F=ma(d,v),P=ma(f,_),M=ma(h,A),{padInfo:B,outDepth:U,outHeight:z,outWidth:ne}=KR(o,a,c,p,x,y,w,F,P,M,u),ie=s?g*m:g,me;return i==="channelsFirst"?me=[l,ie,U,z,ne]:i==="channelsLast"&&(me=[l,U,z,ne,ie]),{batchSize:l,dataFormat:i,inDepth:a,inHeight:c,inWidth:p,inChannels:m,outDepth:U,outHeight:z,outWidth:ne,outChannels:ie,padInfo:B,strideDepth:x,strideHeight:y,strideWidth:w,filterDepth:d,filterHeight:f,filterWidth:h,effectiveFilterDepth:F,effectiveFilterHeight:P,effectiveFilterWidth:M,dilationDepth:v,dilationHeight:_,dilationWidth:A,inShape:r,outShape:me,filterShape:e}}function zR(r,e,t,n,o){n==null&&(n=Dh(r,e,t));let s=r[0],i=r[1],u=Mi((s-e+2*n)/t+1,o),l=Mi((i-e+2*n)/t+1,o);return[u,l]}function HR(r,e,t,n,o,s){o==null&&(o=Dh(r,e[0],n[0]));let i=[0,0,0,t];for(let u=0;u<3;u++)r[u]+2*o>=e[u]&&(i[u]=Mi((r[u]-e[u]+2*o)/n[u]+1,s));return i}function Dh(r,e,t,n=1){let o=ma(e,n);return Math.floor((r[0]*(t-1)-t+o)/2)}function Pi(r){return typeof r=="number"?[r,r,r]:r.length===2?[r[0],r[1],1]:r}function Fh(r){return typeof r=="number"?[r,r,r]:r}function ma(r,e){return e<=1?r:r+(r-1)*(e-1)}function qR(r,e,t,n,o,s,i,u,l){let a,c,p;if(typeof r=="number"){a={top:r,bottom:r,left:r,right:r,type:r===0?"VALID":"NUMBER"};let d=zR([e,t],s,n,r,u);c=d[0],p=d[1]}else if(r==="same"){c=Math.ceil(e/n),p=Math.ceil(t/o);let m=Math.max(0,(c-1)*n+s-e),d=Math.max(0,(p-1)*o+i-t),f=Math.floor(m/2),h=m-f,g=Math.floor(d/2),x=d-g;a={top:f,bottom:h,left:g,right:x,type:"SAME"}}else if(r==="valid")a={top:0,bottom:0,left:0,right:0,type:"VALID"},c=Math.ceil((e-s+1)/n),p=Math.ceil((t-i+1)/o);else if(typeof r=="object"){let m=l==="channelsLast"?r[1][0]:r[2][0],d=l==="channelsLast"?r[1][1]:r[2][1],f=l==="channelsLast"?r[2][0]:r[3][0],h=l==="channelsLast"?r[2][1]:r[3][1];a={top:m,bottom:d,left:f,right:h,type:m===0&&d===0&&f===0&&h===0?"VALID":"EXPLICIT"},c=Mi((e-s+m+d)/n+1,u),p=Mi((t-i+f+h)/o+1,u)}else throw Error(`Unknown padding parameter: ${r}`);return{padInfo:a,outHeight:c,outWidth:p}}function KR(r,e,t,n,o,s,i,u,l,a,c){let p,m,d,f;if(r==="valid"&&(r=0),typeof r=="number"){p={top:r,bottom:r,left:r,right:r,front:r,back:r,type:r===0?"VALID":"NUMBER"};let g=HR([e,t,n,1],[u,l,a],1,[o,s,i],r,c);m=g[0],d=g[1],f=g[2]}else if(r==="same"){m=Math.ceil(e/o),d=Math.ceil(t/s),f=Math.ceil(n/i);let h=(m-1)*o+u-e,g=(d-1)*s+l-t,x=(f-1)*i+a-n,y=Math.floor(h/2),w=h-y,v=Math.floor(g/2),_=g-v,A=Math.floor(x/2),F=x-A;p={top:v,bottom:_,left:A,right:F,front:y,back:w,type:"SAME"}}else throw Error(`Unknown padding parameter: ${r}`);return{padInfo:p,outDepth:m,outHeight:d,outWidth:f}}function Mi(r,e){if(!e)return Math.trunc(r);switch(e){case"round":return Math.round(r);case"ceil":return Math.ceil(r);case"floor":return Math.floor(r);default:throw new Error(`Unknown roundingMode ${e}`)}}function Ut(r){let[e,t,n]=Pi(r);return e===1&&t===1&&n===1}function Wt(r,e){return Ut(r)||Ut(e)}function Kl(r){return Pi(r).every(e=>e>0)}function ry(r){if(r==="NHWC")return"channelsLast";if(r==="NCHW")return"channelsFirst";throw new Error(`Unknown dataFormat ${r}`)}function Ge(r,e,t){if(t!=null){if(typeof e=="string")throw Error(`Error in ${r}: pad must be an integer when using dimRoundingMode ${t} but got pad ${e}.`);if(typeof e=="number")T(To(e),()=>`Error in ${r}: pad must be an integer when using dimRoundingMode ${t} but got pad ${e}.`);else if(typeof e=="object")e.forEach(n=>{n.forEach(o=>{T(To(o),()=>`Error in ${r}: pad must be an integer when using dimRoundingMode ${t} but got pad ${o}.`)})});else throw Error(`Error in ${r}: Unknown padding parameter: ${e}`)}}function XR(r,e,t,n,o,s){let i=E(r,"dy","avgPool3dGrad"),u=E(e,"input","avgPool3dGrad"),l=i,a=u,c=!1;u.rank===4&&(c=!0,l=O(i,[1,i.shape[0],i.shape[1],i.shape[2],i.shape[3]]),a=O(u,[1,u.shape[0],u.shape[1],u.shape[2],u.shape[3]])),T(l.rank===5,()=>`Error in avgPool3dGrad: dy must be rank 5 but got rank ${l.rank}.`),T(a.rank===5,()=>`Error in avgPool3dGrad: input must be rank 5 but got rank ${a.rank}.`),Ge("avgPool3dGrad",o,s);let p={dy:l,input:a},m={filterSize:t,strides:n,pad:o,dimRoundingMode:s},d=S.runKernel(Ns,p,m);return c?O(d,[d.shape[1],d.shape[2],d.shape[3],d.shape[4]]):d}var ny=R({avgPool3dGrad_:XR});var oy={kernelName:Es,inputsToSave:["x"],gradFunc:(r,e,t)=>{let[n]=e,{filterSize:o,strides:s,pad:i,dimRoundingMode:u}=t;return{x:()=>ny(r,n,o,s,i,u)}}};function jR(r,e,t,n,o){let s=E(r,"dy","avgPoolGrad"),i=E(e,"input","avgPoolGrad");T(i.rank===s.rank,()=>`Rank of input (${i.rank}) does not match rank of dy (${s.rank})`);let u=i,l=s,a=!1;i.rank===3&&(a=!0,u=O(i,[1,i.shape[0],i.shape[1],i.shape[2]]),l=O(s,[1,s.shape[0],s.shape[1],s.shape[2]])),T(l.rank===4,()=>`Error in avgPoolGrad: dy must be rank 4 but got rank ${l.rank}.`),T(u.rank===4,()=>`Error in avgPoolGrad: input must be rank 4 but got rank ${u.rank}.`);let c={dy:l,input:u},p={filterSize:t,strides:n,pad:o},m=S.runKernel(Ts,c,p);return a?O(m,[m.shape[1],m.shape[2],m.shape[3]]):m}var sy=R({avgPoolGrad_:jR});var ay={kernelName:Mr,inputsToSave:["x"],gradFunc:(r,e,t)=>{let[n]=e,{filterSize:o,strides:s,pad:i}=t;return{x:()=>sy(r,n,o,s,i)}}};function YR(r,e,t=!1,n=!1){let o=E(r,"a","matMul"),s=E(e,"b","matMul");[o,s]=Se(o,s);let i={a:o,b:s},u={transposeA:t,transposeB:n};return S.runKernel(Or,i,u)}var je=R({matMul_:YR});var iy={kernelName:Or,inputsToSave:["a","b"],gradFunc:(r,e,t)=>{let[n,o]=e,{transposeA:s,transposeB:i}=t;return!s&&!i?{a:()=>je(r,o,!1,!0),b:()=>je(n,r,!0,!1)}:!s&&i?{a:()=>je(r,o,!1,!1),b:()=>je(r,n,!0,!1)}:s&&!i?{a:()=>je(o,r,!1,!0),b:()=>je(n,r,!1,!1)}:{a:()=>je(o,r,!0,!0),b:()=>je(r,n,!0,!0)}}};function ZR(r,e,t){let n=E(r,"x","spaceToBatchND");T(n.rank>=1+e.length,()=>`input rank ${n.rank} should be > than [blockShape] ${e.length}`),T(t.length===e.length,()=>`paddings.shape[0] ${t.length} must be equal to [blockShape] ${e.length}`),T(n.shape.reduce((i,u,l)=>l>0&&l<=e.length?i&&(u+t[l-1][0]+t[l-1][1])%e[l-1]===0:i,!0),()=>`input spatial dimensions ${n.shape.slice(1)} with paddings ${t.toString()} must be divisible by blockShapes ${e.toString()}`);let o={x:n},s={blockShape:e,paddings:t};return S.runKernel(On,o,s)}var uy=R({spaceToBatchND_:ZR});var ly={kernelName:xn,gradFunc:(r,e,t)=>{let{blockShape:n,crops:o}=t;return{x:()=>uy(r,n,o)}}};var cy={kernelName:Jx,gradFunc:(r,e,t)=>{let n=t,o=n.inputShape,s=n.shape,i=Array.from(s);for(let l=o.length-1;l>=0;l--)if(o[l]===s[l])i[l]=1;else if(o[l]!==1)throw new Error(`broadcastTo(): [${o}] cannot be broadcast to [${s}].`);let u=[];for(let l=0;l<i.length;l++)i[l]>1&&u.push(l);return{x:()=>fe(r,u,!0)}}};var py={kernelName:er,gradFunc:r=>({x:()=>r.clone()})};var my={kernelName:bn,gradFunc:r=>({x:()=>re(r)})};function QR(r,e){let t=E(r,"a","greaterEqual","string_or_numeric"),n=E(e,"b","greaterEqual","string_or_numeric");[t,n]=Se(t,n),pe(t.shape,n.shape);let o={a:t,b:n};return S.runKernel(dr,o)}var da=R({greaterEqual_:QR});function JR(r,e){let t=E(r,"a","lessEqual","string_or_numeric"),n=E(e,"b","lessEqual","string_or_numeric");[t,n]=Se(t,n),pe(t.shape,n.shape);let o={a:t,b:n};return S.runKernel(En,o)}var fa=R({lessEqual_:JR});function e$(r,e){let t=E(r,"a","logicalAnd","bool"),n=E(e,"b","logicalAnd","bool");pe(t.shape,n.shape);let o={a:t,b:n};return S.runKernel(Os,o)}var Xl=R({logicalAnd_:e$});function t$(r){let t={x:E(r,"x","clone","string_or_numeric")};return S.runKernel(tr,t)}var ha=R({clone_:t$});function r$(r,e){let t=E(r,"broadcastTo","x"),n=t.shape;if(Gt(e),e.length<t.rank)throw new Error(`broadcastTo(): shape.length=${e.length} < input.rank=${t.rank}.`);if(e.length>t.rank){let a=t.shape.slice();for(;a.length<e.length;)a.unshift(1);t=O(t,a)}let o=t.shape,s=Array.from(e);for(let a=e.length-1;a>=0;a--)if(o[a]===e[a])s[a]=1;else if(t.shape[a]!==1)throw new Error(`broadcastTo(): [${n}] cannot be broadcast to [${e}].`);if(s.map((a,c)=>a>1?c:-1).filter(a=>a>=0).length===0)return ha(t);let u={x:t},l={reps:s};return S.runKernel(rr,u,l)}var Go=R({broadcastTo_:r$});function n$(r,e,t){let n=E(e,"a","where"),o=E(t,"b","where"),s=E(r,"condition","where","bool"),i=pe(pe(s.shape,n.shape),o.shape),u=Go(s,i),l=Go(n,i),a=Go(o,i),c={condition:u,t:l,e:a};return S.runKernel(Pn,c)}var Vt=R({where_:n$});var dy={kernelName:co,inputsToSave:["x"],gradFunc:(r,e,t)=>{let[n]=e,{clipValueMin:o,clipValueMax:s}=t;return{x:()=>Vt(Xl(da(n,o),fa(n,s)),r,re(r))}}};var fy={kernelName:Rs,inputsToSave:["x"],gradFunc:Hl.gradFunc};function o$(r,e,t=0){let o={x:E(r,"x","split")},s={numOrSizeSplits:e,axis:t};return S.runKernel(Bn,o,s)}var hy=R({split_:o$});var gy={kernelName:yn,saveAllInputs:!0,gradFunc:(r,e,t)=>{let n=e.map(l=>l.shape),{axis:o}=t,s=gt(o,e[0].shape)[0],i=n.map(l=>l[s]);return hy(r,i,s).map(l=>()=>l)}};function s$(r,e,t,n,o,s="NHWC",i){let u=r;r.rank===3&&(u=O(r,[1,r.shape[0],r.shape[1],r.shape[2]]));let l=e;l.rank===3&&(l=O(e,[1,e.shape[0],e.shape[1],e.shape[2]])),T(u.rank===4,()=>`Error in conv2dDerFilter: input must be rank 4, but got shape ${u.shape}.`),T(l.rank===4,()=>`Error in conv2dDerFilter: dy must be rank 4, but got shape ${l.shape}.`),T(t.length===4,()=>`Error in conv2dDerFilter: filterShape must be length 4, but got ${t}.`);let a=s==="NHWC"?u.shape[3]:u.shape[1],c=s==="NHWC"?l.shape[3]:l.shape[1];T(a===t[2],()=>`Error in conv2dDerFilter: depth of input ${a}) must match input depth in filter (${t[2]}.`),T(c===t[3],()=>`Error in conv2dDerFilter: depth of dy (${c}) must match output depth for filter (${t[3]}).`),Ge("conv2dDerFilter",o,i);let p={x:u,dy:l},m={strides:n,pad:o,dataFormat:s,dimRoundingMode:i,filterShape:t};return S.runKernel(hl,p,m)}var ga=R({conv2DBackpropFilter_:s$});function a$(r,e,t,n,o,s="NHWC",i){T(r.length===e.rank,()=>`Length of inShape (${r.length}) and rank of dy (${e.rank}) must match`);let u=r,l=e,a=!1;e.rank===3&&(a=!0,l=O(e,[1,e.shape[0],e.shape[1],e.shape[2]]),u=[1,r[0],r[1],r[2]]),T(u.length===4,()=>`Error in conv2dDerInput: inShape must be length 4, but got length ${u.length}.`),T(l.rank===4,()=>`Error in conv2dDerInput: dy must be rank 4, but got rank ${l.rank}`),T(t.rank===4,()=>`Error in conv2dDerInput: filter must be rank 4, but got rank ${t.rank}`);let c=s==="NHWC"?u[3]:u[1],p=s==="NHWC"?l.shape[3]:l.shape[1];T(c===t.shape[2],()=>`Error in conv2dDerInput: depth of input (${c}) must match input depth for filter ${t.shape[2]}.`),T(p===t.shape[3],()=>`Error in conv2dDerInput: depth of output (${p}) must match output depth for filter ${t.shape[3]}.`),Ge("conv2dDerInput",o,i);let m={dy:l,filter:t},d={strides:n,pad:o,dataFormat:s,dimRoundingMode:i,inputShape:u},f=S.runKernel(Lr,m,d);return a?O(f,[f.shape[1],f.shape[2],f.shape[3]]):f}var jl=R({conv2DBackpropInput_:a$});var xy={kernelName:Br,inputsToSave:["x","filter"],gradFunc:(r,e,t)=>{let[n,o]=e,{dilations:s,strides:i,pad:u,dataFormat:l}=t;return T(Ut(s),()=>`Error in gradient of conv2D: dilation rates greater than 1 are not yet supported in gradients. Got dilations '${s}'`),{x:()=>jl(n.shape,r,o,i,u,l),filter:()=>ga(n,r,o.shape,i,u,l)}}};function i$(r,e,t,n,o="NHWC",s=[1,1],i){let u=E(r,"x","conv2d","float32"),l=E(e,"filter","conv2d","float32"),a=u,c=!1;u.rank===3&&(c=!0,a=O(u,[1,u.shape[0],u.shape[1],u.shape[2]])),T(a.rank===4,()=>`Error in conv2d: input must be rank 4, but got rank ${a.rank}.`),T(l.rank===4,()=>`Error in conv2d: filter must be rank 4, but got rank ${l.rank}.`),Ge("conv2d",n,i);let p=o==="NHWC"?a.shape[3]:a.shape[1];T(p===l.shape[2],()=>`Error in conv2d: depth of input (${p}) must match input depth for filter ${l.shape[2]}.`),T(Wt(t,s),()=>`Error in conv2D: Either strides or dilations must be 1. Got strides ${t} and dilations '${s}'`),T(Kl(s),()=>"Error in conv2D: Dilated rates should be larger than 0."),T(Kl(t),()=>"Error in conv2D: Strides should be larger than 0.");let m={x:a,filter:l},d={strides:t,pad:n,dataFormat:o,dilations:s,dimRoundingMode:i},f=S.runKernel(Br,m,d);return c?O(f,[f.shape[1],f.shape[2],f.shape[3]]):f}var Yl=R({conv2d_:i$});var by={kernelName:Lr,inputsToSave:["dy","filter"],gradFunc:(r,e,t)=>{let[n,o]=e,{strides:s,pad:i,dataFormat:u,dimRoundingMode:l}=t;return{dy:()=>Yl(r,o,s,i,u,1,l),filter:()=>ga(r,n,o.shape,s,i,u,l)}}};function u$(r,e,t,n,o){let s=r;r.rank===4&&(s=O(r,[1,r.shape[0],r.shape[1],r.shape[2],r.shape[3]]));let i=e;i.rank===4&&(i=O(e,[1,e.shape[0],e.shape[1],e.shape[2],e.shape[3]])),T(s.rank===5,()=>`Error in conv3dDerFilter: input must be rank 5, but got shape ${s.shape}.`),T(i.rank===5,()=>`Error in conv3dDerFilter: dy must be rank 5, but got shape ${i.shape}.`),T(t.length===5,()=>`Error in conv3dDerFilter: filterShape must be length 5, but got ${t}.`),T(s.shape[4]===t[3],()=>`Error in conv3dDerFilter: depth of input ${s.shape[4]}) must match input depth in filter (${t[3]}.`),T(i.shape[4]===t[4],()=>`Error in conv3dDerFilter: depth of dy (${i.shape[4]}) must match output depth for filter (${t[4]}).`);let u={x:s,dy:i},l={strides:n,pad:o,filterShape:t};return S.runKernel(mo,u,l)}var yy=R({conv3DBackpropFilter_:u$});function l$(r,e,t,n,o){T(r.length===e.rank,()=>`Length of inShape (${r.length}) and rank of dy (${e.rank}) must match`);let s=r,i=e,u=!1;e.rank===4&&(u=!0,i=O(e,[1,e.shape[0],e.shape[1],e.shape[2],e.shape[3]]),s=[1,r[0],r[1],r[2],r[3]]);let l=s[4],a=i.shape[4];T(s.length===5,()=>`Error in conv3dDerInput: inShape must be length 5, but got length ${s.length}.`),T(i.rank===5,()=>`Error in conv3dDerInput: dy must be rank 5, but got rank ${i.rank}`),T(t.rank===5,()=>`Error in conv3dDerInput: filter must be rank 5, but got rank ${t.rank}`),T(l===t.shape[3],()=>`Error in conv3dDerInput: depth of input (${l}) must match input depth for filter ${t.shape[3]}.`),T(a===t.shape[4],()=>`Error in conv3dDerInput: depth of output (${a}) must match output depth for filter ${t.shape[4]}.`);let c={dy:i,filter:t},p={pad:o,strides:n,inputShape:s},m=S.runKernel(fo,c,p);return u?O(m,[m.shape[1],m.shape[2],m.shape[3],m.shape[4]]):m}var Cy=R({conv3DBackpropInput_:l$});var wy={kernelName:po,inputsToSave:["x","filter"],gradFunc:(r,e,t)=>{let{dilations:n,strides:o,pad:s}=t;T(Ut(n),()=>`Error in gradient of conv3D: dilation rates greater than 1 are not yet supported in gradients. Got dilations '${n}'`);let[i,u]=e;return{x:()=>Cy(i.shape,r,u,o,s),filter:()=>yy(i,r,u.shape,o,s)}}};function c$(r){let t={x:E(r,"x","sin","float32")};return S.runKernel("Sin",t)}var vy=R({sin_:c$});var Iy={kernelName:"Cos",inputsToSave:["x"],gradFunc:(r,e)=>{let[t]=e;return{x:()=>$(He(vy(X(t,"float32"))),r)}}};function p$(r){let t={x:E(r,"x","sinh")};return S.runKernel(Mn,t)}var Sy=R({sinh_:p$});var _y={kernelName:Cn,inputsToSave:["x"],gradFunc:(r,e)=>{let[t]=e;return{x:()=>$(Sy(X(t,"float32")),r)}}};function Ph(r,e){for(let t=0;t<r.length;++t)if(r[r.length-t-1]!==e-1-t)return!1;return!0}function ky(r,e,t){let n=r.length+e.length,o=[],s=0,i=0;for(let u=0;u<n;u++)t.indexOf(u)===-1?o.push(r[s++]):o.push(e[i++]);return o}function Mh(r,e){let t=[],n=r.length;for(let s=0;s<n;s++)e.indexOf(s)===-1&&t.push(r[s]);let o=e.map(s=>r[s]);return[t,o]}function Zl(r,e){let t=e.map(n=>1);return ky(r,t,e)}function m$(r,e,t){T(Ph(e,t),()=>`${r} supports only inner-most axes for now. Got axes ${e} and rank-${t} input.`)}function Oh(r,e){if(Ph(r,e))return null;let t=[];for(let n=0;n<e;++n)r.indexOf(n)===-1&&t.push(n);return r.forEach(n=>t.push(n)),t}function Li(r){return r.map((e,t)=>[t,e]).sort((e,t)=>e[1]-t[1]).map(e=>e[0])}function d$(r,e){let t=[];for(let n=e-r;n<e;++n)t.push(n);return t}function f$(r,e=0,t=!1,n=!1){let s={x:E(r,"x","cumsum")},i={axis:e,exclusive:t,reverse:n};return S.runKernel(Gr,s,i)}var Ey=R({cumsum_:f$});function Ny(r){k().getBool("DEPRECATION_WARNINGS_ENABLED")&&console.warn(r+" You can disable deprecation warnings with tf.disableDeprecationWarnings().")}Bb(Ny);function ir(){return S}function ye(r,e){return S.tidy(r,e)}function tt(r){Vl(r).forEach(t=>t.dispose())}function Ay(r){return S.keep(r)}function xa(r){return S.setBackend(r)}function Ry(){return S.ready()}function Ql(r,e,t=1){return S.registerBackend(r,e,t)}function h$(r,e){let t=E(r,"real","complex"),n=E(e,"imag","complex");_i(t.shape,n.shape,`real and imag shapes, ${t.shape} and ${n.shape}, must match in call to tf.complex().`);let o={real:t,imag:n};return S.runKernel(ni,o)}var ba=R({complex_:h$});function g$(r){let t={input:E(r,"input","imag")};return S.runKernel(Cl,t)}var $y=R({imag_:g$});function x$(r){let t={input:E(r,"input","real")};return S.runKernel(hi,t)}var Fy=R({real_:x$});function b$(r,e,t){let n=E(r,"x","transpose");if(e==null&&(e=n.shape.map((i,u)=>u).reverse()),T(n.rank===e.length,()=>`Error in transpose: rank of input ${n.rank} must match length of perm ${e}.`),e.forEach(i=>{T(i>=0&&i<n.rank,()=>`All entries in 'perm' must be between 0 and ${n.rank-1} but got ${e}`)}),n.rank<=1)return n.clone();let o={x:n},s={perm:e};return n.dtype==="complex64"?ye(()=>{let i=Fy(n),u=$y(n);return i=S.runKernel(nr,{x:i},s),u=S.runKernel(nr,{x:u},s),t&&(u=He(u)),ba(i,u)}):S.runKernel(nr,o,s)}var vr=R({transpose_:b$});var Dy={kernelName:Gr,inputsToSave:["x"],gradFunc:(r,e,t)=>{let[n]=e,{axis:o,exclusive:s,reverse:i}=t;return{x:()=>{let u=Oh([o],n.rank),l=Ey(r,o,s,!i);return u!=null&&(l=vr(l,u)),l}}}};function y$(r,e,t,n,o,s=[1,1],i){let u=r;r.rank===3&&(u=O(r,[1,r.shape[0],r.shape[1],r.shape[2]]));let l=e;l.rank===3&&(l=O(e,[1,e.shape[0],e.shape[1],e.shape[2]]));let a={x:u,dy:l},c={strides:n,pad:o,dimRoundingMode:i,dilations:s,filterShape:t};return S.runKernel(xl,a,c)}var Jl=R({depthwiseConv2dNativeBackpropFilter_:y$});function C$(r,e,t,n,o,s=[1,1],i){let u=e,l=!1;e.rank===3&&(l=!0,u=O(e,[1,e.shape[0],e.shape[1],e.shape[2]]));let a={dy:u,filter:t},c={strides:n,pad:o,dimRoundingMode:i,dilations:s,inputShape:r},p=S.runKernel(bl,a,c);return l?O(p,[p.shape[1],p.shape[2],p.shape[3]]):p}var ec=R({depthwiseConv2dNativeBackpropInput_:C$});var Py={kernelName:Ur,inputsToSave:["x","filter"],gradFunc:(r,e,t)=>{let{dilations:n,strides:o,pad:s,dimRoundingMode:i}=t,u=n??[1,1];T(Ut(u),()=>`Error in gradient of depthwiseConv2dNative: dilation rates greater than 1 are not yet supported. Got dilations '${u}'`);let[l,a]=e;return T(l.rank===4,()=>`Error in gradient of depthwiseConv2dNative: input must be rank 4, but got rank ${l.rank}.`),T(a.rank===4,()=>`Error in gradient of depthwiseConv2dNative: filter must be rank 4, but got rank ${a.rank}.`),T(l.shape[3]===a.shape[2],()=>`Error in gradient of depthwiseConv2d: number of input channels (${l.shape[3]}) must match the inChannels dimension in filter ${a.shape[2]}.`),T(Wt(o,u),()=>`Error in gradient of depthwiseConv2d: Either strides or dilations must be  1. Got strides ${o} and dilations '${u}'.`),Ge("depthwiseConv2d",s,i),{x:()=>ec(l.shape,r,a,o,s,u,i),filter:()=>Jl(l,r,a.shape,o,s,u,i)}}};var My={kernelName:go,inputsToSave:["x","filter"],gradFunc:(r,e,t)=>{let[n,o]=e,s={x:n,filter:o,dy:r},i={x:n,filter:o,dy:r};return{x:()=>S.runKernel(ai,s,t),filter:()=>S.runKernel(ii,i,t)}}};var Oy={kernelName:"Elu",outputsToSave:[!0],gradFunc:(r,e)=>{let[t]=e,n={dy:r,y:t};return{x:()=>S.runKernel(xo,n)}}};function w$(r){let t={x:E(r,"x","exp")};return S.runKernel("Exp",t)}var jn=R({exp_:w$});var By={kernelName:"Erf",inputsToSave:["x"],gradFunc:(r,e)=>{let[t]=e,n=$(jn(He(xe(t))),2/Math.sqrt(Math.PI));return{x:()=>$(r,n)}}};var Ly={kernelName:"Exp",outputsToSave:[!0],gradFunc:(r,e)=>{let[t]=e;return{x:()=>$(r,t)}}};var Gy={kernelName:In,inputsToSave:["input"],gradFunc:(r,e)=>{let[t]=e;return{input:()=>O(r,t.shape)}}};var Uy={kernelName:Sn,inputsToSave:["x"],gradFunc:(r,e)=>{let[t]=e;return{x:()=>$(r,jn(t))}}};var Wy={kernelName:pr,gradFunc:r=>({x:()=>re(r)})};var Vy={kernelName:mr,inputsToSave:["a","b"],gradFunc:(r,e)=>{let[t,n]=e,o=pe(t.shape,n.shape);return{a:()=>{let u=te(r,X(n,"float32")),l=Te(t.shape,o);return l.length>0?O(fe(u,l),t.shape):u},b:()=>{let u=$(r,X(t,"float32")),l=Te(n.shape,o);l.length>0&&(u=O(fe(u,l),n.shape));let a=xe(n);return He(te(u,X(a,"float32")))}}}};function v$(r){let t={x:E(r,"x","rsqrt","float32")};return S.runKernel(gr,t)}var zy=R({rsqrt_:v$});function I$(r,e){let t=E(r,"x","tile","string_or_numeric");T(t.rank===e.length,()=>`Error in transpose: rank of input ${t.rank} must match length of reps ${e}.`);let n={x:t},o={reps:e};return S.runKernel(rr,n,o)}var Hy=R({tile_:I$});var qy={kernelName:bo,inputsToSave:["x","mean","variance","scale"],gradFunc:(r,e,t)=>{let{varianceEpsilon:n}=t,[o,s,i,u]=e,l=u??de(1),a=Te(s.shape,o.shape),c=[];if(s.rank===1){for(let v=0;v<o.shape.length-1;++v)c.push(o.shape[v]);c.push(1)}let p=ke(o,s),m=$(r,l),d=zy(Q(i,de(n))),f=$($($(d,d),d),de(-.5));return{x:()=>s.rank===1?O($($(r,Hy(O(d,[1,1,1,s.shape[0]]),c)),l),o.shape):O($($(r,d),l),o.shape),mean:()=>{let v=$($(d,de(-1)),m);return s.rank===1&&(v=fe(v,a)),O(v,s.shape)},variance:()=>{let v=$($(f,p),m);return s.rank===1&&(v=fe(v,a)),O(v,s.shape)},scale:()=>{let v=$(p,d),_=$(r,v);return s.rank===1&&(_=fe(_,a)),O(_,s.shape)},offset:()=>{let v=r;return s.rank===1&&(v=fe(v,a)),O(v,s.shape)}}}};function S$(r,e=0){let t=Di(r,"tensors","stack","string_or_numeric");T(t.length>=1,()=>"Pass at least one tensor to tf.stack"),t.length>0&&T(e<=t[0].rank,()=>"Axis must be <= rank of the tensor");let n=t,o={axis:e};return S.runKernel(An,n,o)}var rc=R({stack_:S$});function _$(r,e,t){let n=E(r,"x","unsortedSegmentSum"),o=E(e,"segmentIds","unsortedSegmentSum","int32");T(To(t),()=>"numSegments must be of dtype int");let s={x:n,segmentIds:o},i={numSegments:t};return S.runKernel(Zs,s,i)}var Ky=R({unsortedSegmentSum_:_$});var Yy={kernelName:_n,inputsToSave:["x","indices"],gradFunc:(r,e,t)=>{let[n,o]=e,{axis:s,batchDims:i}=t,u=gt(s,n.shape)[0],l=(a,c,p)=>()=>{let m=a.shape,d=c.size,f=m.slice(0,u),h=f.length,g=m.slice(s,m.length).slice(1),x=g.length,y=Xy(0,h),w=Xy(h+1,h+1+x),v=jy([f,[d],g]),_=O(p,v),A=O(c,[d]),F=jy([[h],y,w]),P=vr(_,F),M=Ky(P,A,a.shape[u]),B=Li(F);return M=vr(M,B),M};if(i===1){let a=n.shape[0],c=n.split(a,0);return{x:()=>rc(c.map((d,f)=>l(d,o.slice(f,1),r.slice(f,1))())).reshape(n.shape),indices:()=>o}}else return{x:l(n,o,r),indices:()=>o}}};function Xy(r,e){let t=[];for(let n=r;n<e;++n)t.push(n);return t}function jy(r){let e=[];for(let t=0;t<r.length;++t)for(let n=0;n<r[t].length;++n)e.push(r[t][n]);return e}var Zy={kernelName:dr,inputsToSave:["a","b"],gradFunc:(r,e)=>{let[t,n]=e;return{a:()=>re(t),b:()=>re(n)}}};var Qy={kernelName:tr,gradFunc:r=>({x:()=>X(r,"float32")})};var Jy={kernelName:Fs,gradFunc:r=>({x:()=>re(r)})};var eC={kernelName:Ds,gradFunc:r=>({x:()=>re(r)})};var tC={kernelName:Ps,gradFunc:r=>({x:()=>re(r)})};function k$(r,e){let t=E(r,"a","greater","string_or_numeric"),n=E(e,"b","greater","string_or_numeric");[t,n]=Se(t,n),pe(t.shape,n.shape);let o={a:t,b:n};return S.runKernel(kn,o)}var Ir=R({greater_:k$});var rC={kernelName:Wr,inputsToSave:["x"],gradFunc:(r,e,t)=>{let[n]=e,{alpha:o}=t,s=Ir(n,0);return{x:()=>Vt(s,r,$(r,o))}}};var nC={kernelName:Ms,inputsToSave:["x"],gradFunc:(r,e)=>{let[t]=e;return{x:()=>te(r,Q(t,1))}}};var oC={kernelName:"Log",inputsToSave:["x"],gradFunc:(r,e)=>{let[t]=e;return{x:()=>te(r,X(t,"float32"))}}};var sC={kernelName:nb,inputsToSave:[],outputsToSave:[!0],gradFunc:(r,e,t)=>{let[n]=e,{axis:o}=t;return{logits:()=>{let i=jn(n);return ke(r,$(fe(r,o,!0),i))}}}};function T$(r,e,t,n=5,o=1,s=1,i=.5){let u={x:r,y:e,dy:t},l={depthRadius:n,bias:o,alpha:s,beta:i};return S.runKernel(yo,u,l)}var aC=R({localResponseNormalizationBackprop_:T$});var iC={kernelName:"LRN",inputsToSave:["x"],outputsToSave:[!0],gradFunc:(r,e,t)=>{let[n,o]=e,{depthRadius:s,bias:i,alpha:u,beta:l}=t;return{x:()=>aC(n,o,r,s,i,u,l)}}};function E$(r,e){let t=E(r,"a","equal","string_or_numeric"),n=E(e,"b","equal","string_or_numeric");[t,n]=Se(t,n),pe(t.shape,n.shape);let o={a:t,b:n};return S.runKernel(vn,o)}var uC=R({equal_:E$});function nc(r,e,t,n){return e.rank<t.rank&&(e=O(e,Zl(e.shape,n))),r.rank<t.rank&&(r=O(r,Zl(r.shape,n))),{x:()=>$(r,X(uC(t,e),r.dtype))}}var Bh={kernelName:"Max",inputsToSave:["x"],outputsToSave:[!0],gradFunc:(r,e,t)=>{let n=t,{reductionIndices:o}=n,s=e[0],i=e[1],u=gt(o,s.shape),l=nc(r,i,s,u);return{x:()=>l.x()}}};function N$(r,e){let t=E(r,"a","less","string_or_numeric"),n=E(e,"b","less","string_or_numeric");[t,n]=Se(t,n),pe(t.shape,n.shape);let o={a:t,b:n};return S.runKernel(Tn,o)}var lC=R({less_:N$});var cC={kernelName:fr,inputsToSave:["a","b"],gradFunc:(r,e)=>{let[t,n]=e;return{a:()=>$(r,X(da(t,n),"float32")),b:()=>$(r,X(lC(t,n),"float32"))}}};function A$(r,e,t,n,o,s,i){let u=E(r,"dy","maxPool3dGrad"),l=E(e,"input","maxPool3dGrad"),a=E(t,"output","maxPool3dGrad"),c=u,p=l,m=a,d=!1;l.rank===4&&(d=!0,c=O(u,[1,u.shape[0],u.shape[1],u.shape[2],u.shape[3]]),p=O(l,[1,l.shape[0],l.shape[1],l.shape[2],l.shape[3]]),m=O(a,[1,a.shape[0],a.shape[1],a.shape[2],a.shape[3]])),T(c.rank===5,()=>`Error in maxPool3dGrad: dy must be rank 5 but got rank ${c.rank}.`),T(p.rank===5,()=>`Error in maxPool3dGrad: input must be rank 5 but got rank ${p.rank}.`),T(m.rank===5,()=>`Error in maxPool3dGrad: output must be rank 5 but got rank ${m.rank}.`),Ge("maxPool3dGrad",s,i);let f={dy:c,input:p,output:m},h={filterSize:n,strides:o,pad:s,dimRoundingMode:i},g=S.runKernel(Us,f,h);return d?O(g,[g.shape[1],g.shape[2],g.shape[3],g.shape[4]]):g}var pC=R({maxPool3dGrad_:A$});var mC={kernelName:Gs,inputsToSave:["x"],outputsToSave:[!0],gradFunc:(r,e,t)=>{let[n,o]=e,{filterSize:s,strides:i,pad:u,dimRoundingMode:l}=t;return{x:()=>pC(r,n,o,s,i,u,l)}}};function R$(r,e,t,n,o,s,i){let u=E(r,"dy","maxPoolGrad"),l=E(e,"input","maxPoolGrad"),a=E(t,"output","maxPoolGrad");T(l.rank===u.rank,()=>`Rank of input (${l.rank}) does not match rank of dy (${u.rank})`),T(u.rank===4,()=>`Error in maxPoolGrad: dy must be rank 4 but got rank ${u.rank}.`),T(l.rank===4,()=>`Error in maxPoolGrad: input must be rank 4 but got rank ${l.rank}.`),Ge("maxPoolGrad",s,i);let c={dy:u,input:l,output:a},p={filterSize:n,strides:o,pad:s,dimRoundingMode:i};return S.runKernel(Ls,c,p)}var dC=R({maxPoolGrad_:R$});var fC={kernelName:Vr,inputsToSave:["x"],outputsToSave:[!0],gradFunc:(r,e,t)=>{let[n,o]=e,{filterSize:s,strides:i,pad:u}=t;return{x:()=>dC(r,n,o,s,i,u)}}};function tn(r,e="float32"){if(Gt(r),e==="complex64"){let n=tn(r,"float32"),o=tn(r,"float32");return ba(n,o)}let t=na(Ae(r),e);return S.makeTensor(t,r,e)}function Vo(r,e="float32"){if(Gt(r),e==="complex64"){let n=Vo(r,"float32"),o=tn(r,"float32");return ba(n,o)}let t=ki(Ae(r),e);return S.makeTensor(t,r,e)}var hC={kernelName:zr,inputsToSave:["x"],gradFunc:(r,e,t)=>{let[n]=e,{axis:o}=t,s=gt(o,n.shape),u=Mh(n.shape,s)[1],l=Ae(u);return{x:()=>{let c=n.shape.slice();s.forEach(d=>{c[d]=1});let p=O(r,c);return te($(p,Vo(n.shape,"float32")),l)}}}};var gC={kernelName:"Min",inputsToSave:["x"],outputsToSave:[!0],gradFunc:(r,e,t)=>{let n=t,{axis:o}=n,[s,i]=e,u=gt(o,s.shape),l=nc(r,i,s,u);return{x:()=>l.x()}}};var xC={kernelName:Nn,inputsToSave:["a","b"],gradFunc:(r,e)=>{let[t,n]=e;return{a:()=>$(r,X(fa(t,n),"float32")),b:()=>$(r,X(Ir(t,n),"float32"))}}};function $$(r,e,t){let n=E(r,"x","slice","string_or_numeric");if(n.rank===0)throw new Error("Slicing scalar is not possible");let o={x:n},s={begin:e,size:t};return S.runKernel(jr,o,s)}var rn=R({slice_:$$});var bC={kernelName:Co,inputsToSave:["x"],gradFunc:(r,e,t)=>{let n=e[0],{paddings:o}=t,s=o.map(i=>i[0]);return{x:()=>rn(r,s,n.shape)}}};function F$(r){let t={x:E(r,"x","floor","float32")};return S.runKernel(pr,t)}var yC=R({floor_:F$});var CC={kernelName:"Mod",inputsToSave:["a","b"],gradFunc:(r,e)=>{let[t,n]=e,o=pe(t.shape,n.shape);return{a:()=>{let u=Te(t.shape,o);return u.length>0?O(fe(r,u),t.shape):r},b:()=>{let u=$(r,He(yC(te(t,n)))),l=Te(n.shape,o);return l.length>0?O(fe(u,l),n.shape):u}}}};var wC={kernelName:hr,inputsToSave:["a","b"],gradFunc:(r,e)=>{let[t,n]=e,o=pe(t.shape,n.shape);return{a:()=>{let u=$(r,X(n,"float32")),l=Te(t.shape,o);return l.length>0?O(fe(u,l),t.shape):u},b:()=>{let u=$(r,X(t,"float32")),l=Te(n.shape,o);return l.length>0?O(fe(u,l),n.shape):u}}}};var vC={kernelName:"Neg",gradFunc:r=>({x:()=>He(r)})};var IC={kernelName:Hr,inputsToSave:["indices"],gradFunc:(r,e)=>{let t=e[0];return{indices:()=>tn(t.shape,"float32")}}};var SC={kernelName:Vs,gradFunc:r=>({x:()=>re(r)})};function D$(r,e=0){let t=E(r,"x","unstack","string_or_numeric");T(e>=-t.shape.length&&e<t.shape.length,()=>`Axis = ${e} is not in [-${t.shape.length}, ${t.shape.length})`);let n={value:t},o={axis:e};return S.runKernel(Gn,n,o)}var _C=R({unstack_:D$});var kC={kernelName:An,saveAllInputs:!0,gradFunc:(r,e,t)=>{let{axis:n}=t;return _C(r,n).map(s=>()=>s)}};var Lh={kernelName:qr,inputsToSave:["x"],gradFunc:(r,e,t)=>{let n=e[0],{paddings:o}=t,s=o.map(i=>i[0]);return{x:()=>rn(r,s,n.shape)}}};function P$(r){let t={x:E(r,"x","log","float32")};return S.runKernel("Log",t)}var TC=R({log_:P$});function M$(r,e){let t=E(r,"base","pow"),n=E(e,"exp","pow");[t,n]=Se(t,n);let o={a:t,b:n};return S.runKernel("Pow",o)}var zo=R({pow_:M$});var EC={kernelName:"Pow",inputsToSave:["a","b"],outputsToSave:[!0],gradFunc:(r,e)=>{let[t,n,o]=e,s=t,i=n,u=pe(s.shape,i.shape);return{a:()=>{let c=X(i,"float32"),p=$(r,$(c,zo(s,ke(c,de(1))))),m=Te(s.shape,u);return m.length>0&&(p=fe(p,m)),O(p,s.shape)},b:()=>{let c=Ir(s,0),p=Vt(c,TC(s),re(s)),m=$(r,$(o,p)),d=Te(i.shape,u);return d.length>0&&(m=fe(m,d)),O(m,i.shape)}}}};var NC={kernelName:Kr,inputsToSave:["x","alpha"],gradFunc:(r,e)=>{let[t,n]=e,o=Ir(t,0);return{x:()=>Vt(o,r,$(r,n)),alpha:()=>{let s=Vt(o,re(r),$(r,t)),i=Te(n.shape,r.shape);return i.length>0&&(s=fe(s,i)),O(s,n.shape)}}}};var Yn={};Jt(Yn,{isBrowser:()=>Uh,isMobile:()=>L$,mockIsMobile:()=>B$});function O$(){return typeof navigator<"u"&&navigator!=null}var Gh;function B$(r){Gh=r}function L$(r){if(Gh!==void 0)return Gh;if(r||O$()){if(r||(r=navigator),r.product==="ReactNative")return!0;let e=r.userAgent||r.vendor||(typeof window<"u"?window.opera:"");if(!e){let t=r;return t.userAgentData&&t.userAgentData.mobile}return/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino/i.test(e)||/1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(e.substr(0,4))}return!1}function Uh(){return typeof window<"u"&&window.document!=null||typeof WorkerGlobalScope<"u"}var Ct=k();Ct.registerFlag("DEBUG",()=>!1,r=>{r&&console.warn("Debugging mode is ON. The output of every math call will be downloaded to CPU and checked for NaNs. This significantly impacts performance.")});Ct.registerFlag("IS_BROWSER",()=>Uh());Ct.registerFlag("IS_NODE",()=>typeof process<"u"&&typeof process.versions<"u"&&typeof process.versions.node<"u");Ct.registerFlag("IS_CHROME",()=>typeof navigator<"u"&&navigator!=null&&navigator.userAgent!=null&&/Chrome/.test(navigator.userAgent)&&/Google Inc/.test(navigator.vendor));Ct.registerFlag("IS_SAFARI",()=>typeof navigator<"u"&&navigator!=null&&navigator.userAgent!=null&&/Safari/.test(navigator.userAgent)&&/Apple/.test(navigator.vendor));Ct.registerFlag("PROD",()=>!1);Ct.registerFlag("TENSORLIKE_CHECK_SHAPE_CONSISTENCY",()=>Ct.getBool("DEBUG"));Ct.registerFlag("DEPRECATION_WARNINGS_ENABLED",()=>!0);Ct.registerFlag("IS_TEST",()=>!1);Ct.registerFlag("CHECK_COMPUTATION_FOR_ERRORS",()=>Ct.getBool("DEBUG"));Ct.registerFlag("WRAP_TO_IMAGEBITMAP",()=>!1);Ct.registerFlag("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU",()=>!1);Ct.registerFlag("USE_SETTIMEOUTCUSTOM",()=>!1);function Ho(r,e,t){let n=$h(r,t);return ql(r,e,n,t)}var Rt=class r{static join(e){return new r(e).slice()}constructor(e){if(this.shards=[],this.previousShardIndex=0,e==null||(e instanceof Array||(e=[e]),e=e.map(n=>pt(n)?n.buffer:n),e.length===0))return;this.bufferUniformSize=e[0].byteLength;let t=0;for(let n=0;n<e.length;n++){let o=e[n];n!==e.length-1&&o.byteLength!==this.bufferUniformSize&&(this.bufferUniformSize=void 0);let s=t+o.byteLength;this.shards.push({buffer:o,start:t,end:s}),t=s}this.shards.length===0&&(this.byteLength=0),this.byteLength=this.shards[this.shards.length-1].end}slice(e=0,t=this.byteLength){if(this.shards.length===0)return new ArrayBuffer(0);if(e=isNaN(Number(e))?0:e,t=isNaN(Number(t))?0:t,e=Math.max(0,e),t=Math.min(this.byteLength,t),t<=e)return new ArrayBuffer(0);let n=this.findShardForByte(e);if(n===-1)throw new Error(`Could not find start shard for byte ${e}`);let o=t-e,s=new ArrayBuffer(o),i=new Uint8Array(s),u=0;for(let l=n;l<this.shards.length;l++){let a=this.shards[l],p=e+u-a.start,m=u,f=Math.min(t,a.end)-a.start,h=new Uint8Array(a.buffer,p,f-p);if(i.set(h,m),u+=h.length,t<a.end)break}return s}findShardForByte(e){if(this.shards.length===0||e<0||e>=this.byteLength)return-1;if(this.bufferUniformSize!=null)return this.previousShardIndex=Math.floor(e/this.bufferUniformSize),this.previousShardIndex;function t(o){return e<o.start?-1:e>=o.end?1:0}if(t(this.shards[this.previousShardIndex])===0)return this.previousShardIndex;let n=G$(this.shards,t);return n===-1?-1:(this.previousShardIndex=n,this.previousShardIndex)}};function G$(r,e){let t=0,n=r.length;for(;t<=n;){let o=Math.floor((n-t)/2)+t,s=e(r[o]);if(s===0)return o;s<0?n=o:t=o+1}return-1}var Wh=typeof Buffer<"u"&&(typeof Blob>"u"||typeof atob>"u"||typeof btoa>"u");function AC(r){return Wh?Buffer.byteLength(r,"utf8"):new Blob([r]).size}function RC(r){if(Wh)return Buffer.from(r).toString("base64");let e=new Uint8Array(r),t="";for(let n=0,o=e.length;n<o;n++)t+=String.fromCharCode(e[n]);return btoa(t)}function $C(r){if(Wh){let n=Buffer.from(r,"base64");return n.buffer.slice(n.byteOffset,n.byteOffset+n.byteLength)}let e=atob(r),t=new Uint8Array(e.length);for(let n=0;n<e.length;++n)t.set([e.charCodeAt(n)],n);return t.buffer}function sc(r,e){let t={modelTopology:r.modelTopology,format:r.format,generatedBy:r.generatedBy,convertedBy:r.convertedBy,weightsManifest:e};return r.signature!=null&&(t.signature=r.signature),r.userDefinedMetadata!=null&&(t.userDefinedMetadata=r.userDefinedMetadata),r.modelInitializer!=null&&(t.modelInitializer=r.modelInitializer),r.initializerSignature!=null&&(t.initializerSignature=r.initializerSignature),r.trainingConfig!=null&&(t.trainingConfig=r.trainingConfig),t}function FC(r,e,t){let n={modelTopology:r.modelTopology,format:r.format,generatedBy:r.generatedBy,convertedBy:r.convertedBy};if(r.trainingConfig!=null&&(n.trainingConfig=r.trainingConfig),r.weightsManifest!=null){if(!e)throw new Error("modelJSON has weightsManifest but weightSpecs is null");if(!t)throw new Error("modelJSON has weightsManifest but weightData is null");n.weightSpecs=e,n.weightData=t}return r.signature!=null&&(n.signature=r.signature),r.userDefinedMetadata!=null&&(n.userDefinedMetadata=r.userDefinedMetadata),r.modelInitializer!=null&&(n.modelInitializer=r.modelInitializer),r.initializerSignature!=null&&(n.initializerSignature=r.initializerSignature),n}async function ac(r,e){let t,n;return r.weightsManifest!=null&&([t,n]=await e(r.weightsManifest)),FC(r,t,n)}function nn(r){if(r.modelTopology instanceof ArrayBuffer)throw new Error("Expected JSON model topology, received ArrayBuffer.");return{dateSaved:new Date,modelTopologyType:"JSON",modelTopologyBytes:r.modelTopology==null?0:AC(JSON.stringify(r.modelTopology)),weightSpecsBytes:r.weightSpecs==null?0:AC(JSON.stringify(r.weightSpecs)),weightDataBytes:r.weightData==null?0:new Rt(r.weightData).byteLength}}function ic(r){let e=[];for(let t of r)e.push(...t.weights);return e}var $t=class r{constructor(){this.saveRouters=[],this.loadRouters=[]}static getInstance(){return r.instance==null&&(r.instance=new r),r.instance}static registerSaveRouter(e){r.getInstance().saveRouters.push(e)}static registerLoadRouter(e){r.getInstance().loadRouters.push(e)}static getSaveHandlers(e){return r.getHandlers(e,"save")}static getLoadHandlers(e,t){return r.getHandlers(e,"load",t)}static getHandlers(e,t,n){let o=[];return(t==="load"?r.getInstance().loadRouters:r.getInstance().saveRouters).forEach(i=>{let u=i(e,n);u!==null&&o.push(u)}),o}};var Vh="tensorflowjs",zh=1,qo="models_store",Zn="model_info_store";function DC(){if(!k().getBool("IS_BROWSER"))throw new Error("Failed to obtain IndexedDB factory because the current environmentis not a web browser.");let r=typeof window>"u"?self:window,e=r.indexedDB||r.mozIndexedDB||r.webkitIndexedDB||r.msIndexedDB||r.shimIndexedDB;if(e==null)throw new Error("The current browser does not appear to support IndexedDB.");return e}function Hh(r){let e=r.result;e.createObjectStore(qo,{keyPath:"modelPath"}),e.createObjectStore(Zn,{keyPath:"modelPath"})}var Sr=class{constructor(e){if(this.indexedDB=DC(),e==null||!e)throw new Error("For IndexedDB, modelPath must not be null, undefined or empty.");this.modelPath=e}async save(e){if(e.modelTopology instanceof ArrayBuffer)throw new Error("BrowserLocalStorage.save() does not support saving model topology in binary formats yet.");return this.databaseAction(this.modelPath,e)}async load(){return this.databaseAction(this.modelPath)}databaseAction(e,t){return new Promise((n,o)=>{let s=this.indexedDB.open(Vh,zh);s.onupgradeneeded=()=>Hh(s),s.onsuccess=()=>{let i=s.result;if(t==null){let u=i.transaction(qo,"readonly"),a=u.objectStore(qo).get(this.modelPath);a.onsuccess=()=>{if(a.result==null)return i.close(),o(new Error(`Cannot find model with path '${this.modelPath}' in IndexedDB.`));n(a.result.modelArtifacts)},a.onerror=c=>(i.close(),o(a.error)),u.oncomplete=()=>i.close()}else{t.weightData=Rt.join(t.weightData);let u=nn(t),l=i.transaction(Zn,"readwrite"),a=l.objectStore(Zn),c;try{c=a.put({modelPath:this.modelPath,modelArtifactsInfo:u})}catch(m){return o(m)}let p;c.onsuccess=()=>{p=i.transaction(qo,"readwrite");let m=p.objectStore(qo),d;try{d=m.put({modelPath:this.modelPath,modelArtifacts:t,modelArtifactsInfo:u})}catch(f){return o(f)}d.onsuccess=()=>n({modelArtifactsInfo:u}),d.onerror=f=>{a=l.objectStore(Zn);let h=a.delete(this.modelPath);h.onsuccess=()=>(i.close(),o(d.error)),h.onerror=g=>(i.close(),o(d.error))}},c.onerror=m=>(i.close(),o(c.error)),l.oncomplete=()=>{p==null?i.close():p.oncomplete=()=>i.close()}}},s.onerror=i=>o(s.error)})}};Sr.URL_SCHEME="indexeddb://";var PC=r=>k().getBool("IS_BROWSER")&&!Array.isArray(r)&&r.startsWith(Sr.URL_SCHEME)?W$(r.slice(Sr.URL_SCHEME.length)):null;$t.registerSaveRouter(PC);$t.registerLoadRouter(PC);function W$(r){return new Sr(r)}function V$(r){return r.startsWith(Sr.URL_SCHEME)?r.slice(Sr.URL_SCHEME.length):r}var uc=class{constructor(){this.indexedDB=DC()}async listModels(){return new Promise((e,t)=>{let n=this.indexedDB.open(Vh,zh);n.onupgradeneeded=()=>Hh(n),n.onsuccess=()=>{let o=n.result,s=o.transaction(Zn,"readonly"),u=s.objectStore(Zn).getAll();u.onsuccess=()=>{let l={};for(let a of u.result)l[a.modelPath]=a.modelArtifactsInfo;e(l)},u.onerror=l=>(o.close(),t(u.error)),s.oncomplete=()=>o.close()},n.onerror=o=>t(n.error)})}async removeModel(e){return e=V$(e),new Promise((t,n)=>{let o=this.indexedDB.open(Vh,zh);o.onupgradeneeded=()=>Hh(o),o.onsuccess=()=>{let s=o.result,i=s.transaction(Zn,"readwrite"),u=i.objectStore(Zn),l=u.get(e),a;l.onsuccess=()=>{if(l.result==null)return s.close(),n(new Error(`Cannot find model with path '${e}' in IndexedDB.`));{let c=u.delete(e),p=()=>{a=s.transaction(qo,"readwrite");let d=a.objectStore(qo).delete(e);d.onsuccess=()=>t(l.result.modelArtifactsInfo),d.onerror=f=>n(l.error)};c.onsuccess=p,c.onerror=m=>(p(),s.close(),n(l.error))}},l.onerror=c=>(s.close(),n(l.error)),i.oncomplete=()=>{a==null?s.close():a.oncomplete=()=>s.close()}},o.onerror=s=>n(o.error)})}};var on="/",wa="tensorflowjs_models",MC="info",z$="model_topology",H$="weight_specs",q$="weight_data",K$="model_metadata";function OC(r){return{info:[wa,r,MC].join(on),topology:[wa,r,z$].join(on),weightSpecs:[wa,r,H$].join(on),weightData:[wa,r,q$].join(on),modelMetadata:[wa,r,K$].join(on)}}function BC(r){for(let e of Object.values(r))window.localStorage.removeItem(e)}function X$(r){let e=r.split(on);if(e.length<3)throw new Error(`Invalid key format: ${r}`);return e.slice(1,e.length-1).join(on)}function j$(r){return r.startsWith(_r.URL_SCHEME)?r.slice(_r.URL_SCHEME.length):r}var _r=class{constructor(e){if(!k().getBool("IS_BROWSER")||typeof window>"u"||typeof window.localStorage>"u")throw new Error("The current environment does not support local storage.");if(this.LS=window.localStorage,e==null||!e)throw new Error("For local storage, modelPath must not be null, undefined or empty.");this.modelPath=e,this.keys=OC(this.modelPath)}async save(e){if(e.modelTopology instanceof ArrayBuffer)throw new Error("BrowserLocalStorage.save() does not support saving model topology in binary formats yet.");{let t=JSON.stringify(e.modelTopology),n=JSON.stringify(e.weightSpecs),o=nn(e),s=Rt.join(e.weightData);try{this.LS.setItem(this.keys.info,JSON.stringify(o)),this.LS.setItem(this.keys.topology,t),this.LS.setItem(this.keys.weightSpecs,n),this.LS.setItem(this.keys.weightData,RC(s));let i={format:e.format,generatedBy:e.generatedBy,convertedBy:e.convertedBy,signature:e.signature!=null?e.signature:void 0,userDefinedMetadata:e.userDefinedMetadata!=null?e.userDefinedMetadata:void 0,modelInitializer:e.modelInitializer!=null?e.modelInitializer:void 0,initializerSignature:e.initializerSignature!=null?e.initializerSignature:void 0,trainingConfig:e.trainingConfig!=null?e.trainingConfig:void 0};return this.LS.setItem(this.keys.modelMetadata,JSON.stringify(i)),{modelArtifactsInfo:o}}catch{throw BC(this.keys),new Error(`Failed to save model '${this.modelPath}' to local storage: size quota being exceeded is a possible cause of this failure: modelTopologyBytes=${o.modelTopologyBytes}, weightSpecsBytes=${o.weightSpecsBytes}, weightDataBytes=${o.weightDataBytes}.`)}}}async load(){let e=JSON.parse(this.LS.getItem(this.keys.info));if(e==null)throw new Error(`In local storage, there is no model with name '${this.modelPath}'`);if(e.modelTopologyType!=="JSON")throw new Error("BrowserLocalStorage does not support loading non-JSON model topology yet.");let t={},n=JSON.parse(this.LS.getItem(this.keys.topology));if(n==null)throw new Error(`In local storage, the topology of model '${this.modelPath}' is missing.`);t.modelTopology=n;let o=JSON.parse(this.LS.getItem(this.keys.weightSpecs));if(o==null)throw new Error(`In local storage, the weight specs of model '${this.modelPath}' are missing.`);t.weightSpecs=o;let s=this.LS.getItem(this.keys.modelMetadata);if(s!=null){let u=JSON.parse(s);t.format=u.format,t.generatedBy=u.generatedBy,t.convertedBy=u.convertedBy,u.signature!=null&&(t.signature=u.signature),u.userDefinedMetadata!=null&&(t.userDefinedMetadata=u.userDefinedMetadata),u.modelInitializer!=null&&(t.modelInitializer=u.modelInitializer),u.initializerSignature!=null&&(t.initializerSignature=u.initializerSignature),u.trainingConfig!=null&&(t.trainingConfig=u.trainingConfig)}let i=this.LS.getItem(this.keys.weightData);if(i==null)throw new Error(`In local storage, the binary weight values of model '${this.modelPath}' are missing.`);return t.weightData=$C(i),t}};_r.URL_SCHEME="localstorage://";var LC=r=>k().getBool("IS_BROWSER")&&!Array.isArray(r)&&r.startsWith(_r.URL_SCHEME)?Y$(r.slice(_r.URL_SCHEME.length)):null;$t.registerSaveRouter(LC);$t.registerLoadRouter(LC);function Y$(r){return new _r(r)}var lc=class{constructor(){T(k().getBool("IS_BROWSER"),()=>"Current environment is not a web browser"),T(typeof window>"u"||typeof window.localStorage<"u",()=>"Current browser does not appear to support localStorage"),this.LS=window.localStorage}async listModels(){let e={},t=wa+on,n=on+MC;for(let o=0;o<this.LS.length;++o){let s=this.LS.key(o);if(s.startsWith(t)&&s.endsWith(n)){let i=X$(s);e[i]=JSON.parse(this.LS.getItem(s))}}return e}async removeModel(e){e=j$(e);let t=OC(e);if(this.LS.getItem(t.info)==null)throw new Error(`Cannot find model at path '${e}'`);let n=JSON.parse(this.LS.getItem(t.info));return BC(t),n}};var Z$="model",Q$=".json",J$=".weights.bin";function GC(r){return new Promise(e=>setTimeout(e)).then(r)}var va=class r{constructor(e){if(!k().getBool("IS_BROWSER"))throw new Error("browserDownloads() cannot proceed because the current environment is not a browser.");e.startsWith(r.URL_SCHEME)&&(e=e.slice(r.URL_SCHEME.length)),(e==null||e.length===0)&&(e=Z$),this.modelJsonFileName=e+Q$,this.weightDataFileName=e+J$}async save(e){if(typeof document>"u")throw new Error("Browser downloads are not supported in this environment since `document` is not present");let t=Rt.join(e.weightData),n=window.URL.createObjectURL(new Blob([t],{type:"application/octet-stream"}));if(e.modelTopology instanceof ArrayBuffer)throw new Error("BrowserDownloads.save() does not support saving model topology in binary formats yet.");{let o=[{paths:["./"+this.weightDataFileName],weights:e.weightSpecs}],s=sc(e,o),i=window.URL.createObjectURL(new Blob([JSON.stringify(s)],{type:"application/json"})),u=this.modelJsonAnchor==null?document.createElement("a"):this.modelJsonAnchor;if(u.download=this.modelJsonFileName,u.href=i,await GC(()=>u.dispatchEvent(new MouseEvent("click"))),e.weightData!=null){let l=this.weightDataAnchor==null?document.createElement("a"):this.weightDataAnchor;l.download=this.weightDataFileName,l.href=n,await GC(()=>l.dispatchEvent(new MouseEvent("click")))}return{modelArtifactsInfo:nn(e)}}}};va.URL_SCHEME="downloads://";var eF=r=>k().getBool("IS_BROWSER")&&!Array.isArray(r)&&r.startsWith(va.URL_SCHEME)?tF(r.slice(va.URL_SCHEME.length)):null;$t.registerSaveRouter(eF);function tF(r="model"){return new va(r)}function qh(r,e,t,n){i(r),t=t??0,n=n??1,u(t,n);let o=0,s=l=>(l.then(a=>{let c=t+ ++o/r.length*(n-t);return e(c),a}),l);function i(l){T(l!=null&&Array.isArray(l)&&l.length>0,()=>"promises must be a none empty array")}function u(l,a){T(l>=0&&l<=1,()=>`Progress fraction must be in range [0, 1], but got startFraction ${l}`),T(a>=0&&a<=1,()=>`Progress fraction must be in range [0, 1], but got endFraction ${a}`),T(a>=l,()=>`startFraction must be no more than endFraction, but got startFraction ${l} and endFraction ${a}`)}return Promise.all(r.map(s))}async function UC(r,e){e==null&&(e={});let t=e.fetchFunc==null?k().platform.fetch:e.fetchFunc,n=r.map(p=>t(p,e.requestInit,{isBinary:!0})),u=(e.onProgress==null?await Promise.all(n):await qh(n,e.onProgress,0,.5)).map(p=>p.arrayBuffer());return e.onProgress==null?await Promise.all(u):await qh(u,e.onProgress,.5,1)}function WC(r,e){var t;let n=e.fetchFunc==null?k().platform.fetch:e.fetchFunc,o=0,s;return(t=e.onProgress)===null||t===void 0||t.call(e,0),new ReadableStream({pull:async i=>{for(var u;o<r.length;){s||(s=(await n(r[o],e.requestInit,{isBinary:!0})).body.getReader());let{done:l,value:a}=await s.read();if(l){o++,s=void 0,(u=e.onProgress)===null||u===void 0||u.call(e,o/r.length);continue}i.enqueue(a);return}i.close()}})}var nF="application/octet-stream",oF="application/json",Vi=class{constructor(e,t){if(this.DEFAULT_METHOD="POST",t==null&&(t={}),this.weightPathPrefix=t.weightPathPrefix,this.weightUrlConverter=t.weightUrlConverter,t.fetchFunc!=null?(T(typeof t.fetchFunc=="function",()=>"Must pass a function that matches the signature of `fetch` (see https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)"),this.fetch=t.fetchFunc):this.fetch=k().platform.fetch,T(e!=null&&e.length>0,()=>"URL path for http must not be null, undefined or empty."),Array.isArray(e)&&T(e.length===2,()=>`URL paths for http must have a length of 2, (actual length is ${e.length}).`),this.path=e,t.requestInit!=null&&t.requestInit.body!=null)throw new Error("requestInit is expected to have no pre-existing body, but has one.");this.requestInit=t.requestInit||{},this.loadOptions=t}async save(e){if(e.modelTopology instanceof ArrayBuffer)throw new Error("BrowserHTTPRequest.save() does not support saving model topology in binary formats yet.");let t=Object.assign({method:this.DEFAULT_METHOD},this.requestInit);t.body=new FormData;let n=[{paths:["./model.weights.bin"],weights:e.weightSpecs}],o=sc(e,n);if(t.body.append("model.json",new Blob([JSON.stringify(o)],{type:oF}),"model.json"),e.weightData!=null){let i=Rt.join(e.weightData);t.body.append("model.weights.bin",new Blob([i],{type:nF}),"model.weights.bin")}let s=await this.fetch(this.path,t);if(s.ok)return{modelArtifactsInfo:nn(e),responses:[s]};throw new Error(`BrowserHTTPRequest.save() failed due to HTTP response status ${s.status}.`)}async loadModelJSON(){let e=await this.fetch(this.path,this.requestInit);if(!e.ok)throw new Error(`Request to ${this.path} failed with status code ${e.status}. Please verify this URL points to the model JSON of the model to load.`);let t;try{t=await e.json()}catch{let i=`Failed to parse model JSON of response from ${this.path}.`;throw this.path.endsWith(".pb")?i+=" Your path contains a .pb file extension. Support for .pb models have been removed in TensorFlow.js 1.0 in favor of .json models. You can re-convert your Python TensorFlow model using the TensorFlow.js 1.0 conversion scripts or you can convert your.pb models with the 'pb2json'NPM script in the tensorflow/tfjs-converter repository.":i+=" Please make sure the server is serving valid JSON for this request.",new Error(i)}let n=t.modelTopology,o=t.weightsManifest;if(n==null&&o==null)throw new Error(`The JSON from HTTP path ${this.path} contains neither model topology or manifest for weights.`);return t}async load(){if(this.loadOptions.streamWeights)return this.loadStream();let e=await this.loadModelJSON();return ac(e,t=>this.loadWeights(t))}async loadStream(){let e=await this.loadModelJSON(),t=await this.getWeightUrls(e.weightsManifest),n=ic(e.weightsManifest),o=()=>WC(t,this.loadOptions);return Object.assign(Object.assign({},e),{weightSpecs:n,getWeightStream:o})}async getWeightUrls(e){let t=Array.isArray(this.path)?this.path[1]:this.path,[n,o]=sF(t),s=this.weightPathPrefix||n,i=[],u=[];for(let l of e)for(let a of l.paths)this.weightUrlConverter!=null?u.push(this.weightUrlConverter(a)):i.push(s+a+o);return this.weightUrlConverter&&i.push(...await Promise.all(u)),i}async loadWeights(e){let t=await this.getWeightUrls(e),n=ic(e),o=await UC(t,this.loadOptions);return[n,o]}};Vi.URL_SCHEME_REGEX=/^https?:\/\//;function sF(r){let e=r.lastIndexOf("/"),t=r.lastIndexOf("?"),n=r.substring(0,e),o=t>e?r.substring(t):"";return[n+"/",o]}function Kh(r){return r.match(Vi.URL_SCHEME_REGEX)!=null}var VC=(r,e)=>{if(typeof fetch>"u"&&(e==null||e.fetchFunc==null))return null;{let t=!0;if(Array.isArray(r)?t=r.every(n=>Kh(n)):t=Kh(r),t)return zC(r,e)}return null};$t.registerSaveRouter(VC);$t.registerLoadRouter(VC);function zC(r,e){return new Vi(r,e)}var HC="://",zi=class r{constructor(){this.managers={}}static getInstance(){return r.instance==null&&(r.instance=new r),r.instance}static registerManager(e,t){T(e!=null,()=>"scheme must not be undefined or null."),e.endsWith(HC)&&(e=e.slice(0,e.indexOf(HC))),T(e.length>0,()=>"scheme must not be an empty string.");let n=r.getInstance();T(n.managers[e]==null,()=>`A model store manager is already registered for scheme '${e}'.`),n.managers[e]=t}static getManager(e){let t=r.getInstance().managers[e];if(t==null)throw new Error(`Cannot find model manager for scheme '${e}'`);return t}static getSchemes(){return Object.keys(r.getInstance().managers)}};function iF(r,e,t=1,n=0,o="int32"){if(e<2)throw new Error(`Error in oneHot: depth must be >=2, but it is ${e}`);let i={indices:E(r,"indices","oneHot","int32")},u={dtype:o,depth:e,onValue:t,offValue:n};return S.runKernel(Hr,i,u)}var Xh=R({oneHot_:iF});var cc={};Jt(cc,{prepareAndValidate:()=>qC});function qC(r,e){let t=r.shape.length,n=e.shape.length;if(t<1)throw new Error(`tf.gatherND() expects the input to be rank 1 or higher, but the rank was ${t}.`);if(n<1)throw new Error(`tf.gatherND() expects the indices to be rank 1 or higher, but the rank was ${n}.`);if(e.dtype!=="int32")throw new Error(`tf.gatherND() expects the indices to be int32 type, but the dtype was ${e.dtype}.`);if(e.shape[n-1]>t)throw new Error(`index innermost dimension length must be <= tensor rank; saw: ${e.shape[n-1]} vs. ${t}`);if(Ae(r.shape)===0)throw new Error(`Requested more than 0 entries, but input is empty. Input shape: ${r.shape}.`);let o=e.shape,s=o[o.length-1],i=1;for(let p=0;p<o.length-1;++p)i*=o[p];let u=r.shape,l=o.slice();l.pop();let a=1;for(let p=s;p<t;++p)a*=u[p],l.push(u[p]);let c=[...yr(r.shape).map(p=>p/a),1].slice(0,s);return[l,i,a,c]}var Ia={};Jt(Ia,{calculateShapes:()=>XC,validateInput:()=>KC,validateUpdateShape:()=>jh});function jh(r,e,t){let n=e.rank>1?e.shape[e.rank-1]:1,o=e.rank>1?e.rank-1:1,s=`Must have updates.shape = indices.shape[:batchDim] + shape[sliceDim:], got updates.shape: ${t.shape}, indices.shape: ${e.shape}, shape: ${r}, sliceDim: ${n}, and batchDim: ${o}.`;if(t.rank<o)throw new Error(s+` update.rank < ${o}. `);if(r.length<n+(t.rank-o))throw new Error(s+` Output shape length < ${n+(t.rank-o)}`);if(t.rank!==o+r.length-n)throw new Error(s+` update.rank != ${o+r.length-n}`);for(let i=0;i<o;++i)if(t.shape[i]!==e.shape[i])throw new Error(s+` updates.shape[${i}] (${t.shape[i]}) != indices.shape[${i}] (${e.shape[i]}).`);for(let i=0;i<t.rank-o;++i)if(t.shape[i+o]!==r[i+n])throw new Error(s+` updates.shape[${i+o}] (${t.shape[i+o]}) != shape[${i+o}] (${r[i+o]})`)}function KC(r,e,t){if(e.rank<1)throw new Error(`tf.scatterND() expects the indices to be rank 1 or higher, but the rank was ${e.rank}.`);if(r.rank<1)throw new Error(`tf.scatterND() expects the updates to be rank 1 or higher, but the rank was ${r.rank}.`);if(e.dtype!=="int32")throw new Error(`The dtype of 'indices' should be int32, but got dtype: ${e.dtype}`);if(t.length<1)throw new Error(`Output rank must be greater or equal to 1, but got shape: ${t}`);if(t.length===0){if(e.size===0)throw new Error(`Indices specified for empty output. indices shape: ${e.shape}`);if(r.size===0)throw new Error(`Updates specified for empty output. updates shape: ${r.shape}`)}jh(t,e,r)}function XC(r,e,t){let n=e.shape.length,o=n>1?e.shape[n-1]:1,s=t.length,i=1;for(let p=o;p<s;++p)i*=t[p];let u=o<1?1:o,l=Ae(e.shape)/u,a=[...yr(t.slice(0,o)),1],c=Ae(t);return{sliceRank:o,numUpdates:l,sliceSize:i,strides:a,outputSize:c}}var Ye={};Jt(Ye,{assertParamsValid:()=>lF,computeFlatOffset:()=>fF,computeOutShape:()=>pF,getNormalizedAxes:()=>mF,isSliceContinous:()=>dF,maskToAxes:()=>cF,parseSliceParams:()=>Zh,sliceInfo:()=>hF,startForAxis:()=>rw,startIndicesWithElidedDims:()=>JC,stopForAxis:()=>nw,stopIndicesWithElidedDims:()=>ew,stridesForAxis:()=>tw,stridesWithElidedDims:()=>YC});var Yh=-2,uF=-1;function lF(r,e,t){let n=r.shape.length;T(n===e.length,()=>`Error in slice${n}D: Length of begin ${e} must match the rank of the array (${n}).`),T(n===t.length,()=>`Error in slice${n}D: Length of size ${t} must match the rank of the array (${n}).`);for(let o=0;o<n;++o)T(e[o]+t[o]<=r.shape[o],()=>`Error in slice${n}D: begin[${o}] + size[${o}] (${e[o]+t[o]}) would overflow input.shape[${o}] (${r.shape[o]})`)}function cF(r){let e=[],t=0;for(;r>0;)r&1&&e.push(t),r/=2,t++;return e}function pF(r,e,t){let n=[];for(let o=0;o<r.length;o++)n[o]=Math.ceil((e[o]-r[o])/t[o]);return n}function YC(r,e,t,n){let o=[...r];for(let s=o.length;s<n.length;s++)o.push(1);for(let s=0;s<t;s++)s===0?o[e]=1:(o.splice(e,0,1),o.pop());return o}function ZC(r,e,t){return t<=r?t:t-(e-1)}function QC(r,e){let t=[];for(let n=0;n<r;n++)t.push(e+n);return t}function mF(r,e,t,n,o,s,i,u,l){let a=r.length,c=new Array(a),p=new Array(a),m=new Array(a);if(e.length&&t>0){let d=e[0],f=t+1;c=JC(i,d,f,n,r),p=ew(u,d,f,o,r),m=YC(s,d,f,r)}else for(let d=0;d<a;d++)c[d]=rw(i,n,s,r,d,l),p[d]=nw(u,o,s,r,d,l),m[d]=tw(s,d,l);return{begin:c,end:p,strides:m}}function JC(r,e,t,n,o){let s=[...o],i=QC(t,e);for(let u=0;u<s.length;u++)if(i.indexOf(u)>-1)s[u]=0;else{let l=ZC(e,t,u),a=n[l];r&1<<l&&(a=0),s[u]=a}return s}function ew(r,e,t,n,o){let s=[...o],i=QC(t,e);for(let u=0;u<s.length;u++)if(i.indexOf(u)>-1)s[u]=Number.MAX_SAFE_INTEGER;else{let l=ZC(e,t,u),a=n[l];r&1<<l&&(a=Number.MAX_SAFE_INTEGER),s[u]=a}for(let u=0;u<s.length;u++){let l=o[u];s[u]<0&&(s[u]+=l),s[u]=Qs(0,s[u],o[u])}return s}function tw(r,e,t){let n=r[e];return(t&1<<e||n==null)&&(n=1),n}function rw(r,e,t,n,o,s){let i=e[o],u=t[o]||1;(r&1<<o||s&1<<o||i==null)&&(u>0?i=Number.MIN_SAFE_INTEGER:i=Number.MAX_SAFE_INTEGER);let l=n[o];return i<0&&(i+=l),i=Qs(0,i,l-1),i}function nw(r,e,t,n,o,s){let i=e[o],u=t[o]||1;(r&1<<o||s&1<<o||i==null)&&(u>0?i=Number.MAX_SAFE_INTEGER:i=Number.MIN_SAFE_INTEGER);let l=n[o];return i<0&&(i+=l),u>0?i=Qs(0,i,l):i=Qs(-1,i,l-1),i}function dF(r,e,t){let n=t.length;for(let o=0;o<t.length;o++)if(t[o]>1){n=o;break}for(let o=n+1;o<t.length;o++)if(e[o]>0||t[o]!==r[o])return!1;return!0}function fF(r,e){let t=r.length>0?r[r.length-1]:1;for(let n=0;n<r.length-1;n++)t+=r[n]*e[n];return t}function Zh(r,e,t){let n,o=r.shape.length;typeof e=="number"?n=[e,...new Array(o-1).fill(0)]:e.length<o?n=e.concat(new Array(o-e.length).fill(0)):n=e.slice(),n.forEach(i=>{T(i!==-1,()=>"slice() does not support negative begin indexing.")});let s;return t==null?s=new Array(o).fill(-1):typeof t=="number"?s=[t,...new Array(o-1).fill(-1)]:t.length<o?s=t.concat(new Array(o-t.length).fill(-1)):s=t,s=s.map((i,u)=>i>=0?i:(T(i===-1,()=>`Negative size values should be exactly -1 but got ${i} for the slice() size at index ${u}.`),r.shape[u]-n[u])),[n,s]}function hF(r,e,t,n,o,s,i,u,l){let a;if(n==null?(a=new Array(e.length),a.fill(1)):a=n,i!=null&&(i&i-1)!==0)throw new Error("Multiple ellipses in slice is not allowed.");let c=!1,p={dims:a.length,numAddAxisAfterEllipsis:0,begin:e.slice(),end:t.slice(),strides:a.slice(),beginMask:o,endMask:s,ellipsisMask:i,newAxisMask:u,shrinkAxisMask:l};for(let w=0;w<p.dims;w++)c&&(1<<w&u)!==0&&p.numAddAxisAfterEllipsis++,1<<w&i&&(c=!0);c||(p.ellipsisMask|=1<<p.dims,p.dims++);let m={dims:r.length,beginMask:0,endMask:0,beginValid:!1,endValid:!1};gF(p,m);let d=!0,f=!0,h=!0,g=[],x=[];for(let w=0;w<r.length;++w){if(m.strides[w]===0)throw Error(`strides[${w}] must be non-zero`);let v=!!(m.shrinkAxisMask&1<<w),_=r[w];if(_===-1){g.push(v?1:-1);continue}let A=[m.beginMask&1<<w,m.endMask&1<<w],F=[m.strides[w]>0?0:-1,m.strides[w]>0?_:_-1];if(v&&m.strides[w]<=0)throw Error("only stride 1 allowed on non-range indexing.");h=h&&m.strides[w]===1;let P=!!(m.beginMask&1<<w&&m.endMask&1<<w);if(m.beginValid&&m.endValid){if(v){let z=m.begin[w]<0?_+m.begin[w]:m.begin[w];if(m.begin[w]=z,m.end[w]=m.begin[w]+1,z<0||z>=_)throw Error(`slice index ${m.begin[w]} of dimension ${w} out of bounds.`)}else m.begin[w]=jC(m.begin[w],0,m.strides[w],_,A,F),m.end[w]=jC(m.end[w],1,m.strides[w],_,A,F);let U=m.strides[w]===1&&m.begin[w]===0&&m.end[w]===_;d=d&&U,f=f&&(w===0&&m.strides[w]===1||U)}else d=d&&m.strides[w]===1&&P,f=f&&(w===0&&m.strides[w]===1||P);let M,B=!1;if(m.beginValid&&m.endValid?(M=m.end[w]-m.begin[w],B=!0):v?(M=1,B=!0):P&&_>=0&&(m.strides[w]<0?M=-_:M=_,B=!0),B){let U;M===0||M<0!=m.strides[w]<0?U=0:U=Math.trunc(M/m.strides[w])+(M%m.strides[w]!==0?1:0),g.push(U)}else g.push(-1)}for(let w=0;w<m.finalShapeGatherIndices.length;++w){let v=m.finalShapeGatherIndices[w];v>=0?x.push(g[v]):v===Yh&&x.push(1)}return{finalShapeSparse:x.filter((w,v)=>m.finalShapeGatherIndices[v]!==Yh),finalShape:x,isIdentity:d,sliceDim0:f,isSimpleSlice:h,begin:m.begin,end:m.end,strides:m.strides}}function gF(r,e){e.beginMask=0,e.endMask=0,e.shrinkAxisMask=0;let t=0;e.beginValid=r.begin!=null,e.endValid=r.end!=null,e.begin=new Array(e.dims),e.end=new Array(e.dims),e.strides=new Array(e.dims),e.finalShapeGatherIndices=[],e.finalShapeGatherIndicesSparse=[],e.inputShapeGatherIndicesSparse=new Array(e.dims);for(let n=0;n<r.dims;n++)if(1<<n&r.ellipsisMask){let o=Math.min(e.dims-(r.dims-n)+1+r.numAddAxisAfterEllipsis,e.dims);for(;t<o;t++)e.begin[t]=0,e.end[t]=0,e.strides[t]=1,e.beginMask|=1<<t,e.endMask|=1<<t,e.finalShapeGatherIndices.push(t),e.finalShapeGatherIndicesSparse.push(-1),e.inputShapeGatherIndicesSparse[t]=n}else if(1<<n&r.newAxisMask)e.finalShapeGatherIndices.push(Yh),e.finalShapeGatherIndicesSparse.push(-1);else{if(t===e.begin.length)throw Error(`Index out of range using input dim ${t}; input has only ${e.dims} dims, ${e.begin.length}.`);r.begin!=null&&(e.begin[t]=r.begin[n]),r.end!=null&&(e.end[t]=r.end[n]),e.strides[t]=r.strides[n],r.beginMask&1<<n&&(e.beginMask|=1<<t),r.endMask&1<<n&&(e.endMask|=1<<t),r.shrinkAxisMask&1<<n?(e.finalShapeGatherIndices.push(uF),e.finalShapeGatherIndicesSparse.push(-1),e.shrinkAxisMask|=1<<t):(e.finalShapeGatherIndices.push(t),e.finalShapeGatherIndicesSparse.push(n)),e.inputShapeGatherIndicesSparse[t]=n,t++}}function jC(r,e,t,n,o,s){if(o[e])return t>0?s[e]:s[e+1&1];{let i=r<0?n+r:r;return i<s[0]?s[0]:i>s[1]?s[1]:i}}var xF=new Map,bF=new Map,pc=class{getClassName(){return this.constructor.className}static fromConfig(e,t){return new e(t)}},Qh=class r{constructor(){this.classNameMap={}}static getMap(){return r.instance==null&&(r.instance=new r),r.instance}static register(e){r.getMap().classNameMap[e.className]=[e,e.fromConfig]}};function ow(r,e,t){T(r.className!=null,()=>"Class being registered does not have the static className property defined."),T(typeof r.className=="string",()=>"className is required to be a string, but got type "+typeof r.className),T(r.className.length>0,()=>"Class being registered has an empty-string as its className, which is disallowed."),typeof e>"u"&&(e="Custom"),typeof t>"u"&&(t=r.className);let n=t,o=e+">"+n;return Qh.register(r),xF.set(o,r),bF.set(r,o),r}function yF(r){let e=E(r,"x","abs");if(e.dtype==="complex64"){let t={x:e};return S.runKernel(Rs,t)}else{let t={x:e};return S.runKernel("Abs",t)}}var Hi=R({abs_:yF});function CF(r,e,t,n,o){let s=E(r,"x","avgPool","float32"),i=1;T(Wt(t,i),()=>`Error in avgPool: Either strides or dilations must be 1. Got strides ${t} and dilations '${i}'`);let u=s,l=!1;s.rank===3&&(l=!0,u=O(s,[1,s.shape[0],s.shape[1],s.shape[2]])),T(u.rank===4,()=>`Error in avgPool: x must be rank 4 but got rank ${u.rank}.`),Ge("avgPool",n,o);let a={x:u},c={filterSize:e,strides:t,pad:n,dimRoundingMode:o},p=S.runKernel(Mr,a,c);return p=X(p,s.dtype),l?O(p,[p.shape[1],p.shape[2],p.shape[3]]):p}var mc=R({avgPool_:CF});function wF(r,e=0){T(r.length>=1,()=>"Pass at least one tensor to concat");let t=Di(r,"tensors","concat","string_or_numeric");if(t[0].dtype==="complex64"&&t.forEach(s=>{if(s.dtype!=="complex64")throw new Error(`Cannot concatenate complex64 tensors with a tensor
          with dtype ${s.dtype}. `)}),t.length===1)return ha(t[0]);let n=t,o={axis:e};return S.runKernel(yn,n,o)}var qi=R({concat_:wF});function vF(r){let t={x:E(r,"x","sigmoid","float32")};return S.runKernel(xr,t)}var sn=R({sigmoid_:vF});function IF(r,e,t){let n=E(r,"x","batchToSpaceND"),o=e.reduce((u,l)=>u*l);T(n.rank>=1+e.length,()=>`input rank is ${n.rank} but should be > than blockShape.length ${e.length}`),T(t.length===e.length,()=>`crops.length is ${t.length} but should be equal to blockShape.length  ${e.length}`),T(n.shape[0]%o===0,()=>`input tensor batch is ${n.shape[0]} but is not divisible by the product of the elements of blockShape ${e.join(" * ")} === ${o}`);let s={x:n},i={blockShape:e,crops:t};return S.runKernel(xn,s,i)}var sw=R({batchToSpaceND_:IF});function Ee(r,e="float32",t){return e=e||"float32",Gt(r),new wr(r,e,t)}function aw(r,e,t){Gt(r),t=t||Hn(e);let n={shape:r,value:e,dtype:t};return S.runKernel($s,{},n)}function SF(r){let t={x:E(r,"x","cos","float32")};return S.runKernel("Cos",t)}var dc=R({cos_:SF});function _F(r){let t={x:E(r,"x","cosh","float32")};return S.runKernel(Cn,t)}var iw=R({cosh_:_F});function kF(r,e=0,t=!1,n=!1){let s={x:E(r,"x","cumprod")},i={axis:e,exclusive:t,reverse:n};return S.runKernel(ho,s,i)}var Jh=R({cumprod_:kF});function TF(r,e,t,n,o="NHWC",s=[1,1],i){let u=E(r,"x","depthwiseConv2d","float32"),l=E(e,"filter","depthwiseConv2d","float32"),a=u,c=!1;u.rank===3&&(c=!0,a=O(u,[1,u.shape[0],u.shape[1],u.shape[2]])),T(a.rank===4,()=>`Error in depthwiseConv2d: input must be rank 4, but got rank ${a.rank}.`),T(l.rank===4,()=>`Error in depthwiseConv2d: filter must be rank 4, but got rank ${l.rank}.`);let p=o==="NHWC"?a.shape[3]:a.shape[1];T(p===l.shape[2],()=>`Error in depthwiseConv2d: number of input channels (${p}) must match the inChannels dimension in filter ${l.shape[2]}.`),Ge("depthwiseConv2d",n,i);let m={x:a,filter:l},d={strides:t,pad:n,dataFormat:o,dilations:s,dimRoundingMode:i},f=S.runKernel(Ur,m,d);return c?O(f,[f.shape[1],f.shape[2],f.shape[3]]):f}var uw=R({depthwiseConv2d_:TF});function EF(r){let t={x:E(r,"x","elu","float32")};return S.runKernel("Elu",t)}var lw=R({elu_:EF});function NF(r,e=null,t=!1){let o={x:E(r,"x","max")},s={reductionIndices:e,keepDims:t};return S.runKernel("Max",o,s)}var eg=R({max_:NF});function AF(r,e=0){let t=E(r,"x","expandDims","string_or_numeric");T(e<=t.rank,()=>"Axis must be <= rank of the tensor");let n={input:t},o={dim:e};return S.runKernel(In,n,o)}var cw=R({expandDims_:AF});function RF(r,e,t=0,n=0){let o=E(r,"x","gather"),s=E(e,"indices","gather","int32"),i={x:o,indices:s},u={axis:t,batchDims:n};return S.runKernel(_n,i,u)}var pw=R({gather_:RF});function $F(r,e=.2){let n={x:E(r,"x","leakyRelu")},o={alpha:e};return S.runKernel(Wr,n,o)}var mw=R({leakyRelu_:$F});function tg(r){return T(No(r),()=>"The f passed in grad(f) must be a function"),(e,t)=>{let n=E(e,"x","tf.grad","string_or_numeric"),o=t!=null?E(t,"dy","tf.grad"):null;return S.tidy(()=>{let{value:s,grads:i}=S.gradients(()=>r(n),[n],o);return o!=null&&_i(s.shape,o.shape,"The shape of dy passed in grad(f)(x, dy) must match the shape returned by f(x)"),FF(i),i[0]})}}function rg(r,e){T(No(r),()=>"The f passed in variableGrads(f) must be a function"),T(e==null||Array.isArray(e)&&e.every(a=>a instanceof Jr),()=>"The varList passed in variableGrads(f, varList) must be an array of variables");let t=e!=null;if(!t){e=[];for(let a in S.registeredVariables)e.push(S.registeredVariables[a])}let n=t?e.filter(a=>!a.trainable):null,o=e.length;e=e.filter(a=>a.trainable),T(e.length>0,()=>`variableGrads() expects at least one of the input variables to be trainable, but none of the ${o} variables is trainable.`);let s=!0,{value:i,grads:u}=S.gradients(r,e,null,s);T(u.some(a=>a!=null),()=>"Cannot find a connection between any variable and the result of the loss function y=f(x). Please make sure the operations that use variables are inside the function f passed to minimize()."),T(i.rank===0,()=>`The f passed in variableGrads(f) must return a scalar, but it returned a rank-${i.rank} tensor`);let l={};return e.forEach((a,c)=>{u[c]!=null&&(l[a.name]=u[c])}),n?.forEach(a=>l[a.name]=null),{value:i,grads:l}}function kr(r){return S.customGrad(r)}function FF(r){if(r.filter(t=>t==null).length>0)throw new Error(`Cannot compute gradient of y=f(x) with respect to x. Make sure that
    the f you passed encloses all operations that lead from x to y.`)}function DF(r){let t={x:E(r,"x","logicalNot","bool")};return S.runKernel(Bs,t)}var dw=R({logicalNot_:DF});function PF(r,e,t,n,o){let s=E(r,"x","maxPool"),i=1,u=s,l=!1;s.rank===3&&(l=!0,u=O(s,[1,s.shape[0],s.shape[1],s.shape[2]])),T(u.rank===4,()=>`Error in maxPool: input must be rank 4 but got rank ${u.rank}.`),T(Wt(t,i),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${t} and dilations '${i}'`),Ge("maxPool",n,o);let a={x:u},c={filterSize:e,strides:t,pad:n,dimRoundingMode:o},p=S.runKernel(Vr,a,c);return l?O(p,[p.shape[1],p.shape[2],p.shape[3]]):p}var ng=R({maxPool_:PF});function MF(r,e){let t=E(r,"a","maximum"),n=E(e,"b","maximum");[t,n]=Se(t,n),t.dtype==="bool"&&(t=X(t,"int32"),n=X(n,"int32")),pe(t.shape,n.shape);let o={a:t,b:n};return S.runKernel(fr,o)}var fc=R({maximum_:MF});function OF(r,e=null,t=!1){let o={x:E(r,"x","mean")},s={axis:e,keepDims:t};return S.runKernel(zr,o,s)}var hc=R({mean_:OF});function BF(r,e,t=0){let n=E(r,"x","pad");if(n.rank===0)throw new Error("pad(scalar) is not defined. Pass non-scalar to pad");let o={paddings:e,constantValue:t},s={x:n};return S.runKernel(qr,s,o)}var Ki=R({pad_:BF});function LF(r,e){let t=E(r,"x","prelu"),n=E(e,"alpha","prelu"),o={x:t,alpha:n};return S.runKernel(Kr,o)}var fw=R({prelu_:LF});function hw(r,e=!1){console.log(r.toString(e))}function GF(r){let t={x:E(r,"x","relu")};return S.runKernel($n,t)}var Xi=R({relu_:GF});function UF(r){let t={x:E(r,"x","relu6")};return S.runKernel(Dn,t)}var ji=R({relu6_:UF});function WF(r,e){let n={x:E(r,"x","reverse")},o={dims:e};return S.runKernel(Xr,n,o)}var gw=R({reverse_:WF});function VF(r,e=-1){let t=E(r,"logits","softmax","float32");if(e===-1&&(e=t.rank-1),e!==t.rank-1)throw Error(`Softmax along a non-last dimension is not yet supported. Logits was rank ${t.rank} and dim was ${e}`);let n={logits:t},o={dim:e};return S.runKernel(Yr,n,o)}var Yi=R({softmax_:VF});function xw(r,e){let t=[];for(let s=0;s<e.length;s++)e[s]&&t.push(s);let n=Ee(r,"int32"),o=Ee([t.length,r.length],"int32");for(let s=0;s<t.length;s++){let i=n.indexToLoc(t[s]),u=s*r.length;o.values.set(i,u)}return o.toTensor()}var Zi={};Jt(Zi,{conv2d:()=>bw,depthwiseConv2d:()=>yw,matMul:()=>Cw});function Ko(r,e,t){if(t==null||t==="linear")return r;if(t==="relu")return $(r,Xn(e));throw new Error(`Cannot compute gradient for fused activation ${t}.`)}function Xo(r,e){let t=e,n=Te(r.shape,e.shape);return n.length>0&&(t=fe(t,n)),O(t,r.shape)}function jo(r,e,t,n){if(e==="linear")return r;if(e==="relu")return Xi(r);if(e==="elu")return lw(r);if(e==="relu6")return ji(r);if(e==="prelu")return fw(r,t);if(e==="leakyrelu")return mw(r,n);if(e==="sigmoid")return sn(r);throw new Error(`Unknown fused activation ${e}.`)}var Yo=(r,e)=>!(r>0)||e==="linear";function zF({x:r,filter:e,strides:t,pad:n,dataFormat:o="NHWC",dilations:s=[1,1],dimRoundingMode:i,bias:u,activation:l="linear",preluActivationWeights:a,leakyreluAlpha:c}){if(l=l||"linear",Yo(S.state.gradientDepth,l)===!1){T(o==="NHWC",()=>`Error in fused conv2d: got dataFormat of ${o} but only NHWC is currently supported for the case of gradient depth is 0 and the activation is not linear.`);let A=Yl(r,e,t,n,o,s,i);return u!=null&&(A=Q(A,u)),jo(A,l,a,c)}let p=E(r,"x","conv2d","float32"),m=E(e,"filter","conv2d","float32"),d=p,f=!1;p.rank===3&&(f=!0,d=O(p,[1,p.shape[0],p.shape[1],p.shape[2]])),T(d.rank===4,()=>`Error in fused conv2d: input must be rank 4, but got rank ${d.rank}.`),T(m.rank===4,()=>`Error in fused conv2d: filter must be rank 4, but got rank ${m.rank}.`),Ge("fused conv2d",n,i);let h=o==="NHWC"?d.shape[3]:d.shape[1];T(m.shape[2]===h,()=>`Error in conv2d: depth of input (${h}) must match input depth for filter ${m.shape[2]}.`),T(Wt(t,s),()=>`Error in conv2D: Either strides or dilations must be 1. Got strides ${t} and dilations '${s}'`);let g=Lo(d.shape,m.shape,t,s,n,i),x;u!=null&&(x=E(u,"bias","fused conv2d"),[x]=Se(x,p),o==="NHWC"?pe(g.outShape,x.shape):(T(x.shape.length<=1,()=>`Error in fused conv2d: only supports scalar or 1-D Tensor bias for NCHW format but got the bias of rank-${x.shape.length}.`),T(x.shape.length===0||x.shape[0]===g.outChannels||x.shape[0]===1,()=>`Error in fused conv2d: bias shape (${x.shape}) is not compatible with the number of output channels (${g.outChannels})`)));let y;if(a!=null){let A=a.shape;if(T(A.length<=1||A.length===3,()=>`Error in fused conv2d: only supports scalar, 1-D Tensor or 3-D Tensor PReLU activation weights but got a tensor of rank-${A.length}.`),A.length===1)T(A[0]===1||A[0]===g.outChannels,()=>`Error in fused conv2d: PReLU activation weights (${A}) is not compatible with the number of output channels (${g.outChannels}).`);else if(A.length===3)try{pe(A,g.outShape)}catch{let P=`Error in fused conv2d: PReLU activation weights (${A}) is not compatible with the output shape of the conv2d (${g.outShape}).`;throw Error(P)}y=E(a,"prelu weights","fused conv2d")}let w=(A,F)=>{T(o==="NHWC",()=>`Error in gradient of fused conv2D: got dataFormat of ${o} but only NHWC is currently supported.`);let[P,M,B,U]=F,z=Ko(A,B,l);T(Ut(s),()=>`Error in gradient of fused conv2D: dilation rates greater than 1 are not yet supported in gradients. Got dilations '${s}'`);let ne=jl(M.shape,z,P,t,n),ie=ga(M,z,P.shape,t,n),me=[ne,ie];if(U!=null){let Ie=Xo(U,z);me.push(Ie)}return me},v={x:d,filter:m,bias:x,preluActivationWeights:y},_={strides:t,pad:n,dataFormat:o,dilations:s,dimRoundingMode:i,activation:l,leakyreluAlpha:c};return u==null?kr((F,P,M)=>{let B=S.runKernel(Vn,v,_);return M([P,F,B]),f&&(B=O(B,[B.shape[1],B.shape[2],B.shape[3]])),{value:B,gradFunc:w}})(d,m):kr((F,P,M,B)=>{let U=S.runKernel(Vn,v,_);return B([P,F,U,M]),f&&(U=O(U,[U.shape[1],U.shape[2],U.shape[3]])),{value:U,gradFunc:w}})(d,m,x)}var bw=R({fusedConv2d_:zF});function HF({x:r,filter:e,strides:t,pad:n,dataFormat:o="NHWC",dilations:s=[1,1],dimRoundingMode:i,bias:u,activation:l="linear",preluActivationWeights:a,leakyreluAlpha:c}){if(Yo(S.state.gradientDepth,l)===!1){let _=uw(r,e,t,n,o,s,i);return u!=null&&(_=Q(_,u)),jo(_,l,a,c)}let p=E(r,"x","depthwiseConv2d","float32"),m=E(e,"filter","depthwiseConv2d","float32"),d=p,f=!1;p.rank===3&&(f=!0,d=O(p,[1,p.shape[0],p.shape[1],p.shape[2]])),T(d.rank===4,()=>`Error in fused depthwiseConv2d: input must be rank 4, but got rank ${d.rank}.`),T(m.rank===4,()=>`Error in fused depthwiseConv2d: filter must be rank 4, but got rank ${m.rank}.`),T(d.shape[3]===m.shape[2],()=>`Error in fused depthwiseConv2d: number of input channels (${d.shape[3]}) must match the inChannels dimension in filter ${m.shape[2]}.`),s==null&&(s=[1,1]),T(Wt(t,s),()=>`Error in fused depthwiseConv2d: Either strides or dilations must be 1. Got strides ${t} and dilations '${s}'`),Ge("fused depthwiseConv2d",n,i);let h=Lo(d.shape,m.shape,t,s,n,i,!0),g;u!=null&&(g=E(u,"bias","fused conv2d"),[g]=Se(g,p),pe(h.outShape,g.shape));let x;a!=null&&(x=E(a,"prelu weights","fused depthwiseConv2d"));let y=(_,A)=>{T(Ut(s),()=>`Error in gradient of fused depthwiseConv2d: dilation rates greater than 1 are not yet supported. Got dilations '${s}'`);let[F,P,M,B]=A,U=Ko(_,M,l),z=ec(P.shape,U,F,t,n,s,i),ne=Jl(P,U,F.shape,t,n,s,i);if(B!=null){let ie=Xo(g,U);return[z,ne,ie]}return[z,ne]},w={x:d,filter:m,bias:g,preluActivationWeights:x},v={strides:t,pad:n,dataFormat:o,dilations:s,dimRoundingMode:i,activation:l,leakyreluAlpha:c};return u==null?kr((A,F,P)=>{let M=S.runKernel(zn,w,v);return P([F,A,M]),f&&(M=O(M,[M.shape[1],M.shape[2],M.shape[3]])),{value:M,gradFunc:y}})(d,m):kr((A,F,P,M)=>{let B=S.runKernel(zn,w,v);return M([F,A,B,P]),f&&(B=O(B,[B.shape[1],B.shape[2],B.shape[3]])),{value:B,gradFunc:y}})(d,m,g)}var yw=R({fusedDepthwiseConv2d_:HF});function qF({a:r,b:e,transposeA:t=!1,transposeB:n=!1,bias:o,activation:s="linear",preluActivationWeights:i,leakyreluAlpha:u=.2}){if(Yo(S.state.gradientDepth,s)===!1){let U=je(r,e,t,n);return o!=null&&(U=Q(U,o)),jo(U,s,i,u)}let l=E(r,"a","fused matMul"),a=E(e,"b","fused matMul");[l,a]=Se(l,a);let c=t?l.shape[l.rank-2]:l.shape[l.rank-1],p=n?a.shape[a.rank-1]:a.shape[a.rank-2],m=t?l.shape[l.rank-1]:l.shape[l.rank-2],d=n?a.shape[a.rank-2]:a.shape[a.rank-1],f=l.shape.slice(0,-2),h=a.shape.slice(0,-2),g=Ae(f),x=Ae(h);T(c===p,()=>`Error in fused matMul: inner shapes (${c}) and (${p}) of Tensors with shapes ${l.shape} and ${a.shape} and transposeA=${t} and transposeB=${n} must match.`);let w=pe(l.shape.slice(0,-2),a.shape.slice(0,-2)).concat([m,d]),v=t?O(l,[g,c,m]):O(l,[g,m,c]),_=n?O(a,[x,d,p]):O(a,[x,p,d]),A;o!=null&&(A=E(o,"bias","fused matMul"),[A]=Se(A,l),pe(w,A.shape));let F;i!=null&&(F=E(i,"prelu weights","fused matMul"));let P=(U,z)=>{let[ne,ie,me,Ie]=z,ae=Ko(O(U,me.shape),me,s),_e,Ve;if(!t&&!n?(_e=je(ae,ie,!1,!0),Ve=je(ne,ae,!0,!1)):!t&&n?(_e=je(ae,ie,!1,!1),Ve=je(ae,ne,!0,!1)):t&&!n?(_e=je(ie,ae,!1,!0),Ve=je(ne,ae,!1,!1)):(_e=je(ie,ae,!0,!0),Ve=je(ae,ne,!0,!0)),o!=null){let et=Xo(Ie,ae);return[_e,Ve,et]}else return[_e,Ve]},M={a:v,b:_,bias:A,preluActivationWeights:F},B={transposeA:t,transposeB:n,activation:s,leakyreluAlpha:u};return o==null?kr((z,ne,ie)=>{let me=S.runKernel(Wn,M,B);return ie([z,ne,me]),{value:O(me,w),gradFunc:P}})(v,_):kr((z,ne,ie,me)=>{let Ie=S.runKernel(Wn,M,B);return me([z,ne,Ie,ie]),{value:O(Ie,w),gradFunc:P}})(v,_,A)}var Cw=R({fusedMatMul_:qF});function ww(r,e,t){let n=KF(r,e,t),o=n<0?-(n+1):n;r.splice(o,0,e)}function KF(r,e,t){return jF(r,e,t||XF)}function XF(r,e){return r>e?1:r<e?-1:0}function jF(r,e,t){let n=0,o=r.length,s=0,i=!1;for(;n<o;){s=n+(o-n>>>1);let u=t(e,r[s]);u>0?n=s+1:(o=s,i=!u)}return i?n:-n-1}function Iw(r,e,t,n,o){return og(r,e,t,n,o,0)}function Sw(r,e,t,n,o,s){return og(r,e,t,n,o,0,!1,s,!0)}function _w(r,e,t,n,o,s){return og(r,e,t,n,o,s,!0)}function og(r,e,t,n,o,s,i=!1,u=!1,l=!1){let a=[];for(let g=0;g<e.length;g++)e[g]>o&&a.push({score:e[g],boxIndex:g,suppressBeginIndex:0});a.sort(vw);let c=s>0?-.5/s:0,p=[],m=[];for(;p.length<t&&a.length>0;){let g=a.pop(),{score:x,boxIndex:y,suppressBeginIndex:w}=g;if(x<o)break;let v=!1;for(let _=p.length-1;_>=w;--_){let A=YF(r,y,p[_]);if(A>=n){v=!0;break}if(g.score=g.score*ZF(n,c,A),g.score<=o)break}g.suppressBeginIndex=p.length,v||(g.score===x?(p.push(y),m.push(g.score)):g.score>o&&ww(a,g,vw))}let d=p.length,f=t-d;u&&f>0&&(p.push(...new Array(f).fill(0)),m.push(...new Array(f).fill(0)));let h={selectedIndices:p};return i&&(h.selectedScores=m),l&&(h.validOutputs=d),h}function YF(r,e,t){let n=r.subarray(e*4,e*4+4),o=r.subarray(t*4,t*4+4),s=Math.min(n[0],n[2]),i=Math.min(n[1],n[3]),u=Math.max(n[0],n[2]),l=Math.max(n[1],n[3]),a=Math.min(o[0],o[2]),c=Math.min(o[1],o[3]),p=Math.max(o[0],o[2]),m=Math.max(o[1],o[3]),d=(u-s)*(l-i),f=(p-a)*(m-c);if(d<=0||f<=0)return 0;let h=Math.max(s,a),g=Math.max(i,c),x=Math.min(u,p),y=Math.min(l,m),w=Math.max(x-h,0)*Math.max(y-g,0);return w/(d+f-w)}function ZF(r,e,t){let n=Math.exp(e*t*t);return t<=r?n:0}function vw(r,e){return r.score-e.score||r.score===e.score&&e.boxIndex-r.boxIndex}var wt=class extends pc{minimize(e,t=!1,n){let{value:o,grads:s}=this.computeGradients(e,n);if(n!=null){let i=n.map(u=>({name:u.name,tensor:s[u.name]}));this.applyGradients(i)}else this.applyGradients(s);return tt(s),t?o:(o.dispose(),null)}get iterations(){return this.iterations_==null&&(this.iterations_=0),this.iterations_}incrementIterations(){this.iterations_=this.iterations+1}computeGradients(e,t){return rg(e,t)}dispose(){this.iterations_!=null&&tt(this.iterations_)}async saveIterations(){return this.iterations_==null&&(this.iterations_=0),{name:"iter",tensor:de(this.iterations_,"int32")}}async getWeights(){throw new Error("getWeights() is not implemented for this optimizer yet.")}async setWeights(e){throw new Error(`setWeights() is not implemented for this optimizer class ${this.getClassName()}`)}async extractIterations(e){return this.iterations_=(await e[0].tensor.data())[0],e.slice(1)}};Object.defineProperty(wt,Symbol.hasInstance,{value:r=>r.minimize!=null&&r.computeGradients!=null&&r.applyGradients!=null});var gc=class extends wt{static get className(){return"Adadelta"}constructor(e,t,n=null){super(),this.learningRate=e,this.rho=t,this.epsilon=n,this.accumulatedGrads=[],this.accumulatedUpdates=[],n==null&&(this.epsilon=S.backend.epsilon())}applyGradients(e){(Array.isArray(e)?e.map(n=>n.name):Object.keys(e)).forEach((n,o)=>{let s=S.registeredVariables[n],i=!1;this.accumulatedGrads[o]==null&&(this.accumulatedGrads[o]={originalName:`${n}/accum_grad`,variable:ye(()=>re(s).variable(i))}),this.accumulatedUpdates[o]==null&&(this.accumulatedUpdates[o]={originalName:`${n}/accum_var`,variable:ye(()=>re(s).variable(i))});let u=Array.isArray(e)?e[o].tensor:e[n];if(u==null)return;let l=this.accumulatedGrads[o].variable,a=this.accumulatedUpdates[o].variable;ye(()=>{let c=Q($(l,this.rho),$(xe(u),1-this.rho)),p=$(te(Je(Q(a,this.epsilon)),Je(Q(l,this.epsilon))),u),m=Q($(a,this.rho),$(xe(p),1-this.rho));l.assign(c),a.assign(m);let d=Q($(p,-this.learningRate),s);s.assign(d)})}),this.incrementIterations()}dispose(){this.accumulatedUpdates!=null&&(tt(this.accumulatedGrads.map(e=>e.variable)),tt(this.accumulatedUpdates.map(e=>e.variable)))}async getWeights(){let e=[...this.accumulatedGrads,...this.accumulatedUpdates];return[await this.saveIterations()].concat(e.map(t=>({name:t.originalName,tensor:t.variable})))}async setWeights(e){e=await this.extractIterations(e);let t=e.length/2,n=!1;this.accumulatedGrads=e.slice(0,t).map(o=>({originalName:o.name,variable:o.tensor.variable(n)})),this.accumulatedUpdates=e.slice(t,t*2).map(o=>({originalName:o.name,variable:o.tensor.variable(n)}))}getConfig(){return{learningRate:this.learningRate,rho:this.rho,epsilon:this.epsilon}}static fromConfig(e,t){return new e(t.learningRate,t.rho,t.epsilon)}};var xc=class extends wt{static get className(){return"Adagrad"}constructor(e,t=.1){super(),this.learningRate=e,this.initialAccumulatorValue=t,this.accumulatedGrads=[]}applyGradients(e){(Array.isArray(e)?e.map(n=>n.name):Object.keys(e)).forEach((n,o)=>{let s=S.registeredVariables[n];this.accumulatedGrads[o]==null&&(this.accumulatedGrads[o]={originalName:`${n}/accumulator`,variable:ye(()=>aw(s.shape,this.initialAccumulatorValue).variable(!1))});let i=Array.isArray(e)?e[o].tensor:e[n];if(i==null)return;let u=this.accumulatedGrads[o].variable;ye(()=>{let l=Q(u,xe(i));u.assign(l);let a=Q($(te(i,Je(Q(l,S.backend.epsilon()))),-this.learningRate),s);s.assign(a)})}),this.incrementIterations()}dispose(){this.accumulatedGrads!=null&&tt(this.accumulatedGrads.map(e=>e.variable))}async getWeights(){return[await this.saveIterations()].concat(this.accumulatedGrads.map(e=>({name:e.originalName,tensor:e.variable})))}async setWeights(e){e=await this.extractIterations(e);let t=!1;this.accumulatedGrads=e.map(n=>({originalName:n.name,variable:n.tensor.variable(t)}))}getConfig(){return{learningRate:this.learningRate,initialAccumulatorValue:this.initialAccumulatorValue}}static fromConfig(e,t){return new e(t.learningRate,t.initialAccumulatorValue)}};var bc=class extends wt{static get className(){return"Adam"}constructor(e,t,n,o=null){super(),this.learningRate=e,this.beta1=t,this.beta2=n,this.epsilon=o,this.accumulatedFirstMoment=[],this.accumulatedSecondMoment=[],ye(()=>{this.accBeta1=de(t).variable(),this.accBeta2=de(n).variable()}),o==null&&(this.epsilon=S.backend.epsilon())}applyGradients(e){let t=Array.isArray(e)?e.map(n=>n.name):Object.keys(e);ye(()=>{let n=ke(1,this.accBeta1),o=ke(1,this.accBeta2);t.forEach((s,i)=>{let u=S.registeredVariables[s],l=!1;this.accumulatedFirstMoment[i]==null&&(this.accumulatedFirstMoment[i]={originalName:`${s}/m`,variable:ye(()=>re(u).variable(l))}),this.accumulatedSecondMoment[i]==null&&(this.accumulatedSecondMoment[i]={originalName:`${s}/v`,variable:ye(()=>re(u).variable(l))});let a=Array.isArray(e)?e[i].tensor:e[s];if(a==null)return;let c=this.accumulatedFirstMoment[i].variable,p=this.accumulatedSecondMoment[i].variable,m=Q($(c,this.beta1),$(a,1-this.beta1)),d=Q($(p,this.beta2),$(xe(a),1-this.beta2)),f=te(m,n),h=te(d,o);c.assign(m),p.assign(d);let g=Q($(te(f,Q(Je(h),this.epsilon)),-this.learningRate),u);u.assign(g)}),this.accBeta1.assign($(this.accBeta1,this.beta1)),this.accBeta2.assign($(this.accBeta2,this.beta2))}),this.incrementIterations()}dispose(){this.accBeta1.dispose(),this.accBeta2.dispose(),this.accumulatedFirstMoment!=null&&tt(this.accumulatedFirstMoment.map(e=>e.variable)),this.accumulatedSecondMoment!=null&&tt(this.accumulatedSecondMoment.map(e=>e.variable))}async getWeights(){let e=[...this.accumulatedFirstMoment,...this.accumulatedSecondMoment];return[await this.saveIterations()].concat(e.map(t=>({name:t.originalName,tensor:t.variable})))}async setWeights(e){e=await this.extractIterations(e),ye(()=>{this.accBeta1.assign(zo(this.beta1,this.iterations_+1)),this.accBeta2.assign(zo(this.beta2,this.iterations_+1))});let t=e.length/2,n=!1;this.accumulatedFirstMoment=e.slice(0,t).map(o=>({originalName:o.name,variable:o.tensor.variable(n)})),this.accumulatedSecondMoment=e.slice(t,t*2).map(o=>({originalName:o.name,variable:o.tensor.variable(n)}))}getConfig(){return{learningRate:this.learningRate,beta1:this.beta1,beta2:this.beta2,epsilon:this.epsilon}}static fromConfig(e,t){return new e(t.learningRate,t.beta1,t.beta2,t.epsilon)}};var yc=class extends wt{static get className(){return"Adamax"}constructor(e,t,n,o=null,s=0){super(),this.learningRate=e,this.beta1=t,this.beta2=n,this.epsilon=o,this.decay=s,this.accumulatedFirstMoment=[],this.accumulatedWeightedInfNorm=[],ye(()=>{this.iteration=de(0).variable(),this.accBeta1=de(t).variable()}),o==null&&(this.epsilon=S.backend.epsilon())}applyGradients(e){let t=Array.isArray(e)?e.map(n=>n.name):Object.keys(e);ye(()=>{let n=ke(1,this.accBeta1),o=te(-this.learningRate,Q($(this.iteration,this.decay),1));t.forEach((s,i)=>{let u=S.registeredVariables[s],l=!1;this.accumulatedFirstMoment[i]==null&&(this.accumulatedFirstMoment[i]={originalName:`${s}/m`,variable:re(u).variable(l)}),this.accumulatedWeightedInfNorm[i]==null&&(this.accumulatedWeightedInfNorm[i]={originalName:`${s}/v`,variable:re(u).variable(l)});let a=Array.isArray(e)?e[i].tensor:e[s];if(a==null)return;let c=this.accumulatedFirstMoment[i].variable,p=this.accumulatedWeightedInfNorm[i].variable,m=Q($(c,this.beta1),$(a,1-this.beta1)),d=$(p,this.beta2),f=Hi(a),h=fc(d,f);c.assign(m),p.assign(h);let g=Q($(te(o,n),te(m,Q(h,this.epsilon))),u);u.assign(g)}),this.iteration.assign(Q(this.iteration,1)),this.accBeta1.assign($(this.accBeta1,this.beta1))}),this.incrementIterations()}dispose(){this.accBeta1.dispose(),this.iteration.dispose(),this.accumulatedFirstMoment!=null&&tt(this.accumulatedFirstMoment.map(e=>e.variable)),this.accumulatedWeightedInfNorm!=null&&tt(this.accumulatedWeightedInfNorm.map(e=>e.variable))}async getWeights(){throw new Error("getWeights() is not implemented for Adamax yet.")}async setWeights(e){throw new Error("setWeights() is not implemented for Adamax yet.")}getConfig(){return{learningRate:this.learningRate,beta1:this.beta1,beta2:this.beta2,epsilon:this.epsilon,decay:this.decay}}static fromConfig(e,t){return new e(t.learningRate,t.beta1,t.beta2,t.epsilon,t.decay)}};var Sa=class extends wt{static get className(){return"SGD"}constructor(e){super(),this.learningRate=e,this.setLearningRate(e)}applyGradients(e){(Array.isArray(e)?e.map(n=>n.name):Object.keys(e)).forEach((n,o)=>{let s=Array.isArray(e)?e[o].tensor:e[n];if(s==null)return;let i=S.registeredVariables[n];ye(()=>{let u=Q($(this.c,s),i);i.assign(u)})}),this.incrementIterations()}setLearningRate(e){this.learningRate=e,this.c!=null&&this.c.dispose(),this.c=Ay(de(-e))}dispose(){this.c.dispose()}async getWeights(){return[await this.saveIterations()]}async setWeights(e){if(e=await this.extractIterations(e),e.length!==0)throw new Error("SGD optimizer does not have settable weights.")}getConfig(){return{learningRate:this.learningRate}}static fromConfig(e,t){return new e(t.learningRate)}};var Cc=class extends Sa{static get className(){return"Momentum"}constructor(e,t,n=!1){super(e),this.learningRate=e,this.momentum=t,this.useNesterov=n,this.accumulations=[],this.m=de(this.momentum)}applyGradients(e){(Array.isArray(e)?e.map(n=>n.name):Object.keys(e)).forEach((n,o)=>{let s=S.registeredVariables[n];this.accumulations[o]==null&&(this.accumulations[o]={originalName:`${n}/momentum`,variable:ye(()=>re(s).variable(!1))});let i=this.accumulations[o].variable,u=Array.isArray(e)?e[o].tensor:e[n];u!=null&&ye(()=>{let l,a=Q($(this.m,i),u);this.useNesterov?l=Q($(this.c,Q(u,$(a,this.m))),s):l=Q($(this.c,a),s),i.assign(a),s.assign(l)})}),this.incrementIterations()}dispose(){this.m.dispose(),this.accumulations!=null&&tt(this.accumulations.map(e=>e.variable))}setMomentum(e){this.momentum=e}async getWeights(){return[await this.saveIterations()].concat(this.accumulations.map(e=>({name:e.originalName,tensor:e.variable})))}async setWeights(e){e=await this.extractIterations(e);let t=!1;this.accumulations=e.map(n=>({originalName:n.name,variable:n.tensor.variable(t)}))}getConfig(){return{learningRate:this.learningRate,momentum:this.momentum,useNesterov:this.useNesterov}}static fromConfig(e,t){return new e(t.learningRate,t.momentum,t.useNesterov)}};var wc=class extends wt{static get className(){return"RMSProp"}constructor(e,t=.9,n=0,o=null,s=!1){if(super(),this.learningRate=e,this.decay=t,this.momentum=n,this.epsilon=o,this.accumulatedMeanSquares=[],this.accumulatedMoments=[],this.accumulatedMeanGrads=[],this.centered=s,o==null&&(this.epsilon=S.backend.epsilon()),e==null)throw new Error("learningRate for RMSPropOptimizer must be defined.")}applyGradients(e){(Array.isArray(e)?e.map(n=>n.name):Object.keys(e)).forEach((n,o)=>{let s=S.registeredVariables[n],i=!1;this.accumulatedMeanSquares[o]==null&&(this.accumulatedMeanSquares[o]={originalName:`${n}/rms`,variable:ye(()=>re(s).variable(i))}),this.accumulatedMoments[o]==null&&(this.accumulatedMoments[o]={originalName:`${n}/momentum`,variable:ye(()=>re(s).variable(i))}),this.accumulatedMeanGrads[o]==null&&this.centered&&(this.accumulatedMeanGrads[o]={originalName:`${n}/mg`,variable:ye(()=>re(s).variable(i))});let u=Array.isArray(e)?e[o].tensor:e[n];if(u==null)return;let l=this.accumulatedMeanSquares[o].variable,a=this.accumulatedMoments[o].variable;ye(()=>{let c=Q($(l,this.decay),$(xe(u),1-this.decay));if(this.centered){let p=this.accumulatedMeanGrads[o].variable,m=Q($(p,this.decay),$(u,1-this.decay)),d=te($(u,this.learningRate),Je(ke(c,Q(xe(m),this.epsilon)))),f=Q($(a,this.momentum),d);l.assign(c),p.assign(m),a.assign(f);let h=ke(s,f);s.assign(h)}else{let p=Q($(l,this.decay),$(xe(u),1-this.decay)),m=Q($(a,this.momentum),te($(u,this.learningRate),Je(Q(p,this.epsilon))));l.assign(p),a.assign(m);let d=ke(s,m);s.assign(d)}})}),this.incrementIterations()}dispose(){this.accumulatedMeanSquares!=null&&tt(this.accumulatedMeanSquares.map(e=>e.variable)),this.accumulatedMeanGrads!=null&&this.centered&&tt(this.accumulatedMeanGrads.map(e=>e.variable)),this.accumulatedMoments!=null&&tt(this.accumulatedMoments.map(e=>e.variable))}async getWeights(){let e=[...this.accumulatedMeanSquares,...this.accumulatedMoments];return this.centered&&e.push(...this.accumulatedMeanGrads),[await this.saveIterations()].concat(e.map(t=>({name:t.originalName,tensor:t.variable})))}async setWeights(e){e=await this.extractIterations(e);let t=this.centered?e.length/3:e.length/2,n=!1;this.accumulatedMeanSquares=e.slice(0,t).map(o=>({originalName:o.name,variable:o.tensor.variable(n)})),this.accumulatedMoments=e.slice(t,t*2).map(o=>({originalName:o.name,variable:o.tensor.variable(n)})),this.centered&&(this.accumulatedMeanGrads=e.slice(t*2,t*3).map(o=>({originalName:o.name,variable:o.tensor.variable(n)})))}getConfig(){return{learningRate:this.learningRate,decay:this.decay,momentum:this.momentum,epsilon:this.epsilon,centered:this.centered}}static fromConfig(e,t){return new e(t.learningRate,t.decay,t.momentum,t.epsilon,t.centered)}};var QF=typeof requestAnimationFrame<"u"?requestAnimationFrame:typeof setImmediate<"u"?setImmediate:r=>r();function sg(){return new Promise(r=>QF(()=>r()))}var C={};Jt(C,{ERF_A1:()=>dD,ERF_A2:()=>fD,ERF_A3:()=>hD,ERF_A4:()=>gD,ERF_A5:()=>xD,ERF_P:()=>mD,PARALLELIZE_THRESHOLD:()=>vc,RowPartitionType:()=>Tr,SELU_SCALE:()=>ig,SELU_SCALEALPHA:()=>ag,applyActivation:()=>jo,assertAndGetBroadcastShape:()=>pe,assertAxesAreInnerMostDims:()=>m$,assertParamsConsistent:()=>JF,assignToTypedArray:()=>ID,axesAreInnerMostDims:()=>Ph,calculateShapes:()=>XC,checkEinsumDimSizes:()=>ND,checkPadOnDimRoundingMode:()=>Ge,combineLocations:()=>ky,combineRaggedTensorToTensorShapes:()=>tD,complexWithEvenIndex:()=>CD,complexWithOddIndex:()=>wD,computeConv2DInfo:()=>Lo,computeConv3DInfo:()=>ty,computeDefaultPad:()=>Dh,computeDilation2DInfo:()=>UR,computeOptimalWindowSize:()=>sD,computeOutAndReduceShapes:()=>Mh,computeOutShape:()=>eD,computePool2DInfo:()=>WR,computePool3DInfo:()=>VR,convertConv2DDataFormat:()=>ry,decodeEinsumEquation:()=>TD,eitherStridesOrDilationsAreOne:()=>Wt,expandShapeToKeepDim:()=>Zl,exponent:()=>_D,exponents:()=>SD,fromStringArrayToUint8:()=>YD,fromUint8ToStringArray:()=>jD,getAxesPermutation:()=>Oh,getBroadcastDims:()=>Hb,getComplexWithIndex:()=>vD,getEinsumComputePath:()=>AD,getEinsumPermutation:()=>ED,getFusedBiasGradient:()=>Xo,getFusedDyActivation:()=>Ko,getImageCenter:()=>aD,getInnerMostAxes:()=>d$,getPermuted:()=>uD,getRaggedRank:()=>nD,getReductionAxes:()=>Te,getReshaped:()=>iD,getReshapedPermuted:()=>lD,getRowPartitionTypesHelper:()=>rD,getSliceBeginCoords:()=>cD,getSliceSize:()=>pD,getSparseFillEmptyRowsIndicesDenseShapeMismatch:()=>DD,getSparseFillEmptyRowsNegativeIndexErrorMessage:()=>PD,getSparseFillEmptyRowsOutOfRangeIndexErrorMessage:()=>MD,getSparseReshapeEmptyTensorZeroOutputDimErrorMessage:()=>LD,getSparseReshapeInputOutputMismatchErrorMessage:()=>UD,getSparseReshapeInputOutputMultipleErrorMessage:()=>GD,getSparseReshapeMultipleNegativeOneOutputDimErrorMessage:()=>OD,getSparseReshapeNegativeOutputDimErrorMessage:()=>BD,getSparseSegmentReductionIndicesOutOfRangeErrorMessage:()=>HD,getSparseSegmentReductionNegativeSegmentIdsErrorMessage:()=>WD,getSparseSegmentReductionNonIncreasingSegmentIdsErrorMessage:()=>VD,getSparseSegmentReductionSegmentIdOutOfRangeErrorMessage:()=>zD,getUndoAxesPermutation:()=>Li,isIdentityPermutation:()=>RD,log:()=>cR,mergeRealAndImagArrays:()=>bD,prepareAndValidate:()=>qC,prepareSplitSize:()=>FD,segment_util:()=>lg,shouldFuse:()=>Yo,slice_util:()=>Ye,splitRealAndImagArrays:()=>yD,stridesOrDilationsArePositive:()=>Kl,tupleValuesAreOne:()=>Ut,upcastType:()=>dt,validateDefaultValueShape:()=>oD,validateInput:()=>KC,validateUpdateShape:()=>jh,warn:()=>Cr});function JF(r,e){let t=r[0].length;r.forEach((o,s)=>{T(o.length===t,()=>`Error in concat${t}D: rank of tensors[${s}] must be the same as the rank of the rest (${t})`)}),T(e>=0&&e<t,()=>`Error in concat${t}D: axis must be between 0 and ${t-1}.`);let n=r[0];r.forEach((o,s)=>{for(let i=0;i<t;i++)T(i===e||o[i]===n[i],()=>`Error in concat${t}D: Shape of tensors[${s}] (${o}) does not match the shape of the rest (${n}) along the non-concatenated axis ${s}.`)})}function eD(r,e){let t=r[0].slice();for(let n=1;n<r.length;n++)t[e]+=r[n][e];return t}var Tr;(function(r){r[r.FIRST_DIM_SIZE=0]="FIRST_DIM_SIZE",r[r.VALUE_ROWIDS=1]="VALUE_ROWIDS",r[r.ROW_LENGTHS=2]="ROW_LENGTHS",r[r.ROW_SPLITS=3]="ROW_SPLITS",r[r.ROW_LIMITS=4]="ROW_LIMITS",r[r.ROW_STARTS=5]="ROW_STARTS"})(Tr||(Tr={}));function tD(r,e,t){let n=new Array;if(t==null&&e==null)return n;if(e==null)for(;n.length<r+t.length;)n.push(-1);else n=e.slice();if(t==null)return n;if(r+t.length!==n.length)throw new Error(`rt input.shape and shape=${e} are incompatible: rt input.rank = ${r+t.length}, but shape.rank = ${n.length}`);for(let o=1;o<t.length;++o){let s=t[o],i=n[n.length-t.length+o],u=n[i];if(s>=0)if(u>=0){if(u!==s)throw new Error(`rt input.shape and shape=${e} are incompatible: rt input.shape[${o+r}] = ${s} but shape[${o+r}] = ${u}`)}else n[i]=s}return n}function rD(r){let e={FIRST_DIM_SIZE:Tr.FIRST_DIM_SIZE,VALUE_ROWIDS:Tr.VALUE_ROWIDS,ROW_LENGTHS:Tr.ROW_LENGTHS,ROW_SPLITS:Tr.ROW_SPLITS,ROW_LIMITS:Tr.ROW_LIMITS,ROW_STARTS:Tr.ROW_STARTS},t=[];for(let n of r)if(n in e)t.push(e[n]);else break;return t}function nD(r){return r.length===0?0:r[0]===Tr.FIRST_DIM_SIZE?r.length-1:r.length}function oD(r,e){if(r==null||e==null)return;let t=r.length,n=e.length;if(t>=n)throw new Error(`defaultValue.shape=${r} and ragged tensor flatValues.shape=${e}, are incompatible: defaultValue.rank = ${t} must be less than ragged tensor input flatValues.rank = ${n})`);for(let o=0;o<Math.min(t,n-1);++o){let s=r[o],i=e[o+1];if(s>=0&&i>=0&&s!==1&&s!==i)throw new Error(`defaultValue.shape=${r}, and ragged tensor input flatValues.shape=${e} are incompatible: defaultValue.shape[${o-r.length}] = ${s} but ragged tensor input.flatValues.shape[${o-r.length}] = ${i}`)}}var vc=30;function sD(r){return r<=vc?r:ra(r,Math.floor(Math.sqrt(r)))}function aD(r,e,t){let n=t*(typeof r=="number"?r:r[0]),o=e*(typeof r=="number"?r:r[1]);return[n,o]}function iD(r,e,t,n=!0){let o=[];if(n)o=o.concat(e.slice(0)),o.push(r[0]/t),o=o.concat(r.slice(1));else{o=o.concat(r[0]);let s=e.length;for(let i=0;i<s;++i)o=o.concat([r[i+1]/e[i],e[i]]);o=o.concat(r.slice(s+1))}return o}function uD(r,e,t=!0){let n=[];if(t){n.push(e);for(let o=e+1;o<r;++o)o<=2*e?(n.push(o),n.push(o-(e+1))):n.push(o)}else{let o=[],s=[];for(let i=1;i<r;++i)i>=e*2+1||i%2===1?s.push(i):o.push(i);n.push(...o),n.push(0),n.push(...s)}return n}function lD(r,e,t,n=!0){let o=[];n?o.push(r[0]/t):o.push(r[0]*t);for(let s=1;s<r.length;++s)s<=e.length?n?o.push(e[s-1]*r[s]):o.push(r[s]/e[s-1]):o.push(r[s]);return o}function cD(r,e){let t=[0];for(let n=0;n<e;++n)t.push(r[n][0]);return t}function pD(r,e,t){let n=r.slice(0,1);for(let o=0;o<t;++o)n.push(r[o+1]-e[o][0]-e[o][1]);return n}var ag=1.7580993408473768,ig=1.0507009873554805;var mD=.3275911,dD=.254829592,fD=-.284496736,hD=1.421413741,gD=-1.453152027,xD=1.061405429;function bD(r,e){if(r.length!==e.length)throw new Error(`Cannot merge real and imag arrays of different lengths. real:${r.length}, imag: ${e.length}.`);let t=new Float32Array(r.length*2);for(let n=0;n<t.length;n+=2)t[n]=r[n/2],t[n+1]=e[n/2];return t}function yD(r){let e=new Float32Array(r.length/2),t=new Float32Array(r.length/2);for(let n=0;n<r.length;n+=2)e[n/2]=r[n],t[n/2]=r[n+1];return{real:e,imag:t}}function CD(r){let e=Math.ceil(r.length/4),t=new Float32Array(e),n=new Float32Array(e);for(let o=0;o<r.length;o+=4)t[Math.floor(o/4)]=r[o],n[Math.floor(o/4)]=r[o+1];return{real:t,imag:n}}function wD(r){let e=Math.floor(r.length/4),t=new Float32Array(e),n=new Float32Array(e);for(let o=2;o<r.length;o+=4)t[Math.floor(o/4)]=r[o],n[Math.floor(o/4)]=r[o+1];return{real:t,imag:n}}function vD(r,e){let t=r[e*2],n=r[e*2+1];return{real:t,imag:n}}function ID(r,e,t,n){r[n*2]=e,r[n*2+1]=t}function SD(r,e){let t=new Float32Array(r/2),n=new Float32Array(r/2);for(let o=0;o<Math.ceil(r/2);o++){let s=(e?2:-2)*Math.PI*(o/r);t[o]=Math.cos(s),n[o]=Math.sin(s)}return{real:t,imag:n}}function _D(r,e,t){let n=(t?2:-2)*Math.PI*(r/e),o=Math.cos(n),s=Math.sin(n);return{real:o,imag:s}}var ug="->",kD=/->/g,kw=",",Tw="...";function TD(r,e){r=r.replace(/\s/g,"");let t=(r.length-r.replace(kD,"").length)/ug.length;if(t<1)throw new Error("Equations without an arrow are not supported.");if(t>1)throw new Error(`Equation must contain exactly one arrow ("${ug}").`);let[n,o]=r.split(ug);T(n.indexOf(Tw)===-1,()=>`The ellipsis notation ("${Tw}") is not supported yet.`);let s=n.split(kw),i=s.length;if(e!==i)throw new Error(`Expected ${i} input tensors, received ${e}`);if(i>2)throw new Error("Support for more than 2 input tensors is not implemented yet.");let u=[];for(let m=0;m<o.length;++m){let d=o[m];if(!s.some(f=>f.indexOf(d)!==-1))throw new Error(`Output subscripts contain the label ${d} not present in the input subscripts.`);u.indexOf(d)===-1&&u.push(d)}for(let m=0;m<n.length;++m){let d=n[m];u.indexOf(d)===-1&&d!==kw&&u.push(d)}let l=new Array(s.length);for(let m=0;m<i;++m){if(new Set(s[m].split("")).size!==s[m].length)throw new Error(`Found duplicate axes in input component ${s[m]}. Support for duplicate axes in input is not implemented yet.`);l[m]=[];for(let d=0;d<s[m].length;++d)l[m].push(u.indexOf(s[m][d]))}let a=u.length,c=o.length,p=[];for(let m=c;m<a;++m)p.push(m);return{allDims:u,summedDims:p,idDims:l}}function ED(r,e){let t=new Array(r);t.fill(-1);for(let o=0;o<e.length;++o)t[e[o]]=o;let n=[];for(let o=0;o<r;++o)t[o]===-1&&n.push(o);return t=t.filter(o=>o!==-1),{permutationIndices:t,expandDims:n}}function ND(r,e,t){let n=new Array(r);for(let o=0;o<t.length;++o){let s=t[o].shape;for(let i=0;i<e[o].length;++i)n[e[o][i]]===void 0?n[e[o][i]]=s[i]:T(n[e[o][i]]===s[i],()=>`Expected dimension ${n[e[o][i]]} at axis ${i} of input shaped ${JSON.stringify(s)}, but got dimension ${s[i]}`)}}function AD(r,e){let t=r,n=[],o=0;r.length===0&&t.push(-1),o=r.length+1;for(let i=0;i<o;++i)n.push([]);let s=[];for(let i=0;i<t.length;++i){let u=t[i],l=$D(e,u);for(let a of l)s.indexOf(a)===-1&&(n[i].push(a),s.push(a))}return{path:t,steps:n}}function RD(r){return r.every((e,t)=>e===t)}function $D(r,e){let t=[];for(let n=0;n<r.length;++n)(r[n].length===0||r[n].indexOf(e)!==-1||e===-1)&&t.push(n);return t}function FD(r,e,t=0){let n=[];if(typeof e=="number")T(r.shape[t]%e===0,()=>"Number of splits must evenly divide the axis."),n=new Array(e).fill(r.shape[t]/e);else{let o=e.reduce((i,u)=>(u===-1&&(i+=1),i),0);T(o<=1,()=>"There should be only one negative value in split array.");let s=e.indexOf(-1);if(s!==-1){let i=e.reduce((u,l)=>l>0?u+l:u);e[s]=r.shape[t]-i}T(r.shape[t]===e.reduce((i,u)=>i+u),()=>"The sum of sizes must match the size of the axis dimension."),n=e}return n}function DD(r){return`Received SparseTensor with denseShape[0] = 0 but
  indices.shape[0] = ${r}`}function PD(r,e){return`indices(${r}, 0) is invalid: ${e} < 0`}function MD(r,e,t){return`indices(${r}, 0) is invalid: ${e} >= ${t}`}function OD(r,e){return`only one output dimension may be -1, not both ${r} and ${e}`}function BD(r,e){return`size ${r} must be non-negative, not ${e}`}function LD(){return"reshape cannot infer the missing input size for an empty tensor unless all specified input sizes are non-zero"}function GD(r,e){let t=Ae(r),n=Ae(e);return`Input to reshape is a SparseTensor with ${t}
  dense values, but the requested shape requires a multiple of ${n}. inputShape=${r} outputShape= ${e}`}function UD(r,e){let t=Ae(r),n=Ae(e);return`Input to reshape is a tensor with ${t} dense values, but the requested shape has ${n}. inputShape=${r} outputShape=${e}`}function WD(){return"segment ids must be >= 0"}function VD(){return"segment ids are not increasing"}function zD(r,e){return`Segment id ${r} out of range [0, ${e}), possibly because segmentIds input is not sorted.`}function HD(r,e,t){return`Bad: indices[${r}] == ${e} out of range [0, ${t})`}var lg={};Jt(lg,{collectGatherOpShapeInfo:()=>XD,computeOutShape:()=>KD,segOpComputeOptimalWindowSize:()=>qD});function qD(r,e){let t=!1,n;for(r<=vc?(n=r,t=!0):n=ra(r,Math.floor(Math.sqrt(r)));!t;)n>e||n===r?t=!0:n=ra(r,n+1);return n}function KD(r,e,t){let n=[],o=r.length;for(let s=0;s<o;s++)s!==e?n.push(r[s]):n.push(t);return n}function XD(r,e,t,n){let o=e.shape.length,s=r.shape.length;if(n!==0&&(n<-o||n>o))throw new Error(`Expect batchDims in the range of [-${o}, ${o}], but got ${n}`);if(n<0&&(n+=o),n>s)throw new Error(`batchDims (${n}) must be less than rank(x) (
    ${s}).`);if(t<n)throw new Error(`batchDims (${n}) must be less than or equal to axis (${t}).`);for(let p=0;p<n;++p)if(r.shape[p]!==e.shape[p])throw new Error(`x.shape[${p}]: ${r.shape[p]} should be equal to indices.shape[${p}]: ${e.shape[p]}.`);let i=r.shape[t],u=[],l=1,a=1,c=1;for(let p=0;p<n;++p)u.push(r.shape[p]),l*=r.shape[p];for(let p=n;p<t;p++)u.push(r.shape[p]),a*=r.shape[p];for(let p=n;p<o;p++)u.push(e.shape[p]);for(let p=t+1;p<s;p++)u.push(r.shape[p]),c*=r.shape[p];return{batchSize:l,sliceSize:c,outerSize:a,dimSize:i,outputShape:u}}function jD(r){try{return r.map(e=>ua(e))}catch(e){throw new Error(`Failed to decode encoded string bytes into utf-8, error: ${e}`)}}function YD(r){return r.map(e=>ia(e))}var Er={};Jt(Er,{nonMaxSuppressionV3Impl:()=>Iw,nonMaxSuppressionV4Impl:()=>Sw,nonMaxSuppressionV5Impl:()=>_w,whereImpl:()=>xw});function ZD(r,e,t){let n=r.shape.slice();n[t]=1;let o=O(e,n),s=Jh(r,t,!0,!1),i=Jh(r,t,!0,!0),u=$(s,i);return $(o,u)}function QD(r,e,t){let n=r.shape.length,o=n-t.length,s=C.getAxesPermutation(t,n),i=r;s!=null&&(i=vr(r,s));let u=i.shape.slice(),a=u.splice(n-t.length,t.length).reduce((m,d)=>m*d,1);u.push(a);let c=i.reshape(u),p=ZD(c,e,o);if(p=p.reshape(i.shape),s!=null){let m=C.getUndoAxesPermutation(s);p=vr(p,m)}return p}var Ew={kernelName:Rn,inputsToSave:["x"],gradFunc:(r,e,t)=>{let[n]=e,{axis:o}=t,s=[];return o==null?s=n.shape.map((i,u)=>u):typeof o=="number"?s=[o]:s=o,{x:()=>QD(n,r,s)}}};var Nw={kernelName:wn,inputsToSave:["a","b"],gradFunc:(r,e)=>{let[t,n]=e,o=pe(t.shape,n.shape);return{a:()=>{let u=te(r,X(n,"float32")),l=Te(t.shape,o);return l.length>0?O(fe(u,l),t.shape):u},b:()=>{let u=$(r,X(t,"float32")),l=Te(n.shape,o);l.length>0&&(u=O(fe(u,l),n.shape));let a=xe(n);return He(te(u,X(a,"float32")))}}}};var Aw={kernelName:zs,inputsToSave:["x"],gradFunc:(r,e)=>{let[t]=e;return{x:()=>te(r,He(xe(t)))}}};var Rw={kernelName:Dn,inputsToSave:["x"],gradFunc:(r,e)=>{let[t]=e,n=$(fa(t,6),Xn(t));return{x:()=>$(r,X(n,"float32"))}}};var $w={kernelName:$n,inputsToSave:["x"],gradFunc:(r,e)=>{let[t]=e;return{x:()=>$(r,X(Xn(t),"float32"))}}};var Fw={kernelName:Fn,inputsToSave:["x"],gradFunc:(r,e)=>{let[t]=e;return{x:()=>O(r,t.shape)}}};var Dw={kernelName:Io,inputsToSave:["images"],gradFunc:(r,e,t)=>{let[n]=e,o={dy:r,images:n};return{images:()=>S.runKernel(So,o,t)}}};var Pw={kernelName:wo,inputsToSave:["images"],gradFunc:(r,e,t)=>{let[n]=e,o={dy:r,images:n};return{images:()=>S.runKernel(vo,o,t)}}};var Mw={kernelName:Xr,gradFunc:(r,e,t)=>{let{dims:n}=t,o=gt(n,r.shape);return{x:()=>gw(r,o)}}};var Ow={kernelName:Hs,gradFunc:r=>({x:()=>re(r)})};var Bw={kernelName:gr,inputsToSave:["x"],gradFunc:(r,e)=>{let[t]=e;return{x:()=>He(te(r,$(zo(t,1.5),2)))}}};var Lw={kernelName:Pn,inputsToSave:["condition"],gradFunc:(r,e)=>{let[t]=e;return{condition:()=>X(re(t),"float32"),t:()=>$(r,X(t,r.dtype)),e:()=>$(r,X(dw(t),r.dtype))}}};var Gw={kernelName:qs,inputsToSave:["x"],gradFunc:(r,e)=>{let[t]=e;return{x:()=>{let n=Ir(t,de(0)),o=de(ag),s=de(ig),i=$(r,s),u=$($(r,o),jn(X(t,"float32")));return Vt(n,i,u)}}}};var Uw={kernelName:xr,outputsToSave:[!0],gradFunc:(r,e)=>{let[t]=e;return{x:()=>$(r,$(t,ke(de(1),t)))}}};var Ww={kernelName:Ks,gradFunc:r=>({x:()=>re(r)})};var Vw={kernelName:"Sin",inputsToSave:["x"],gradFunc:(r,e)=>{let[t]=e;return{x:()=>$(dc(X(t,"float32")),r)}}};var zw={kernelName:Mn,inputsToSave:["x"],gradFunc:(r,e)=>{let[t]=e;return{x:()=>$(iw(X(t,"float32")),r)}}};var Hw={kernelName:jr,inputsToSave:["x"],gradFunc:(r,e,t)=>{let[n]=e,{begin:o,size:s}=t,i=n.shape,[u,l]=Zh(n,o,s),a=[];for(let c=0;c<r.rank;c++)a.push([u[c],i[c]-u[c]-l[c]]);return{x:()=>Ki(r,a)}}};var qw={kernelName:Yr,outputsToSave:[!0],gradFunc:(r,e,t)=>{let[n]=e,{dim:o}=t,s=!0,i=$(r,n);return{logits:()=>ke(i,$(fe(i,[o],s),n))}}};var Kw={kernelName:Xs,inputsToSave:["x"],gradFunc:(r,e)=>{let[t]=e;return{x:()=>$(r,sn(t))}}};var cg={kernelName:On,gradFunc:(r,e,t)=>{let{blockShape:n,paddings:o}=t;return{x:()=>sw(r,n,o)}}};var pg={kernelName:Bn,gradFunc:(r,e,t)=>{let{axis:n}=t;return{x:()=>qi(r,n)}}};var Xw={kernelName:br,inputsToSave:["x"],gradFunc:(r,e)=>{let[t]=e;return{x:()=>te(r,$(Je(X(t,"float32")),2))}}};var jw={kernelName:js,inputsToSave:["x"],gradFunc:(r,e)=>{let[t]=e;return{x:()=>$(r,$(X(t,"float32"),2))}}};var Yw={kernelName:Ln,inputsToSave:["a","b"],gradFunc:(r,e)=>{let[t,n]=e,o=de(2);return{a:()=>$(r,$(o,ke(t,n))),b:()=>$(r,$(o,ke(n,t)))}}};var Zw={kernelName:Zr,gradFunc:r=>({x:()=>re(r)})};var Qw={kernelName:"Sub",inputsToSave:["a","b"],gradFunc:(r,e)=>{let[t,n]=e,o=pe(t.shape,n.shape);return{a:()=>{let u=r,l=Te(t.shape,o);return l.length>0&&(u=fe(u,l)),O(u,t.shape)},b:()=>{let u=r,l=Te(n.shape,o);return l.length>0&&(u=fe(u,l)),O(He(u),n.shape)}}}};var Jw={kernelName:"Sum",inputsToSave:["x"],gradFunc:(r,e,t)=>{let[n]=e,o=n.shape.slice(),{axis:s}=t;gt(s,n.shape).forEach(a=>{o[a]=1});let u=O(r,o),l=$(u,Vo(n.shape,"float32"));return{x:()=>l}}};var ev={kernelName:"Tan",inputsToSave:["x"],gradFunc:(r,e)=>{let[t]=e;return{x:()=>te(r,xe(dc(t)))}}};var tv={kernelName:Ys,outputsToSave:[!0],gradFunc:(r,e)=>{let[t]=e;return{x:()=>$(ke(de(1),xe(t)),r)}}};var rv={kernelName:rr,inputsToSave:["x"],gradFunc:(r,e,t)=>{let[n]=e,{reps:o}=t;return{x:()=>{let i=re(n);if(n.rank===1)for(let u=0;u<o[0];++u)i=Q(i,rn(r,[u*n.shape[0]],[n.shape[0]]));else if(n.rank===2)for(let u=0;u<o[0];++u)for(let l=0;l<o[1];++l)i=Q(i,rn(r,[u*n.shape[0],l*n.shape[1]],[n.shape[0],n.shape[1]]));else if(n.rank===3)for(let u=0;u<o[0];++u)for(let l=0;l<o[1];++l)for(let a=0;a<o[2];++a)i=Q(i,rn(r,[u*n.shape[0],l*n.shape[1],a*n.shape[2]],[n.shape[0],n.shape[1],n.shape[2]]));else if(n.rank===4)for(let u=0;u<o[0];++u)for(let l=0;l<o[1];++l)for(let a=0;a<o[2];++a)for(let c=0;c<o[3];++c)i=Q(i,rn(r,[u*n.shape[0],l*n.shape[1],a*n.shape[2],c*n.shape[3]],[n.shape[0],n.shape[1],n.shape[2],n.shape[3]]));else throw new Error(`Gradient for tile operation is not implemented for rank-${n.rank} tensors yet.`);return i}}}};var nv={kernelName:nr,gradFunc:(r,e,t)=>{let n=t,{perm:o}=n,s=Li(o);return{x:()=>vr(r,s)}}};var ov={kernelName:Gn,gradFunc:(r,e,t)=>{let n=t,{axis:o}=n;return{value:()=>rc(r,o)}}};var sv={kernelName:Zs,inputsToSave:["segmentIds"],gradFunc:(r,e)=>{let[t]=e;return{x:()=>JD(r,t)}}};function JD(r,e){let t=fc(e,re(e)),n=pw(r,t),o=da(e,de(0,"int32")),s=n.rank-o.rank;for(let u=0;u<s;++u)o=cw(o,u+1);o=Xl(o,Vo(n.shape,"bool"));let i=re(n);return Vt(o,n,i)}var av={kernelName:Un,gradFunc:r=>({x:()=>re(r)})};var eP=[Hl,Vb,zb,qb,Kb,Xb,jb,Yb,Zb,Qb,Jb,ey,oy,ay,iy,ly,cy,py,my,dy,fy,gy,by,xy,wy,Iy,_y,Dy,Py,My,Nw,Oy,By,Ly,Gy,Uy,Vy,Wy,qy,Yy,Zy,Qy,Jy,eC,tC,rC,nC,oC,sC,iC,Bh,Bh,cC,mC,fC,hC,gC,xC,bC,CC,wC,vC,IC,SC,kC,Lh,Lh,EC,NC,Ew,Aw,Rw,$w,Fw,Dw,Pw,Mw,Ow,Bw,Lw,Gw,Uw,Ww,Vw,zw,Hw,qw,Kw,cg,cg,pg,pg,Xw,Yw,jw,Zw,Qw,Jw,ev,tv,rv,nv,ov,sv,av];for(let r of eP)hb(r);var mg=class{constructor(){this.messageName="setTimeoutCustom",this.functionRefs=[],this.handledMessageCount=0,this.hasEventListener=!1}fetch(e,t){return fetch(e,t)}now(){return performance.now()}encode(e,t){if(t!=="utf-8"&&t!=="utf8")throw new Error(`Browser's encoder only supports utf-8, but got ${t}`);return this.textEncoder==null&&(this.textEncoder=new TextEncoder),this.textEncoder.encode(e)}decode(e,t){return new TextDecoder(t).decode(e)}setTimeoutCustom(e,t){if(typeof window>"u"||!k().getBool("USE_SETTIMEOUTCUSTOM")){setTimeout(e,t);return}this.functionRefs.push(e),setTimeout(()=>{window.postMessage({name:this.messageName,index:this.functionRefs.length-1},"*")},t),this.hasEventListener||(this.hasEventListener=!0,window.addEventListener("message",n=>{if(n.source===window&&n.data.name===this.messageName){n.stopPropagation();let o=this.functionRefs[n.data.index];o(),this.handledMessageCount++,this.handledMessageCount===this.functionRefs.length&&(this.functionRefs=[],this.handledMessageCount=0)}},!0))}isTypedArray(e){return Ml(e)}};if(k().get("IS_BROWSER")){k().setPlatform("browser",new mg);try{zi.registerManager(_r.URL_SCHEME,new lc)}catch{}try{zi.registerManager(Sr.URL_SCHEME,new uc)}catch{}}var tP={importFetch:()=>iv()},dg;var fg=class{constructor(){this.util=gn("util"),this.textEncoder=new this.util.TextEncoder}fetch(e,t){return k().global.fetch!=null?k().global.fetch(e,t):(dg==null&&(dg=tP.importFetch()),dg(e,t))}now(){let e=process.hrtime();return e[0]*1e3+e[1]/1e6}encode(e,t){if(t!=="utf-8"&&t!=="utf8")throw new Error(`Node built-in encoder only supports utf-8, but got ${t}`);return this.textEncoder.encode(e)}decode(e,t){return e.length===0?"":new this.util.TextDecoder(t).decode(e)}isTypedArray(e){return this.util.types.isFloat32Array(e)||this.util.types.isInt32Array(e)||this.util.types.isUint8Array(e)||this.util.types.isUint8ClampedArray(e)}};k().get("IS_NODE")&&!k().get("IS_BROWSER")&&k().setPlatform("node",new fg);Rh();var rP={buffer:Ee,cast:X,clone:ha,print:hw};Ob(rP);var nP=[gc,xc,bc,yc,Cc,wc,Sa];function uv(){for(let r of nP)ow(r)}uv();var Zo={},Sc={alpha:!1,antialias:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,depth:!1,stencil:!1,failIfMajorPerformanceCaveat:!0};function lv(r,e){Zo[r]=e}function Ft(r,e){if(!(r in Zo)||e!=null){let n=sP(r,e);if(n!==null)Zo[r]=n;else return console.log("Could not get context for WebGL version",r),null}let t=Zo[r];return t==null||t.isContextLost()?(delete Zo[r],Ft(r)):(t.disable(t.DEPTH_TEST),t.disable(t.STENCIL_TEST),t.disable(t.BLEND),t.disable(t.DITHER),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SAMPLE_COVERAGE),t.enable(t.SCISSOR_TEST),t.enable(t.CULL_FACE),t.cullFace(t.BACK),Zo[r])}function oP(r){if(!k().getBool("IS_SAFARI")&&typeof OffscreenCanvas<"u"&&r===2)return new OffscreenCanvas(300,150);if(typeof document<"u")return document.createElement("canvas");throw new Error("Cannot create a canvas in this context")}function sP(r,e){if(r!==1&&r!==2)throw new Error("Cannot get WebGL rendering context, WebGL is disabled.");let t=e??oP(r);return t.addEventListener("webglcontextlost",n=>{n.preventDefault(),delete Zo[r]},!1),k().getBool("SOFTWARE_WEBGL_ENABLED")&&(Sc.failIfMajorPerformanceCaveat=!1),r===1?t.getContext("webgl",Sc)||t.getContext("experimental-webgl",Sc):t.getContext("webgl2",Sc)}var Qn;(function(r){r[r.DENSE=0]="DENSE",r[r.SHARED_BATCH=1]="SHARED_BATCH"})(Qn||(Qn={}));var at;(function(r){r[r.RENDER=0]="RENDER",r[r.UPLOAD=1]="UPLOAD",r[r.PIXELS=2]="PIXELS",r[r.DOWNLOAD=3]="DOWNLOAD"})(at||(at={}));var ot;(function(r){r[r.UNPACKED_FLOAT16=0]="UNPACKED_FLOAT16",r[r.UNPACKED_FLOAT32=1]="UNPACKED_FLOAT32",r[r.PACKED_4X1_UNSIGNED_BYTE=2]="PACKED_4X1_UNSIGNED_BYTE",r[r.PACKED_2X2_FLOAT32=3]="PACKED_2X2_FLOAT32",r[r.PACKED_2X2_FLOAT16=4]="PACKED_2X2_FLOAT16"})(ot||(ot={}));function Qo(r,e){return[e,r]}function cv(r,e){return r*e}function Qi(r){let e=b.sizeFromShape(r),t=Math.ceil(e/4);return b.sizeToSquarishShape(t)}function Nr(r,e){return[Math.max(1,Math.ceil(e/2)),Math.max(1,Math.ceil(r/2))]}function pv(r,e){let[t,n]=Nr(r,e);return t*n*4}function Ji(r,e){let t=r,n,o,s,i,u,l,a,c,p,m;return k().getNumber("WEBGL_VERSION")===2?(n=t.R32F,o=t.R16F,s=t.RGBA16F,i=t.RGBA32F,u=t.RED,a=4,c=1,p=t.HALF_FLOAT,m=t.FLOAT,l=t.RGBA8):(n=r.RGBA,o=r.RGBA,s=r.RGBA,i=t.RGBA,u=r.RGBA,a=4,c=4,p=e!=null?e.HALF_FLOAT_OES:null,m=r.FLOAT,l=r.RGBA),{internalFormatFloat:n,internalFormatHalfFloat:o,internalFormatPackedHalfFloat:s,internalFormatPackedFloat:i,textureFormatFloat:u,downloadTextureFormat:l,downloadUnpackNumChannels:a,defaultNumChannels:c,textureTypeHalfFloat:p,textureTypeFloat:m}}function H(r,e){let t=e();return k().getBool("DEBUG")&&aP(r),t}function aP(r){let e=r.getError();if(e!==r.NO_ERROR)throw new Error("WebGL Error: "+lP(r,e))}var iP=596e-10,uP=65504;function mv(r){return!!(k().getBool("WEBGL_RENDER_FLOAT32_ENABLED")||r===0||iP<Math.abs(r)&&Math.abs(r)<uP)}function lP(r,e){switch(e){case r.NO_ERROR:return"NO_ERROR";case r.INVALID_ENUM:return"INVALID_ENUM";case r.INVALID_VALUE:return"INVALID_VALUE";case r.INVALID_OPERATION:return"INVALID_OPERATION";case r.INVALID_FRAMEBUFFER_OPERATION:return"INVALID_FRAMEBUFFER_OPERATION";case r.OUT_OF_MEMORY:return"OUT_OF_MEMORY";case r.CONTEXT_LOST_WEBGL:return"CONTEXT_LOST_WEBGL";default:return`Unknown error code ${e}`}}function eu(r,e){return an(r,()=>r.getExtension(e),'Extension "'+e+'" not supported on this browser.')}function dv(r,e){let t=an(r,()=>r.createShader(r.VERTEX_SHADER),"Unable to create vertex WebGLShader.");if(H(r,()=>r.shaderSource(t,e)),H(r,()=>r.compileShader(t)),r.getShaderParameter(t,r.COMPILE_STATUS)===!1)throw console.log(r.getShaderInfoLog(t)),new Error("Failed to compile vertex shader.");return t}function fv(r,e){let t=an(r,()=>r.createShader(r.FRAGMENT_SHADER),"Unable to create fragment WebGLShader.");if(H(r,()=>r.shaderSource(t,e)),H(r,()=>r.compileShader(t)),k().get("ENGINE_COMPILE_ONLY"))return t;if(r.getShaderParameter(t,r.COMPILE_STATUS)===!1)throw Cg(e,r.getShaderInfoLog(t)),new Error("Failed to compile fragment shader.");return t}var cP=/ERROR: [0-9]+:([0-9]+):/g;function Cg(r,e){let t=cP.exec(e);if(t==null){console.log(`Couldn't parse line number in error: ${e}`),console.log(r);return}let n=+t[1],o=r.split(`
`),s=o.length.toString().length+2,i=o.map((p,m)=>b.rightPad((m+1).toString(),s)+p),u=0;for(let p=0;p<i.length;p++)u=Math.max(i[p].length,u);let l=i.slice(0,n-1),a=i.slice(n-1,n),c=i.slice(n);console.log(l.join(`
`)),console.log(e.split(`
`)[0]),console.log(`%c ${b.rightPad(a[0],u)}`,"border:1px solid red; background-color:#e3d2d2; color:#a61717"),console.log(c.join(`
`))}function hv(r){return an(r,()=>r.createProgram(),"Unable to create WebGLProgram.")}function gv(r,e){if(H(r,()=>r.linkProgram(e)),!k().get("ENGINE_COMPILE_ONLY")&&r.getProgramParameter(e,r.LINK_STATUS)===!1)throw console.log(r.getProgramInfoLog(e)),new Error("Failed to link vertex and fragment shaders.")}function kc(r,e){if(H(r,()=>r.validateProgram(e)),r.getProgramParameter(e,r.VALIDATE_STATUS)===!1)throw console.log(r.getProgramInfoLog(e)),new Error("Shader program validation failed.")}function xv(r,e){let t=an(r,()=>r.createBuffer(),"Unable to create WebGLBuffer");return H(r,()=>r.bindBuffer(r.ARRAY_BUFFER,t)),H(r,()=>r.bufferData(r.ARRAY_BUFFER,e,r.STATIC_DRAW)),t}function bv(r,e){let t=an(r,()=>r.createBuffer(),"Unable to create WebGLBuffer");return H(r,()=>r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t)),H(r,()=>r.bufferData(r.ELEMENT_ARRAY_BUFFER,e,r.STATIC_DRAW)),t}function yv(r){return an(r,()=>r.createTexture(),"Unable to create WebGLTexture.")}function Cv(r,e){let t=k().getNumber("WEBGL_MAX_TEXTURE_SIZE");if(r<=0||e<=0){let n=`[${r}x${e}]`;throw new Error("Requested texture size "+n+" is invalid.")}if(r>t||e>t){let n=`[${r}x${e}]`,o=`[${t}x${t}]`;throw new Error("Requested texture size "+n+" greater than WebGL maximum on this browser / GPU "+o+".")}}function wv(r){return an(r,()=>r.createFramebuffer(),"Unable to create WebGLFramebuffer.")}function wg(r,e,t,n,o,s,i){let u=r.getAttribLocation(e,t);return u===-1?!1:(H(r,()=>r.bindBuffer(r.ARRAY_BUFFER,n)),H(r,()=>r.vertexAttribPointer(u,o,r.FLOAT,!1,s,i)),H(r,()=>r.enableVertexAttribArray(u)),!0)}function pP(r,e,t){dP(r,t),H(r,()=>r.activeTexture(r.TEXTURE0+t)),H(r,()=>r.bindTexture(r.TEXTURE_2D,e))}function vv(r,e,t){return an(r,()=>r.getUniformLocation(e,t),'uniform "'+t+'" not present in program.')}function Iv(r,e,t){return r.getUniformLocation(e,t)}function Sv(r,e,t,n){H(r,()=>pP(r,e,n)),H(r,()=>r.uniform1i(t,n))}function Tc(r,e,t){H(r,()=>r.bindFramebuffer(r.FRAMEBUFFER,t)),H(r,()=>r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,e,0))}function vg(r,e){H(r,()=>r.bindFramebuffer(r.FRAMEBUFFER,e)),H(r,()=>r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,null,0))}function tu(r){let e=r.checkFramebufferStatus(r.FRAMEBUFFER);if(e!==r.FRAMEBUFFER_COMPLETE)throw new Error("Error binding framebuffer: "+mP(r,e))}function mP(r,e){switch(e){case r.FRAMEBUFFER_INCOMPLETE_ATTACHMENT:return"FRAMEBUFFER_INCOMPLETE_ATTACHMENT";case r.FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT:return"FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT";case r.FRAMEBUFFER_INCOMPLETE_DIMENSIONS:return"FRAMEBUFFER_INCOMPLETE_DIMENSIONS";case r.FRAMEBUFFER_UNSUPPORTED:return"FRAMEBUFFER_UNSUPPORTED";default:return`unknown error ${e}`}}function an(r,e,t){let n=H(r,()=>e());if(n==null)throw new Error(t);return n}function dP(r,e){let t=r.MAX_COMBINED_TEXTURE_IMAGE_UNITS-1,n=e+r.TEXTURE0;if(n<r.TEXTURE0||n>t){let o=`[gl.TEXTURE0, gl.TEXTURE${t}]`;throw new Error(`textureUnit must be in ${o}.`)}}function Jn(r,e=2){return b.sizeFromShape(r.slice(0,r.length-e))}function eo(r){if(r.length===0)throw Error("Cannot get rows and columns of an empty shape array.");return[r.length>1?r[r.length-2]:1,r[r.length-1]]}function ru(r){let e=[1,1,1];return r.length===0||r.length===1&&r[0]===1||(e=[Jn(r),...eo(r)]),e}function _v(r,e=!1){let t=k().getNumber("WEBGL_MAX_TEXTURE_SIZE"),n=k().getNumber("WEBGL_MAX_SIZE_FOR_NARROW_TEXTURE");n===1/0&&k().getBool("WEBGL_AUTO_SQUARIFY_NARROW_TEXTURE_SHAPE")&&(n=t/2),e&&(t=t*2,n=n*2,r=r.map((u,l)=>l>=r.length-2?b.nearestLargerEven(r[l]):r[l]),r.length===1&&(r=[2,r[0]])),r.length!==2&&(r=b.squeezeShape(r).newShape);let o=b.sizeFromShape(r),s=null;r.length<=1&&o<=t?s=[1,o]:r.length===2&&r[0]<=t&&r[1]<=t?s=r:r.length===3&&r[0]*r[1]<=t&&r[2]<=t?s=[r[0]*r[1],r[2]]:r.length===3&&r[0]<=t&&r[1]*r[2]<=t?s=[r[0],r[1]*r[2]]:r.length===4&&r[0]*r[1]*r[2]<=t&&r[3]<=t?s=[r[0]*r[1]*r[2],r[3]]:r.length===4&&r[0]<=t&&r[1]*r[2]*r[3]<=t&&(s=[r[0],r[1]*r[2]*r[3]]);let i=s!=null&&Math.max(...s)>n&&Math.min(...s)<=(e?2:1)&&Math.min(...s)>0;if(s==null||i)if(e){let u=Jn(r),l=2,a=2;r.length&&([l,a]=eo(r)),o=u*(l/2)*(a/2),s=b.sizeToSquarishShape(o).map(c=>c*2)}else s=b.sizeToSquarishShape(o);return s}function _c(r){return r%2===0}function Jo(r,e){if(r=r.slice(-2),e=e.slice(-2),b.arraysEqual(r,e)||!r.length||!e.length||r[0]===0||r[1]===0||e[0]===0||e[1]===0)return!0;if(r.length!==e.length){let t=r[r.length-1],n=e[e.length-1];if(t===n||_c(t)&&_c(n)&&(r[0]===1||e[0]===1))return!0}return r[1]===e[1]&&_c(r[0])&&_c(e[0])}var xg,bg;function kv(r){if(xg==null){let e=Ft(r);xg=e.getParameter(e.MAX_TEXTURE_SIZE)}return xg}function Tv(r){if(bg==null){let e=Ft(r);bg=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS)}return Math.min(16,bg)}function Ev(r){if(r===0)return 0;let e,t=Ft(r);return zt(t,"EXT_disjoint_timer_query_webgl2")&&r===2?e=2:zt(t,"EXT_disjoint_timer_query")?e=1:e=0,e}function zt(r,e){return r.getExtension(e)!=null}function Ig(r){try{if(Ft(r)!=null)return!0}catch(e){return console.log("Error when getting WebGL context: ",e),!1}return!1}function Nv(r){if(r===0)return!1;let e=Ft(r);if(r===1){if(!zt(e,"OES_texture_float"))return!1}else if(!zt(e,"EXT_color_buffer_float"))return!1;return yg(e)}function Av(r){if(r===0)return!1;let e=Ft(r);if(r===1){if(!zt(e,"OES_texture_float")||!zt(e,"WEBGL_color_buffer_float"))return!1}else{if(zt(e,"EXT_color_buffer_float"))return yg(e);let n="EXT_color_buffer_half_float";if(zt(e,n)){let o=e.getExtension(n);return fP(e,o)}return!1}return yg(e)}function yg(r){let e=Ji(r),t=r.createTexture();r.bindTexture(r.TEXTURE_2D,t),r.texImage2D(r.TEXTURE_2D,0,e.internalFormatFloat,1,1,0,e.textureFormatFloat,e.textureTypeFloat,null);let s=r.createFramebuffer();r.bindFramebuffer(r.FRAMEBUFFER,s),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,t,0);let i=r.checkFramebufferStatus(r.FRAMEBUFFER)===r.FRAMEBUFFER_COMPLETE;return r.bindTexture(r.TEXTURE_2D,null),r.bindFramebuffer(r.FRAMEBUFFER,null),r.deleteTexture(t),r.deleteFramebuffer(s),i}function fP(r,e){let t=Ji(r,e),n=r.createTexture();r.bindTexture(r.TEXTURE_2D,n),r.texImage2D(r.TEXTURE_2D,0,t.internalFormatHalfFloat,1,1,0,t.textureFormatFloat,t.textureTypeHalfFloat,null);let i=r.createFramebuffer();r.bindFramebuffer(r.FRAMEBUFFER,i),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,n,0);let u=r.checkFramebufferStatus(r.FRAMEBUFFER)===r.FRAMEBUFFER_COMPLETE;return r.bindTexture(r.TEXTURE_2D,null),r.bindFramebuffer(r.FRAMEBUFFER,null),r.deleteTexture(n),r.deleteFramebuffer(i),u}function Rv(r){return r!==2?!1:Ft(r).fenceSync!=null}function Ar(r,e){Array.isArray(r)||(r=[r]),r.forEach(t=>{t!=null&&b.assert(t.dtype!=="complex64",()=>`${e} does not support complex64 tensors in the WebGL backend.`)})}var Z=k();Z.registerFlag("HAS_WEBGL",()=>Z.getNumber("WEBGL_VERSION")>0);Z.registerFlag("WEBGL_VERSION",()=>Ig(2)?2:Ig(1)?1:0);Z.registerFlag("WEBGL_CHECK_NUMERICAL_PROBLEMS",()=>!1);Z.registerFlag("WEBGL_BUFFER_SUPPORTED",()=>Z.get("WEBGL_VERSION")===2);Z.registerFlag("WEBGL_CPU_FORWARD",()=>!0);Z.registerFlag("WEBGL_FORCE_F16_TEXTURES",()=>!1);Z.registerFlag("WEBGL_PACK",()=>Z.getBool("HAS_WEBGL"));Z.registerFlag("WEBGL_PACK_NORMALIZATION",()=>Z.getBool("WEBGL_PACK"));Z.registerFlag("WEBGL_PACK_CLIP",()=>Z.getBool("WEBGL_PACK"));Z.registerFlag("WEBGL_PACK_DEPTHWISECONV",()=>Z.getBool("WEBGL_PACK"));Z.registerFlag("WEBGL_PACK_BINARY_OPERATIONS",()=>Z.getBool("WEBGL_PACK"));Z.registerFlag("WEBGL_PACK_UNARY_OPERATIONS",()=>Z.getBool("WEBGL_PACK"));Z.registerFlag("WEBGL_PACK_ARRAY_OPERATIONS",()=>Z.getBool("WEBGL_PACK"));Z.registerFlag("WEBGL_PACK_IMAGE_OPERATIONS",()=>Z.getBool("WEBGL_PACK"));Z.registerFlag("WEBGL_PACK_REDUCE",()=>Z.getBool("WEBGL_PACK"));Z.registerFlag("WEBGL_LAZILY_UNPACK",()=>Z.getBool("WEBGL_PACK"));Z.registerFlag("WEBGL_CONV_IM2COL",()=>Z.getBool("WEBGL_PACK"));Z.registerFlag("WEBGL_PACK_CONV2DTRANSPOSE",()=>Z.getBool("WEBGL_PACK"));Z.registerFlag("WEBGL_MAX_TEXTURE_SIZE",()=>kv(Z.getNumber("WEBGL_VERSION")));Z.registerFlag("WEBGL_MAX_TEXTURES_IN_SHADER",()=>Tv(Z.getNumber("WEBGL_VERSION")));Z.registerFlag("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION",()=>{let r=Z.getNumber("WEBGL_VERSION");return r===0?0:Ev(r)});Z.registerFlag("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE",()=>Z.getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")>0&&!Yn.isMobile());Z.registerFlag("WEBGL_RENDER_FLOAT32_CAPABLE",()=>Nv(Z.getNumber("WEBGL_VERSION")));Z.registerFlag("WEBGL_RENDER_FLOAT32_ENABLED",()=>Z.getBool("WEBGL_FORCE_F16_TEXTURES")?!1:Z.getBool("WEBGL_RENDER_FLOAT32_CAPABLE"));Z.registerFlag("WEBGL_DOWNLOAD_FLOAT_ENABLED",()=>Av(Z.getNumber("WEBGL_VERSION")));Z.registerFlag("WEBGL_FENCE_API_ENABLED",()=>Rv(Z.getNumber("WEBGL_VERSION")));Z.registerFlag("WEBGL_SIZE_UPLOAD_UNIFORM",()=>Z.getBool("WEBGL_RENDER_FLOAT32_ENABLED")?4:0);Z.registerFlag("WEBGL_DELETE_TEXTURE_THRESHOLD",()=>-1,r=>{if(typeof r!="number")throw new Error(`WEBGL_DELETE_TEXTURE_THRESHOLD must be a number but got ${r}.`);if(r<0&&r!==-1)throw new Error(`WEBGL_DELETE_TEXTURE_THRESHOLD must be -1 (indicating never delete) or at least 0, but got ${r}.`)});Z.registerFlag("WEBGL_FLUSH_THRESHOLD",()=>Yn.isMobile()?1:-1,r=>{if(typeof r!="number")throw new Error(`WEBGL_FLUSH_THRESHOLD must be a number but got ${r}.`);if(r<0&&r!==-1)throw new Error(`WEBGL_FLUSH_THRESHOLD must be -1 (indicating never manual flush) or at least 0, but got ${r}.`)});Z.registerFlag("CPU_HANDOFF_SIZE_THRESHOLD",()=>128);Z.registerFlag("WEBGL_USE_SHAPES_UNIFORMS",()=>!1);Z.registerFlag("TOPK_LAST_DIM_CPU_HANDOFF_SIZE_THRESHOLD",()=>1e5);Z.registerFlag("TOPK_K_CPU_HANDOFF_THRESHOLD",()=>128);Z.registerFlag("WEBGL_EXP_CONV",()=>!1);Z.registerFlag("SOFTWARE_WEBGL_ENABLED",()=>Z.getBool("IS_TEST"));Z.registerFlag("WEBGL_MAX_SIZE_FOR_NARROW_TEXTURE",()=>1/0);Z.registerFlag("WEBGL_AUTO_SQUARIFY_NARROW_TEXTURE_SHAPE",()=>!1);Z.registerFlag("WEBGL2_ISNAN_CUSTOM",()=>!1);Z.registerFlag("ENGINE_COMPILE_ONLY",()=>!1);function Pe(){let r,e,t,n,o,s,i,u,l,a;return k().getNumber("WEBGL_VERSION")===2?(r="#version 300 es",e="in",t="out",n="in",o="texture",s="outputColor",i="out vec4 outputColor;",u=k().getBool("WEBGL2_ISNAN_CUSTOM")?`
      bool isnan_custom(float val) {
        uint floatToUint = floatBitsToUint(val);
        return (floatToUint & 0x7fffffffu) > 0x7f800000u;
      }

      bvec4 isnan_custom(vec4 val) {
        return bvec4(isnan_custom(val.x),
          isnan_custom(val.y), isnan_custom(val.z), isnan_custom(val.w));
      }

      #define isnan(value) isnan_custom(value)
    `:"",l="",a=`
      #define round(value) newRound(value)
      int newRound(float value) {
        return int(floor(value + 0.5));
      }

      ivec4 newRound(vec4 value) {
        return ivec4(floor(value + vec4(0.5)));
      }
    `):(r="",e="attribute",t="varying",n="varying",o="texture2D",s="gl_FragColor",i="",u=`
      #define isnan(value) isnan_custom(value)
      bool isnan_custom(float val) {
        return (val > 0. || val < 1. || val == 0.) ? false : true;
      }
      bvec4 isnan_custom(vec4 val) {
        return bvec4(isnan(val.x), isnan(val.y), isnan(val.z), isnan(val.w));
      }
    `,l=`
      uniform float INFINITY;

      bool isinf(float val) {
        return abs(val) == INFINITY;
      }
      bvec4 isinf(vec4 val) {
        return equal(abs(val), vec4(INFINITY));
      }
    `,a=`
      int round(float value) {
        return int(floor(value + 0.5));
      }

      ivec4 round(vec4 value) {
        return ivec4(floor(value + vec4(0.5)));
      }
    `),{version:r,attribute:e,varyingVs:t,varyingFs:n,texture2D:o,output:s,defineOutput:i,defineSpecialNaN:u,defineSpecialInf:l,defineRound:a}}function ur(r,e,t="index"){let n=b.computeStrides(e);return n.map((o,s)=>{let i=`int ${r[s]} = ${t} / ${o}`,u=s===n.length-1?`int ${r[s+1]} = ${t} - ${r[s]} * ${o}`:`index -= ${r[s]} * ${o}`;return`${i}; ${u};`}).join("")}function es(r,e,t="index"){let n=b.computeStrides(e);return n.map((o,s)=>{let i=`int ${r[s]} = ${t} / outShapeStrides[${s}]`,u=s===n.length-1?`int ${r[s+1]} = ${t} - ${r[s]} * outShapeStrides[${s}]`:`index -= ${r[s]} * outShapeStrides[${s}]`;return`${i}; ${u};`}).join("")}function hP(r,e){let t=r.length,n=r.map(s=>`${e}[${s}]`),o=new Array(t-1);o[t-2]=n[t-1];for(let s=t-3;s>=0;--s)o[s]=`(${o[s+1]} * ${n[s+1]})`;return o}function $v(r,e,t="index"){let n=r.map((s,i)=>i),o=hP(n,e);return o.map((s,i)=>{let u=`int ${r[i]} = ${t} / ${o[i]}`,l=i===o.length-1?`int ${r[i+1]} = ${t} - ${r[i]} * ${o[i]}`:`index -= ${r[i]} * ${o[i]}`;return`${u}; ${l};`}).join("")}function _a(r){let e=b.computeStrides(r).map(t=>t.toString());return`
  int getFlatIndex(ivec3 coords) {
    return coords.x * ${e[0]} + coords.y * ${e[1]} + coords.z;
  }
`}function ka(){return`
  int getFlatIndex(ivec3 coords) {
    return coords.x * outShapeStrides[0] + coords.y * outShapeStrides[1] + coords.z;
  }
`}var Nc=`
  const float FLOAT_MAX = 1.70141184e38;
  const float FLOAT_MIN = 1.17549435e-38;

  lowp vec4 encode_float(highp float v) {
    if (isnan(v)) {
      return vec4(255, 255, 255, 255);
    }

    highp float av = abs(v);

    if(av < FLOAT_MIN) {
      return vec4(0.0, 0.0, 0.0, 0.0);
    } else if(v > FLOAT_MAX) {
      return vec4(0.0, 0.0, 128.0, 127.0) / 255.0;
    } else if(v < -FLOAT_MAX) {
      return vec4(0.0, 0.0,  128.0, 255.0) / 255.0;
    }

    highp vec4 c = vec4(0,0,0,0);

    highp float e = floor(log2(av));
    highp float m = exp2(fract(log2(av))) - 1.0;

    c[2] = floor(128.0 * m);
    m -= c[2] / 128.0;
    c[1] = floor(32768.0 * m);
    m -= c[1] / 32768.0;
    c[0] = floor(8388608.0 * m);

    highp float ebias = e + 127.0;
    c[3] = floor(ebias / 2.0);
    ebias -= c[3] * 2.0;
    c[2] += floor(ebias) * 128.0;

    c[3] += 128.0 * step(0.0, -v);

    return c / 255.0;
  }
`;var{getBroadcastDims:Fv}=C;function Dv(r,e,t){let n=[];if(r.forEach(d=>{let f=b.sizeFromShape(d.shapeInfo.logicalShape);if(d.shapeInfo.isUniform?n.push(`uniform float ${d.name}${f>1?`[${f}]`:""};`):(n.push(`uniform sampler2D ${d.name};`),n.push(`uniform int offset${d.name};`)),t.enableShapeUniforms){let{uniformShape:h}=Ac(t.packedInputs,d.shapeInfo.logicalShape,d.shapeInfo.texShape);switch(h.length){case 1:n.push(`uniform int ${d.name}Shape;`);break;case 2:n.push(`uniform ivec2 ${d.name}Shape;`);break;case 3:n.push(`uniform ivec3 ${d.name}Shape;`);break;case 4:n.push(`uniform ivec4 ${d.name}Shape;`);break;default:break}n.push(`uniform ivec2 ${d.name}TexShape;`)}}),t.enableShapeUniforms){switch(e.logicalShape.length){case 1:n.push("uniform int outShape;");break;case 2:n.push("uniform ivec2 outShape;"),n.push("uniform int outShapeStrides;");break;case 3:n.push("uniform ivec3 outShape;"),n.push("uniform ivec2 outShapeStrides;");break;case 4:n.push("uniform ivec4 outShape;"),n.push("uniform ivec3 outShapeStrides;");break;default:break}n.push("uniform ivec2 outTexShape;")}t.customUniforms&&t.customUniforms.forEach(d=>{n.push(`uniform ${d.type} ${d.name}${d.arrayIndex?`[${d.arrayIndex}]`:""};`)});let o=n.join(`
`),s=r.map(d=>gP(d,e,t.packedInputs,t.enableShapeUniforms)).join(`
`),i=e.texShape,u=Pe(),l=yP(u),a,c,p=vP(u);return e.isPacked?(a=xP(e.logicalShape,i,t.enableShapeUniforms),c=wP(u)):(a=bP(e.logicalShape,i,t.enableShapeUniforms),c=CP(u)),t.packedInputs&&(p+=kP),[p,l,c,o,a,s,t.userCode].join(`
`)}function Ea(r,e=!1){let t=r.shapeInfo.logicalShape;switch(t.length){case 0:return BP(r,e);case 1:return GP(r,e);case 2:return WP(r,e);case 3:return zP(r,e);case 4:return qP(r,e);case 5:return KP(r);case 6:return XP(r);default:throw new Error(`${t.length}-D input sampling is not yet supported`)}}function Pv(r,e){switch(r.shapeInfo.logicalShape.length){case 0:return OP(r);case 1:return LP(r,e);case 2:return UP(r,e);case 3:return VP(r,e);default:return HP(r,e)}}function gP(r,e,t=!1,n){let o="";t?o+=Pv(r,n):o+=Ea(r,n);let s=r.shapeInfo.logicalShape,i=e.logicalShape;return s.length<=i.length&&(t?o+=jP(r,e):o+=YP(r,e)),o}function xP(r,e,t){switch(r.length){case 0:return Mv();case 1:return TP(r,e,t);case 2:return PP(r,e,t);case 3:return NP(r,e,t);default:return RP(r,e,t)}}function bP(r,e,t){switch(r.length){case 0:return Mv();case 1:return EP(r,e,t);case 2:return MP(r,e,t);case 3:return AP(r,e,t);case 4:return $P(r,e,t);case 5:return FP(r,e);case 6:return DP(r,e);default:throw new Error(`${r.length}-D output sampling is not yet supported`)}}function yP(r){return`
    float sampleTexture(sampler2D textureSampler, vec2 uv) {
      return ${r.texture2D}(textureSampler, uv).r;
    }
  `}function CP(r){return`
    void setOutput(float val) {
      ${r.output} = vec4(val, 0, 0, 0);
    }
  `}function wP(r){return`
    void setOutput(vec4 val) {
      ${r.output} = val;
    }
  `}function vP(r){return`${r.version}
    precision highp float;
    precision highp int;
    precision highp sampler2D;
    ${r.varyingFs} vec2 resultUV;
    ${r.defineOutput}
    const vec2 halfCR = vec2(0.5, 0.5);

    struct ivec5
    {
      int x;
      int y;
      int z;
      int w;
      int u;
    };

    struct ivec6
    {
      int x;
      int y;
      int z;
      int w;
      int u;
      int v;
    };

    uniform float NAN;
    ${r.defineSpecialNaN}
    ${r.defineSpecialInf}
    ${r.defineRound}

    int imod(int x, int y) {
      return x - y * (x / y);
    }

    int idiv(int a, int b, float sign) {
      int res = a / b;
      int mod = imod(a, b);
      if (sign < 0. && mod != 0) {
        res -= 1;
      }
      return res;
    }

    //Based on the work of Dave Hoskins
    //https://www.shadertoy.com/view/4djSRW
    #define HASHSCALE1 443.8975
    float random(float seed){
      vec2 p = resultUV * seed;
      vec3 p3  = fract(vec3(p.xyx) * HASHSCALE1);
      p3 += dot(p3, p3.yzx + 19.19);
      return fract((p3.x + p3.y) * p3.z);
    }

    ${IP}
    ${SP}
    ${_P}
  `}var IP=`
vec2 uvFromFlat(int texNumR, int texNumC, int index) {
  int texR = index / texNumC;
  int texC = index - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
vec2 packedUVfrom1D(int texNumR, int texNumC, int index) {
  int texelIndex = index / 2;
  int texR = texelIndex / texNumC;
  int texC = texelIndex - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,SP=`
vec2 packedUVfrom2D(int texelsInLogicalRow, int texNumR,
  int texNumC, int row, int col) {
  int texelIndex = (row / 2) * texelsInLogicalRow + (col / 2);
  int texR = texelIndex / texNumC;
  int texC = texelIndex - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,_P=`
vec2 packedUVfrom3D(int texNumR, int texNumC,
    int texelsInBatch, int texelsInLogicalRow, int b,
    int row, int col) {
  int index = b * texelsInBatch + (row / 2) * texelsInLogicalRow + (col / 2);
  int texR = index / texNumC;
  int texC = index - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,kP=`
  float getChannel(vec4 frag, vec2 innerDims) {
    vec2 modCoord = mod(innerDims, 2.);
    return modCoord.x == 0. ?
      (modCoord.y == 0. ? frag.r : frag.g) :
      (modCoord.y == 0. ? frag.b : frag.a);
  }
  float getChannel(vec4 frag, int dim) {
    float modCoord = mod(float(dim), 2.);
    return modCoord == 0. ? frag.r : frag.g;
  }
`;function Mv(){return`
    int getOutputCoords() {
      return 0;
    }
  `}function TP(r,e,t){let n=[Math.ceil(e[0]/2),Math.ceil(e[1]/2)];return n[0]===1?t?`
      int getOutputCoords() {
        return 2 * int(resultUV.x * ceil(float(outTexShape[1]) / 2.0));
      }
    `:`
      int getOutputCoords() {
        return 2 * int(resultUV.x * ${n[1]}.0);
      }
    `:n[1]===1?t?`
      int getOutputCoords() {
        return 2 * int(resultUV.y * ceil(float(outTexShape[0]) / 2.0));
      }
    `:`
      int getOutputCoords() {
        return 2 * int(resultUV.y * ${n[0]}.0);
      }
    `:t?`
    int getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));
      return 2 * (resTexRC.x * packedTexShape[1] + resTexRC.y);
    }
  `:`
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${n[0]}, ${n[1]}));
      return 2 * (resTexRC.x * ${n[1]} + resTexRC.y);
    }
  `}function EP(r,e,t){return e[0]===1?t?`
      int getOutputCoords() {
        return int(resultUV.x * float(outTexShape[1]));
      }
    `:`
      int getOutputCoords() {
        return int(resultUV.x * ${e[1]}.0);
      }
    `:e[1]===1?t?`
      int getOutputCoords() {
        return int(resultUV.y * float(outTexShape[0]));
      }
    `:`
      int getOutputCoords() {
        return int(resultUV.y * ${e[0]}.0);
      }
    `:t?`
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(outTexShape[0], outTexShape[1]));
      return resTexRC.x * outTexShape[1] + resTexRC.y;
    }
  `:`
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${e[0]}, ${e[1]}));
      return resTexRC.x * ${e[1]} + resTexRC.y;
    }
  `}function NP(r,e,t){if(t)return`
    ivec3 getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      int texelsInLogicalRow = int(ceil(float(outShape[2]) / 2.0));
      int texelsInBatch = texelsInLogicalRow * int(ceil(float(outShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));
      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;

      int b = index / texelsInBatch;
      index -= b * texelsInBatch;

      int r = 2 * (index / texelsInLogicalRow);
      int c = imod(index, texelsInLogicalRow) * 2;

      return ivec3(b, r, c);
    }
  `;let n=[Math.ceil(e[0]/2),Math.ceil(e[1]/2)],o=Math.ceil(r[2]/2),s=o*Math.ceil(r[1]/2);return`
    ivec3 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${n[0]}, ${n[1]}));
      int index = resTexRC.x * ${n[1]} + resTexRC.y;

      int b = index / ${s};
      index -= b * ${s};

      int r = 2 * (index / ${o});
      int c = imod(index, ${o}) * 2;

      return ivec3(b, r, c);
    }
  `}function AP(r,e,t){if(t)return`
  ivec3 getOutputCoords() {
    ivec2 resTexRC = ivec2(resultUV.yx *
                           vec2(outTexShape[0], outTexShape[1]));
    int index = resTexRC.x * outTexShape[1] + resTexRC.y;
    ${es(["r","c","d"],r)}
    return ivec3(r, c, d);
  }
`;let n=ur(["r","c","d"],r);return`
    ivec3 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${e[0]}, ${e[1]}));
      int index = resTexRC.x * ${e[1]} + resTexRC.y;
      ${n}
      return ivec3(r, c, d);
    }
  `}function RP(r,e,t){if(t)return`
    ivec4 getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));
      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;

      int texelsInLogicalRow = int(ceil(float(outShape[3]) / 2.0));
      int texelsInBatch = texelsInLogicalRow * int(ceil(float(outShape[2]) / 2.0));
      int texelsInBatchN = texelsInBatch * outShape[1];

      int b2 = index / texelsInBatchN;
      index -= b2 * texelsInBatchN;

      int b = index / texelsInBatch;
      index -= b * texelsInBatch;

      int r = 2 * (index / texelsInLogicalRow);
      int c = imod(index, texelsInLogicalRow) * 2;

      return ivec4(b2, b, r, c);
    }
  `;let n=[Math.ceil(e[0]/2),Math.ceil(e[1]/2)],o=Math.ceil(r[r.length-1]/2),s=o*Math.ceil(r[r.length-2]/2),i=s,u="",l="b, r, c";for(let a=2;a<r.length-1;a++)i*=r[r.length-a-1],u=`
      int b${a} = index / ${i};
      index -= b${a} * ${i};
    `+u,l=`b${a}, `+l;return`
    ivec${r.length} getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${n[0]}, ${n[1]}));
      int index = resTexRC.x * ${n[1]} + resTexRC.y;

      ${u}

      int b = index / ${s};
      index -= b * ${s};

      int r = 2 * (index / ${o});
      int c = imod(index, ${o}) * 2;

      return ivec${r.length}(${l});
    }
  `}function $P(r,e,t){if(t)return`
    ivec4 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(outTexShape[0], outTexShape[1]));
      int index = resTexRC.x * outTexShape[1] + resTexRC.y;
      ${es(["r","c","d","d2"],r)}
      return ivec4(r, c, d, d2);
    }
  `;let n=ur(["r","c","d","d2"],r);return`
    ivec4 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(${e[0]}, ${e[1]}));
      int index = resTexRC.x * ${e[1]} + resTexRC.y;
      ${n}
      return ivec4(r, c, d, d2);
    }
  `}function FP(r,e){let t=ur(["r","c","d","d2","d3"],r);return`
    ivec5 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx * vec2(${e[0]},
                             ${e[1]}));

      int index = resTexRC.x * ${e[1]} + resTexRC.y;

      ${t}

      ivec5 outShape = ivec5(r, c, d, d2, d3);
      return outShape;
    }
  `}function DP(r,e){let t=ur(["r","c","d","d2","d3","d4"],r);return`
    ivec6 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(${e[0]}, ${e[1]}));
      int index = resTexRC.x * ${e[1]} + resTexRC.y;

      ${t}

      ivec6 result = ivec6(r, c, d, d2, d3, d4);
      return result;
    }
  `}function PP(r,e,t){let n=[Math.ceil(e[0]/2),Math.ceil(e[1]/2)];if(b.arraysEqual(r,e))return t?`
      ivec2 getOutputCoords() {
        ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
        return 2 * ivec2(resultUV.yx * vec2(packedTexShape[0], packedTexShape[1]));
      }
    `:`
      ivec2 getOutputCoords() {
        return 2 * ivec2(resultUV.yx * vec2(${n[0]}, ${n[1]}));
      }
    `;let o=Math.ceil(r[1]/2);return t?`
    ivec2 getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      int texelsInLogicalRow = int(ceil(float(outShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));

      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;
      int r = 2 * (index / texelsInLogicalRow);
      int c = imod(index, texelsInLogicalRow) * 2;

      return ivec2(r, c);
    }
  `:`
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${n[0]}, ${n[1]}));

      int index = resTexRC.x * ${n[1]} + resTexRC.y;
      int r = 2 * (index / ${o});
      int c = imod(index, ${o}) * 2;

      return ivec2(r, c);
    }
  `}function MP(r,e,t){return b.arraysEqual(r,e)?t?`
      ivec2 getOutputCoords() {
        return ivec2(resultUV.yx * vec2(outTexShape[0], outTexShape[1]));
      }
    `:`
      ivec2 getOutputCoords() {
        return ivec2(resultUV.yx * vec2(${e[0]}, ${e[1]}));
      }
    `:r[1]===1?t?`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(outTexShape[0], outTexShape[1]));
        int index = resTexRC.x * outTexShape[1] + resTexRC.y;
        return ivec2(index, 0);
      }
    `:`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(${e[0]}, ${e[1]}));
        int index = resTexRC.x * ${e[1]} + resTexRC.y;
        return ivec2(index, 0);
      }
    `:r[0]===1?t?`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(outTexShape[0], outTexShape[1]));
        int index = resTexRC.x * outTexShape[1] + resTexRC.y;
        return ivec2(0, index);
      }
    `:`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(${e[0]}, ${e[1]}));
        int index = resTexRC.x * ${e[1]} + resTexRC.y;
        return ivec2(0, index);
      }
    `:t?`
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(outTexShape[0], outTexShape[1]));
      int index = resTexRC.x * outTexShape[1] + resTexRC.y;
      int r = index / outShape[1];
      int c = index - r * outShape[1];
      return ivec2(r, c);
    }
  `:`
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${e[0]}, ${e[1]}));
      int index = resTexRC.x * ${e[1]} + resTexRC.y;
      int r = index / ${r[1]};
      int c = index - r * ${r[1]};
      return ivec2(r, c);
    }
  `}function ts(r){return`offset${r}`}function OP(r){let e=r.name,t="get"+e.charAt(0).toUpperCase()+e.slice(1),n=Pe();return`
    vec4 ${t}() {
      return ${n.texture2D}(${e}, halfCR);
    }
  `}function BP(r,e){let t=r.name,n="get"+t.charAt(0).toUpperCase()+t.slice(1);if(r.shapeInfo.isUniform)return`float ${n}() {return ${t};}`;let[o,s]=r.shapeInfo.texShape;if(o===1&&s===1)return`
      float ${n}() {
        return sampleTexture(${t}, halfCR);
      }
    `;let i=ts(t);if(e)return`
    float ${n}() {
      vec2 uv = uvFromFlat(${t}TexShape[0], ${t}TexShape[1], ${i});
      return sampleTexture(${t}, uv);
    }
  `;let[u,l]=r.shapeInfo.texShape;return`
    float ${n}() {
      vec2 uv = uvFromFlat(${u}, ${l}, ${i});
      return sampleTexture(${t}, uv);
    }
  `}function LP(r,e){let t=r.name,n="get"+t.charAt(0).toUpperCase()+t.slice(1),o=r.shapeInfo.texShape,s=Pe();if(e)return`
    vec4 ${n}(int index) {
      ivec2 packedTexShape = ivec2(ceil(float(${t}TexShape[0]) / 2.0), ceil(float(${t}TexShape[1]) / 2.0));
      vec2 uv = packedUVfrom1D(
        packedTexShape[0], packedTexShape[1], index);
      return ${s.texture2D}(${t}, uv);
    }
  `;let i=[Math.ceil(o[0]/2),Math.ceil(o[1]/2)];return`
    vec4 ${n}(int index) {
      vec2 uv = packedUVfrom1D(
        ${i[0]}, ${i[1]}, index);
      return ${s.texture2D}(${t}, uv);
    }
  `}function GP(r,e){let t=r.name,n="get"+t.charAt(0).toUpperCase()+t.slice(1);if(r.shapeInfo.isUniform)return`
      float ${n}(int index) {
        ${Na(r)}
      }
    `;let o=r.shapeInfo.texShape,s=o[0],i=o[1];if(i===1&&s===1)return`
      float ${n}(int index) {
        return sampleTexture(${t}, halfCR);
      }
    `;let u=ts(t);return i===1?e?`
      float ${n}(int index) {
        vec2 uv = vec2(0.5, (float(index + ${u}) + 0.5) / float(${t}TexShape[0]));
        return sampleTexture(${t}, uv);
      }
    `:`
      float ${n}(int index) {
        vec2 uv = vec2(0.5, (float(index + ${u}) + 0.5) / ${s}.0);
        return sampleTexture(${t}, uv);
      }
    `:s===1?e?`
      float ${n}(int index) {
        vec2 uv = vec2((float(index + ${u}) + 0.5) / float(${t}TexShape[1]), 0.5);
        return sampleTexture(${t}, uv);
      }
    `:`
      float ${n}(int index) {
        vec2 uv = vec2((float(index + ${u}) + 0.5) / ${i}.0, 0.5);
        return sampleTexture(${t}, uv);
      }
    `:e?`
    float ${n}(int index) {
      vec2 uv = uvFromFlat(${t}TexShape[0], ${t}TexShape[1], index + ${u});
      return sampleTexture(${t}, uv);
    }
  `:`
    float ${n}(int index) {
      vec2 uv = uvFromFlat(${s}, ${i}, index + ${u});
      return sampleTexture(${t}, uv);
    }
  `}function UP(r,e){let t=r.shapeInfo.logicalShape,n=r.name,o="get"+n.charAt(0).toUpperCase()+n.slice(1),s=r.shapeInfo.texShape,i=s[0],u=s[1],l=Pe();if(s!=null&&b.arraysEqual(t,s))return e?`
      vec4 ${o}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${n}TexShape[1], ${n}TexShape[0]);

        return ${l.texture2D}(${n}, uv);
      }
    `:`
      vec4 ${o}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${u}.0, ${i}.0);

        return ${l.texture2D}(${n}, uv);
      }
    `;if(e)return`
    vec4 ${o}(int row, int col) {
      ivec2 packedTexShape = ivec2(ceil(float(${n}TexShape[0]) / 2.0), ceil(float(${n}TexShape[1]) / 2.0));
      int valuesPerRow = int(ceil(float(${n}Shape[1]) / 2.0));
      vec2 uv = packedUVfrom2D(valuesPerRow, packedTexShape[0], packedTexShape[1], row, col);
      return ${l.texture2D}(${n}, uv);
    }
  `;let a=[Math.ceil(s[0]/2),Math.ceil(s[1]/2)],c=Math.ceil(t[1]/2);return`
    vec4 ${o}(int row, int col) {
      vec2 uv = packedUVfrom2D(${c}, ${a[0]}, ${a[1]}, row, col);
      return ${l.texture2D}(${n}, uv);
    }
  `}function WP(r,e){let t=r.shapeInfo.logicalShape,n=r.name,o="get"+n.charAt(0).toUpperCase()+n.slice(1),s=r.shapeInfo.texShape;if(s!=null&&b.arraysEqual(t,s)){if(e)return`
      float ${o}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${n}TexShape[1], ${n}TexShape[0]);
        return sampleTexture(${n}, uv);
      }
    `;let m=s[0],d=s[1];return`
    float ${o}(int row, int col) {
      vec2 uv = (vec2(col, row) + halfCR) / vec2(${d}.0, ${m}.0);
      return sampleTexture(${n}, uv);
    }
  `}let{newShape:i,keptDims:u}=b.squeezeShape(t),l=i;if(l.length<t.length){let m=Aa(r,l),d=["row","col"];return`
      ${Ea(m,e)}
      float ${o}(int row, int col) {
        return ${o}(${Ra(d,u)});
      }
    `}if(r.shapeInfo.isUniform)return`
      float ${o}(int row, int col) {
        int index = round(dot(vec2(row, col), vec2(${t[1]}, 1)));
        ${Na(r)}
      }
    `;let a=s[0],c=s[1],p=ts(n);return c===1?e?`
      float ${o}(int row, int col) {
        float index = dot(vec3(row, col, ${p}), vec3(${n}Shape[1], 1, 1));
        vec2 uv = vec2(0.5, (index + 0.5) / float(${n}TexShape[0]));
        return sampleTexture(${n}, uv);
      }
    `:`
    float ${o}(int row, int col) {
      float index = dot(vec3(row, col, ${p}), vec3(${t[1]}, 1, 1));
      vec2 uv = vec2(0.5, (index + 0.5) / ${a}.0);
      return sampleTexture(${n}, uv);
    }
  `:a===1?e?`
      float ${o}(int row, int col) {
        float index = dot(vec3(row, col, ${p}), vec3(${n}Shape[1], 1, 1));
        vec2 uv = vec2((index + 0.5) / float(${n}TexShape[1]), 0.5);
        return sampleTexture(${n}, uv);
      }
    `:`
    float ${o}(int row, int col) {
      float index = dot(vec3(row, col, ${p}), vec3(${t[1]}, 1, 1));
      vec2 uv = vec2((index + 0.5) / ${c}.0, 0.5);
      return sampleTexture(${n}, uv);
    }
  `:e?`
      float ${o}(int row, int col) {
        // Explicitly use integer operations as dot() only works on floats.
        int index = row * ${n}Shape[1] + col + ${p};
        vec2 uv = uvFromFlat(${n}TexShape[0], ${n}TexShape[1], index);
        return sampleTexture(${n}, uv);
      }
    `:`
  float ${o}(int row, int col) {
    // Explicitly use integer operations as dot() only works on floats.
    int index = row * ${t[1]} + col + ${p};
    vec2 uv = uvFromFlat(${a}, ${c}, index);
    return sampleTexture(${n}, uv);
  }
`}function VP(r,e){let t=r.shapeInfo.logicalShape,n=r.name,o="get"+n.charAt(0).toUpperCase()+n.slice(1),s=r.shapeInfo.texShape,i=[Math.ceil(s[0]/2),Math.ceil(s[1]/2)];if(t[0]===1){let m=t.slice(1),d=[1,2],f=Aa(r,m),h=["b","row","col"];return`
        ${Pv(f,e)}
        vec4 ${o}(int b, int row, int col) {
          return ${o}(${Ra(h,d)});
        }
      `}let u=Pe();if(e)return`
    vec4 ${o}(int b, int row, int col) {
      ivec2 packedTexShape = ivec2(ceil(float(${n}TexShape[0]) / 2.0), ceil(float(${n}TexShape[1]) / 2.0));
      int valuesPerRow = int(ceil(float(${n}Shape[2]) / 2.0));
      int texelsInBatch = valuesPerRow * int(ceil(float(${n}Shape[1]) / 2.0));
      vec2 uv = packedUVfrom3D(
        packedTexShape[0], packedTexShape[1], texelsInBatch, valuesPerRow, b, row, col);
      return ${u.texture2D}(${n}, uv);
    }
  `;let l=i[0],a=i[1],c=Math.ceil(t[2]/2),p=c*Math.ceil(t[1]/2);return`
    vec4 ${o}(int b, int row, int col) {
      vec2 uv = packedUVfrom3D(
        ${l}, ${a}, ${p}, ${c}, b, row, col);
      return ${u.texture2D}(${n}, uv);
    }
  `}function zP(r,e){let t=r.shapeInfo.logicalShape,n=r.name,o="get"+n.charAt(0).toUpperCase()+n.slice(1),s=t[1]*t[2],i=t[2],{newShape:u,keptDims:l}=b.squeezeShape(t),a=u;if(a.length<t.length){let h=Aa(r,a),g=["row","col","depth"];return`
        ${Ea(h,e)}
        float ${o}(int row, int col, int depth) {
          return ${o}(${Ra(g,l)});
        }
      `}if(r.shapeInfo.isUniform)return`
      float ${o}(int row, int col, int depth) {
        int index = round(dot(vec3(row, col, depth),
                          vec3(${s}, ${i}, 1)));
        ${Na(r)}
      }
    `;let c=r.shapeInfo.texShape,p=c[0],m=c[1],d=r.shapeInfo.flatOffset;if(m===s&&d==null)return e?`
      float ${o}(int row, int col, int depth) {
        int stride1 = ${n}Shape[2];
        float texR = float(row);
        float texC = dot(vec2(col, depth), vec2(stride1, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${n}TexShape[1], ${n}TexShape[0]);
        return sampleTexture(${n}, uv);
      }
    `:`
        float ${o}(int row, int col, int depth) {
          float texR = float(row);
          float texC = dot(vec2(col, depth), vec2(${i}, 1));
          vec2 uv = (vec2(texC, texR) + halfCR) /
                     vec2(${m}.0, ${p}.0);
          return sampleTexture(${n}, uv);
        }
      `;if(m===i&&d==null)return e?`
      float ${o}(int row, int col, int depth) {
        float texR = dot(vec2(row, col), vec2(${n}Shape[1], 1));
        float texC = float(depth);
        vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${n}TexShape[1], ${n}TexShape[0]);
        return sampleTexture(${n}, uv);
      }
    `:`
    float ${o}(int row, int col, int depth) {
      float texR = dot(vec2(row, col), vec2(${t[1]}, 1));
      float texC = float(depth);
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${m}.0, ${p}.0);
      return sampleTexture(${n}, uv);
    }
  `;let f=ts(n);return e?`
    float ${o}(int row, int col, int depth) {
      // Explicitly use integer operations as dot() only works on floats.
      int stride0 = ${n}Shape[1] * ${n}Shape[2];
      int stride1 = ${n}Shape[2];
      int index = row * stride0 + col * stride1 + depth + ${f};
      vec2 uv = uvFromFlat(${n}TexShape[0], ${n}TexShape[1], index);
      return sampleTexture(${n}, uv);
    }
    `:`
      float ${o}(int row, int col, int depth) {
        // Explicitly use integer operations as dot() only works on floats.
        int index = row * ${s} + col * ${i} + depth + ${f};
        vec2 uv = uvFromFlat(${p}, ${m}, index);
        return sampleTexture(${n}, uv);
      }
  `}function HP(r,e){let t=r.name,n="get"+t.charAt(0).toUpperCase()+t.slice(1),o=Pe();if(e)return`
    vec4 ${n}(int b2, int b, int row, int col) {
      int valuesPerRow = int(ceil(float(${t}Shape[3]) / 2.0));
      int texelsInBatch = valuesPerRow * int(ceil(float(${t}Shape[2]) / 2.0));
      int index = b * texelsInBatch + (row / 2) * valuesPerRow + (col / 2);
      texelsInBatch *= ${t}Shape[1];
      index = b2 * texelsInBatch + index;
      ivec2 packedTexShape = ivec2(ceil(float(${t}TexShape[0]) / 2.0), ceil(float(${t}TexShape[1]) / 2.0));
      int texR = index / packedTexShape[1];
      int texC = index - texR * packedTexShape[1];
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(packedTexShape[1], packedTexShape[0]); return ${o.texture2D}(${t}, uv);
    }
  `;let s=r.shapeInfo.logicalShape,i=s.length,u=r.shapeInfo.texShape,l=[Math.ceil(u[0]/2),Math.ceil(u[1]/2)],a=l[0],c=l[1],p=Math.ceil(s[i-1]/2),m=p*Math.ceil(s[i-2]/2),d="int b, int row, int col",f=`b * ${m} + (row / 2) * ${p} + (col / 2)`;for(let h=2;h<i-1;h++)d=`int b${h}, `+d,m*=s[i-h-1],f=`b${h} * ${m} + `+f;return`
    vec4 ${n}(${d}) {
      int index = ${f};
      int texR = index / ${c};
      int texC = index - texR * ${c};
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${c}, ${a});
      return ${o.texture2D}(${t}, uv);
    }
  `}function qP(r,e){let t=r.shapeInfo.logicalShape,n=r.name,o="get"+n.charAt(0).toUpperCase()+n.slice(1),s=t[3],i=t[2]*s,u=t[1]*i,{newShape:l,keptDims:a}=b.squeezeShape(t);if(l.length<t.length){let y=Aa(r,l),w=["row","col","depth","depth2"];return`
      ${Ea(y,e)}
      float ${o}(int row, int col, int depth, int depth2) {
        return ${o}(${Ra(w,a)});
      }
    `}if(r.shapeInfo.isUniform)return`
      float ${o}(int row, int col, int depth, int depth2) {
        int index = round(dot(vec4(row, col, depth, depth2),
                          vec4(${u}, ${i}, ${s}, 1)));
        ${Na(r)}
      }
    `;let c=r.shapeInfo.flatOffset,p=r.shapeInfo.texShape,m=p[0],d=p[1],f=`int stride2 = ${n}Shape[3];`,h=`int stride1 = ${n}Shape[2] * stride2;`,g=`int stride0 = ${n}Shape[1] * stride1;`;if(d===u&&c==null)return e?`
      float ${o}(int row, int col, int depth, int depth2) {
        ${f}
        ${h}
        float texR = float(row);
        float texC =
            dot(vec3(col, depth, depth2),
                vec3(stride1, stride2, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${n}TexShape[1], ${n}TexShape[0]);
        return sampleTexture(${n}, uv);
      }
    `:`
      float ${o}(int row, int col, int depth, int depth2) {
        float texR = float(row);
        float texC =
            dot(vec3(col, depth, depth2),
                vec3(${i}, ${s}, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${d}.0, ${m}.0);
        return sampleTexture(${n}, uv);
      }
    `;if(d===s&&c==null)return e?`
      float ${o}(int row, int col, int depth, int depth2) {
        float texR = dot(vec3(row, col, depth),
                         vec3(${n}Shape[1] * ${n}Shape[2], ${n}Shape[2], 1));
        float texC = float(depth2);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${n}TexShape[1], ${n}TexShape[0]);
        return sampleTexture(${n}, uv);
      }
    `:`
      float ${o}(int row, int col, int depth, int depth2) {
        float texR = dot(vec3(row, col, depth),
                         vec3(${t[1]*t[2]}, ${t[2]}, 1));
        float texC = float(depth2);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${d}.0, ${m}.0);
        return sampleTexture(${n}, uv);
      }
    `;let x=ts(n);return e?`
    float ${o}(int row, int col, int depth, int depth2) {
      // Explicitly use integer operations as dot() only works on floats.
      ${f}
      ${h}
      ${g}
      int index = row * stride0 + col * stride1 +
          depth * stride2 + depth2;
      vec2 uv = uvFromFlat(${n}TexShape[0], ${n}TexShape[1], index + ${x});
      return sampleTexture(${n}, uv);
    }
  `:`
    float ${o}(int row, int col, int depth, int depth2) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${u} + col * ${i} +
          depth * ${s} + depth2;
      vec2 uv = uvFromFlat(${m}, ${d}, index + ${x});
      return sampleTexture(${n}, uv);
    }
  `}function KP(r){let e=r.shapeInfo.logicalShape,t=r.name,n="get"+t.charAt(0).toUpperCase()+t.slice(1),o=e[4],s=e[3]*o,i=e[2]*s,u=e[1]*i,{newShape:l,keptDims:a}=b.squeezeShape(e);if(l.length<e.length){let h=Aa(r,l),g=["row","col","depth","depth2","depth3"];return`
      ${Ea(h)}
      float ${n}(int row, int col, int depth, int depth2, int depth3) {
        return ${n}(${Ra(g,a)});
      }
    `}if(r.shapeInfo.isUniform)return`
      float ${n}(int row, int col, int depth, int depth2, int depth3) {
        float index = dot(
          vec4(row, col, depth, depth2),
          vec4(${u}, ${i}, ${s}, ${o})) +
          depth3;
        ${Na(r)}
      }
    `;let c=r.shapeInfo.flatOffset,p=r.shapeInfo.texShape,m=p[0],d=p[1];if(d===u&&c==null)return`
      float ${n}(int row, int col, int depth, int depth2, int depth3) {
        int texR = row;
        float texC = dot(vec4(col, depth, depth2, depth3),
                         vec4(${i}, ${s}, ${o}, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${d}.0, ${m}.0);
        return sampleTexture(${t}, uv);
      }
    `;if(d===o&&c==null)return`
      float ${n}(int row, int col, int depth, int depth2, int depth3) {
        float texR = dot(
          vec4(row, col, depth, depth2),
          vec4(${e[1]*e[2]*e[3]},
               ${e[2]*e[3]}, ${e[3]}, 1));
        int texC = depth3;
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${d}.0, ${m}.0);
        return sampleTexture(${t}, uv);
      }
    `;let f=ts(t);return`
    float ${n}(int row, int col, int depth, int depth2, int depth3) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${u} + col * ${i} + depth * ${s} +
          depth2 * ${o} + depth3 + ${f};
      vec2 uv = uvFromFlat(${m}, ${d}, index);
      return sampleTexture(${t}, uv);
    }
  `}function XP(r){let e=r.shapeInfo.logicalShape,t=r.name,n="get"+t.charAt(0).toUpperCase()+t.slice(1),{newShape:o,keptDims:s}=b.squeezeShape(e);if(o.length<e.length){let g=Aa(r,o),x=["row","col","depth","depth2","depth3","depth4"];return`
      ${Ea(g)}
      float ${n}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        return ${n}(${Ra(x,s)});
      }
    `}let i=e[5],u=e[4]*i,l=e[3]*u,a=e[2]*l,c=e[1]*a;if(r.shapeInfo.isUniform)return`
      float ${n}(int row, int col, int depth,
                  int depth2, int depth3, int depth4) {
        int index = round(dot(
          vec4(row, col, depth, depth2),
          vec4(${c}, ${a}, ${l}, ${u})) +
          dot(
            vec2(depth3, depth4),
            vec2(${i}, 1)));
        ${Na(r)}
      }
    `;let p=r.shapeInfo.flatOffset,m=r.shapeInfo.texShape,d=m[0],f=m[1];if(f===c&&p==null)return`
      float ${n}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        int texR = row;
        float texC = dot(vec4(col, depth, depth2, depth3),
          vec4(${a}, ${l}, ${u}, ${i})) +
               float(depth4);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${f}.0, ${d}.0);
        return sampleTexture(${t}, uv);
      }
    `;if(f===i&&p==null)return`
      float ${n}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        float texR = dot(vec4(row, col, depth, depth2),
          vec4(${e[1]*e[2]*e[3]*e[4]},
               ${e[2]*e[3]*e[4]},
               ${e[3]*e[4]},
               ${e[4]})) + float(depth3);
        int texC = depth4;
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${f}.0, ${d}.0);
        return sampleTexture(${t}, uv);
      }
    `;let h=ts(t);return`
    float ${n}(int row, int col, int depth,
                  int depth2, int depth3, int depth4) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${c} + col * ${a} + depth * ${l} +
          depth2 * ${u} + depth3 * ${i} + depth4 + ${h};
      vec2 uv = uvFromFlat(${d}, ${f}, index);
      return sampleTexture(${t}, uv);
    }
  `}function Na(r){let e=r.name,t=b.sizeFromShape(r.shapeInfo.logicalShape);return t<2?`return ${e};`:`
    for (int i = 0; i < ${t}; i++) {
      if (i == index) {
        return ${e}[i];
      }
    }
  `}function jP(r,e){let t=r.name,n=t.charAt(0).toUpperCase()+t.slice(1),o="get"+n+"AtOutCoords",s=r.shapeInfo.logicalShape.length,i=e.logicalShape.length,u=Fv(r.shapeInfo.logicalShape,e.logicalShape),l=se(i),a=i-s,c,p=["x","y","z","w","u","v"];s===0?c="":i<2&&u.length>=1?c="coords = 0;":c=u.map(y=>`coords.${p[y+a]} = 0;`).join(`
`);let m="";i<2&&s>0?m="coords":m=r.shapeInfo.logicalShape.map((y,w)=>`coords.${p[w+a]}`).join(", ");let d="return outputValue;",h=b.sizeFromShape(r.shapeInfo.logicalShape)===1,x=b.sizeFromShape(e.logicalShape)===1;if(s===1&&!h&&!x)d=`
      return vec4(outputValue.xy, outputValue.xy);
    `;else if(h&&!x)i===1?d=`
        return vec4(outputValue.x, outputValue.x, 0., 0.);
      `:d=`
        return vec4(outputValue.x);
      `;else if(u.length){let y=s-2,w=s-1;u.indexOf(y)>-1&&u.indexOf(w)>-1?d="return vec4(outputValue.x);":u.indexOf(y)>-1?d="return vec4(outputValue.x, outputValue.y, outputValue.x, outputValue.y);":u.indexOf(w)>-1&&(d="return vec4(outputValue.xx, outputValue.zz);")}return`
    vec4 ${o}() {
      ${l} coords = getOutputCoords();
      ${c}
      vec4 outputValue = get${n}(${m});
      ${d}
    }
  `}function YP(r,e){let t=r.name,n=t.charAt(0).toUpperCase()+t.slice(1),o="get"+n+"AtOutCoords",s=e.texShape,i=r.shapeInfo.texShape,u=r.shapeInfo.logicalShape.length,l=e.logicalShape.length;if(!r.shapeInfo.isUniform&&u===l&&r.shapeInfo.flatOffset==null&&b.arraysEqual(i,s))return`
      float ${o}() {
        return sampleTexture(${t}, resultUV);
      }
    `;let a=se(l),c=Fv(r.shapeInfo.logicalShape,e.logicalShape),p=l-u,m,d=["x","y","z","w","u","v"];u===0?m="":l<2&&c.length>=1?m="coords = 0;":m=c.map(h=>`coords.${d[h+p]} = 0;`).join(`
`);let f="";return l<2&&u>0?f="coords":f=r.shapeInfo.logicalShape.map((h,g)=>`coords.${d[g+p]}`).join(", "),`
    float ${o}() {
      ${a} coords = getOutputCoords();
      ${m}
      return get${n}(${f});
    }
  `}function se(r){if(r<=1)return"int";if(r===2)return"ivec2";if(r===3)return"ivec3";if(r===4)return"ivec4";if(r===5)return"ivec5";if(r===6)return"ivec6";throw Error(`GPU for rank ${r} is not yet supported`)}function Ac(r,e,t){let{newShape:n,keptDims:o}=b.squeezeShape(e),s=e.length,i=r&&s===3&&e[0]===1,u=i?e.slice(1):n,l=!r&&s>1&&!b.arraysEqual(e,t)&&n.length<s||i;return{useSqueezeShape:l,uniformShape:l?u:e,keptDims:o}}function Aa(r,e){let t=JSON.parse(JSON.stringify(r));return t.shapeInfo.logicalShape=e,t}function Ra(r,e){return e.map(t=>r[t]).join(", ")}function Bv(r,e,t,n){let o=t.map((c,p)=>{let m={logicalShape:c.shape,texShape:c.isUniform?null:c.texData.texShape,isUniform:c.isUniform,isPacked:c.isUniform?!1:c.texData.isPacked,flatOffset:null};return c.texData!=null&&c.texData.slice!=null&&c.texData.slice.flatOffset>0&&(m.flatOffset=c.texData.slice.flatOffset),{name:e.variableNames[p],shapeInfo:m}}),s=o.map(c=>c.shapeInfo),i={logicalShape:n.shape,texShape:n.texData.texShape,isUniform:!1,isPacked:n.texData.isPacked,flatOffset:null},u=Dv(o,i,e),l=fv(r.gl,u),a=r.createProgram(l);return k().get("ENGINE_COMPILE_ONLY")?{program:e,fragmentShader:l,source:u,webGLProgram:a,inShapeInfos:s,outShapeInfo:i,variablesLocations:null,customUniformLocations:null,infLoc:null,nanLoc:null,outShapeLocation:null,outShapeStridesLocation:null,outTexShapeLocation:null}:(r.buildVao(a),Object.assign({program:e,fragmentShader:l,source:u,webGLProgram:a,inShapeInfos:s,outShapeInfo:i},Sg(r,e,a)))}function Sg(r,e,t){let n=[],o=[],s,i,u,l=null,a=null;a=r.getUniformLocation(t,"NAN",!1),k().getNumber("WEBGL_VERSION")===1&&(l=r.getUniformLocation(t,"INFINITY",!1));let c=!1;for(let p of e.variableNames){let m={name:p,uniform:r.getUniformLocation(t,p,c),offset:r.getUniformLocation(t,`offset${p}`,c)};e.enableShapeUniforms&&(m.shape=r.getUniformLocation(t,`${p}Shape`,c),m.texShape=r.getUniformLocation(t,`${p}TexShape`,c)),n.push(m)}if(e.enableShapeUniforms&&(s=r.getUniformLocation(t,"outShape",c),u=r.getUniformLocation(t,"outShapeStrides",c),i=r.getUniformLocation(t,"outTexShape",c)),e.customUniforms)for(let p of e.customUniforms)o.push(r.getUniformLocation(t,p.name,c));return{variablesLocations:n,customUniformLocations:o,infLoc:l,nanLoc:a,outShapeLocation:s,outShapeStridesLocation:u,outTexShapeLocation:i}}function Ov(r,e){if(r.length!==e.length)throw Error(`Binary was compiled with ${r.length} inputs, but was executed with ${e.length} inputs`);r.forEach((t,n)=>{let o=t.logicalShape,s=e[n],i=s.shape;if(!b.arraysEqual(o,i))throw Error(`Binary was compiled with different shapes than the current args. Shapes ${o} and ${i} must match`);if(t.isUniform&&s.isUniform)return;let u=t.texShape,l=s.isUniform?null:s.texData.texShape;if(!b.arraysEqual(u,l))throw Error(`Binary was compiled with different texture shapes than the current args. Shape ${u} and ${l} must match`)})}function Lv(r,e,t,n,o){e.program.enableShapeUniforms||(Ov(e.inShapeInfos,t),Ov([e.outShapeInfo],[n]));let s=n.texData.texture,i=n.texData.texShape;n.texData.isPacked?r.setOutputPackedMatrixTexture(s.texture,i[0],i[1]):r.setOutputMatrixTexture(s.texture,i[0],i[1]),r.setProgram(e.webGLProgram),r.bindVertexArray(e.webGLProgram.vao),k().getNumber("WEBGL_VERSION")===1&&e.infLoc!==null&&r.gl.uniform1f(e.infLoc,1/0),e.nanLoc!==null&&r.gl.uniform1f(e.nanLoc,NaN);for(let l=0;l<t.length;++l){let a=t[l],{uniform:c,offset:p,shape:m,texShape:d}=e.variablesLocations[l];if(m){let{uniformShape:f}=Ac(e.program.packedInputs,a.shape,a.texData.texShape);switch(f.length){case 1:r.gl.uniform1iv(m,new Int32Array(f));break;case 2:r.gl.uniform2iv(m,new Int32Array(f));break;case 3:r.gl.uniform3iv(m,new Int32Array(f));break;case 4:r.gl.uniform4iv(m,new Int32Array(f));break;default:break}}if(d&&r.gl.uniform2i(d,a.texData.texShape[0],a.texData.texShape[1]),c!=null){if(a.isUniform){if(b.sizeFromShape(a.shape)<2)r.gl.uniform1f(c,a.uniformValues[0]);else{let f=a.uniformValues;f instanceof Float32Array||(f=new Float32Array(f)),r.gl.uniform1fv(c,f)}continue}a.texData.slice!=null&&p!=null&&r.gl.uniform1i(p,a.texData.slice.flatOffset),r.setInputMatrixTexture(a.texData.texture.texture,c,l)}}let u=e.outShapeLocation;if(u)switch(n.shape.length){case 1:r.gl.uniform1iv(u,new Int32Array(n.shape));break;case 2:r.gl.uniform2iv(u,new Int32Array(n.shape));break;case 3:r.gl.uniform3iv(u,new Int32Array(n.shape));break;case 4:r.gl.uniform4iv(u,new Int32Array(n.shape));break;default:break}if(e.outShapeStridesLocation){let l=b.computeStrides(n.shape);switch(n.shape.length){case 2:r.gl.uniform1iv(e.outShapeStridesLocation,new Int32Array(l));break;case 3:r.gl.uniform2iv(e.outShapeStridesLocation,new Int32Array(l));break;case 4:r.gl.uniform3iv(e.outShapeStridesLocation,new Int32Array(l));break;default:break}}if(e.outTexShapeLocation&&r.gl.uniform2i(e.outTexShapeLocation,n.texData.texShape[0],n.texData.texShape[1]),e.program.customUniforms&&o)for(let l=0;l<e.program.customUniforms.length;++l){let a=e.program.customUniforms[l],c=e.customUniformLocations[l],p=o[l];if(a.type==="float")r.gl.uniform1fv(c,p);else if(a.type==="vec2")r.gl.uniform2fv(c,p);else if(a.type==="vec3")r.gl.uniform3fv(c,p);else if(a.type==="vec4")r.gl.uniform4fv(c,p);else if(a.type==="int")r.gl.uniform1iv(c,p);else if(a.type==="ivec2")r.gl.uniform2iv(c,p);else if(a.type==="ivec3")r.gl.uniform3iv(c,p);else if(a.type==="ivec4")r.gl.uniform4iv(c,p);else throw Error(`uniform type ${a.type} is not supported yet.`)}r.executeProgram()}function Gv(r,e,t){let n="";e.concat(t).forEach(i=>{let u=i.texData!=null&&i.texData.slice!=null&&i.texData.slice.flatOffset>0;if(r.enableShapeUniforms&&!i.isUniform){let l=i.texData.texShape,{useSqueezeShape:a,uniformShape:c,keptDims:p}=Ac(r.packedInputs,i.shape,l),m="",d="",f="";if(c.length===1&&r.packedInputs){let _=[Math.ceil(l[0]/2),Math.ceil(l[1]/2)];m=`${_[0]>1}_${_[1]>1}`}else if(c.length===2&&!r.packedInputs)d=`${c[0]>1}_${c[1]>1}`;else if(c.length>2&&!r.packedInputs){let _=b.computeStrides(c);f=`${_[0]===l[1]}_${_[_.length-1]===l[1]}`}let h=i.shape.length,g=c.length===2&&b.arraysEqual(i.shape,l),x=b.sizeFromShape(i.shape)===1,y=C.getBroadcastDims(i.shape,t.shape),w=!r.packedInputs&&h===t.shape.length&&b.arraysEqual(l,t.texData.texShape),v=r.packedInputs||c.length>2?"":`${l[0]>1}_${l[1]>1}`;n+=`${h}_${w}_${a?p:""}_${c.length}_${x}_${y}_${g}_${m}_${d}_${f}_${v}_${u}`}else{let l=i.isUniform?"uniform":i.texData.texShape;n+=`${i.shape}_${l}_${u}`}});let o=r.userCode,s=r.constructor.name;return s+="_"+n+"_"+o+`${k().getNumber("WEBGL_VERSION")}`,s}function ve(r){return k().getBool("WEBGL_USE_SHAPES_UNIFORMS")&&r<=4}var Rc=class{constructor(e){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.outPackingScheme=Qn.DENSE,this.customUniforms=[{name:"texShape",type:"ivec2"}];let t=Pe();this.outputShape=e,this.enableShapeUniforms=ve(this.outputShape.length),this.userCode=`
      ivec3 outCoordsFromFlatIndex(int index) {
        ${this.enableShapeUniforms?es(["r","c","d"],e):ur(["r","c","d"],e)}
        return ivec3(r, c, d);
      }

      void main() {
        ivec2 resTexRC = ivec2(resultUV.yx * vec2(texShape[0], texShape[1]));
        int index = 4 * (resTexRC.x * texShape[1] + resTexRC.y);

        vec4 result = vec4(0.);

        for (int i=0; i<4; i++) {
          int flatIndex = index + i;
          ivec3 rc = outCoordsFromFlatIndex(flatIndex);
          result[i] = getA(rc.x, rc.y, rc.z);
        }

        ${t.output} = result;
      }
    `}};var $c=class{constructor(e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outPackingScheme=Qn.DENSE,this.customUniforms=[{name:"texShape",type:"ivec2"}];let t=Pe();this.outputShape=e,this.enableShapeUniforms=ve(this.outputShape.length),this.userCode=`
      ivec3 outCoordsFromFlatIndex(int index) {
        ${this.enableShapeUniforms?es(["r","c","d"],e):ur(["r","c","d"],e)}
        return ivec3(r, c, d);
      }

      void main() {
        ivec2 resTexRC = ivec2(resultUV.yx * vec2(texShape[0], texShape[1]));
        int index = 4 * (resTexRC.x * texShape[1] + resTexRC.y);

        vec4 result = vec4(0.);

        for (int i=0; i<4; i++) {
          int flatIndex = index + i;
          ivec3 rc = outCoordsFromFlatIndex(flatIndex);
          result[i] = getChannel(getA(rc.x, rc.y, rc.z), vec2(rc.y, rc.z));
        }

        ${t.output} = result;
      }
    `}};var Fc=class{constructor(e){this.variableNames=["A"],this.outTexUsage=at.DOWNLOAD;let t=Pe();this.outputShape=e,this.userCode=`
      ${Nc}

      void main() {
        float x = getAAtOutCoords();
        ${t.output} = encode_float(x);
      }
    `}};var Dc=class{constructor(e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!1,this.outTexUsage=at.DOWNLOAD;let t=Pe();this.outputShape=e,this.userCode=`
      ${Nc}

      void main() {
        ivec3 coords = getOutputCoords();
        float x = getChannel(getAAtOutCoords(), vec2(coords.y, coords.z));
        ${t.output} = encode_float(x);
      }
    `}};var JP={R:0,G:1,B:2,A:3},nu=class{constructor(e,t=!1,n="RGBA"){this.variableNames=["A"],this.customUniforms=[{name:"texShape",type:"ivec2"}];let o=Pe();this.outputShape=e,this.enableShapeUniforms=ve(this.outputShape.length);let s="result";t&&(s="floor(result * 255. + 0.5)");let i="";for(let u=0;u<n.length;u++){let l=n[u];i+=`
          if(offset == ${u}) {
            result = values[${JP[l]}];
          }`}this.userCode=`
      ${this.enableShapeUniforms?ka():_a(e)}

      void main() {
        ivec3 coords = getOutputCoords();
        int flatIndex = getFlatIndex(coords);
        float result = 0.;
        int offset = imod(flatIndex, ${n.length});

        flatIndex = idiv(flatIndex, ${n.length}, 1.);

        int r = flatIndex / texShape[1];
        if (r < texShape[0]) {
          int c = imod(flatIndex, texShape[1]);
          vec2 uv = (vec2(c, r) + halfCR) / vec2(texShape[1], texShape[0]);
          vec4 values = ${o.texture2D}(A, uv);
          ${i}
        }
        ${o.output} = vec4(${s}, 0., 0., 0.);
      }
    `}};var Pc=class{constructor(e,t=!1){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.customUniforms=[{name:"texShape",type:"ivec2"}];let n=Pe();this.outputShape=e,this.enableShapeUniforms=ve(this.outputShape.length);let o="",s="result";t&&(s="floor(result * 255. + 0.5)");for(let i=0;i<=1;i++)for(let u=0;u<=1;u++){let l=i*2+u;o+=`
          localCoords = coords;
          if(localCoords[2] + ${u} < ${this.enableShapeUniforms?"outShape[2]":`${e[2]}`}) {
          localCoords[2] += ${u};
          if (localCoords[1] + ${i} < ${this.enableShapeUniforms?"outShape[1]":`${e[1]}`}) {
            localCoords[1] += ${i};

            flatIndex = getFlatIndex(localCoords);
            offset = imod(flatIndex, 4);

            flatIndex = idiv(flatIndex, 4, 1.);

            int r = flatIndex / texShape[1];
            int c = imod(flatIndex, texShape[1]);
            vec2 uv = (vec2(c, r) + halfCR) / vec2(texShape[1], texShape[0]);
            values = ${n.texture2D}(A, uv);

            if (offset == 0) {
              result[${l}] = values[0];
            } else if (offset == 1) {
              result[${l}] = values[1];
            } else if (offset == 2) {
              result[${l}] = values[2];
            } else {
              result[${l}] = values[3];
            }
          }
        }
        `}this.userCode=`
        ${this.enableShapeUniforms?ka():_a(e)}

        void main() {
          ivec3 coords = getOutputCoords();

          vec4 result = vec4(0.);
          int flatIndex, r, c, offset;
          ivec3 localCoords;
          vec2 uv;
          vec4 values;

          ${o}

          ${n.output} = ${s};
        }
    `}};function Uv(r){let e=Pe(),t=`${e.version}
    precision highp float;
    ${e.attribute} vec3 clipSpacePos;
    ${e.attribute} vec2 uv;
    ${e.varyingVs} vec2 resultUV;

    void main() {
      gl_Position = vec4(clipSpacePos, 1);
      resultUV = uv;
    }`;return dv(r,t)}function Wv(r){let e=new Float32Array([-1,1,0,0,1,-1,-1,0,0,0,1,1,0,1,1,1,-1,0,1,0]);return xv(r,e)}function Vv(r){let e=new Uint16Array([0,1,2,2,1,3]);return bv(r,e)}function ou(r,e,t,n,o,s){Cv(e,t);let i=yv(r),u=r.TEXTURE_2D;return H(r,()=>r.bindTexture(u,i)),H(r,()=>r.texParameteri(u,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE)),H(r,()=>r.texParameteri(u,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)),H(r,()=>r.texParameteri(u,r.TEXTURE_MIN_FILTER,r.NEAREST)),H(r,()=>r.texParameteri(u,r.TEXTURE_MAG_FILTER,r.NEAREST)),k().getNumber("WEBGL_VERSION")===1?H(r,()=>r.texImage2D(u,0,n,e,t,0,o,s,null)):H(r,()=>r.texStorage2D(u,1,n,e,t)),H(r,()=>r.bindTexture(r.TEXTURE_2D,null)),{texture:i,texShape:[t,e]}}function _g(r){return r.internalFormatFloat}function zv(r,e,t,n){let[o,s]=Qo(e,t);return ou(r,o,s,_g(n),n.textureFormatFloat,r.FLOAT)}function kg(r){return r.internalFormatHalfFloat}function Hv(r,e,t,n){let[o,s]=Qo(e,t);return ou(r,o,s,kg(n),n.textureFormatFloat,n.textureTypeHalfFloat)}function Tg(r){return r.downloadTextureFormat}function qv(r,e,t,n){let[o,s]=Qo(e,t);return ou(r,o,s,Tg(n),r.RGBA,r.UNSIGNED_BYTE)}function Eg(r){return r.internalFormatPackedFloat}function Kv(r,e,t,n){let[o,s]=Nr(e,t);return ou(r,o,s,Eg(n),r.RGBA,r.FLOAT)}function Ng(r){return r.internalFormatPackedHalfFloat}function Xv(r,e,t,n){let[o,s]=Nr(e,t);return ou(r,o,s,Ng(n),r.RGBA,n.textureTypeHalfFloat)}function jv(r,e,t){return H(r,()=>r.bindBuffer(r.ARRAY_BUFFER,t)),wg(r,e,"clipSpacePos",t,3,20,0)&&wg(r,e,"uv",t,2,20,12)}function Yv(r,e,t,n,o,s){H(r,()=>r.bindTexture(r.TEXTURE_2D,e));let i,u,l;o instanceof Uint8Array?(i=new Uint8Array(t*n*4),u=r.UNSIGNED_BYTE,l=r.RGBA):(i=new Float32Array(t*n*4),u=r.FLOAT,l=s.internalFormatPackedFloat),i.set(o),k().getNumber("WEBGL_VERSION")===2?H(r,()=>r.texSubImage2D(r.TEXTURE_2D,0,0,0,t,n,r.RGBA,u,i)):H(r,()=>r.texImage2D(r.TEXTURE_2D,0,l,t,n,0,r.RGBA,u,i)),H(r,()=>r.bindTexture(r.TEXTURE_2D,null))}function Zv(r,e,t){H(r,()=>r.bindTexture(r.TEXTURE_2D,e)),t.data instanceof Uint8Array?k().getNumber("WEBGL_VERSION")===2?H(r,()=>r.texSubImage2D(r.TEXTURE_2D,0,0,0,t.width,t.height,r.RGBA,r.UNSIGNED_BYTE,t.data)):H(r,()=>r.texImage2D(r.TEXTURE_2D,0,r.RGBA,t.width,t.height,0,r.RGBA,r.UNSIGNED_BYTE,t.data)):k().getNumber("WEBGL_VERSION")===2?H(r,()=>r.texSubImage2D(r.TEXTURE_2D,0,0,0,r.RGBA,r.UNSIGNED_BYTE,t)):H(r,()=>r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,t)),H(r,()=>r.bindTexture(r.TEXTURE_2D,null))}function Qv(r,e,t,n){let o=r.createBuffer();H(r,()=>r.bindBuffer(r.PIXEL_PACK_BUFFER,o));let u=4*4*e*t;return H(r,()=>r.bufferData(r.PIXEL_PACK_BUFFER,u,r.STREAM_READ)),H(r,()=>r.readPixels(0,0,t,e,r.RGBA,r.FLOAT,0)),H(r,()=>r.bindBuffer(r.PIXEL_PACK_BUFFER,null)),o}function Jv(r,e,t){let n=r,o=new Float32Array(t);return n.bindBuffer(n.PIXEL_PACK_BUFFER,e),n.getBufferSubData(n.PIXEL_PACK_BUFFER,0,o),n.bindBuffer(n.PIXEL_PACK_BUFFER,null),o}function eI(r,e,t,n){let[o,s]=Qo(e,t),i=4,u=new Uint8Array(cv(e*t,i));return H(r,()=>r.readPixels(0,0,o,s,n.downloadTextureFormat,r.UNSIGNED_BYTE,u)),new Float32Array(u.buffer)}function tI(r,e,t,n,o,s,i,u){let l=r,a=new Float32Array(pv(s,i));return l.bindBuffer(l.PIXEL_PACK_BUFFER,e),l.getBufferSubData(l.PIXEL_PACK_BUFFER,0,a),l.bindBuffer(l.PIXEL_PACK_BUFFER,null),a}function rI(r,e,t){let n=new Float32Array(e*t*4);return H(r,()=>r.readPixels(0,0,t,e,r.RGBA,r.FLOAT,n)),n}var $a=class{constructor(e){this.outputTexture=null,this.program=null,this.disposed=!1,this.itemsToPoll=[];let t=k().getNumber("WEBGL_VERSION");if(e!=null?(this.gl=e,lv(t,e)):this.gl=Ft(t),e=this.gl,k().getNumber("WEBGL_VERSION")===2){let s=e;this.createVertexArray=()=>H(s,()=>s.createVertexArray()),this.bindVertexArray=i=>H(s,()=>s.bindVertexArray(i)),this.deleteVertexArray=i=>H(s,()=>s.deleteVertexArray(i)),this.getVertexArray=()=>H(s,()=>s.getParameter(s.VERTEX_ARRAY_BINDING))}else if(e!=null){let s=e.getExtension("OES_vertex_array_object");if(s==null)throw new Error("All WebGL1 implementations are expected to offer OES_vertex_array_object.");this.createVertexArray=()=>H(e,()=>s.createVertexArrayOES()),this.bindVertexArray=i=>H(e,()=>s.bindVertexArrayOES(i)),this.deleteVertexArray=i=>H(e,()=>s.deleteVertexArrayOES(i)),this.getVertexArray=()=>H(e,()=>e.getParameter(s.VERTEX_ARRAY_BINDING_OES))}let n="WEBGL_color_buffer_float",o="EXT_color_buffer_half_float";if(this.parallelCompilationExtension=this.gl.getExtension("KHR_parallel_shader_compile"),k().getNumber("WEBGL_VERSION")===1){let s="OES_texture_float",i="OES_texture_half_float";if(this.textureFloatExtension=eu(this.gl,s),zt(this.gl,i))this.textureHalfFloatExtension=eu(this.gl,i);else if(k().get("WEBGL_FORCE_F16_TEXTURES"))throw new Error("GL context does not support half float textures, yet the environment flag WEBGL_FORCE_F16_TEXTURES is set to true.");if(this.colorBufferFloatExtension=this.gl.getExtension(n),zt(this.gl,o))this.colorBufferHalfFloatExtension=eu(this.gl,o);else if(k().get("WEBGL_FORCE_F16_TEXTURES"))throw new Error("GL context does not support color renderable half floats, yet the environment flag WEBGL_FORCE_F16_TEXTURES is set to true.")}else if(n="EXT_color_buffer_float",zt(this.gl,n))this.colorBufferFloatExtension=this.gl.getExtension(n);else if(zt(this.gl,o))this.colorBufferHalfFloatExtension=this.gl.getExtension(o);else throw new Error("GL context does not support color renderable floats");this.vertexBuffer=Wv(this.gl),this.indexBuffer=Vv(this.gl),this.framebuffer=wv(this.gl),this.textureConfig=Ji(this.gl,this.textureHalfFloatExtension)}get debug(){return k().getBool("DEBUG")}dispose(){if(this.disposed)return;this.program!=null&&console.warn("Disposing a GPGPUContext that still has a bound WebGLProgram. This is probably a resource leak, delete the program with GPGPUContext.deleteProgram before disposing."),this.outputTexture!=null&&console.warn("Disposing a GPGPUContext that still has a bound output matrix texture.  This is probably a resource leak, delete the output matrix texture with GPGPUContext.deleteMatrixTexture before disposing.");let e=this.gl;H(e,()=>e.finish()),H(e,()=>e.bindFramebuffer(e.FRAMEBUFFER,null)),H(e,()=>e.deleteFramebuffer(this.framebuffer)),H(e,()=>e.bindBuffer(e.ARRAY_BUFFER,null)),H(e,()=>e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,null)),H(e,()=>e.deleteBuffer(this.indexBuffer)),this.disposed=!0}createFloat32MatrixTexture(e,t){return this.throwIfDisposed(),zv(this.gl,e,t,this.textureConfig)}createFloat16MatrixTexture(e,t){return this.throwIfDisposed(),Hv(this.gl,e,t,this.textureConfig)}createUnsignedBytesMatrixTexture(e,t){return this.throwIfDisposed(),qv(this.gl,e,t,this.textureConfig)}uploadPixelDataToTexture(e,t){this.throwIfDisposed(),Zv(this.gl,e,t)}uploadDenseMatrixToTexture(e,t,n,o){this.throwIfDisposed(),Yv(this.gl,e,t,n,o,this.textureConfig)}createFloat16PackedMatrixTexture(e,t){return this.throwIfDisposed(),Xv(this.gl,e,t,this.textureConfig)}createPackedMatrixTexture(e,t){return this.throwIfDisposed(),Kv(this.gl,e,t,this.textureConfig)}deleteMatrixTexture(e){this.throwIfDisposed(),this.outputTexture===e&&(vg(this.gl,this.framebuffer),this.outputTexture=null),H(this.gl,()=>this.gl.deleteTexture(e))}downloadByteEncodedFloatMatrixFromOutputTexture(e,t,n){return this.downloadMatrixDriver(e,()=>eI(this.gl,t,n,this.textureConfig))}downloadPackedMatrixFromBuffer(e,t,n,o,s,i){return tI(this.gl,e,t,n,o,s,i,this.textureConfig)}downloadFloat32MatrixFromBuffer(e,t){return Jv(this.gl,e,t)}createBufferFromTexture(e,t,n){this.bindTextureToFrameBuffer(e);let o=Qv(this.gl,t,n,this.textureConfig);return this.unbindTextureToFrameBuffer(),o}createAndWaitForFence(){let e=this.createFence(this.gl);return this.pollFence(e)}createFence(e){let t,n;if(k().getBool("WEBGL_FENCE_API_ENABLED")){let o=e,s=o.fenceSync(o.SYNC_GPU_COMMANDS_COMPLETE,0);e.flush(),n=()=>{let i=o.clientWaitSync(s,0,0);return i===o.ALREADY_SIGNALED||i===o.CONDITION_SATISFIED},t=s}else k().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")>0?(t=this.beginQuery(),this.endQuery(),n=()=>this.isQueryAvailable(t,k().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))):n=()=>!0;return{query:t,isFencePassed:n}}downloadMatrixFromPackedTexture(e,t,n){return this.downloadMatrixDriver(e,()=>rI(this.gl,t,n))}createProgram(e){this.throwIfDisposed();let t=this.gl;this.vertexShader==null&&(this.vertexShader=Uv(t));let n=hv(t);H(t,()=>t.attachShader(n,this.vertexShader)),H(t,()=>t.attachShader(n,e)),gv(t,n);let o=Object.assign(n,{vao:this.createVertexArray()});return this.debug&&kc(t,o),o}buildVao(e){this.setProgram(e),this.bindVertexArray(e.vao);let t=this.gl;H(t,()=>t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,this.indexBuffer)),jv(t,e,this.vertexBuffer)}deleteProgram(e){this.throwIfDisposed(),e===this.program&&(this.program=null),e!=null&&(H(this.gl,()=>this.gl.deleteProgram(e)),this.deleteVertexArray(e.vao))}setProgram(e){this.throwIfDisposed(),this.program=e,this.program!=null&&this.debug&&kc(this.gl,this.program),H(this.gl,()=>this.gl.useProgram(e))}getUniformLocation(e,t,n=!0){return this.throwIfDisposed(),n?vv(this.gl,e,t):Iv(this.gl,e,t)}getAttributeLocation(e,t){return this.throwIfDisposed(),H(this.gl,()=>this.gl.getAttribLocation(e,t))}getUniformLocationNoThrow(e,t){return this.throwIfDisposed(),this.gl.getUniformLocation(e,t)}setInputMatrixTexture(e,t,n){this.throwIfDisposed(),this.throwIfNoProgram(),Sv(this.gl,e,t,n)}setOutputMatrixTexture(e,t,n){this.setOutputMatrixTextureDriver(e,n,t)}setOutputPackedMatrixTexture(e,t,n){this.throwIfDisposed();let[o,s]=Nr(t,n);this.setOutputMatrixTextureDriver(e,o,s)}setOutputMatrixWriteRegion(e,t,n,o){this.setOutputMatrixWriteRegionDriver(n,e,o,t)}setOutputPackedMatrixWriteRegion(e,t,n,o){throw new Error("setOutputPackedMatrixWriteRegion not implemented.")}debugValidate(){this.program!=null&&kc(this.gl,this.program),tu(this.gl)}executeProgram(){this.throwIfDisposed(),this.throwIfNoProgram();let e=this.gl;if(this.debug){let t=this.getVertexArray();console.assert(t===this.program.vao,"VAO changed between setProgram and executeProgram!"),this.debugValidate()}H(e,()=>e.drawElements(e.TRIANGLES,6,e.UNSIGNED_SHORT,0))}blockUntilAllProgramsCompleted(){this.throwIfDisposed(),H(this.gl,()=>this.gl.finish())}getQueryTimerExtension(){return this.disjointQueryTimerExtension==null&&(this.disjointQueryTimerExtension=eu(this.gl,k().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2?"EXT_disjoint_timer_query_webgl2":"EXT_disjoint_timer_query")),this.disjointQueryTimerExtension}getQueryTimerExtensionWebGL2(){return this.getQueryTimerExtension()}getQueryTimerExtensionWebGL1(){return this.getQueryTimerExtension()}beginQuery(){if(k().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2){let n=this.gl,o=this.getQueryTimerExtensionWebGL2(),s=n.createQuery();return n.beginQuery(o.TIME_ELAPSED_EXT,s),s}let e=this.getQueryTimerExtensionWebGL1(),t=e.createQueryEXT();return e.beginQueryEXT(e.TIME_ELAPSED_EXT,t),t}endQuery(){if(k().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2){let t=this.gl,n=this.getQueryTimerExtensionWebGL2();t.endQuery(n.TIME_ELAPSED_EXT);return}let e=this.getQueryTimerExtensionWebGL1();e.endQueryEXT(e.TIME_ELAPSED_EXT)}async waitForQueryAndGetTime(e){return await b.repeatedTry(()=>this.disposed||this.isQueryAvailable(e,k().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))),this.getQueryTime(e,k().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))}getQueryTime(e,t){if(t===0)return null;if(t===2){let n=this.gl;return n.getQueryParameter(e,n.QUERY_RESULT)/1e6}else{let n=this.getQueryTimerExtensionWebGL1();return n.getQueryObjectEXT(e,n.QUERY_RESULT_EXT)/1e6}}isQueryAvailable(e,t){if(t===0)return!0;if(t===2){let n=this.gl,o=this.getQueryTimerExtensionWebGL2(),s=n.getQueryParameter(e,n.QUERY_RESULT_AVAILABLE);return this.disjoint==null&&(this.disjoint=this.gl.getParameter(o.GPU_DISJOINT_EXT)),s&&!this.disjoint}else{let n=this.getQueryTimerExtensionWebGL1(),o=n.getQueryObjectEXT(e,n.QUERY_RESULT_AVAILABLE_EXT);return this.disjoint==null&&(this.disjoint=this.gl.getParameter(n.GPU_DISJOINT_EXT)),o&&!this.disjoint}}pollFence(e){return new Promise(t=>{this.addItemToPoll(()=>e.isFencePassed(),()=>t())})}pollItems(){let e=tM(this.itemsToPoll.map(t=>t.isDoneFn));for(let t=0;t<=e;++t){let{resolveFn:n}=this.itemsToPoll[t];n()}this.itemsToPoll=this.itemsToPoll.slice(e+1)}addItemToPoll(e,t){if(this.itemsToPoll.push({isDoneFn:e,resolveFn:t}),this.itemsToPoll.length>1)return;let n;"setTimeoutCustom"in k().platform&&(n=k().platform.setTimeoutCustom.bind(k().platform)),b.repeatedTry(()=>(this.pollItems(),this.itemsToPoll.length===0),()=>0,null,n)}bindTextureToFrameBuffer(e){this.throwIfDisposed(),Tc(this.gl,e,this.framebuffer),this.debug&&tu(this.gl)}unbindTextureToFrameBuffer(){this.outputTexture!=null?(Tc(this.gl,this.outputTexture,this.framebuffer),this.debug&&tu(this.gl)):vg(this.gl,this.framebuffer)}downloadMatrixDriver(e,t){this.bindTextureToFrameBuffer(e);let n=t();return this.unbindTextureToFrameBuffer(),n}setOutputMatrixTextureDriver(e,t,n){this.throwIfDisposed();let o=this.gl;Tc(o,e,this.framebuffer),this.debug&&tu(o),this.outputTexture=e,H(o,()=>o.viewport(0,0,t,n)),H(o,()=>o.scissor(0,0,t,n))}setOutputMatrixWriteRegionDriver(e,t,n,o){this.throwIfDisposed(),H(this.gl,()=>this.gl.scissor(e,t,n,o))}throwIfDisposed(){if(this.disposed)throw new Error("Attempted to use disposed GPGPUContext.")}throwIfNoProgram(){if(this.program==null)throw new Error("No GPU program is currently set.")}};function tM(r){let e=0;for(;e<r.length&&r[e]();++e);return e-1}var ex={};Jt(ex,{addImpl:()=>$g,bincountImpl:()=>sI,bincountReduceImpl:()=>aI,bitwiseAndImpl:()=>Fg,castImpl:()=>Rg,ceilImpl:()=>Dg,concatImpl:()=>au,equalImpl:()=>Pg,expImpl:()=>Mg,expm1Impl:()=>Og,floorDivImpl:()=>Lg,floorImpl:()=>Bg,gatherNdImpl:()=>iI,gatherV2Impl:()=>uI,greaterEqualImpl:()=>Ug,greaterImpl:()=>Gg,lessEqualImpl:()=>Vg,lessImpl:()=>Wg,linSpaceImpl:()=>lI,logImpl:()=>zg,maxImpl:()=>cI,maximumImpl:()=>Hg,minimumImpl:()=>qg,multiplyImpl:()=>iu,negImpl:()=>pI,notEqualImpl:()=>Kg,prodImpl:()=>dI,raggedGatherImpl:()=>hI,raggedRangeImpl:()=>xI,raggedTensorToTensorImpl:()=>CI,rangeImpl:()=>uu,rsqrtImpl:()=>jg,scatterImpl:()=>wI,sigmoidImpl:()=>vI,simpleAbsImpl:()=>nI,sliceImpl:()=>Pa,sparseFillEmptyRowsImpl:()=>II,sparseReshapeImpl:()=>SI,sparseSegmentReductionImpl:()=>_I,sqrtImpl:()=>kI,squaredDifferenceImpl:()=>Yg,staticRegexReplaceImpl:()=>Zg,stridedSliceImpl:()=>TI,stringNGramsImpl:()=>lu,stringSplitImpl:()=>cu,stringToHashBucketFastImpl:()=>pu,subImpl:()=>Jg,tileImpl:()=>EI,topKImpl:()=>AI,transposeImpl:()=>mI,uniqueImpl:()=>du});function Mc(r,e){Array.isArray(r)||(r=[r]),r.forEach(t=>{t!=null&&b.assert(t.dtype!=="complex64",()=>`${e} does not support complex64 tensors in the CPU backend.`)})}function nI(r){let e=new Float32Array(r.length);for(let t=0;t<r.length;++t)e[t]=Math.abs(r[t]);return e}function Re(r){return(e,t,n,o,s)=>{let i=C.assertAndGetBroadcastShape(e,t),u=i.length,l=b.computeStrides(i),a=b.sizeFromShape(i),c=b.getTypedArrayFromDType(s,a),p=e.length,m=t.length,d=b.computeStrides(e),f=b.computeStrides(t),h=C.getBroadcastDims(e,i),g=C.getBroadcastDims(t,i);if(h.length+g.length===0)for(let x=0;x<c.length;++x)c[x]=r(n[x%n.length],o[x%o.length]);else for(let x=0;x<c.length;++x){let y=b.indexToLoc(x,u,l),w=y.slice(-p);h.forEach(F=>w[F]=0);let v=b.locToIndex(w,p,d),_=y.slice(-m);g.forEach(F=>_[F]=0);let A=b.locToIndex(_,m,f);c[x]=r(n[v],o[A])}return[c,i]}}function Fa(r){let{inputs:e,backend:t}=r,{real:n,imag:o}=e,s=t.data.get(n.dataId).values,i=t.data.get(o.dataId).values,u=t.makeTensorInfo(n.shape,"complex64"),l=t.data.get(u.dataId);return l.complexTensorInfos={real:t.makeTensorInfo(n.shape,"float32",s),imag:t.makeTensorInfo(o.shape,"float32",i)},u}function Oc(r,e,t="float32"){if(t==="complex64"){let o=Oc(r,e,"float32"),s=Oc(r,e,"float32");return Fa({inputs:{real:o,imag:s},backend:r})}let n=b.makeZerosTypedArray(b.sizeFromShape(e),t);return r.makeTensorInfo(e,t,n)}function Ag(r){let{inputs:e,backend:t}=r,{x:n}=e;return t.incRef(n.dataId),{dataId:n.dataId,shape:n.shape,dtype:n.dtype}}function oI(r){let{inputs:e,backend:t}=r,{input:n}=e,o=t.data.get(n.dataId).complexTensorInfos.real,s=t.data.get(o.dataId).values;return t.makeTensorInfo(o.shape,o.dtype,s)}function Rg(r,e,t,n){if(n==="int32"){let o=Int32Array.from(r);return[e,"int32",o]}if(n==="bool"){let o=b.toTypedArray([0],t),[s,i]=Re((u,l)=>u!==l?1:0)(e,[],r,o,"bool");return[i,"bool",s]}throw new Error(`Error in Cast: failed to cast ${t} to ${n}`)}function su(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{dtype:s}=n;if(s==="complex64"){if(o.dtype==="complex64")return Ag({inputs:{x:o},backend:t});let c=Oc(t,o.shape,o.dtype),p=su({inputs:{x:o},backend:t,attrs:{dtype:"float32"}}),m=Fa({inputs:{real:p,imag:c},backend:t});return t.disposeIntermediateTensorInfo(c),t.disposeIntermediateTensorInfo(p),m}if(o.dtype==="complex64"){let c=oI({inputs:{input:o},backend:t}),p=su({inputs:{x:c},backend:t,attrs:{dtype:s}});return t.disposeIntermediateTensorInfo(c),p}if(!b.hasEncodingLoss(o.dtype,s)){let c=Ag({inputs:{x:o},backend:t});return{dataId:c.dataId,shape:c.shape,dtype:s}}let i=t.data.get(o.dataId).values,[u,l,a]=Rg(i,o.shape,o.dtype,s);return t.makeTensorInfo(u,l,a)}function $e(r,e,t,n){return t==null?({inputs:o,backend:s})=>{let{a:i,b:u}=o,l=s;Mc([i,u],r);let a=l.data.get(i.dataId).values,c=l.data.get(u.dataId).values,p=i.dtype==="string"?C.fromUint8ToStringArray(a):a,m=i.dtype==="string"?C.fromUint8ToStringArray(c):c,d=n||i.dtype,[f,h]=e(i.shape,u.shape,p,m,d);return l.makeTensorInfo(h,d,f)}:({inputs:o,backend:s})=>{let{a:i,b:u}=o,l=s;if(i.dtype==="complex64"||u.dtype==="complex64"){let a=su({inputs:{x:i},backend:l,attrs:{dtype:"complex64"}}),c=l.data.get(a.dataId),p=c.complexTensorInfos.real,m=c.complexTensorInfos.imag,d=l.data.get(p.dataId).values,f=l.data.get(m.dataId).values,h=su({inputs:{x:u},backend:l,attrs:{dtype:"complex64"}}),g=l.data.get(h.dataId),x=g.complexTensorInfos.real,y=g.complexTensorInfos.imag,w=l.data.get(x.dataId).values,v=l.data.get(y.dataId).values,[_,A,F]=t(i.shape,u.shape,d,f,w,v),P=l.makeTensorInfo(F,"float32",_),M=l.makeTensorInfo(F,"float32",A),B=Fa({inputs:{real:P,imag:M},backend:l});return l.disposeIntermediateTensorInfo(a),l.disposeIntermediateTensorInfo(h),l.disposeIntermediateTensorInfo(P),l.disposeIntermediateTensorInfo(M),B}else{let a=l.data.get(i.dataId).values,c=l.data.get(u.dataId).values,p=n||i.dtype,[m,d]=e(i.shape,u.shape,a,c,p);return l.makeTensorInfo(d,p,m)}}}function Da(r){return(e,t,n,o,s,i)=>{let u=C.assertAndGetBroadcastShape(e,t),l=b.sizeFromShape(u),a=u.length,c=b.computeStrides(u),p=b.getTypedArrayFromDType("float32",l),m=b.getTypedArrayFromDType("float32",l),d=C.getBroadcastDims(e,u),f=C.getBroadcastDims(t,u),h=C.mergeRealAndImagArrays(n,o),g=C.mergeRealAndImagArrays(s,i),x=e.length,y=b.computeStrides(e),w=t.length,v=b.computeStrides(t);if(d.length+f.length===0)for(let _=0;_<p.length;_++){let A=_%h.length,F=_%g.length,P=r(h[A*2],h[A*2+1],g[F*2],g[F*2+1]);p[_]=P.real,m[_]=P.imag}else for(let _=0;_<p.length;_++){let A=b.indexToLoc(_,a,c),F=A.slice(-x);d.forEach(z=>F[z]=0);let P=b.locToIndex(F,x,y),M=A.slice(-w);f.forEach(z=>M[z]=0);let B=b.locToIndex(M,w,v),U=r(h[P*2],h[P*2+1],g[B*2],g[B*2+1]);p[_]=U.real,m[_]=U.imag}return[p,m,u]}}var $g=Re(((r,e)=>r+e)),rM=Da(((r,e,t,n)=>({real:r+t,imag:e+n}))),Npe=$e("Add",$g,rM);function sI(r,e,t,n,o){let s=b.sizeFromShape(n),i=b.makeZerosTypedArray(o,t);for(let u=0;u<r.length;u++){let l=r[u];if(l<0)throw new Error("Input x must be non-negative!");l>=o||(s>0?i[l]+=e[u]:i[l]+=1)}return i}function aI(r,e,t,n=!1){let o=r.shape[0],s=r.shape[1],i=Ee([o,t],e.dtype);for(let u=0;u<o;u++)for(let l=0;l<s;l++){let a=r.get(u,l);if(a<0)throw new Error("Input x must be non-negative!");a>=t||(n?i.set(1,u,a):e.size>0?i.set(i.get(u,a)+e.get(u,l),u,a):i.set(i.get(u,a)+1,u,a))}return i}var Fg=Re(((r,e)=>r&e)),Mpe=$e(As,Fg);function rt(r){return(e,t,n)=>{let o=b.getArrayFromDType(t,e.length);for(let s=0;s<e.length;++s)o[s]=r(e[s],n);return o}}function Bc(r,e,t){let n=rt(e);return vt(r,n,t)}function vt(r,e,t){return({inputs:n,attrs:o,backend:s})=>{let{x:i}=n;Mc(i,r);let u=s,l=u.data.get(i.dataId).values,a;if(i.dtype==="string"){if(!Array.isArray(l))throw new Error("String tensor's value was not an instance of Array");a=C.fromUint8ToStringArray(l)}else a=l;let c=t||i.dtype,p=e(a,c,o);return u.makeTensorInfo(i.shape,c,p)}}var Dg=rt(r=>Math.ceil(r)),Kpe=vt(bn,Dg);function au(r,e,t,n){let o=b.getArrayFromDType(t,b.sizeFromShape(e));if(n&&t!=="string"){let s=0;r.forEach(i=>{let u=b.sizeFromShape(i.shape);o.set(i.vals,s),s+=u})}else{let s=0;r.forEach(i=>{let u=t==="string"?C.fromUint8ToStringArray(i.vals):i.vals,l=0;for(let a=0;a<i.shape[0];++a){let c=a*e[1]+s;for(let p=0;p<i.shape[1];++p)o[c+p]=u[l++]}s+=i.shape[1]})}return o}var Pg=Re((r,e)=>r===e?1:0),eme=$e(vn,Pg,null,"bool");var Mg=rt(r=>Math.exp(r)),sme=vt("Exp",Mg,"float32");var Og=rt(r=>Math.expm1(r)),cme=vt(Sn,Og);var Bg=rt(r=>Math.floor(r)),hme=vt(pr,Bg);var Lg=Re((r,e)=>Math.floor(r/e)),Cme=$e(mr,Lg,null,"int32");function iI(r,e,t,n,o,s,i,u,l){let a=Ee([n,s],t);for(let c=0;c<n;c++){let p=[],m=0;for(let d=0;d<o;d++){let f=r[c*o+d];m+=f*i[d],p.push(f)}if(m<0||m>=l/s)throw new Error(`Invalid indices: ${p} does not index into ${u}`);for(let d=0;d<s;d++)a.values[c*s+d]=e.get(...e.indexToLoc(m*s+d))}return a}function uI(r,e,t){let n=Ee(t,r.dtype);for(let o=0;o<n.size;++o){let i=n.indexToLoc(o).slice(),u=i[0],l=i[2],a=e.locToIndex([u,l]);i[2]=e.values[a];let c=r.locToIndex(i);0<=c&&c<r.values.length&&(n.values[o]=r.values[c])}return n}var Gg=Re((r,e)=>r>e?1:0),Nme=$e(kn,Gg,null,"bool");var Ug=Re((r,e)=>r>=e?1:0),Dme=$e(dr,Ug,null,"bool");var Wg=Re((r,e)=>r<e?1:0),Lme=$e(Tn,Wg,null,"bool");var Vg=Re((r,e)=>r<=e?1:0),zme=$e(En,Vg,null,"bool");function lI(r,e,t){let n=(e-r)/(t-1),o=b.makeZerosTypedArray(t,"float32");o[0]=r;for(let s=1;s<o.length;s++)o[s]=o[s-1]+n;return o}var zg=rt(r=>Math.log(r)),Zme=vt("Log",zg);function cI(r,e,t,n){let o=b.getTypedArrayFromDType(n,b.sizeFromShape(t));for(let s=0;s<o.length;++s){let i=s*e,u=r[i];for(let l=0;l<e;++l){let a=r[i+l];(Number.isNaN(a)||a>u)&&(u=a)}o[s]=u}return o}var Hg=Re(((r,e)=>Math.max(r,e))),ode=$e(fr,Hg);var qg=Re(((r,e)=>Math.min(r,e))),lde=$e(Nn,qg);var iu=Re(((r,e)=>r*e)),nM=Da(((r,e,t,n)=>({real:r*t-e*n,imag:r*n+e*t}))),fde=$e(hr,iu,nM);function pI(r,e,t){let n=b.createScalarValue(-1,t);return iu([],e,n,r,t)}var Kg=Re(((r,e)=>r!==e?1:0)),vde=$e(Ws,Kg,null,"bool");function mI(r,e,t,n,o){let s=e.length,i=b.sizeFromShape(e),u=b.computeStrides(e),l=b.computeStrides(o),a=b.getTypedArrayFromDType(t,b.sizeFromShape(o));for(let c=0;c<i;++c){let p=b.indexToLoc(c,s,u),m=new Array(p.length);for(let f=0;f<m.length;f++)m[f]=p[n[f]];let d=b.locToIndex(m,s,l);a[d]=r[c]}return a}function dI(r,e,t,n){let[o,s]=C.computeOutAndReduceShapes(r,n),i=dt(e,"int32"),u=b.makeZerosTypedArray(b.sizeFromShape(o),i),l=b.sizeFromShape(s);for(let a=0;a<u.length;++a){let c=a*l,p=1;for(let m=0;m<l;++m)p*=t[c+m];u[a]=p}return{outVals:u,outShape:o,outDtype:i}}function oM(r,e,t){r.forEach((n,o)=>{if(n<0||n>=t){let s=b.indexToLoc(o,e.length,b.computeStrides(e)).join(",");throw new Error(`indices[${s}] = ${n} is not in [0, ${t})`)}})}function sM(r,e){for(let t=0;t<r.length;++t){let n=r[t],o=t===r.length-1?e:r[t+1].length;if(n.length===0)throw new Error("Ragged splits may not be empty");if(n[0]<0)throw new Error("Ragged splits must be non-negative");if(n[n.length-1]>o)throw new Error("Ragged splits must not point past values");for(let s=1;s<n.length;++s)if(n[s-1]>n[s])throw new Error("Ragged splits must be sorted in ascending order")}}function aM(r,e,t,n){let o=[],s=0,i=e.length-1+t.length,u=new Array(i).fill(null).map(()=>[0]);sM(t,n);let l=1;for(let a=0;a<e.length-1;++a){l*=e[a];let c=e[a+1];for(let p=1;p<l+1;++p)u[a].push(p*c)}for(let a=0;a<r.length;++a){let c=r[a],p=r[a]+1;for(let m=0;m<t.length;++m){let d=t[m],f=m+e.length-1;if(f>=0){let h=u[f],g=h[h.length-1]-d[c];for(let x=c;x<p;++x)u[f].push(d[x+1]+g)}c=d[c],p=d[p]}p!==c&&(o.push([c,p]),s+=p-c)}return{outSplits:u,valueSlices:o,numValues:s}}function iM(r){let e=[];for(let t=0;t<r.length;++t){let n=r[t].length,o=b.getArrayFromDType("int32",n);e.push(o),r[t].forEach((s,i)=>o[i]=s)}return e}function fI(r,e){let t=r.slice(0,e);for(;t.length<e;)t.push(1);for(let n=e;n<r.length;n++)t[e-1]*=r[n];return t}function uM(r,e,t,n,o,s){let i=fI(e,2)[1],u=fI(s,2)[1],l=0;for(let a of t)for(let c=a[0];c<a[1];++c){for(let p=0;p<n;++p)o[l*u+p]=r[c*i+p];++l}}function lM(r,e,t,n,o){let s=e.slice();s[0]=o;let i=b.getArrayFromDType(t,b.sizeFromShape(s)),u=r.length,l=u===0?0:u/e[0];return uM(r,e,n,l,i,s),[i,s]}function hI(r,e,t,n,o,s,i,u){if(r.length===0)throw new Error("paramsNestedSplits must be non empty");if(e[0].length===0)throw new Error("Split tensors must not be scalars");let l=e[0][0]-1;if(oM(s,i,l),n.length===0)throw new Error("params.rank must be nonzero");let a=n[0],{outSplits:c,valueSlices:p,numValues:m}=aM(s,i,r,a),d=iM(c),f=lM(t,n,o,p,m);return[d,f[0],f[1]]}var gI=2147483647;function xI(r,e,t,n,o,s,i){if(e.length>1)throw new Error("starts must be a scalar or vector");if(o.length>1)throw new Error("limits must be a scalar or vector");if(i.length>1)throw new Error("deltas must be a scalar or vector");let u=e.length===0,l=o.length===0,a=i.length===0,c=[];u||c.push(e[0]),l||c.push(o[0]),a||c.push(i[0]);for(let g=1;g<c.length;++g)if(c[g]!==c[g-1])throw new Error("starts, limits, and deltas must have the same shape");let p=c.length===0?1:c[0],m=b.getArrayFromDType("int32",p+1);m[0]=0;for(let g=0;g<p;++g){let x=u?r[0]:r[g],y=l?n[0]:n[g],w=a?s[0]:s[g];if(w===0)throw new Error("Requires delta != 0");let v;if(w>0&&y<x||w<0&&y>x)v=0;else if(v=Math.ceil(Math.abs((y-x)/w)),v>gI)throw new Error(`Requires ((limit - start) / delta) <= ${gI}`);m[g+1]=m[g]+v}let d=m[p],f=b.getArrayFromDType(t,d),h=0;for(let g=0;g<p;++g){let x=m[g+1]-m[g],y=u?r[0]:r[g],w=a?s[0]:s[g];for(let v=0;v<x;++v)f[h++]=y,y+=w}return[m,f]}var Yt=C.RowPartitionType,Xg=class r{constructor(e,t,n,o,s,i,u,l,a,c){this.shape=e,this.shapeShape=t,this.values=n,this.valuesShape=o,this.valuesDType=s,this.defaultValue=i,this.defaultValueShape=u,this.rowPartitionValues=l,this.rowPartitionValuesShapes=a,this.rowPartitionTypes=C.getRowPartitionTypesHelper(c),this.raggedRank=C.getRaggedRank(this.rowPartitionTypes)}getRowPartitionTypeByDimension(e){return this.rowPartitionTypes[0]===Yt.FIRST_DIM_SIZE?this.rowPartitionTypes[e+1]:this.rowPartitionTypes[e]}getRowPartitionTensor(e){return this.rowPartitionTypes[0]===Yt.FIRST_DIM_SIZE?this.rowPartitionValues[e+1]:this.rowPartitionValues[e]}getMaxWidth(e){let t=this.getRowPartitionTensor(e-1);switch(this.getRowPartitionTypeByDimension(e-1)){case Yt.VALUE_ROWIDS:return r.getMaxWidthValueRowID(t);case Yt.ROW_SPLITS:return r.getMaxWidthRowSplit(t);default:throw new Error(`Cannot handle partition type ${Yt[this.getRowPartitionTypeByDimension(e-1)]}`)}}static getMaxWidthRowSplit(e){let t=e.length;if(t===0||t===1)return 0;let n=0;for(let o=0;o<t-1;++o){let s=e[o+1]-e[o];s>n&&(n=s)}return n}static getMaxWidthValueRowID(e){let t=e.length;if(t===0)return 0;let n=0,o=e[0],s=0;for(let i=1;i<t;++i){let u=e[i];u!==o&&(o=u,s=Math.max(i-n,s),n=i)}return Math.max(t-n,s)}tensorShapeFromTensor(e,t,n=!0){if(t.length===0){if(e[0]===-1)return[];throw new Error("The only valid scalar shape tensor is the fully unknown shape specified as -1.")}return yI(e,n)}calculateOutputSize(e){let t=this.valuesShape,n=this.defaultValueShape;C.validateDefaultValueShape(n,t);let o=this.tensorShapeFromTensor(this.shape,this.shapeShape),i=C.combineRaggedTensorToTensorShapes(this.raggedRank,o,t);i[0]<0&&(i[0]=e);for(let u=1;u<=this.raggedRank;++u)i[u]<0&&(i[u]=this.getMaxWidth(u));return i}calculateFirstParentOutputIndex(e,t,n){let o=Math.min(e,n),s=[],i=0;for(let u=0;u<o;++u,i+=t)s.push(i);for(let u=o;u<e;++u)s.push(-1);return b.assert(s.length===e,()=>"Final length of result must be equal to firstDimension."),s}calculateOutputIndexRowSplit(e,t,n,o){let s=e.length,i=[];for(let u=0;u<s-1;++u){let l=e[u+1]-e[u],a=Math.min(o,l),c=t[u];c===-1&&(a=0);for(let p=0;p<a;++p)i.push(c),c+=n;for(let p=0;p<l-a;++p)i.push(-1)}if(s>0&&i.length!==e[s-1])throw new Error("Invalid row split size.");return i}calculateOutputIndexValueRowID(e,t,n,o){let s=e.length,i=[];if(s===0)return[];let u=0,l=e[0];if(l>=t.length)throw new Error(`Got currentValueRowId=${l}, which is not less than ${t.length}`);let a=t[l];i.push(a);for(let c=1;c<s;++c){let p=e[c];if(p===l)a>=0&&(++u,u<o?a+=n:a=-1);else{if(u=0,l=p,p>=t.length)throw new Error(`Got nextValueRowId=${p} which is not less than ${t.length}`);a=t[p]}i.push(a)}if(i.length!==e.length)throw new Error("Invalid row ids.");return i}calculateOutputIndex(e,t,n,o){let s=this.getRowPartitionTensor(e),i=this.getRowPartitionTypeByDimension(e);switch(i){case Yt.VALUE_ROWIDS:return this.calculateOutputIndexValueRowID(s,t,n,o);case Yt.ROW_SPLITS:if(s.length-1>t.length)throw new Error(`Row partition size is greater than output size: ${s.length-1} > ${t.length}`);return this.calculateOutputIndexRowSplit(s,t,n,o);default:throw new Error(`Unsupported partition type: ${Yt[i]}`)}}getFirstDimensionSize(){let e=this.rowPartitionValues[0];if(this.rowPartitionTypes.length===0)throw new Error("No row_partition_types given.");let t=this.rowPartitionTypes[0];switch(t){case Yt.FIRST_DIM_SIZE:return e[0];case Yt.VALUE_ROWIDS:throw new Error("Cannot handle VALUE_ROWIDS in first dimension.");case Yt.ROW_SPLITS:return this.rowPartitionValuesShapes[0][0]-1;default:throw new Error(`Cannot handle type ${Yt[t]}`)}}compute(){if(this.rowPartitionValues[0].length<=0)throw new Error("Invalid first partition input. Tensor requires at least one element.");let t=this.getFirstDimensionSize(),n=this.calculateOutputSize(t),o=new Array(this.raggedRank+1);o[o.length-1]=1;for(let l=o.length-2;l>=0;--l)o[l]=o[l+1]*n[l+1];let s=yI(n,!1),i=b.getArrayFromDType(this.valuesDType,b.sizeFromShape(s));if(o[0]*n[0]>0){let l=this.calculateFirstParentOutputIndex(t,o[0],n[0]);for(let a=1;a<=this.raggedRank;++a)l=this.calculateOutputIndex(a-1,l,o[a],n[a]);this.setOutput(this.raggedRank,l,i,s)}return[s,i]}setOutput(e,t,n,o){if(n.length===0)return;let s=this.values,i=n,u=o.slice();u=u.slice(e+1);let l=b.sizeFromShape(u),a=t.length,c=this.defaultValue;if(c.length!==l&&c.length!==1){let f=this.defaultValueShape;ye(()=>{let h=O(c,f);c=Go(h,u).dataSync()})}let p=0,m=0,d=0;for(let f=0;f<=a;++f){let h=f<a?t[f]:-1;if(h===d){++d;continue}if(m<d){let g=s.subarray(p*l),x=i.subarray(m*l),y=(d-m)*l;bI(x,g,y)}if(f>=a){let g=n.length;h=Math.floor(g/l)}if(h>d)if(this.defaultValue.length===1)i.subarray(d*l,h*l).fill(this.defaultValue[0]),d=h;else for(;h>d;){let g=i.slice(d*l);bI(g,c,l),++d}h<0?(p=f+1,m=d):(p=f,m=d,d=m+1)}}};function bI(r,e,t){for(let n=0;n<t;n++)r[n]=e[n]}function yI(r,e){let t=[];for(let n of r){if(n<0){if(!e)throw new Error(`Dimension ${n} must be >= 0`);if(n<-1)throw new Error(`Dimension ${n} must be >= -1`);n=-1}t.push(n)}return t}function CI(r,e,t,n,o,s,i,u,l,a){return new Xg(r,e,t,n,o,s,i,u,l,a).compute()}function uu(r,e,t,n){let o=r===e,s=r<e&&t<0,i=e<r&&t>1;if(o||s||i)return b.makeZerosTypedArray(0,n);let u=Math.abs(Math.ceil((e-r)/t)),l=b.makeZerosTypedArray(u,n);e<r&&t===1&&(t=-1),l[0]=r;for(let a=1;a<l.length;a++)l[a]=l[a-1]+t;return l}var jg=rt(r=>1/Math.sqrt(r)),Lde=vt(gr,jg);function wI(r,e,t,n,o,s,i,u,l,a){let c=[n/o,o],p=r.values,m=e.values;if(n===0)return Ee(t,e.dtype);let d=l instanceof wr?l:Ee(c,e.dtype);typeof l=="string"||typeof l=="number"?d.values.fill(l):typeof l=="boolean"&&d.values.fill(+l);for(let f=0;f<s;f++){let h=[],g=0;for(let x=0;x<i;x++){let y=p[f*i+x];h.push(y),g+=y*u[x]}if(g<0||g>=n/o)throw new Error(`Invalid indices: ${h} does not index into ${t}`);for(let x=0;x<o;x++)a?d.values[g*o+x]+=m[f*o+x]:d.values[g*o+x]=e.rank===0?m[0]:m[f*o+x]}return d}var vI=rt(r=>1/(1+Math.exp(-r))),qde=Bc(xr,r=>1/(1+Math.exp(-r)));function Pa(r,e,t,n,o){let s=Ye.isSliceContinous(n,e,t),i=b.sizeFromShape(t),u=b.computeStrides(n);if(s){let p=Ye.computeFlatOffset(e,u);return o==="string"?r.slice(p,p+i):r.subarray(p,p+i)}let l=o==="string"?C.fromUint8ToStringArray(r):r,a=Ee(n,o,l),c=Ee(t,o);for(let p=0;p<c.size;++p){let m=c.indexToLoc(p),d=m.map((f,h)=>f+e[h]);c.set(a.get(...d),...m)}return o==="string"?C.fromStringArrayToUint8(c.values):c.values}function II(r,e,t,n,o,s,i){let u=e[0],l=s[0],a=new Array(l),c=new Array(u),p=e[1];if(l===0){if(u!==0)throw new Error(C.getSparseFillEmptyRowsIndicesDenseShapeMismatch(u));let g=b.getArrayFromDType(t,0),x=b.getArrayFromDType(o,0);return[g,[0,p],x,a,c]}let m=!0,d=0,f=new Array(l).fill(0);for(let g=0;g<u;++g){let x=r[g*p];if(x<0)throw new Error(C.getSparseFillEmptyRowsNegativeIndexErrorMessage(g,x));if(x>=l)throw new Error(C.getSparseFillEmptyRowsOutOfRangeIndexErrorMessage(g,x,l));++f[x],m=m&&x>=d,d=x}let h=!0;for(let g=0;g<l;++g){let x=f[g]===0;a[g]=x,h=h&&!x,f[g]=Math.max(f[g],1),g>0&&(f[g]+=f[g-1])}if(h&&m){let g=r,x=n;for(let y=0;y<u;++y)c[y]=y;return[g,[u,p],x,a,c]}else{let g=f[l-1],x=b.getArrayFromDType(t,g*p),y=b.getArrayFromDType(o,g),w=new Array(l).fill(0);for(let v=0;v<u;++v){let _=r[v*p],A=w[_],F=(_===0?0:f[_-1])+A;w[_]++;for(let P=0;P<p;++P)x[F*p+P]=r[v*p+P];y[F]=n[v],c[v]=F}for(let v=0;v<l;++v)if(w[v]===0){let A=v===0?0:f[v-1];x[A*p+0]=v;for(let F=1;F<p;++F)x[A*p+F]=0;y[A]=i}return[x,[g,p],y,a,c]}}function SI(r,e,t,n,o){let s=b.sizeFromShape(n),i=e[0],u=o.length,l=[],a=1,c=-1;for(let g=0;g<u;++g){let x=o[g];if(x===-1){if(c!==-1)throw new Error(C.getSparseReshapeMultipleNegativeOneOutputDimErrorMessage(c,g));c=g,l.push(1)}else{if(x<0)throw new Error(C.getSparseReshapeNegativeOutputDimErrorMessage(g,x));a*=x,l.push(x)}}if(c!==-1){if(a<=0)throw new Error(C.getSparseReshapeEmptyTensorZeroOutputDimErrorMessage());let g=Math.trunc(s/a);if(a*g!==s)throw new Error(C.getSparseReshapeInputOutputMultipleErrorMessage(n,l));l[c]=g}if(b.sizeFromShape(l)!==s)throw new Error(C.getSparseReshapeInputOutputMismatchErrorMessage(n,l));let m=n.length,d=[];if(m>0){d[m-1]=1;for(let g=m-2;g>=0;--g)d[g]=d[g+1]*n[g+1]}let f=[];if(u>0){f[u-1]=1;for(let g=u-2;g>=0;--g)f[g]=f[g+1]*l[g+1]}let h=b.getArrayFromDType(t,i*u);for(let g=0;g<i;++g){let x=0;for(let y=0;y<m;++y)x+=r[g*m+y]*d[y];for(let y=0;y<u;++y)h[g*u+y]=Math.trunc(x/f[y]),x%=f[y]}return[h,[i,u],l]}function _I(r,e,t,n,o,s=!1,i=0){let u=n.length,l=[e[0],r.length/e[0]],a=l[1],p=u>0?o[u-1]+1:0;if(p<0)throw new Error(C.getSparseSegmentReductionNegativeSegmentIdsErrorMessage());let m=e.slice();m[0]=p;let d=m.reduce((w,v)=>w*v,1),f=b.getArrayFromDType(t,d);if(u===0)return p>0&&f.fill(i),[f,m];if(p<=0)throw new Error(C.getSparseSegmentReductionNegativeSegmentIdsErrorMessage());let h=0,g=1,x=0,y=o[h];for(;;){let w=0;if(g<u){if(w=o[g],y===w){++g;continue}if(y>=w)throw new Error(C.getSparseSegmentReductionNonIncreasingSegmentIdsErrorMessage())}if(y<0||y>=p)throw new Error(C.getSparseSegmentReductionSegmentIdOutOfRangeErrorMessage(y,p));y>x&&f.fill(i,x*a,y*a);for(let v=h;v<g;++v){let _=n[v];if(_<0||_>=l[0])throw new Error(C.getSparseSegmentReductionIndicesOutOfRangeErrorMessage(v,n[v],l[0]));for(let A=0;A<a;A++)f[y*a+A]+=r[_*a+A]}if(s)for(let v=0;v<a;v++)f[y*a+v]/=g-h;if(h=g,++g,x=y+1,y=w,g>u)break}return x<p&&f.fill(i,x*a,p*a),[f,m]}var kI=rt(r=>Math.sqrt(r)),sfe=Bc(br,r=>Math.sqrt(r));var Yg=Re(((r,e)=>{let t=r-e;return t*t})),cfe=$e(Ln,Yg);var Zg=rt((r,e)=>{let{pattern:t,replaceGlobal:n,rewrite:o}=e;return r.replace(new RegExp(t,n?"g":""),o)}),hfe=vt(Tl,Zg);function TI(r,e,t,n){let o=Ee(r,e.dtype);for(let s=0;s<o.size;s++){let i=o.indexToLoc(s),u=new Array(i.length);for(let l=0;l<u.length;l++)u[l]=i[l]*t[l]+n[l];o.set(e.get(...u),...i)}return o}var Qg=class{constructor(e,t,n,o,s,i){this.separator=b.encodeString(e),this.nGramWidths=t,this.leftPad=b.encodeString(n),this.rightPad=b.encodeString(o),this.padWidth=s,this.preserveShort=i}getPadWidth(e){return Math.min(this.padWidth<0?e-1:this.padWidth,e-1)}getNumNGrams(e,t){let n=this.getPadWidth(t);return Math.max(0,e+2*n-t+1)}createNGrams(e,t,n,o,s,i){for(let u=0;u<s;++u){let l=this.getPadWidth(i),a=Math.max(0,l-u),c=Math.max(0,l-(s-(u+1))),p=i-(a+c),m=t+(a>0?0:u-l),d=0;d+=a*this.leftPad.length;for(let y=0;y<p;++y)d+=e[m+y].length;d+=c*this.rightPad.length;let f=a+c+p-1;d+=f*this.separator.length,n[o+u]=new Uint8Array(d);let h=n[o+u],g=0,x=y=>y.forEach(w=>h[g++]=w);for(let y=0;y<a;++y)x(this.leftPad),x(this.separator);for(let y=0;y<p-1;++y)x(e[m+y]),x(this.separator);if(p>0){x(e[m+p-1]);for(let y=0;y<c;++y)x(this.separator),x(this.rightPad)}else{for(let y=0;y<c-1;++y)x(this.rightPad),x(this.separator);x(this.rightPad)}}}compute(e,t){let n=e.length,o=t.length;if(o>0){let l=t[0];if(l!==0)throw new Error(`First split value must be 0, got ${l}`);for(let a=1;a<o;++a){let c=t[a]>=l;if(c=c&&t[a]<=n,!c)throw new Error(`Invalid split value ${t[a]}, must be in [${l}, ${n}]`);l=t[a]}if(l!==n)throw new Error(`Last split value must be data size. Expected ${n}, got ${l}`)}let s=o-1,i=b.getArrayFromDType("int32",o);if(n===0||o===0){let l=new Array(n);for(let a=0;a<=s;++a)i[a]=0;return[l,i]}i[0]=0;for(let l=1;l<=s;++l){let a=t[l]-t[l-1],c=0;this.nGramWidths.forEach(p=>{c+=this.getNumNGrams(a,p)}),this.preserveShort&&a>0&&c===0&&(c=1),i[l]=i[l-1]+c}let u=new Array(i[s]);for(let l=0;l<s;++l){let a=t[l],c=i[l];if(this.nGramWidths.forEach(p=>{let m=t[l+1]-t[l],d=this.getNumNGrams(m,p);this.createNGrams(e,a,u,c,d,p),c+=d}),this.preserveShort&&c===i[l]){let p=t[l+1]-t[l];if(p===0)continue;let m=p+2*this.padWidth;this.createNGrams(e,a,u,c,1,m)}}return[u,i]}};function lu(r,e,t,n,o,s,i,u){return new Qg(t,n,o,s,i,u).compute(r,e)}function cM(r,e,t,n){if(!r.length)return;if(e.length===0){for(let s=0;s<r.length;++s)n.push(r.subarray(s,s+1));return}if(e.length===1){let s=e[0],i=r.indexOf(s);for(;i!==-1;){let u=r.subarray(0,i);(!t||u.length!==0)&&n.push(u),r=r.subarray(i+1),i=r.indexOf(s)}(!t||r.length!==0)&&n.push(r);return}let o=0;for(let s=0;s<r.length+1;s++)if(s===r.length||e.indexOf(r[s])!==-1){let i=r.subarray(o,s);(!t||i.length!==0)&&n.push(i),o=s+1}}function cu(r,e,t){let n=r.length,o=[],s=0,i=0,u=new Array(n);for(let m=0;m<n;++m){let d=o.length;cM(r[m],e,t,o);let f=o.length-d;u[m]=f,s+=f,i=Math.max(i,f)}let l=b.getArrayFromDType("int32",s*2),a=new Array(s),c=[n,i],p=0;for(let m=0;m<n;++m)for(let d=0;d<u[m];++d)l[p*2]=m,l[p*2+1]=d,a[p]=o[p],++p;return[l,a,c]}function pu(r,e){let t=b.getArrayFromDType("int32",r.length);for(let n=0;n<r.length;++n)t[n]=b.fingerPrint64(r[n]).modulo(e).getLowBitsUnsigned();return t}var Jg=Re(((r,e)=>r-e)),pM=Da(((r,e,t,n)=>({real:r-t,imag:e-n}))),Efe=$e("Sub",Jg,pM);function EI(r,e){let t=new Array(r.rank);for(let o=0;o<t.length;o++)t[o]=r.shape[o]*e[o];let n=Ee(t,r.dtype);for(let o=0;o<n.values.length;++o){let s=n.indexToLoc(o),i=new Array(r.rank);for(let l=0;l<i.length;l++)i[l]=s[l]%r.shape[l];let u=r.locToIndex(i);n.values[o]=r.values[u]}return n}var mu=(r,e)=>{let t=e.value-r.value;return t===0?r.index-e.index:t};function NI(r,e,t=0,n=r.length-1){for(;n>t;){if(n-t>600){let u=n-t+1,l=e-t+1,a=Math.log(u),c=.5*Math.exp(2*a/3),p=.5*Math.sqrt(a*c*(u-c)/u)*Math.sign(l-u/2),m=Math.max(t,Math.floor(e-l*c/u+p)),d=Math.min(n,Math.floor(e+(u-l)*c/u+p));NI(r,e,m,d)}let o=r[e],s=t,i=n;for(b.swap(r,t,e),mu(r[n],o)>0&&b.swap(r,t,n);s<i;){for(b.swap(r,s,i),s++,i--;mu(r[s],o)<0;)s=s+1;for(;mu(r[i],o)>0;)i=i-1}mu(r[t],o)===0?b.swap(r,t,i):(i=i+1,b.swap(r,i,n)),i<=e&&(t=i+1),e<=i&&(n=i-1)}}function AI(r,e,t,n,o){let s=e[e.length-1],[i,u]=[r.length/s,s],l=b.getTypedArrayFromDType(t,i*n),a=b.getTypedArrayFromDType("int32",i*n);for(let p=0;p<i;p++){let m=p*u,d=r.subarray(m,m+u),f=new Array(d.length);d.forEach((y,w)=>f[w]={value:y,index:w}),n<f.length&&(NI(f,n),f=f.slice(0,n)),o&&f.sort(mu);let h=p*n,g=l.subarray(h,h+n),x=a.subarray(h,h+n);for(let y=0;y<n;y++)g[y]=f[y].value,x[y]=f[y].index}let c=e.slice();return c[c.length-1]=n,[Ee(c,t,l),Ee(c,"int32",a)]}function du(r,e,t,n){let o=b.parseAxisParam(e,t)[0],s=[1,t[0],1];for(let f=0;f<o;f++)s[0]*=t[f];s[1]=t[o];for(let f=o+1;f<t.length;f++)s[2]*=t[f];let i=new Map,u=new Int32Array(t[o]),l=new wr(s,n,r),a=[],c=s[0]===1&&s[2]===1;for(let f=0;f<t[o];f++){let h;if(c)h=r[f].toString();else{let x=[];for(let y=0;y<s[0];y++)for(let w=0;w<s[2];w++)x.push(l.get(y,f,w));h=x.join(",")}let g=i.get(h);if(g!=null)u[f]=g;else{let x=i.size;i.set(h,x),u[f]=x,a.push(f)}}let p=s.slice();p[1]=i.size;let m=new wr(p,n);a.forEach((f,h)=>{for(let g=0;g<s[0];g++)for(let x=0;x<s[2];x++)m.set(l.get(g,f,x),g,h,x)});let d=t.slice();return d[o]=p[1],{outputValues:m.values,outputShape:d,indices:u}}var{addImpl:RI,bincountImpl:Lc,bincountReduceImpl:$I,bitwiseAndImpl:FI,castImpl:DI,ceilImpl:PI,concatImpl:MI,equalImpl:OI,expImpl:BI,expm1Impl:LI,floorImpl:GI,gatherNdImpl:UI,gatherV2Impl:WI,greaterImpl:VI,greaterEqualImpl:zI,lessImpl:HI,lessEqualImpl:qI,linSpaceImpl:KI,logImpl:XI,maxImpl:jI,maximumImpl:YI,minimumImpl:ZI,multiplyImpl:QI,negImpl:JI,notEqualImpl:eS,prodImpl:tS,raggedGatherImpl:rS,raggedRangeImpl:nS,raggedTensorToTensorImpl:oS,rangeImpl:sS,rsqrtImpl:aS,scatterImpl:iS,sigmoidImpl:uS,simpleAbsImpl:Gc,sliceImpl:lS,sparseFillEmptyRowsImpl:cS,sparseReshapeImpl:pS,sparseSegmentReductionImpl:Uc,sqrtImpl:mS,staticRegexReplaceImpl:dS,stridedSliceImpl:fS,stringNGramsImpl:hS,stringSplitImpl:gS,stringToHashBucketFastImpl:xS,subImpl:bS,tileImpl:yS,topKImpl:CS,transposeImpl:rs,uniqueImpl:wS}=ex;function tx(r,e){return["x","y","z","w","u","v"].slice(0,e).map(t=>`${r}.${t}`)}function Ue(r,e){return e===1?[r]:tx(r,e)}function vS(r,e){if(r===1)return"rc";let t="";for(let n=0;n<r;n++)t+=e[n],n<r-1&&(t+=",");return t}var Wc=class{constructor(e){if(this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.outputShape=e,this.rank=e.length,this.enableShapeUniforms=ve(this.outputShape.length),this.rank===0)this.userCode=`
        void main() {
          setOutput(vec4(getA(), 0., 0., 0.));
        }
      `;else{let t=Ue("rc",this.rank),n=se(this.rank),o=this.getOutOfBoundsCondition(t),s=this.getSetup(t),i=this.getOutput(t);this.userCode=`
        void main() {
          ${n} rc = getOutputCoords();

          if(${o}) {
            setOutput(vec4(0));
          } else {
            ${s}

            setOutput(vec4(${i}));
          }
        }
      `}}getSourceCoordsArr(e){let t=[];for(let n=0;n<=1;n++)for(let o=0;o<=1;o++){let s=`${n===0?"r":"rp1"}, ${o===0?"c":"cp1"}`;for(let i=2;i<this.rank;i++)s=`${e[e.length-1-i]},`+s;t.push(s)}return t}getOutOfBoundsCondition(e){if(this.rank===1)return`rc > ${this.enableShapeUniforms?"outShape":this.outputShape[0]}`;let t="";for(let n=this.rank-2;n<this.rank;n++)t+=`${e[n]} >= ${this.enableShapeUniforms?`outShape[${n}]`:this.outputShape[n]}`,n<this.rank-1&&(t+="||");return t}getSetup(e){if(this.rank===1)return"";let t=e.slice(-2),n=this.enableShapeUniforms?`outShape[${this.rank} - 1]`:this.outputShape[this.rank-1],o=this.enableShapeUniforms?`outShape[${this.rank} - 2]`:this.outputShape[this.rank-2];return`
      int r = ${t[0]};
      int c = ${t[1]};
      int rp1 = r + 1;
      int cp1 = c + 1;

      bool cEdge = cp1 >= ${n};
      bool rEdge = rp1 >= ${o};
    `}getOutput(e){let t=this.getSourceCoordsArr(e);return this.rank===1?`getA(rc), (rc + 1 >= ${this.enableShapeUniforms?"outShape":this.outputShape[0]} ? 0. : getA(rc + 1)), 0, 0`:`getA(${t[0]}),
            cEdge ? 0. : getA(${t[1]}),
            rEdge ? 0. : getA(${t[2]}),
            rEdge || cEdge ? 0. : getA(${t[3]})`}};var Ma=class{constructor(e,t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"inputShape",type:"ivec3"}],this.outputShape=e,this.enableShapeUniforms=ve(this.outputShape.length);let n="";for(let o=0;o<4;o++){let s="thisRC = rc;";o%2===1&&(s+="thisRC.z += 1;"),o>1&&(s+="thisRC.y += 1;"),n+=`
        ${s}
        ${o>0?"if(thisRC.y < rows && thisRC.z < cols){":""}
          int flatIndex = getFlatIndex(thisRC);

          ivec3 inputRC = inputCoordsFromReshapedOutCoords(flatIndex);
          vec2 inputRCInnerDims = vec2(float(inputRC.y),float(inputRC.z));

          result[${o}] =
            getChannel(getA(inputRC.x, inputRC.y, inputRC.z), inputRCInnerDims);
        ${o>0?"}":""}
      `}this.userCode=`
      ${mM(t,this.enableShapeUniforms)}
      ${this.enableShapeUniforms?ka():_a(e)}

      void main() {
        ivec3 rc = getOutputCoords();

        vec4 result = vec4(0.);

        ivec3 thisRC;
        int rows = ${this.enableShapeUniforms?"outShape[1]":e[1]};
        int cols = ${this.enableShapeUniforms?"outShape[2]":e[2]};

        ${n}

        setOutput(result);
      }
    `}};function mM(r,e){return`
    ivec3 inputCoordsFromReshapedOutCoords(int index) {
      ${e?$v(["r","c","d"],"inputShape"):ur(["r","c","d"],r)}
      return ivec3(r, c, d);
    }
  `}var Vc=class{constructor(e){this.gpgpu=e,this.numUsedTextures=0,this.numFreeTextures=0,this._numBytesAllocated=0,this._numBytesFree=0,this.freeTextures={},this.usedTextures={},this.logEnabled=!1}acquireTexture(e,t,n){let o=SS(t,n),s=_S(e,o,n);s in this.freeTextures||(this.freeTextures[s]=[]),s in this.usedTextures||(this.usedTextures[s]=[]);let i=IS(e,o,this.gpgpu.gl,this.gpgpu.textureConfig,n);if(this.freeTextures[s].length>0){this.numFreeTextures--,this.numUsedTextures++,this._numBytesFree-=i,this.log();let l=this.freeTextures[s].pop();return this.usedTextures[s].push(l),l}let u;return o===ot.PACKED_2X2_FLOAT32?u=this.gpgpu.createPackedMatrixTexture(e[0],e[1]):o===ot.PACKED_2X2_FLOAT16?u=this.gpgpu.createFloat16PackedMatrixTexture(e[0],e[1]):o===ot.UNPACKED_FLOAT32?u=this.gpgpu.createFloat32MatrixTexture(e[0],e[1]):o===ot.UNPACKED_FLOAT16?u=this.gpgpu.createFloat16MatrixTexture(e[0],e[1]):o===ot.PACKED_4X1_UNSIGNED_BYTE&&(u=this.gpgpu.createUnsignedBytesMatrixTexture(e[0],e[1])),this.usedTextures[s].push(u),this.numUsedTextures++,this._numBytesAllocated+=i,this.log(),u}releaseTexture(e,t,n,o){if(this.freeTextures==null)return;let s=SS(n,o),i=_S(t,s,o);i in this.freeTextures||(this.freeTextures[i]=[]);let u=IS(t,s,this.gpgpu.gl,this.gpgpu.textureConfig,o),l=k().getNumber("WEBGL_DELETE_TEXTURE_THRESHOLD");l!==-1&&this._numBytesAllocated>l?(this.gpgpu.deleteMatrixTexture(e.texture),this._numBytesAllocated-=u):(this.freeTextures[i].push(e),this.numFreeTextures++,this._numBytesFree+=u),this.numUsedTextures--;let a=this.usedTextures[i],c=a&&a.indexOf(e);if(c==null||c<0)throw new Error("Cannot release a texture that was never provided by this texture manager");a[c]=a[a.length-1],a.pop(),this.log()}log(){if(!this.logEnabled)return;let e=this.numFreeTextures+this.numUsedTextures;console.log("Free/Used",`${this.numFreeTextures} / ${this.numUsedTextures}`,`(${e})`);let t=this._numBytesFree/this._numBytesAllocated;console.log(`Bytes allocated: ${this._numBytesAllocated}`),console.log(`Bytes unused: ${this._numBytesFree} (${Math.round(100*t)}%)`)}get numBytesAllocated(){return this._numBytesAllocated}get numBytesFree(){return this._numBytesFree}getNumUsedTextures(){return this.numUsedTextures}getNumFreeTextures(){return this.numFreeTextures}dispose(){if(this.freeTextures!=null){for(let e in this.freeTextures)this.freeTextures[e].forEach(t=>{this.gpgpu.deleteMatrixTexture(t.texture)});for(let e in this.usedTextures)this.usedTextures[e].forEach(t=>{this.gpgpu.deleteMatrixTexture(t.texture)});this.freeTextures=null,this.usedTextures=null,this.numUsedTextures=0,this.numFreeTextures=0,this._numBytesAllocated=0,this._numBytesFree=0}}};function dM(r,e){let t=r;if(e===t.R32F)return 4;if(e===t.R16F)return 2;if(e===t.RGBA32F)return 16;if(e===r.RGBA)return 16;if(e===t.RGBA16F)return 8;if(e===t.RGBA8)return 4;throw new Error(`Unknown internal format ${e}`)}function IS(r,e,t,n,o){let s=fM(e,n),i;if(o){let[l,a]=Nr(r[0],r[1]);i=l*a}else{let[l,a]=Qo(r[0],r[1]);i=l*a}let u=dM(t,s);return i*u}function fM(r,e){switch(r){case ot.PACKED_2X2_FLOAT32:return Eg(e);case ot.PACKED_2X2_FLOAT16:return Ng(e);case ot.UNPACKED_FLOAT32:return _g(e);case ot.UNPACKED_FLOAT16:return kg(e);case ot.PACKED_4X1_UNSIGNED_BYTE:return Tg(e);default:throw new Error(`Unknown physical texture type ${r}`)}}function hM(r){return k().getBool("WEBGL_RENDER_FLOAT32_ENABLED")?r?ot.PACKED_2X2_FLOAT32:ot.UNPACKED_FLOAT32:r?ot.PACKED_2X2_FLOAT16:ot.UNPACKED_FLOAT16}function SS(r,e){if(r===at.UPLOAD)return ot.PACKED_2X2_FLOAT32;if(r===at.RENDER||r==null)return hM(e);if(r===at.DOWNLOAD||r===at.PIXELS)return ot.PACKED_4X1_UNSIGNED_BYTE;throw new Error(`Unknown logical texture type ${r}`)}function _S(r,e,t){return`${r[0]}_${r[1]}_${e}_${t}`}var st=class{constructor(e,t){this.variableNames=["A"],this.outputShape=e,this.enableShapeUniforms=ve(this.outputShape.length),this.userCode=`
      float unaryOperation(float x) {
        ${t}
      }

      void main() {
        float x = getAAtOutCoords();
        float y = unaryOperation(x);

        setOutput(y);
      }
    `}},Ze="if (isnan(x)) return x;",kS="return x;",rx="return abs(x);";var TS="return (x >= 0.0) ? x : (exp(x) - 1.0);",ES=Ze+`
  return (x < 0.0) ? 0.0 : x;
`,NS=Ze+`
  return (x < 0.0) ? 0.0 : min(6.0, x);
`,Rr="return x;",AS="return 1.0 / (1.0 + exp(-1.0 * x));";var $S="return x;",FS=`
  vec4 result;

  result.r = (x.r >= 0.0) ? x.r : (exp(x.r) - 1.0);
  result.g = (x.g >= 0.0) ? x.g : (exp(x.g) - 1.0);
  result.b = (x.b >= 0.0) ? x.b : (exp(x.b) - 1.0);
  result.a = (x.a >= 0.0) ? x.a : (exp(x.a) - 1.0);

  return result;
`,DS=`
  vec4 result = x * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,PS=`
  vec4 result = min(x, vec4(6.)) * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,MS="return 1.0 / (1.0 + exp(-1.0 * x));",It=class{constructor(e,t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=e,this.enableShapeUniforms=ve(this.outputShape.length),this.userCode=`
      vec4 unaryOperation(vec4 x) {
        ${t}
      }

      void main() {
        vec4 x = getAAtOutCoords();
        vec4 y = unaryOperation(x);

        setOutput(y);
      }
    `}};var zc=class{constructor(e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!1,this.outputShape=e,this.enableShapeUniforms=ve(this.outputShape.length);let t=e.length,n=Ue("rc",t),o=se(t),s=vS(t,n),i=n.slice(-2),u=t<=1?"rc":`vec2(${i.join(",")})`;this.userCode=`
      void main() {
        ${o} rc = getOutputCoords();
        vec4 packedInput = getA(${s});

        setOutput(getChannel(packedInput, ${u}));
      }
    `}};var xM=Er.whereImpl,bM=1e-7,yM=1e-4,Hc={};function CM(r){return r in Hc||(Hc[r]={}),Hc[r]}var wM=k().getNumber("CPU_HANDOFF_SIZE_THRESHOLD"),vM=600;function IM(){return k().global.screen==null?1024:k().global.screen.height*k().global.screen.width*window.devicePixelRatio*vM/1024/1024}var fu=class r extends Qr{nextDataId(){return r.nextDataId++}constructor(e){if(super(),this.pendingRead=new WeakMap,this.pendingDisposal=new WeakSet,this.dataRefCount=new WeakMap,this.numBytesInGPU=0,this.uploadWaitMs=0,this.downloadWaitMs=0,this.lastGlFlushTime=0,this.warnedAboutMemory=!1,this.pendingDeletes=0,this.disposed=!1,!k().getBool("HAS_WEBGL"))throw new Error("WebGL is not supported on this device");let t;if(e!=null){if(e instanceof $a)t=e;else{let n=Ft(k().getNumber("WEBGL_VERSION"),e);t=new $a(n)}this.binaryCache={},this.gpgpuCreatedLocally=!1}else{let n=Ft(k().getNumber("WEBGL_VERSION"));t=new $a(n),this.binaryCache=CM(k().getNumber("WEBGL_VERSION")),this.gpgpuCreatedLocally=!0}this.gpgpu=t,this.canvas=this.gpgpu.gl.canvas,this.textureManager=new Vc(this.gpgpu),this.numMBBeforeWarning=IM(),this.texData=new _o(this,ir())}numDataIds(){return this.texData.numDataIds()-this.pendingDeletes}writeTexture(e,t,n,o,s,i){let u=this.makeTensorInfo(t,n),l=this.texData.get(u.dataId);l.isPacked=!1,l.texture={texture:e,texShape:[o,s]},l.texShape=[o,s];let a=ru(t),c=new nu(a,!1,i),p=this.runWebGLProgram(c,[u],n,[[o,s]]);return p.shape=t,l.texture=null,this.disposeIntermediateTensorInfo(u),p.dataId}write(e,t,n){if((k().getBool("WEBGL_CHECK_NUMERICAL_PROBLEMS")||k().getBool("DEBUG"))&&this.checkNumericalProblems(e),n==="complex64"&&e!=null)throw new Error("Cannot write to a complex64 dtype. Please use tf.complex(real, imag).");let o={id:this.nextDataId()};return this.texData.set(o,{shape:t,dtype:n,values:e,usage:at.UPLOAD,refCount:1}),o}refCount(e){return this.texData.has(e)?this.texData.get(e).refCount:0}incRef(e){let t=this.texData.get(e);t.refCount++}decRef(e){if(this.texData.has(e)){let t=this.texData.get(e);t.refCount--}}move(e,t,n,o,s){if(k().getBool("DEBUG")&&this.checkNumericalProblems(t),o==="complex64")throw new Error("Cannot write to a complex64 dtype. Please use tf.complex(real, imag).");this.texData.set(e,{shape:n,dtype:o,values:t,usage:at.UPLOAD,refCount:s})}disposeIntermediateTensorInfo(e){this.disposeData(e.dataId)}readSync(e){let t=this.texData.get(e),{values:n,dtype:o,complexTensorInfos:s,slice:i,shape:u,isPacked:l}=t;if(i!=null){let m;l?m=new It(u,Rr):m=new st(u,Rr);let d=this.runWebGLProgram(m,[{dataId:e,shape:u,dtype:o}],o),f=this.readSync(d.dataId);return this.disposeIntermediateTensorInfo(d),f}if(n!=null)return this.convertAndCacheOnCPU(e);if(o==="string")return n;let a=this.activeTimers!=null,c;a&&(c=b.now());let p;if(o==="complex64"){let m=this.readSync(s.real.dataId),d=this.readSync(s.imag.dataId);p=C.mergeRealAndImagArrays(m,d)}else p=this.getValuesFromTexture(e);return a&&(this.downloadWaitMs+=b.now()-c),this.convertAndCacheOnCPU(e,p)}async read(e){if(this.pendingRead.has(e)){let f=this.pendingRead.get(e);return new Promise(h=>f.push(h))}let t=this.texData.get(e),{values:n,shape:o,slice:s,dtype:i,complexTensorInfos:u,isPacked:l}=t;if(s!=null){let f;l?f=new It(o,Rr):f=new st(o,Rr);let h=this.runWebGLProgram(f,[{dataId:e,shape:o,dtype:i}],i),g=this.read(h.dataId);return this.disposeIntermediateTensorInfo(h),g}if(n!=null)return this.convertAndCacheOnCPU(e);if(k().getBool("DEBUG")&&!k().getBool("WEBGL_DOWNLOAD_FLOAT_ENABLED")&&k().getNumber("WEBGL_VERSION")===2)throw new Error("tensor.data() with WEBGL_DOWNLOAD_FLOAT_ENABLED=false and WEBGL_VERSION=2 not yet supported.");let a=null,c;if(i!=="complex64"&&k().get("WEBGL_BUFFER_SUPPORTED")){c=this.decode(e);let f=this.texData.get(c.dataId);a=this.gpgpu.createBufferFromTexture(f.texture.texture,...Qi(o))}this.pendingRead.set(e,[]),i!=="complex64"&&await this.gpgpu.createAndWaitForFence();let p;if(i==="complex64"){let f=await Promise.all([this.read(u.real.dataId),this.read(u.imag.dataId)]),h=f[0],g=f[1];p=C.mergeRealAndImagArrays(h,g)}else if(a==null)p=this.getValuesFromTexture(e);else{let f=b.sizeFromShape(o);p=this.gpgpu.downloadFloat32MatrixFromBuffer(a,f)}if(c!=null&&this.disposeIntermediateTensorInfo(c),a!=null){let f=this.gpgpu.gl;H(f,()=>f.deleteBuffer(a))}let m=this.convertAndCacheOnCPU(e,p),d=this.pendingRead.get(e);return this.pendingRead.delete(e),d.forEach(f=>f(m)),this.pendingDisposal.has(e)&&(this.pendingDisposal.delete(e),this.disposeData(e)&&ir().removeDataId(e,this),this.pendingDeletes--),m}readToGPU(e,t={}){let n=this.texData.get(e),{values:o,shape:s,slice:i,dtype:u,isPacked:l,texture:a}=n;if(u==="complex64")throw new Error("Does not support reading texture for complex64 dtype.");if(i!=null){let d;l?d=new It(s,Rr):d=new st(s,Rr);let f=this.runWebGLProgram(d,[{dataId:e,shape:s,dtype:u}],u),h=this.readToGPU(f,t);return this.disposeIntermediateTensorInfo(f),h}if(a==null)throw o!=null?new Error("Data is not on GPU but on CPU."):new Error("There is no data on GPU or CPU.");let c=this.decode(e,t.customTexShape),p=ir().makeTensorFromTensorInfo(c),m=this.texData.get(c.dataId);return Object.assign({tensorRef:p},m.texture)}bufferSync(e){let t=this.readSync(e.dataId);if(e.dtype==="string")try{let n=t.map(o=>b.decodeString(o));return Ee(e.shape,e.dtype,n)}catch{throw new Error("Failed to decode encoded string bytes into utf-8")}return Ee(e.shape,e.dtype,t)}checkNumericalProblems(e){if(e!=null)for(let t=0;t<e.length;t++){let n=e[t];if(!mv(n))throw k().getBool("WEBGL_RENDER_FLOAT32_CAPABLE")?Error(`The value ${n} cannot be represented with your current settings. Consider enabling float32 rendering: 'tf.env().set('WEBGL_RENDER_FLOAT32_ENABLED', true);'`):Error(`The value ${n} cannot be represented on this device.`)}}getValuesFromTexture(e){let{shape:t,dtype:n,isPacked:o}=this.texData.get(e),s=b.sizeFromShape(t);if(k().getBool("WEBGL_DOWNLOAD_FLOAT_ENABLED")){let m=this.decode(e),d=this.texData.get(m.dataId),f=this.gpgpu.downloadMatrixFromPackedTexture(d.texture.texture,...Qi(t)).subarray(0,s);return this.disposeIntermediateTensorInfo(m),f}let i=k().getBool("WEBGL_PACK")&&o===!0,u=i?ru(t):t,l=i?new Dc(u):new Fc(u),a=this.runWebGLProgram(l,[{shape:u,dtype:n,dataId:e}],"float32"),c=this.texData.get(a.dataId),p=this.gpgpu.downloadByteEncodedFloatMatrixFromOutputTexture(c.texture.texture,c.texShape[0],c.texShape[1]).subarray(0,s);return this.disposeIntermediateTensorInfo(a),p}timerAvailable(){return k().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0}time(e){let t=this.activeTimers,n=[],o=!1;this.programTimersStack==null?(this.programTimersStack=n,o=!0):this.activeTimers.push(n),this.activeTimers=n,e();let s=b.flatten(this.activeTimers.map(l=>l.query)).filter(l=>l!=null),i=b.flatten(this.activeTimers.map(l=>l.name)).filter(l=>l!=null);this.activeTimers=t,o&&(this.programTimersStack=null);let u={uploadWaitMs:this.uploadWaitMs,downloadWaitMs:this.downloadWaitMs,kernelMs:null,wallMs:null};return(async()=>{if(k().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0){let l=await Promise.all(s);u.kernelMs=b.sum(l),u.getExtraProfileInfo=()=>l.map((a,c)=>({name:i[c],ms:a})).map(a=>`${a.name}: ${a.ms}`).join(", ")}else u.kernelMs={error:"WebGL query timers are not supported in this environment."};return this.uploadWaitMs=0,this.downloadWaitMs=0,u})()}memory(){return{unreliable:!1,numBytesInGPU:this.numBytesInGPU,numBytesInGPUAllocated:this.textureManager.numBytesAllocated,numBytesInGPUFree:this.textureManager.numBytesFree}}startTimer(){return k().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0?this.gpgpu.beginQuery():{startMs:b.now(),endMs:null}}endTimer(e){return k().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0?(this.gpgpu.endQuery(),e):(e.endMs=b.now(),e)}async getQueryTime(e){if(k().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0)return this.gpgpu.waitForQueryAndGetTime(e);let t=e;return t.endMs-t.startMs}disposeData(e,t=!1){if(this.pendingDisposal.has(e))return!1;if(!this.texData.has(e))return!0;if(t?this.texData.get(e).refCount=0:this.texData.get(e).refCount--,!t&&this.texData.get(e).refCount>0)return!1;if(this.pendingRead.has(e))return this.pendingDisposal.add(e),this.pendingDeletes++,!1;this.releaseGPUData(e);let{complexTensorInfos:n}=this.texData.get(e);return n!=null&&(this.disposeData(n.real.dataId,t),this.disposeData(n.imag.dataId,t)),this.texData.delete(e),!0}releaseGPUData(e){let{texture:t,dtype:n,texShape:o,usage:s,isPacked:i,slice:u}=this.texData.get(e),l=u&&u.origDataId||e,a=this.dataRefCount.get(l);a>1?this.dataRefCount.set(l,a-1):(this.dataRefCount.delete(l),t!=null&&(this.numBytesInGPU-=this.computeBytes(o,n),this.textureManager.releaseTexture(t,o,s,i)));let c=this.texData.get(e);c.texture=null,c.texShape=null,c.isPacked=!1,c.slice=null}getTexture(e){return this.uploadToGPU(e),this.texData.get(e).texture.texture}getDataInfo(e){return this.texData.get(e)}shouldExecuteOnCPU(e,t=wM){return k().getBool("WEBGL_CPU_FORWARD")&&e.every(n=>this.texData.get(n.dataId).texture==null&&b.sizeFromShape(n.shape)<t)}getGPGPUContext(){return this.gpgpu}where(e){C.warn("tf.where() in webgl locks the UI thread. Call tf.whereAsync() instead");let t=e.dataSync();return xM(e.shape,t)}packedUnaryOp(e,t,n){let o=new It(e.shape,t),s=this.compileAndRun(o,[e],n);return ir().makeTensorFromTensorInfo(s)}abs(e){if(this.shouldExecuteOnCPU([e])&&e.dtype!=="complex64"){let o=Gc(this.texData.get(e.dataId).values);return this.makeOutput(e.shape,e.dtype,o)}if(k().getBool("WEBGL_PACK_UNARY_OPERATIONS"))return this.packedUnaryOp(e,rx,e.dtype);let t=new st(e.shape,rx),n=this.compileAndRun(t,[e]);return ir().makeTensorFromTensorInfo(n)}makeTensorInfo(e,t,n){let o;if(t==="string"&&n!=null&&n.length>0&&b.isString(n[0])){let s=n.map(i=>b.encodeString(i));o=this.write(s,e,t)}else o=this.write(n,e,t);return this.texData.get(o).usage=null,{dataId:o,shape:e,dtype:t}}makeOutput(e,t,n){return ir().makeTensorFromTensorInfo(this.makeTensorInfo(e,t,n),this)}unpackTensor(e){let t=new zc(e.shape);return this.runWebGLProgram(t,[e],e.dtype)}packTensor(e){let t=new Wc(e.shape);return this.runWebGLProgram(t,[e],e.dtype,null,!0)}packedReshape(e,t){let n=[Jn(e.shape),...eo(e.shape)],o={dtype:e.dtype,shape:n,dataId:e.dataId},s=[Jn(t),...eo(t)],i=new Ma(s,n),u=!0,l=[n],a=this.runWebGLProgram(i,[o],e.dtype,l,u);return{dataId:a.dataId,shape:t,dtype:a.dtype}}decode(e,t){let n=this.texData.get(e),{isPacked:o,shape:s,dtype:i}=n;if(t!=null){let m=b.sizeFromShape(s),d=t[0]*t[1]*4;b.assert(m<=d,()=>"customTexShape is too small. Row * Column * 4 should be equal or larger than the size of the tensor data.")}let u=ru(s),l;o?l=new $c(u):l=new Rc(u);let a=!0,c=[t??Qi(u)],p=this.runWebGLProgram(l,[{shape:u,dtype:i,dataId:e}],i,c,a,t);return{dtype:i,shape:s,dataId:p.dataId}}runWebGLProgram(e,t,n,o,s=!1,i){let u=this.makeTensorInfo(e.outputShape,n),l=this.texData.get(u.dataId);if(e.packedOutput&&(l.isPacked=!0),e.outPackingScheme===Qn.DENSE){let x=i??Qi(e.outputShape);l.texShape=x.map(y=>y*2)}if(e.outTexUsage!=null&&(l.usage=e.outTexUsage),b.sizeFromShape(u.shape)===0)return l.values=b.getTypedArrayFromDType(u.dtype,0),u;let a=[],c=t.map(x=>{if(x.dtype==="complex64")throw new Error("GPGPUProgram does not support complex64 input. For complex64 dtypes, please separate the program into real and imaginary parts.");let y=this.texData.get(x.dataId);if(y.texture==null){if(!e.packedInputs&&b.sizeFromShape(x.shape)<=k().getNumber("WEBGL_SIZE_UPLOAD_UNIFORM"))return{shape:x.shape,texData:null,isUniform:!0,uniformValues:y.values};e.packedInputs&&(y.isPacked=!0,y.shape=x.shape)}if(this.uploadToGPU(x.dataId),!!y.isPacked!=!!e.packedInputs)x=y.isPacked?this.unpackTensor(x):this.packTensor(x),a.push(x),y=this.texData.get(x.dataId);else if(y.isPacked&&!Jo(y.shape,x.shape)){let w=x,v=x.shape;x.shape=y.shape,x=this.packedReshape(x,v),a.push(x),y=this.texData.get(x.dataId),w.shape=v}return{shape:x.shape,texData:y,isUniform:!1}});this.uploadToGPU(u.dataId);let p={shape:u.shape,texData:l,isUniform:!1},m=Gv(e,c,p),d=this.getAndSaveBinary(m,()=>Bv(this.gpgpu,e,c,p)),f=this.activeTimers!=null,h;f&&(h=this.startTimer()),k().get("ENGINE_COMPILE_ONLY")||Lv(this.gpgpu,d,c,p,o),a.forEach(x=>this.disposeIntermediateTensorInfo(x)),f&&(h=this.endTimer(h),this.activeTimers.push({name:e.constructor.name,query:this.getQueryTime(h)}));let g=k().getNumber("WEBGL_FLUSH_THRESHOLD");if(g>0){let x=b.now();x-this.lastGlFlushTime>g&&(this.gpgpu.gl.flush(),this.lastGlFlushTime=x)}if(!k().getBool("WEBGL_LAZILY_UNPACK")&&l.isPacked&&s===!1){let x=this.unpackTensor(u);return this.disposeIntermediateTensorInfo(u),x}return u}compileAndRun(e,t,n,o,s=!1){return n=n||t[0].dtype,this.runWebGLProgram(e,t,n,o,s)}getAndSaveBinary(e,t){return e in this.binaryCache||(this.binaryCache[e]=t()),this.binaryCache[e]}getTextureManager(){return this.textureManager}dispose(){this.disposed||(k().getBool("IS_TEST")||Object.keys(this.binaryCache).forEach(t=>{this.gpgpu.deleteProgram(this.binaryCache[t].webGLProgram),delete this.binaryCache[t]}),this.textureManager.dispose(),this.canvas!=null&&typeof HTMLCanvasElement<"u"&&this.canvas instanceof HTMLCanvasElement?this.canvas.remove():this.canvas=null,this.gpgpuCreatedLocally&&(this.gpgpu.program=null,this.gpgpu.dispose()),this.disposed=!0)}floatPrecision(){return this.floatPrecisionValue==null&&(this.floatPrecisionValue=ye(()=>{if(!k().get("WEBGL_RENDER_FLOAT32_ENABLED")){let e=k().getBool("DEBUG");k().set("DEBUG",!1);let t=this.abs(de(1e-8)).dataSync()[0];if(k().set("DEBUG",e),t>0)return 32}return 16})),this.floatPrecisionValue}epsilon(){return this.floatPrecision()===32?bM:yM}uploadToGPU(e){let t=this.texData.get(e),{shape:n,dtype:o,values:s,texture:i,usage:u,isPacked:l}=t;if(i!=null)return;let a=this.activeTimers!=null,c;a&&(c=b.now());let p=t.texShape;if(p==null&&(p=_v(n,l),t.texShape=p),s!=null){let m=ru(n),d,f=p[1],h=p[0],g=s instanceof Uint8Array||s instanceof Uint8ClampedArray;(l||!g)&&([f,h]=Nr(p[0],p[1])),l?d=new Pc(m,g):d=new nu(m,g);let x=g?[h,f]:p,y=this.makeTensorInfo(x,o),w=this.texData.get(y.dataId);g?w.usage=at.PIXELS:w.usage=at.UPLOAD,w.texShape=x,this.gpgpu.uploadDenseMatrixToTexture(this.getTexture(y.dataId),f,h,s);let v=[[h,f]],A=this.runWebGLProgram(d,[y],o,v,!0),F=this.texData.get(A.dataId);t.texShape=F.texShape,t.isPacked=F.isPacked,t.usage=F.usage,k().get("ENGINE_COMPILE_ONLY")?this.disposeData(A.dataId):(t.texture=F.texture,t.values=null,this.texData.delete(A.dataId)),this.disposeIntermediateTensorInfo(y),a&&(this.uploadWaitMs+=b.now()-c)}else{let m=this.acquireTexture(p,u,o,l);t.texture=m}}convertAndCacheOnCPU(e,t){let n=this.texData.get(e),{dtype:o}=n;return t!=null&&(n.values=SM(t,o)),n.values}acquireTexture(e,t,n,o){if(this.numBytesInGPU+=this.computeBytes(e,n),!this.warnedAboutMemory&&this.numBytesInGPU>this.numMBBeforeWarning*1024*1024){let s=(this.numBytesInGPU/1024/1024).toFixed(2);this.warnedAboutMemory=!0,console.warn(`High memory usage in GPU: ${s} MB, most likely due to a memory leak`)}return this.textureManager.acquireTexture(e,t,o)}computeBytes(e,t){return e[0]*e[1]*b.bytesPerElement(t)}checkCompileCompletion(){for(let[,e]of Object.entries(this.binaryCache))this.checkCompletion_(e)}async checkCompileCompletionAsync(){let e=[];if(this.gpgpu.parallelCompilationExtension){for(let[,t]of Object.entries(this.binaryCache))e.push(this.checkCompletionAsync_(t));return Promise.all(e)}else{for(let[,t]of Object.entries(this.binaryCache)){let n=new Promise(o=>{try{this.checkCompletion_(t),o(!0)}catch(s){throw s}});e.push(n)}return Promise.all(e)}}async checkCompletionAsync_(e){return this.gpgpu.gl.getProgramParameter(e.webGLProgram,this.gpgpu.parallelCompilationExtension.COMPLETION_STATUS_KHR)?this.checkCompletion_(e):(await sg(),this.checkCompletionAsync_(e))}checkCompletion_(e){if(this.gpgpu.gl.getProgramParameter(e.webGLProgram,this.gpgpu.gl.LINK_STATUS)===!1)throw console.log(this.gpgpu.gl.getProgramInfoLog(e.webGLProgram)),this.gpgpu.gl.getShaderParameter(e.fragmentShader,this.gpgpu.gl.COMPILE_STATUS)===!1?(Cg(e.source,this.gpgpu.gl.getShaderInfoLog(e.fragmentShader)),new Error("Failed to compile fragment shader.")):new Error("Failed to link vertex and fragment shaders.");return!0}getUniformLocations(){for(let e of Object.values(this.binaryCache)){this.gpgpu.buildVao(e.webGLProgram);let{variablesLocations:t,customUniformLocations:n,infLoc:o,nanLoc:s,outShapeLocation:i,outShapeStridesLocation:u,outTexShapeLocation:l}=Sg(this.gpgpu,e.program,e.webGLProgram);e.variablesLocations=t,e.customUniformLocations=n,e.infLoc=o,e.nanLoc=s,e.outShapeLocation=i,e.outShapeStridesLocation=u,e.outTexShapeLocation=l}}createTensorFromGPUData(e,t,n){e.channels=e.channels||"RGBA";let{texture:o,height:s,width:i,channels:u}=e,l=ir().backend;if(!l.gpgpu.gl.isTexture(o))throw new Error("The texture is invalid. Also, please make sure the texture and the TFJS WebGL backend are using the same canvas. If you want to use your own custom canvas, you have to create and use the custom TFJS WebGL backend created from the canvas through 'new tf.MathBackendWebGL(customCanvas)'.");let a=l.writeTexture(o,t,n,s,i,u);return ir().makeTensorFromDataId(a,t,n,l)}};fu.nextDataId=0;function SM(r,e){if(e==="float32"||e==="complex64")return r;if(e==="int32"||e==="bool"){let t=e==="int32"?new Int32Array(r.length):new Uint8Array(r.length);for(let n=0;n<t.length;++n)t[n]=Math.round(r[n]);return t}else throw new Error(`Unknown dtype ${e}`)}Yn.isBrowser()&&Ql("webgl",()=>new fu,2);var Oa=`
  if (isnan(a)) return a;
  if (isnan(b)) return b;
`;var St=class{constructor(e,t,n){this.variableNames=["A","B"],this.outputShape=C.assertAndGetBroadcastShape(t,n),this.enableShapeUniforms=ve(this.outputShape.length),this.userCode=`
      float binaryOperation(float a, float b) {
        ${e}
      }

      void main() {
        float a = getAAtOutCoords();
        float b = getBAtOutCoords();
        setOutput(binaryOperation(a, b));
      }
    `}};var Pt=`
  result.r = isNaN.r ? NAN : result.r;
  result.g = isNaN.g ? NAN : result.g;
  result.b = isNaN.b ? NAN : result.b;
  result.a = isNaN.a ? NAN : result.a;
`;var Dt=class{constructor(e,t,n,o=!1){this.variableNames=["A","B"],this.supportsBroadcasting=!0,this.packedInputs=!0,this.packedOutput=!0,this.outputShape=C.assertAndGetBroadcastShape(t,n);let s=this.outputShape.length;this.enableShapeUniforms=ve(s);let i="";if(o)if(s===0||b.sizeFromShape(this.outputShape)===1)i=`
          result.y = 0.;
          result.z = 0.;
          result.w = 0.;
        `;else if(i=`
          ${se(s)} coords = getOutputCoords();
        `,s===1)this.enableShapeUniforms?i+=`
            result.y = (coords + 1) >= outShape ? 0. : result.y;
            result.z = 0.;
            result.w = 0.;
          `:i+=`
            result.y = (coords + 1) >= ${this.outputShape[0]} ? 0. : result.y;
            result.z = 0.;
            result.w = 0.;
          `;else{let l=Ue("coords",s);this.enableShapeUniforms?i+=`
            bool nextRowOutOfBounds =
              (${l[s-2]} + 1) >= outShape[${s} - 2];
            bool nextColOutOfBounds =
              (${l[s-1]} + 1) >= outShape[${s} - 1];
            result.y = nextColOutOfBounds ? 0. : result.y;
            result.z = nextRowOutOfBounds ? 0. : result.z;
            result.w = nextColOutOfBounds || nextRowOutOfBounds ? 0. : result.w;
          `:i+=`
            bool nextRowOutOfBounds =
              (${l[s-2]} + 1) >= ${this.outputShape[s-2]};
            bool nextColOutOfBounds =
              (${l[s-1]} + 1) >= ${this.outputShape[s-1]};
            result.y = nextColOutOfBounds ? 0. : result.y;
            result.z = nextRowOutOfBounds ? 0. : result.z;
            result.w = nextColOutOfBounds || nextRowOutOfBounds ? 0. : result.w;
          `}this.userCode=`
      vec4 binaryOperation(vec4 a, vec4 b) {
        ${e}
      }

      void main() {
        vec4 a = getAAtOutCoords();
        vec4 b = getBAtOutCoords();

        vec4 result = binaryOperation(a, b);
        ${i}

        setOutput(result);
      }
    `}};function We(r){let{inputs:e,backend:t}=r,{x:n}=e;return t.incRef(n.dataId),{dataId:n.dataId,shape:n.shape,dtype:n.dtype}}var OS={kernelName:tr,backendName:"webgl",kernelFunc:We};function _t(r){let{inputs:e,backend:t}=r,{real:n,imag:o}=e,s=t.makeTensorInfo(n.shape,"complex64"),i=t.texData.get(s.dataId),u=We({inputs:{x:n},backend:t}),l=We({inputs:{x:o},backend:t});return i.complexTensorInfos={real:u,imag:l},s}var BS={kernelName:ni,backendName:"webgl",kernelFunc:_t};var nx="return (a < 0.) ? b * a : a;",ox=`
  vec4 aLessThanZero = vec4(lessThan(a, vec4(0.)));
  return (aLessThanZero * (b * a)) + ((vec4(1.0) - aLessThanZero) * a);
`;function _M(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{alpha:s}=n,i=t.makeTensorInfo([],"float32",b.createScalarValue(s,"float32")),u=k().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new Dt(ox,o.shape,i.shape):new St(nx,o.shape,i.shape),l=t.runWebGLProgram(u,[o,i],"float32");return t.disposeIntermediateTensorInfo(i),l}var LS={kernelName:Wr,backendName:"webgl",kernelFunc:_M};var sx="return (a < 0.) ? b * a : a;",ax=`
  vec4 aLessThanZero = vec4(lessThan(a, vec4(0.)));
  return (aLessThanZero * (b * a)) + ((vec4(1.0) - aLessThanZero) * a);
`;function kM(r){let{inputs:e,backend:t}=r,{x:n,alpha:o}=e,s=k().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new Dt(ax,n.shape,o.shape):new St(sx,n.shape,o.shape);return t.runWebGLProgram(s,[n,o],"float32")}var GS={kernelName:Kr,backendName:"webgl",kernelFunc:kM};var Zt="if (isnan(x)) return x;";function j({opSnippet:r,packedOpSnippet:e,cpuKernelImpl:t,dtype:n}){return({inputs:o,backend:s})=>{let{x:i}=o,u=s,l=n||i.dtype;if(u.shouldExecuteOnCPU([i])&&t!=null){let p=u.texData.get(i.dataId),m=t(p.values,l);return u.makeTensorInfo(i.shape,l,m)}let a=k().getBool("WEBGL_PACK_UNARY_OPERATIONS")&&e!=null,c;return a?c=new It(i.shape,e):c=new st(i.shape,r),u.runWebGLProgram(c,[i],l)}}function Ce({opSnippet:r,packedOpSnippet:e,checkOutOfBounds:t=!1,supportsComplex:n=!1,cpuKernelImpl:o,dtype:s}){return({inputs:i,backend:u})=>{let{a:l,b:a}=i,c=u;if(n&&l.dtype==="complex64"){let f=c.texData.get(l.dataId),h=c.texData.get(a.dataId),[g,x]=[[f.complexTensorInfos.real,h.complexTensorInfos.real],[f.complexTensorInfos.imag,h.complexTensorInfos.imag]].map(w=>{let[v,_]=w,A={dataId:v.dataId,dtype:v.dtype,shape:l.shape},F={dataId:_.dataId,dtype:_.dtype,shape:a.shape},P=new St(r,l.shape,a.shape);return c.runWebGLProgram(P,[A,F],dt(v.dtype,_.dtype))}),y=_t({inputs:{real:g,imag:x},backend:c});return c.disposeIntermediateTensorInfo(g),c.disposeIntermediateTensorInfo(x),y}let p=s||dt(l.dtype,a.dtype);if((l.dtype==="string"||a.dtype==="string"||c.shouldExecuteOnCPU([l,a]))&&o!=null){let f=c.texData.get(l.dataId).values,h=c.texData.get(a.dataId).values,g=l.dtype==="string"?C.fromUint8ToStringArray(f):f,x=l.dtype==="string"?C.fromUint8ToStringArray(h):h,[y,w]=o(l.shape,a.shape,g,x,p),v=c.makeTensorInfo(w,p),_=c.texData.get(v.dataId);return _.values=y,v}let m=k().getBool("WEBGL_PACK_BINARY_OPERATIONS")&&e!=null,d;return m?d=new Dt(e,l.shape,a.shape,t):d=new St(r,l.shape,a.shape),c.runWebGLProgram(d,[l,a],p)}}function un(r,e=!1){if(r==="linear")return e?$S:kS;if(r==="relu")return e?DS:ES;if(r==="elu")return e?FS:TS;if(r==="relu6")return e?PS:NS;if(r==="prelu")return e?ax:sx;if(r==="leakyrelu")return e?ox:nx;if(r==="sigmoid")return e?MS:AS;throw new Error(`Activation ${r} has not been implemented for the WebGL backend.`)}var Ba=class{constructor(e,t,n,o=!1,s=!1,i=!1,u=null,l=!1,a=!1){this.variableNames=["matrixA","matrixB"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=n,this.enableShapeUniforms=ve(this.outputShape.length);let c=o?e[1]:e[2],p=Math.ceil(c/2),m=o?"i * 2, rc.y":"rc.y, i * 2",d=s?"rc.z, i * 2":"i * 2, rc.z",f=o?["a.xxyy","a.zzww"]:["a.xxzz","a.yyww"],h=s?["b.xzxz","b.ywyw"]:["b.xyxy","b.zwzw"],g="",x="";u&&(l?g=`vec4 activation(vec4 a) {
          vec4 b = getPreluActivationWeightsAtOutCoords();
          ${u}
        }`:a?g=`vec4 activation(vec4 a) {
          vec4 b = getLeakyreluAlphaAtOutCoords();
          ${u}
        }`:g=`vec4 activation(vec4 x) {
          ${u}
        }`,x="result = activation(result);");let y=i?"result += getBiasAtOutCoords();":"";i&&this.variableNames.push("bias"),l&&this.variableNames.push("preluActivationWeights"),a&&this.variableNames.push("leakyreluAlpha");let w="rc.x",v="rc.x";e[0]<t[0]?w=`imod(rc.x, ${e[0]})`:t[0]<e[0]&&(v=`imod(rc.x, ${t[0]})`),this.userCode=`
      ${g}
      // Don't use uniform for sharedDimensionPacked for performance.
      const float sharedDimension = ${p}.0;

      vec4 dot2x2ARowBCol(ivec3 rc) {
        vec4 result = vec4(0);
        int batchA = ${w};
        int batchB = ${v};
        for (int i = 0; i < ${p}; i++) {
          vec4 a = getMatrixA(batchA, ${m});
          vec4 b = getMatrixB(batchB, ${d});

          // These swizzled products need to be separately added.
          // See: https://github.com/tensorflow/tfjs/issues/1735
          result += (${f[0]} * ${h[0]});
          result += (${f[1]} * ${h[1]});
        }
        return result;
      }

      void main() {
        ivec3 rc = getOutputCoords();
        vec4 result = dot2x2ARowBCol(rc);

        ${y}

        ${x}

        setOutput(result);
      }
    `}};var ix={REAL:"return areal * breal - aimag * bimag;",IMAG:"return areal * bimag + aimag * breal;"},hu=class{constructor(e,t,n){this.variableNames=["AReal","AImag","BReal","BImag"],this.outputShape=C.assertAndGetBroadcastShape(t,n),this.userCode=`
      float binaryOpComplex(
          float areal, float aimag, float breal, float bimag) {
        ${e}
      }

      void main() {
        float areal = getARealAtOutCoords();
        float aimag = getAImagAtOutCoords();
        float breal = getBRealAtOutCoords();
        float bimag = getBImagAtOutCoords();
        setOutput(binaryOpComplex(areal, aimag, breal, bimag));
      }
    `}};var US="return a * b;";function gu(r){let{inputs:e,backend:t}=r,{a:n,b:o}=e,s=C.upcastType(n.dtype,o.dtype);if(n.dtype==="complex64"){let u=t.texData.get(n.dataId),l=t.texData.get(o.dataId),a=new hu(ix.REAL,n.shape,o.shape),c=new hu(ix.IMAG,n.shape,o.shape),p=[{dataId:u.complexTensorInfos.real.dataId,dtype:u.complexTensorInfos.real.dtype,shape:n.shape},{dataId:u.complexTensorInfos.imag.dataId,dtype:u.complexTensorInfos.imag.dtype,shape:n.shape},{dataId:l.complexTensorInfos.real.dataId,dtype:l.complexTensorInfos.real.dtype,shape:o.shape},{dataId:l.complexTensorInfos.imag.dataId,dtype:l.complexTensorInfos.imag.dtype,shape:o.shape}],m=t.runWebGLProgram(a,p,"float32"),d=t.runWebGLProgram(c,p,"float32"),f=_t({inputs:{real:m,imag:d},backend:t});return t.disposeIntermediateTensorInfo(m),t.disposeIntermediateTensorInfo(d),f}if(t.shouldExecuteOnCPU([n,o])){let u=t.texData.get(n.dataId),l=t.texData.get(o.dataId),[a,c]=QI(n.shape,o.shape,u.values,l.values,s),p=t.makeTensorInfo(c,s),m=t.texData.get(p.dataId);return m.values=a,p}let i;return k().getBool("WEBGL_PACK_BINARY_OPERATIONS")?i=new Dt(US,n.shape,o.shape):i=new St(US,n.shape,o.shape),t.runWebGLProgram(i,[n,o],s)}var WS={kernelName:hr,backendName:"webgl",kernelFunc:gu};function VS(r,e,t){let n=[Jn(r.shape),...eo(r.shape)],o={dtype:r.dtype,shape:n,dataId:r.dataId},s=[Jn(e),...eo(e)],i=new Ma(s,n),u=!0,l=[n],a=t.runWebGLProgram(i,[o],r.dtype,l,u);return{dataId:a.dataId,shape:e,dtype:a.dtype}}function L(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{shape:s}=n,i=t,u=b.sizeFromShape(o.shape),l=b.inferFromImplicitShape(s,u),a=b.sizeFromShape(l);b.assert(u===a,()=>`The new shape (${l}) has ${a} elements and the old shape (${o.shape}) has ${u} elements. The new shape and old shape must have the same number of elements.`);let c=i.texData.get(o.dataId);return c.isPacked&&!Jo(o.shape,l)&&!(c.texture!==null&&Jo(c.shape,l))?VS(o,l,i):(i.incRef(o.dataId),{dataId:o.dataId,shape:l,dtype:o.dtype})}var zS={kernelName:Fn,backendName:"webgl",kernelFunc:L};var xu=class{constructor(e,t){this.variableNames=["x"];let{windowSize:n,batchSize:o,inSize:s,outSize:i}=e;this.outputShape=[o,i];let u=Math.floor(n/4)*4,l=n%4,a="sumValue += dot(values, ones);";if(t!=null){let p=1/t;a=`sumValue += dot(values * ${b.isInt(p)?p.toPrecision(2):p}, ones);`}let c="";s%n>0&&(c=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return 0.0;
        }
      `),this.userCode=`
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float getValue(int batch, int inIdx) {
        ${c}
        return getX(batch, inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${n};

        float sumValue = 0.0;

        for (int i = 0; i < ${u}; i += 4) {
          int inIdx = inOffset + i;
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          ${a}
        }

        int inIdx = inOffset + ${u};
        if (${l===1}) {
          vec4 values = vec4(getValue(batch, inIdx), 0.0, 0.0, 0.0);

          ${a}
        } else if (${l===2}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1), 0.0, 0.0);

          ${a}
        } else if (${l===3}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2), 0.0);

          ${a}
        }
        setOutput(sumValue);
      }
    `}};var qc=class{constructor(e,t){this.variableNames=["x"];let{windowSize:n,batchSize:o,inSize:s,outSize:i}=e;this.outputShape=[o,i];let u="0.0",l="";t==="prod"?u="1.0":t==="min"?(u="1.0 / 1e-20",l="min"):t==="max"&&(u="-1.0 / 1e-20",l="max");let a=`${t}(${t}(${t}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;t==="sum"?a="sumValue":t==="prod"?a="prodValue":t==="all"?a="allValue":t==="any"&&(a="anyValue");let c=Math.floor(n/4)*4,p=n%4,m=`
      if (${t==="sum"}) {
        sumValue += dot(values, ones);
      } else if (${t==="prod"}) {
        vec2 tmp = vec2(values[0], values[1]) * vec2(values[2], values[3]);
        prodValue *= tmp[0] * tmp[1];
      } else {
        minMaxValue = ${l}(values, minMaxValue);
        if (${t==="min"} || ${t==="max"}) {
          minMaxValue = ${l}(values, minMaxValue);
          bvec4 isNaN = isnan(values);
          if (isNaN.r || isNaN.g || isNaN.b || isNaN.a) {
            minMaxValue = vec4(NAN);
          }
        }
      }
    `,d="vec4";t==="all"?(u="1.0",m=`
        bool reducedAllValue = all(values);
        float floatedReducedAllValue = float(reducedAllValue);
        allValue = float(allValue >= 1.0 && floatedReducedAllValue >= 1.0);
      `,d="bvec4"):t==="any"&&(u="0.0",m=`
        bool reducedAnyValue = any(values);
        float floatedReducedAnyValue = float(reducedAnyValue);
        anyValue = float(anyValue >= 1.0 || floatedReducedAnyValue >= 1.0);
      `,d="bvec4");let f="";s%n>0&&(f=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return initializationValue;
        }
      `),this.userCode=`
      const float initializationValue = ${u};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float getValue(int batch, int inIdx) {
        ${f}
        return getX(batch, inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${n};

        vec4 minMaxValue = vec4(${u});
        float prodValue = 1.0;
        float sumValue = 0.0;
        float allValue = 1.0;
        float anyValue = 0.0;

        for (int i = 0; i < ${c}; i += 4) {
          int inIdx = inOffset + i;
          ${d} values = ${d}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          ${m}
        }

        int inIdx = inOffset + ${c};
        if (${p===1}) {
          ${d} values = ${d}(
            getValue(batch, inIdx),
            initializationValue,
            initializationValue,
            initializationValue
          );

          ${m}
        } else if (${p===2}) {
          ${d} values = ${d}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            initializationValue,
            initializationValue
          );

          ${m}
        } else if (${p===3}) {
          ${d} values = ${d}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            initializationValue
          );

          ${m}
        }
        setOutput(${a});
      }
    `}};function EM(r){let e=[];for(;e.length===0||e[e.length-1].outSize!==1;){let t=e.length?e[e.length-1].outSize:r[1],n=C.computeOptimalWindowSize(t);e.push({inSize:t,windowSize:n,outSize:Math.ceil(t/n)})}return e}function Mt(r,e,t,n){let o=EM(r.shape),s=r;for(let i=0;i<o.length;i++){let{inSize:u,windowSize:l,outSize:a}=o[i],c,p;t==="mean"?c=i===0?new xu({windowSize:l,inSize:u,batchSize:r.shape[0],outSize:a},u):new xu({windowSize:l,inSize:u,batchSize:r.shape[0],outSize:a}):c=new qc({windowSize:l,inSize:u,batchSize:r.shape[0],outSize:a},t),p=s,s=n.runWebGLProgram(c,[s],e),p.dataId!==r.dataId&&n.disposeIntermediateTensorInfo(p)}return s}var Kc=class{constructor(e,t){this.variableNames=["A"];let n=new Array(e.length);for(let i=0;i<n.length;i++)n[i]=e[t[i]];this.outputShape=n,this.rank=n.length;let o=se(this.rank),s=NM(t);this.userCode=`
    void main() {
      ${o} resRC = getOutputCoords();
      setOutput(getA(${s}));
    }
    `}};function NM(r){let e=r.length;if(e>6)throw Error(`Transpose for rank ${e} is not yet supported`);let t=["resRC.x","resRC.y","resRC.z","resRC.w","resRC.u","resRC.v"],n=new Array(e);for(let o=0;o<r.length;o++)n[r[o]]=t[o];return n.join()}var Xc=class{constructor(e,t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0;let n=new Array(e.length);for(let c=0;c<n.length;c++)n[c]=e[t[c]];if(this.outputShape=n,this.rank=n.length,this.rank>6)throw Error(`Packed transpose for rank ${this.rank} is not yet supported.`);let o=se(this.rank),s=tx("rc",this.rank),i=new Array(this.rank);for(let c=0;c<t.length;c++)i[t[c]]=s[c];let u=`vec2(${i.slice(-2).join()})`,l=`++${s[this.rank-1]} < ${n[this.rank-1]}`,a=`getChannel(getA(${i.join()}), ${u})`;this.userCode=`
    void main() {
      ${o} rc = getOutputCoords();
      vec4 result = vec4(0.);
      result[0] = ${a};
      if(${l}) {
        result[1] = ${a};
      }
      --${s[this.rank-1]};
      if(++${s[this.rank-2]} < ${n[this.rank-2]}) {
        result[2] = ${a};
        if(${l}) {
          result[3] = ${a};
        }
      }
      setOutput(result);
    }
    `}};function to(r,e,t){let n=k().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new Xc(r.shape,e):new Kc(r.shape,e);return t.runWebGLProgram(n,[r],r.dtype)}function HS(r,e,t,n){let o=e,s=r.shape.length,i=b.parseAxisParam(o,r.shape),u=i,l=C.getAxesPermutation(u,s),a=l!=null,c=r;a&&(c=to(r,l,n),u=C.getInnerMostAxes(u.length,s)),C.assertAxesAreInnerMostDims("sum",u,s);let[p,m]=C.computeOutAndReduceShapes(c.shape,u),d=p;t&&(d=C.expandShapeToKeepDim(p,i));let f=b.sizeFromShape(m),g=b.sizeFromShape(r.shape)/f,x=L({inputs:{x:c},attrs:{shape:[g,f]},backend:n}),y=Mo(r.dtype),w=Mt(x,y,"sum",n),v=L({inputs:{x:w},attrs:{shape:d},backend:n});return n.disposeIntermediateTensorInfo(x),n.disposeIntermediateTensorInfo(w),a&&n.disposeIntermediateTensorInfo(c),v}function ns(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{axis:s,keepDims:i}=n;return HS(o,s,i,t)}var qS={kernelName:"Sum",backendName:"webgl",kernelFunc:ns};function Fe(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{perm:s}=n,i=t,u=o.shape.length,l=new Array(u);for(let c=0;c<l.length;c++)l[c]=o.shape[s[c]];let a;if(i.shouldExecuteOnCPU([o])){let p=i.texData.get(o.dataId).values,m=rs(p,o.shape,o.dtype,s,l);a=i.makeTensorInfo(l,o.dtype);let d=i.texData.get(a.dataId);d.values=m}else a=to(o,s,i);return a}var KS={kernelName:nr,backendName:"webgl",kernelFunc:Fe};var ux=1e3;function os({a:r,b:e,transposeA:t,transposeB:n,backend:o,bias:s=null,preluActivationWeights:i=null,leakyreluAlpha:u=0,activation:l=null}){let a=r.shape.length,c=e.shape.length,p=t?r.shape[a-2]:r.shape[a-1],m=n?e.shape[c-1]:e.shape[c-2],d=t?r.shape[a-1]:r.shape[a-2],f=n?e.shape[c-2]:e.shape[c-1],h=r.shape.slice(0,-2),g=e.shape.slice(0,-2),x=b.sizeFromShape(h),y=b.sizeFromShape(g),v=bt.assertAndGetBroadcastShape(r.shape.slice(0,-2),e.shape.slice(0,-2)).concat([d,f]);b.assert(p===m,()=>`Error in matMul: inner shapes (${p}) and (${m}) of Tensors with shapes ${r.shape} and ${e.shape} and transposeA=${t} and transposeB=${n} must match.`);let _=t?[x,p,d]:[x,d,p],A=n?[y,f,m]:[y,m,f],F=L({inputs:{x:r},backend:o,attrs:{shape:_}}),P=L({inputs:{x:e},backend:o,attrs:{shape:A}}),M=[F,P],B=Math.max(x,y),U=t?F.shape[1]:F.shape[2],z=s!=null,ne=i!=null,ie=l==="leakyrelu",me=l!=null?un(l,!0):null,Ie=z||ne||ie||me!=null,ae;if((d===1||f===1)&&U>ux&&Ie===!1){let Ve=F,et=P;t&&(Ve=Fe({inputs:{x:F},backend:o,attrs:{perm:[0,2,1]}}),M.push(Ve)),n&&(et=Fe({inputs:{x:P},backend:o,attrs:{perm:[0,2,1]}}),M.push(et));let ft=f!==1,qe=f===1,Xe=Ve;ft&&(Xe=L({inputs:{x:Ve},backend:o,attrs:{shape:[B,U,1]}}),M.push(Xe));let Ne=f===1?2:1,qt=et;qe&&(qt=L({inputs:{x:et},backend:o,attrs:{shape:[B,1,U]}}),M.push(qt));let Ot=gu({inputs:{a:Xe,b:qt},backend:o});ae=ns({inputs:{x:Ot},backend:o,attrs:{axis:Ne,keepDims:!0}}),M.push(Ot)}else{let Ve=dt(r.dtype,e.dtype),et=new Ba(_,A,[B,d,f],t,n,z,me,ne,ie),ft=[F,P];if(s!=null&&ft.push(s),ne&&ft.push(i),ie){let qe=o.makeTensorInfo([],"float32",b.createScalarValue(u,"float32"));ft.push(qe),M.push(qe)}ae=o.runWebGLProgram(et,ft,Ve)}let _e=L({inputs:{x:ae},backend:o,attrs:{shape:v}});M.push(ae);for(let Ve of M)o.disposeIntermediateTensorInfo(Ve);return _e}function AM(r){let{inputs:e,backend:t,attrs:n}=r,{a:o,b:s,bias:i,preluActivationWeights:u}=e,{transposeA:l,transposeB:a,activation:c,leakyreluAlpha:p}=n;return os({a:o,b:s,transposeA:l,transposeB:a,backend:t,bias:i,preluActivationWeights:u,leakyreluAlpha:p,activation:c})}var XS={kernelName:Wn,backendName:"webgl",kernelFunc:AM};var jS="return abs(x);";function RM(r){let{inputs:e,backend:t}=r,{x:n}=e;if(t.shouldExecuteOnCPU([n])&&n.dtype!=="complex64"){let s=t.texData.get(n.dataId),i=Gc(s.values);return t.makeTensorInfo(n.shape,n.dtype,i)}let o;return k().getBool("WEBGL_PACK_UNARY_OPERATIONS")?o=new It(n.shape,jS):o=new st(n.shape,jS),t.runWebGLProgram(o,[n],n.dtype)}var YS={kernelName:"Abs",backendName:"webgl",kernelFunc:RM};var $M=Ze+`
  if (abs(x) > 1.) {
    return NAN;
  }
  return acos(x);
`,FM=j({opSnippet:$M}),ZS={kernelName:bs,backendName:"webgl",kernelFunc:FM};var DM=Ze+`
  if (x < 1.0) return NAN;
return log(x + sqrt(x * x - 1.0));`,PM=j({opSnippet:DM}),QS={kernelName:ys,backendName:"webgl",kernelFunc:PM};var JS="return a + b;",MM=Ce({opSnippet:JS,packedOpSnippet:JS,supportsComplex:!0,cpuKernelImpl:RI}),e0={kernelName:"Add",backendName:"webgl",kernelFunc:MM};var jc=class{constructor(e,t){this.outputShape=[],this.outputShape=e,this.variableNames=t.map((s,i)=>`T${i}`);let n=[];this.variableNames.forEach(s=>{n.push(`float v${s} = get${s}AtOutCoords();`)});let o=this.variableNames.map(s=>`v${s}`).join(" + ");this.userCode=`
      void main() {
        ${n.join(`
        `)}

        float result = ${o};
        setOutput(result);
      }
    `}};var Yc=class{constructor(e,t){this.outputShape=[],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=e,this.variableNames=t.map((s,i)=>`T${i}`);let n=[];this.variableNames.forEach(s=>{n.push(`vec4 v${s} = get${s}AtOutCoords();`)});let o=this.variableNames.map(s=>`v${s}`).join(" + ");this.userCode=`
      void main() {
        ${n.join(`
        `)}

        vec4 result = ${o};
        setOutput(result);
      }
    `}};function Zc(r){let{inputs:e,backend:t}=r,n=e;if(n.length===1)return We({inputs:{x:n[0]},backend:t});if(n.length>k().getNumber("WEBGL_MAX_TEXTURES_IN_SHADER")){let l=Math.floor(n.length/2),a=Zc({inputs:n.slice(0,l),backend:t}),c=Zc({inputs:n.slice(l),backend:t});return Zc({inputs:[a,c],backend:t})}let o=n.map(l=>l.dtype).reduce((l,a)=>dt(l,a)),s=n.map(l=>l.shape),u=k().getBool("WEBGL_PACK")?new Yc(n[0].shape,s):new jc(n[0].shape,s);return t.runWebGLProgram(u,n,o)}var t0={kernelName:lo,backendName:"webgl",kernelFunc:Zc};function OM(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{axis:s,keepDims:i}=n,u=o.shape.length,l=b.parseAxisParam(s,o.shape),a=l,c=C.getAxesPermutation(a,u),p=o;c!=null&&(p=Fe({inputs:{x:o},backend:t,attrs:{perm:c}}),a=C.getInnerMostAxes(a.length,u)),C.assertAxesAreInnerMostDims("all",a,u);let[m,d]=C.computeOutAndReduceShapes(p.shape,a),f=b.sizeFromShape(d),h=L({inputs:{x:p},backend:t,attrs:{shape:[-1,f]}}),g=Mt(h,h.dtype,"all",t),x;if(i){let y=C.expandShapeToKeepDim(m,l);x=L({inputs:{x:g},backend:t,attrs:{shape:y}})}else x=L({inputs:{x:g},backend:t,attrs:{shape:m}});return t.disposeIntermediateTensorInfo(h),t.disposeIntermediateTensorInfo(g),c!=null&&t.disposeIntermediateTensorInfo(p),x}var r0={kernelName:"All",backendName:"webgl",kernelFunc:OM};function BM(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{axis:s,keepDims:i}=n,u=o.shape.length,l=b.parseAxisParam(s,o.shape),a=l,c=C.getAxesPermutation(a,u),p=o;c!=null&&(p=Fe({inputs:{x:o},backend:t,attrs:{perm:c}}),a=C.getInnerMostAxes(a.length,u)),C.assertAxesAreInnerMostDims("any",a,u);let[m,d]=C.computeOutAndReduceShapes(p.shape,a),f=b.sizeFromShape(d),h=L({inputs:{x:p},backend:t,attrs:{shape:[-1,f]}}),g=Mt(h,h.dtype,"any",t),x;if(i){let y=C.expandShapeToKeepDim(m,l);x=L({inputs:{x:g},backend:t,attrs:{shape:y}})}else x=L({inputs:{x:g},backend:t,attrs:{shape:m}});return t.disposeIntermediateTensorInfo(h),t.disposeIntermediateTensorInfo(g),c!=null&&t.disposeIntermediateTensorInfo(p),x}var n0={kernelName:"Any",backendName:"webgl",kernelFunc:BM};var ep=class{constructor(e,t,n){this.variableNames=["A"];let{windowSize:o,batchSize:s,outSize:i}=e;n||this.variableNames.push("bestIndicesA"),this.outputShape=[s,i];let u=t==="max"?">":"<",l=n?"inOffset + i;":"round(getBestIndicesA(batch, inOffset + i));";this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${o};

        int bestIndex = inOffset;
        float bestValue = getA(batch, bestIndex);

        for (int i = 0; i < ${o}; i++) {
          int inIdx = ${l};
          float candidate = getA(batch, inIdx);
          if (candidate ${u} bestValue) {
            bestValue = candidate;
            bestIndex = inIdx;
          }
        }
        setOutput(float(bestIndex));
      }
    `}};var tp=class{constructor(e,t,n,o){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,b.assert(e.length>2,()=>`Packed arg${n.charAt(0).toUpperCase()+n.slice(1)} supports only inputs with rank above 2.`);let s=e[e.length-1],i=Math.ceil(s/t);this.outputShape=e.slice(0,-1),i>1&&this.outputShape.push(i),o||this.variableNames.push("bestIndicesA");let u=this.outputShape,l=u.length,a=se(l),c=Ue("coords",l),p,m;if(i===1){m=l+1;let P=se(m);p=`
        ${P} sourceLocR = ${P}(${c.join()}, 0);
        ++${c[l-1]};
        ${P} sourceLocG = ${P}(${c.join()}, 0);
        ++${c[l-2]};
        ${P} sourceLocA = ${P}(${c.join()}, 0);
        --${c[l-1]};
        ${P} sourceLocB = ${P}(${c.join()}, 0);
        --${c[l-2]};`}else m=l,p=`
        ${a} sourceLocR = coords;
        ++${c[l-1]};
        ${a} sourceLocG = coords;
        ++${c[l-2]};
        ${a} sourceLocA = coords;
        --${c[l-1]};
        ${a} sourceLocB = coords;
        --${c[l-2]};`;let d=["x","y","z","w","u","v"].slice(0,m),f="."+d[m-1],h=d.map(P=>"int "+P),g=Ue("sourceLocR",m-1).concat("inIdx.r"),x=Ue("sourceLocG",m-1).concat("inIdx.g"),y=Ue("sourceLocB",m-1).concat("inIdx.b"),w=Ue("sourceLocA",m-1).concat("inIdx.a"),v=n==="max"?"greaterThan":"lessThan",_=o?"":`
          inIdx = round(vec4(getBestIndicesAChannel(${g.join()}),
                             getBestIndicesAChannel(${x.join()}),
                             getBestIndicesAChannel(${y.join()}),
                             getBestIndicesAChannel(${w.join()})));`,A=`vec4(
            getAChannel(${g.join()}),
            hasNextCol ? getAChannel(${x.join()}) : 0.,
            hasNextRow ? getAChannel(${y.join()}) : 0.,
            hasNextRow && hasNextCol ? getAChannel(${w.join()}) : 0.)`,F=o?"":`
      float getBestIndicesAChannel(${h.join()}) {
        return getChannel(getBestIndicesA(${d.join()}),
                                          vec2(${d.slice(-2).join()}));
      }`;this.userCode=`
      float getAChannel(${h.join()}) {
        return getChannel(getA(${d.join()}),
                               vec2(${d.slice(-2).join()}));
      }
      ${F}
      void main() {
        ${a} coords = getOutputCoords();
        bool hasNextCol = ${c[l-1]} < ${u[l-1]-1};
        bool hasNextRow = ${c[l-2]} < ${u[l-2]-1};
        ${p}
        ivec4 srcIdx = ivec4(sourceLocR${f}, sourceLocG${f},
          sourceLocB${f}, sourceLocA${f}) * ${t};
        ivec4 inIdx = srcIdx;
        vec4 bestIndex = vec4(inIdx);
        vec4 bestValue = ${A};

        for (int i = 0; i < ${t}; i++) {
          inIdx = srcIdx;
          ${_}
          vec4 candidate = ${A};
          bvec4 nan = isnan(candidate);
          bvec4 replace = bvec4(
            vec4(${v}(candidate, bestValue)) * (vec4(1.0) - vec4(nan)));

          bestValue = vec4(replace.x  ? candidate.x : bestValue.x,
                           replace.y  ? candidate.y : bestValue.y,
                           replace.z  ? candidate.z : bestValue.z,
                           replace.w  ? candidate.w : bestValue.w);
          bestIndex = mix(bestIndex, vec4(inIdx), vec4(replace));
          srcIdx++;
        }
        setOutput(bestIndex);
      }
    `}};function o0(r,e,t,n=null){let o=e.shape[0],s=e.shape[1];n!=null&&(o=n.shape[0],s=n.shape[1]);let i=C.computeOptimalWindowSize(s),u={windowSize:i,inSize:s,batchSize:o,outSize:Math.ceil(s/i)},l=new ep(u,t,n==null),a=[e];n!=null&&a.push(n);let c=r.runWebGLProgram(l,a,"int32");if(c.shape[1]===1)return c;let p=o0(r,e,t,c);return r.disposeIntermediateTensorInfo(c),p}function s0(r,e,t,n=null){let o=n!=null?n.shape:e.shape,s=o[o.length-1],i=C.computeOptimalWindowSize(s),u=new tp(o,i,t,n==null),l=n==null?[e]:[e,n],a=r.runWebGLProgram(u,l,"int32");if(a.shape.length===e.shape.length){let c=s0(r,e,t,a);return r.disposeIntermediateTensorInfo(a),c}return a}function rp(r,e,t,n){let o=[t];if(C.assertAxesAreInnerMostDims("arg"+n.charAt(0).toUpperCase()+n.slice(1),o,e.shape.length),!k().getBool("WEBGL_PACK_REDUCE")||e.shape.length<=2){let s=[],i=r.texData.get(e.dataId),u=i!==null&&i.isPacked,l=e;u&&(l=r.unpackTensor(e),s.push(l));let[a,c]=C.computeOutAndReduceShapes(l.shape,o),p=b.sizeFromShape(c),m=L({inputs:{x:l},backend:r,attrs:{shape:[-1,p]}});s.push(m);let d=o0(r,m,n);s.push(d);let f=L({inputs:{x:d},backend:r,attrs:{shape:a}});return s.forEach(h=>r.disposeIntermediateTensorInfo(h)),f}return s0(r,e,n)}function LM(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{axis:s}=n,i=b.parseAxisParam(s,o.shape),u=C.getAxesPermutation(i,o.shape.length),l=o,a=[];u!=null&&(l=Fe({inputs:{x:o},backend:t,attrs:{perm:u}}),a.push(l),i=C.getInnerMostAxes(i.length,l.shape.length)),C.assertAxesAreInnerMostDims("argMax",[i[0]],l.shape.length);let c=rp(t,l,i[0],"max");return a.forEach(p=>t.disposeIntermediateTensorInfo(p)),c}var a0={kernelName:Cs,backendName:"webgl",kernelFunc:LM};function GM(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{axis:s}=n,i=b.parseAxisParam(s,o.shape),u=C.getAxesPermutation(i,o.shape.length),l=o,a=[];u!=null&&(l=Fe({inputs:{x:o},backend:t,attrs:{perm:u}}),a.push(l),i=C.getInnerMostAxes(i.length,l.shape.length)),C.assertAxesAreInnerMostDims("argMin",[i[0]],l.shape.length);let c=rp(t,l,i[0],"min");return a.forEach(p=>t.disposeIntermediateTensorInfo(p)),c}var i0={kernelName:ws,backendName:"webgl",kernelFunc:GM};var UM=Ze+`
  if (abs(x) > 1.) {
    return NAN;
  }
  return asin(x);
`,WM=j({opSnippet:UM}),u0={kernelName:vs,backendName:"webgl",kernelFunc:WM};var VM=Ze+"return log(x + sqrt(x * x + 1.0));",zM=j({opSnippet:VM}),l0={kernelName:Is,backendName:"webgl",kernelFunc:zM};var HM=Ze+`
  return atan(x);
`,qM=j({opSnippet:HM}),c0={kernelName:Ss,backendName:"webgl",kernelFunc:qM};var KM=Oa+`
  return atan(a, b);
`,XM=`
  vec4 result = atan(a, b);
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+Pt+`
  return result;
`,jM=Ce({opSnippet:KM,packedOpSnippet:XM}),p0={kernelName:ks,backendName:"webgl",kernelFunc:jM};var YM=Ze+`
  if ((x < -1.0) || (x > 1.0)) return NAN;
return (log(1.0 + x) - log(1.0 - x)) / 2.0;`,ZM=j({opSnippet:YM}),m0={kernelName:_s,backendName:"webgl",kernelFunc:ZM};var lr=class{constructor(e,t,n,o=!1,s=!1){if(this.variableNames=["x"],t==="avg"&&n)throw new Error("Cannot compute positions for average pool.");let i=e.filterWidth,u=e.strideHeight,l=e.strideWidth,a=e.dilationHeight,c=e.dilationWidth,p=e.effectiveFilterHeight,m=e.effectiveFilterWidth,d=e.padInfo.top,f=e.padInfo.left;this.outputShape=e.outShape;let h=t==="avg",g=`((batch  * ${e.inHeight} + xR) * ${e.inWidth} + xC) * ${e.inChannels} + d`,x=`(xR * ${e.inWidth} + xC) * ${e.inChannels} + d`,y="0.0";if(h||(y="-1.0 / 1e-20"),n){this.userCode=`
        const ivec2 strides = ivec2(${u}, ${l});
        const ivec2 pads = ivec2(${d}, ${f});

        void main() {
          ivec4 coords = getOutputCoords();
          int batch = coords[0];
          int d = coords[3];

          ivec2 xRCCorner = coords.yz * strides - pads;
          int xRCorner = xRCCorner.x;
          int xCCorner = xRCCorner.y;

          // max/min x(?, ?, d) to get y(yR, yC, d).
          // ? = to be determined
          float minMaxValue = 0.0;
          float minMaxValueFound = 0.0;
          int minMaxPosition = 0;
          float avgValue = 0.0;

          for (int wR = 0; wR < ${p};
              wR += ${a}) {
            int xR = xRCorner + wR;

            if (xR < 0 || xR >= ${e.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${m};
                wC += ${c}) {
              int xC = xCCorner + wC;

              if (xC < 0 || xC >= ${e.inWidth}) {
                continue;
              }

              float value = getX(batch, xR, xC, d);

              // If a min / max value has already been found, use it. If not,
              // use the current value.
              float currMinMaxValue = mix(
                  value, minMaxValue, minMaxValueFound);
              if (value >= currMinMaxValue) {
                minMaxValue = value;
                minMaxValueFound = 1.0;
                minMaxPosition = ${o?s?g:x:`wR * ${m} + wC`};
              }
            }
          }
          setOutput(float(minMaxPosition));
        }
      `;return}let w="max",v=`${t}(${t}(${t}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;t==="avg"&&(v="avgValue / max(count, 1.0)");let _=Math.floor(i/4)*4,A=i%4,F=`
      if (${h}) {
        avgValue += dot(values, ones);
      } else {
        minMaxValue = ${w}(values, minMaxValue);
      }
    `;this.userCode=`
      const ivec2 strides = ivec2(${u}, ${l});
      const ivec2 pads = ivec2(${d}, ${f});
      const float initializationValue = ${y};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float count = 0.0;

      float getValue(int batch, int xR, int xC, int d) {
        if (xC < 0 || xC >= ${e.inWidth}) {
          return initializationValue;
        }
        count += 1.0;
        return getX(batch, xR, xC, d);
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d = coords[3];

        ivec2 xRCCorner = coords.yz * strides - pads;
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // max/min x(?, ?, d) to get y(yR, yC, d).
        // ? = to be determined
        vec4 minMaxValue = vec4(${y});
        float avgValue = 0.0;
        count = 0.0;

        for (int wR = 0; wR < ${p};
            wR += ${a}) {
          int xR = xRCorner + wR;

          if (xR < 0 || xR >= ${e.inHeight}) {
            continue;
          }

          for (int wC = 0; wC < ${_}; wC += 4) {
            int xC = xCCorner + wC * ${c};

            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${c}, d),
              getValue(batch, xR, xC + 2 * ${c}, d),
              getValue(batch, xR, xC + 3 * ${c}, d)
            );

            ${F}
          }

          int xC = xCCorner + ${_};
          if (${A===1}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              initializationValue,
              initializationValue,
              initializationValue
            );

            ${F}
          } else if (${A===2}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${c}, d),
              initializationValue,
              initializationValue
            );

            ${F}
          } else if (${A===3}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${c}, d),
              getValue(batch, xR, xC + 2 * ${c}, d),
              initializationValue
            );

            ${F}
          }
        }
        setOutput(${v});
      }
    `}},ro=class{constructor(e,t,n,o=!1,s=!1){if(this.variableNames=["x"],t==="avg"&&n)throw new Error("Cannot compute positions for average pool.");let i=e.filterWidth,u=e.strideDepth,l=e.strideHeight,a=e.strideWidth,c=e.dilationDepth,p=e.dilationHeight,m=e.dilationWidth,d=e.effectiveFilterDepth,f=e.effectiveFilterHeight,h=e.effectiveFilterWidth,g=e.padInfo.front,x=e.padInfo.top,y=e.padInfo.left;this.outputShape=e.outShape;let w=t==="avg",v="0.0";if(w||(v="-1.0 / 1e-20"),n){this.userCode=`
        const ivec3 strides =
            ivec3(${u}, ${l}, ${a});
        const ivec3 pads = ivec3(${g}, ${x}, ${y});

        void main() {
          ivec5 coords = getOutputCoords();
          int batch = coords.x;
          int ch = coords.u;

          ivec3 xCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
          int xDCorner = xCorner.x;
          int xRCorner = xCorner.y;
          int xCCorner = xCorner.z;

          // max/min x(?, ?, ?, ch) to get y(yD, yR, yC, ch).
          // ? = to be determined
          float minMaxValue = 0.0;
          float minMaxValueFound = 0.0;
          int minMaxPosition = 0;

          for (int wD = 0; wD < ${d};
              wD += ${c}) {
            int xD = xDCorner + wD;

            if (xD < 0 || xD >= ${e.inDepth}) {
              continue;
            }

            for (int wR = 0; wR < ${f};
                wR += ${p}) {
              int xR = xRCorner + wR;

              if (xR < 0 || xR >= ${e.inHeight}) {
                continue;
              }

              for (int wC = 0; wC < ${h};
                  wC += ${m}) {
                int xC = xCCorner + wC;

                if (xC < 0 || xC >= ${e.inWidth}) {
                  continue;
                }

                float value = getX(batch, xD, xR, xC, ch);

                // If a min / max value has already been found, use it. If not,
                // use the current value.
                float currMinMaxValue = mix(
                    value, minMaxValue, minMaxValueFound);
                if (value >= currMinMaxValue) {
                  minMaxValue = value;
                  minMaxValueFound = 1.0;
                  minMaxPosition = ${o?s?`(((batch * ${e.inDepth} + xD) * ${e.inHeight} + xR) * ${e.inWidth} + xC) * ${e.inChannels} + ch`:`((xD * ${e.inHeight} + xR) * ${e.inWidth} + xC) * ${e.inChannels} + ch`:`wD * ${f} * ${h} +
                      wR * ${h} + wC`};
                }
              }
            }
          }
          setOutput(float(minMaxPosition));
        }
      `;return}let _="max",A=`${t}(${t}(${t}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;t==="avg"&&(A="avgValue / max(count, 1.0)");let F=Math.floor(i/4)*4,P=i%4,M=`
      if (${w}) {
        avgValue += dot(values, ones);
      } else {
        minMaxValue = ${_}(values, minMaxValue);
      }
    `;this.userCode=`
      const ivec3 strides =
        ivec3(${u}, ${l}, ${a});
      const ivec3 pads = ivec3(${g}, ${x}, ${y});
      const float initializationValue = ${v};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float count = 0.0;

      float getValue(int batch, int xD, int xR, int xC, int ch) {
        if (xC < 0 || xC >= ${e.inWidth}) {
          return initializationValue;
        }
        count += 1.0;
        return getX(batch, xD, xR, xC, ch);
      }

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 xCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
        int xDCorner = xCorner.x;
        int xRCorner = xCorner.y;
        int xCCorner = xCorner.z;

        // max/min x(?, ?, ?, d) to get y(yD, yR, yC, ch).
        // ? = to be determined
        vec4 minMaxValue = vec4(${v});
        float avgValue = 0.0;
        count = 0.0;

        for (int wD = 0; wD < ${d};
            wD += ${c}) {
          int xD = xDCorner + wD;

          if (xD < 0 || xD >= ${e.inDepth}) {
            continue;
          }

          for (int wR = 0; wR < ${f};
            wR += ${p}) {
            int xR = xRCorner + wR;

            if (xR < 0 || xR >= ${e.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${F}; wC += 4) {
              int xC = xCCorner + wC * ${m};

              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${m}, ch),
                getValue(batch, xD, xR, xC + 2 * ${m}, ch),
                getValue(batch, xD, xR, xC + 3 * ${m}, ch)
              );

              ${M}
            }

            int xC = xCCorner + ${F};
            if (${P===1}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                initializationValue,
                initializationValue,
                initializationValue
              );

              ${M}
            } else if (${P===2}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${m}, ch),
                initializationValue,
                initializationValue
              );

              ${M}
            } else if (${P===3}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${m}, ch),
                getValue(batch, xD, xR, xC + 2 * ${m}, ch),
                initializationValue
              );

              ${M}
            }
          }
        }
        setOutput(${A});
      }
    `}};function QM(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e;Ar(o,"avgPool");let{filterSize:s,strides:i,pad:u,dimRoundingMode:l}=n,a=1;b.assert(C.eitherStridesOrDilationsAreOne(i,a),()=>`Error in avgPool: Either strides or dilations must be 1. Got strides ${i} and dilations '${a}'`);let c=C.computePool2DInfo(o.shape,s,i,a,u,l);if(c.filterWidth===1&&c.filterHeight===1&&b.arraysEqual(c.inShape,c.outShape))return We({inputs:{x:o},backend:t});let p=new lr(c,"avg",!1);return t.runWebGLProgram(p,[o],"float32")}var d0={kernelName:Mr,backendName:"webgl",kernelFunc:QM};function JM(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{filterSize:s,strides:i,pad:u,dimRoundingMode:l,dataFormat:a}=n,c=[1,1,1],p=C.computePool3DInfo(o.shape,s,i,c,u,l,a),m=new ro(p,"avg",!1);return t.runWebGLProgram(m,[o],"float32")}var f0={kernelName:Es,backendName:"webgl",kernelFunc:JM};var np=class{constructor(e){this.variableNames=["dy"],this.outputShape=e.inShape;let t=e.filterHeight,n=e.filterWidth,o=e.strideHeight,s=e.strideWidth,i=e.dilationHeight,u=e.dilationWidth,l=e.effectiveFilterHeight,a=e.effectiveFilterWidth,c=l-1-e.padInfo.top,p=a-1-e.padInfo.left,m=1/(t*n);this.userCode=`
      const ivec2 pads = ivec2(${c}, ${p});
      const float avgMultiplier = float(${m});

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];

        ivec2 dyRCCorner = coords.yz - pads;
        int dyRCorner = dyRCCorner.x;
        int dyCCorner = dyRCCorner.y;

        // Convolve dy(?, ?, d) with pos mask(:, :, d) to get dx(xR, xC, d).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${l};
            wR += ${i}) {
          float dyR = float(dyRCorner + wR) / ${o}.0;

          if (dyR < 0.0 || dyR >= ${e.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          for (int wC = 0; wC < ${a};
            wC+= ${u}) {
            float dyC = float(dyCCorner + wC) / ${s}.0;

            if (dyC < 0.0 || dyC >= ${e.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            float dyValue = getDy(b, idyR, idyC, d);

            dotProd += dyValue * avgMultiplier;
          }
        }
        setOutput(dotProd);
      }
    `}},op=class{constructor(e){this.variableNames=["dy"],this.outputShape=e.inShape;let t=e.filterDepth,n=e.filterHeight,o=e.filterWidth,s=e.strideDepth,i=e.strideHeight,u=e.strideWidth,l=e.dilationDepth,a=e.dilationHeight,c=e.dilationWidth,p=e.effectiveFilterDepth,m=e.effectiveFilterHeight,d=e.effectiveFilterWidth,f=p-1-e.padInfo.front,h=m-1-e.padInfo.top,g=d-1-e.padInfo.left,x=1/(t*n*o);this.userCode=`
      const ivec3 pads = ivec3(${f}, ${h}, ${g});
      const float avgMultiplier = float(${x});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyDCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        // Convolve dy(?, ?, ?, d) with pos mask(:, :, :, ch) to get
        // dx(xD, xR, xC, ch).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int wD = 0; wD < ${p};
            wD += ${l}) {
          float dyD = float(dyDCorner + wD) / ${s}.0;

          if (dyD < 0.0 || dyD >= ${e.outDepth}.0 || fract(dyD) > 0.0) {
            continue;
          }
          int idyD = int(dyD);

          for (int wR = 0; wR < ${m};
              wR += ${a}) {
            float dyR = float(dyRCorner + wR) / ${i}.0;

            if (dyR < 0.0 || dyR >= ${e.outHeight}.0 ||
                fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            for (int wC = 0; wC < ${d};
                wC += ${c}) {
              float dyC = float(dyCCorner + wC) / ${u}.0;

              if (dyC < 0.0 || dyC >= ${e.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              float dyValue = getDy(batch, idyD, idyR, idyC, ch);

              dotProd += dyValue * avgMultiplier;
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function eO(r){let{inputs:e,backend:t,attrs:n}=r,{dy:o,input:s}=e,i=s,{filterSize:u,strides:l,pad:a,dimRoundingMode:c}=n,p=[1,1,1],m=C.computePool3DInfo(i.shape,u,l,p,a,c),d=new op(m);return t.runWebGLProgram(d,[o],i.dtype)}var h0={kernelName:Ns,backendName:"webgl",kernelFunc:eO};function tO(r){let{inputs:e,backend:t,attrs:n}=r,{dy:o,input:s}=e,i=s;Ar([o,s],"avgPoolGrad");let{filterSize:u,strides:l,pad:a}=n,c=C.computePool2DInfo(i.shape,u,l,1,a),p=new np(c);return t.runWebGLProgram(p,[o],i.dtype)}var g0={kernelName:Ts,backendName:"webgl",kernelFunc:tO};function rO(r){let{inputs:e,backend:t,attrs:n}=r,{a:o,b:s}=e,{transposeA:i,transposeB:u}=n;return os({a:o,b:s,transposeA:i,transposeB:u,backend:t})}var x0={kernelName:Or,backendName:"webgl",kernelFunc:rO};var sp=class{constructor(e,t,n,o,s,i){this.outputShape=[],this.variableNames=["x","mean","variance"],C.assertAndGetBroadcastShape(e,t),C.assertAndGetBroadcastShape(e,n);let u="0.0";o!=null&&(C.assertAndGetBroadcastShape(e,o),this.variableNames.push("offset"),u="getOffsetAtOutCoords()");let l="1.0";s!=null&&(C.assertAndGetBroadcastShape(e,s),this.variableNames.push("scale"),l="getScaleAtOutCoords()"),this.outputShape=e,this.userCode=`
      void main() {
        float x = getXAtOutCoords();
        float mean = getMeanAtOutCoords();
        float variance = getVarianceAtOutCoords();
        float offset = ${u};
        float scale = ${l};
        float inv = scale * inversesqrt(variance + float(${i}));
        setOutput(dot(vec3(x, -mean, offset), vec3(inv, inv, 1)));
      }
    `}};var ap=class{constructor(e,t,n,o,s,i){this.packedInputs=!0,this.packedOutput=!0,this.variableNames=["x","mean","variance"],C.assertAndGetBroadcastShape(e,t),C.assertAndGetBroadcastShape(e,n);let u="vec4(0.0)";o!=null&&(C.assertAndGetBroadcastShape(e,o),this.variableNames.push("offset"),u="getOffsetAtOutCoords()");let l="vec4(1.0)";s!=null&&(C.assertAndGetBroadcastShape(e,s),this.variableNames.push("scale"),l="getScaleAtOutCoords()"),this.outputShape=e,this.userCode=`
      void main() {
        vec4 offset = ${u};
        vec4 scale = ${l};

        vec4 x = getXAtOutCoords();
        vec4 mean = getMeanAtOutCoords();
        vec4 variance = getVarianceAtOutCoords();

        vec4 inv = scale * inversesqrt(variance + vec4(${i}));

        setOutput((x - mean) * inv + offset);
      }
    `}};var nO=({inputs:r,backend:e,attrs:t})=>{let{x:n,mean:o,variance:s,offset:i,scale:u}=r;b.assert(o.shape.length===s.shape.length,()=>"Batch normalization gradient requires mean and variance to have equal ranks."),b.assert(i==null||o.shape.length===i.shape.length,()=>"Batch normalization gradient requires mean and offset to have equal ranks."),b.assert(u==null||o.shape.length===u.shape.length,()=>"Batch normalization gradient requires mean and scale to have equal ranks.");let{varianceEpsilon:l}=t;l==null&&(l=.001);let a=[n,o,s],c=null;i!=null&&(c=i.shape,a.push(i));let p=null;u!=null&&(p=u.shape,a.push(u));let m=k().getBool("WEBGL_PACK_NORMALIZATION")?new ap(n.shape,o.shape,s.shape,c,p,l):new sp(n.shape,o.shape,s.shape,c,p,l);return e.runWebGLProgram(m,a,a[0].dtype)},b0={kernelName:bo,backendName:"webgl",kernelFunc:nO};var ip=class{constructor(e){this.variableNames=["source"],this.outputShape=e,this.rank=e.length;let t=se(this.rank);this.customUniforms=[{name:"start",arrayIndex:this.rank,type:"int"}];let n=oO(this.rank),o,s=e.map((i,u)=>`sourceLoc.${lx[u]} = start[${u}] + coords.${lx[u]};`);o=`
        ${t} sourceLoc;
        ${t} coords = getOutputCoords();
        ${s.join(`
`)}
      `,this.userCode=`
      void main() {
        ${o}
        setOutput(getSource(${n}));
      }
    `}},lx=["x","y","z","w","u","v"];function oO(r){if(r===1)return"sourceLoc";if(r<=6)return lx.slice(0,r).map(e=>"sourceLoc."+e).join(",");throw Error(`Slicing for rank ${r} is not yet supported`)}var up=class{constructor(e){this.variableNames=["source"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=e,this.rank=e.length,this.customUniforms=[{name:"start",arrayIndex:this.rank,type:"int"}];let t=se(this.rank),n=Ue("coords",this.rank),o=Ue("sourceLoc",this.rank),s=this.rank===1?"sourceLoc":`vec2(${o.slice(-2).join()})`,i=`getChannel(getSource(${o.join()}), ${s})`,u=`
      result.x = ${i};
      if (++${n[this.rank-1]} < ${e[this.rank-1]}) {
        ++${o[this.rank-1]};
        result.y = ${i};
        --${o[this.rank-1]};
      }
    `,l=this.rank===1?"":`
      --${n[this.rank-1]};
      if (++${n[this.rank-2]} < ${e[this.rank-2]}) {
        ++${o[this.rank-2]};
        result.z = ${i};
        if (++${n[this.rank-1]} < ${e[this.rank-1]}) {
          ++${o[this.rank-1]};
          result.w = ${i};
        }
      }
    `,a=this.rank<=4?`sourceLoc = coords +
            ${t}(${e.map((c,p)=>`start[${p}]`).join()});`:e.map((c,p)=>`${o[p]} = ${n[p]} + start[${p}];`).join(`
`);this.userCode=`
      void main() {
        ${t} coords = getOutputCoords();
        ${t} sourceLoc;
        ${a}
        vec4 result = vec4(0.);
        ${u}
        ${l}
        setOutput(result);
      }
    `}};function sO(r,e,t,n){let o=n.texData.get(r.dataId),s=n.makeTensorInfo(t,r.dtype),i=n.texData.get(s.dataId);Object.assign(i,o),i.refCount=1,i.shape=t,i.dtype=r.dtype;let u=Ye.computeFlatOffset(e,b.computeStrides(r.shape));o.slice&&(u+=o.slice.flatOffset),i.slice={flatOffset:u,origDataId:o.slice&&o.slice.origDataId||r.dataId};let l=n.dataRefCount.get(i.slice.origDataId)||1;return n.dataRefCount.set(i.slice.origDataId,l+1),s}function cr(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{begin:s,size:i}=n,[u,l]=Ye.parseSliceParams(o,s,i);if(Ye.assertParamsValid(o,u,l),b.sizeFromShape(l)===0)return t.makeTensorInfo(l,o.dtype,[]);if(t.shouldExecuteOnCPU([o])||o.dtype==="string"){let p=t.texData.get(o.dataId),m=lS(p.values,u,l,o.shape,o.dtype);return t.makeTensorInfo(l,o.dtype,m)}let{isPacked:a}=t.texData.get(o.dataId),c=Ye.isSliceContinous(o.shape,u,l);if(a||!c){let p=k().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new up(l):new ip(l),m=[u];return t.runWebGLProgram(p,[o],o.dtype,m)}return t.uploadToGPU(o.dataId),sO(o,u,l,t)}var y0={kernelName:jr,backendName:"webgl",kernelFunc:cr};var aO=r=>{let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{blockShape:s,crops:i}=n;b.assert(o.shape.length<=4,()=>"batchToSpaceND for rank > 4 with a WebGL backend not implemented yet");let u=s.reduce((y,w)=>y*w),l=C.getReshaped(o.shape,s,u),a=C.getPermuted(l.length,s.length),c=C.getReshapedPermuted(o.shape,s,u),p=C.getSliceBeginCoords(i,s.length),m=C.getSliceSize(c,i,s.length),d=[],f=L({inputs:{x:o},backend:t,attrs:{shape:l}}),h=Fe({inputs:{x:f},backend:t,attrs:{perm:a}}),g=L({inputs:{x:h},backend:t,attrs:{shape:c}}),x=cr({inputs:{x:g},backend:t,attrs:{begin:p,size:m}});return d.push(f),d.push(h),d.push(g),d.forEach(y=>t.disposeIntermediateTensorInfo(y)),x},C0={kernelName:xn,backendName:"webgl",kernelFunc:aO};function iO(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,weights:s}=e,{size:i}=n,u=t.readSync(o.dataId),l=t.readSync(s.dataId),a=Lc(u,l,s.dtype,s.shape,i);return t.makeTensorInfo([i],s.dtype,a)}var w0={kernelName:ri,backendName:"webgl",kernelFunc:iO};var uO=`
  int r = int(a.r) & int(b.r);
  int g = int(a.g) & int(b.g);
  int rb = int(a.b) & int(b.b);
  int ra = int(a.a) & int(b.a);
  return vec4(r, g, rb, ra);
`,lO=`
  return float(int(a.r) & int(b.r));
`;function cO(r){let{inputs:e,backend:t}=r,{a:n,b:o}=e,s=k().getBool("WEBGL_PACK_BINARY_OPERATIONS"),i=k().getNumber("WEBGL_VERSION");if(t.shouldExecuteOnCPU([n,o])||i===1){let l=t.texData.get(n.dataId).values,a=t.texData.get(o.dataId).values,[c,p]=FI(n.shape,o.shape,l,a,n.dtype),m=t.makeTensorInfo(p,n.dtype),d=t.texData.get(m.dataId);return d.values=c,m}let u;return s?u=new Dt(uO,n.shape,o.shape,!1):u=new St(lO,n.shape,o.shape),t.runWebGLProgram(u,[n,o],n.dtype)}var v0={kernelName:As,backendName:"webgl",kernelFunc:cO};function pO(r){let{inputs:e,backend:t}=r,{s0:n,s1:o}=e,s=t.readSync(n.dataId),i=t.readSync(o.dataId),u=C.assertAndGetBroadcastShape(Array.from(s),Array.from(i));return t.makeTensorInfo([u.length],"int32",Int32Array.from(u))}var I0={kernelName:fl,backendName:"webgl",kernelFunc:pO};var mO="return float(a != b);",cx=Ce({opSnippet:mO,cpuKernelImpl:eS,dtype:"bool"}),S0={kernelName:Ws,backendName:"webgl",kernelFunc:cx};function ln(r){let{inputs:e,backend:t}=r,{input:n}=e,o=t.texData.get(n.dataId);return We({inputs:{x:o.complexTensorInfos.real},backend:t})}var _0={kernelName:hi,backendName:"webgl",kernelFunc:ln};var dO="return float(int(x));";function k0(r,e){let t=new st(r.shape,dO),n=e.runWebGLProgram(t,[r],"int32");return{dataId:n.dataId,shape:n.shape,dtype:n.dtype}}function px(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{dtype:s}=n;if(s==="complex64"){if(o.dtype==="complex64")return We({inputs:{x:o},backend:t});let i=tn(o.shape),u=px({inputs:{x:o},backend:t,attrs:{dtype:"float32"}}),l=_t({inputs:{real:u,imag:i},backend:t});return i.dispose(),t.disposeIntermediateTensorInfo(u),l}if(o.dtype==="complex64"){let i=ln({inputs:{input:o},backend:t}),u=px({inputs:{x:i},backend:t,attrs:{dtype:s}});return t.disposeIntermediateTensorInfo(i),u}if(!b.hasEncodingLoss(o.dtype,s)){let i=We({inputs:{x:o},backend:t});return{dataId:i.dataId,shape:i.shape,dtype:s}}if(t.shouldExecuteOnCPU([o])){let i=t.texData.get(o.dataId).values,[u,l,a]=DI(i,o.shape,o.dtype,s);return t.makeTensorInfo(u,l,a)}if(s==="int32")return k0(o,t);if(s==="bool"){let i=t.makeTensorInfo([],"bool",b.getTypedArrayFromDType("bool",1)),l=cx({inputs:{a:o,b:i},backend:t});return t.disposeIntermediateTensorInfo(i),l}throw new Error(`Error in Cast: failed to cast ${o.dtype} to ${s}`)}var T0={kernelName:er,backendName:"webgl",kernelFunc:px};var E0="return ceil(x);",fO=j({opSnippet:E0,packedOpSnippet:E0,cpuKernelImpl:PI}),N0={kernelName:bn,backendName:"webgl",kernelFunc:fO};var lp=class{constructor(e){this.variableNames=["A"],this.customUniforms=[{name:"minVal",type:"float"},{name:"maxVal",type:"float"}],this.outputShape=e,this.userCode=`

      void main() {
        float value = getAAtOutCoords();
        if (isnan(value)) {
          setOutput(value);
          return;
        }

        setOutput(clamp(value, minVal, maxVal));
      }
    `}};var cp=class{constructor(e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"minVal",type:"float"},{name:"maxVal",type:"float"}],this.outputShape=e,this.userCode=`
      void main() {
        vec4 value = getAAtOutCoords();

        if (any(isnan(value))) {
          setOutput(value);
          return;
        }

        setOutput(clamp(value, vec4(minVal), vec4(maxVal)));
      }
    `}};function hO(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{clipValueMin:s,clipValueMax:i}=n,u;k().getBool("WEBGL_PACK_CLIP")?u=new cp(o.shape):u=new lp(o.shape);let l=[[s],[i]];return t.runWebGLProgram(u,[o],o.dtype,l)}var A0={kernelName:co,backendName:"webgl",kernelFunc:hO};var pp=class{constructor(e){this.variableNames=["real","imag"],this.outputShape=e,this.userCode=`
      void main() {
        float re = abs(getRealAtOutCoords());
        float im = abs(getImagAtOutCoords());
        float mx = max(re, im);

        // sadly the length function in glsl is not underflow-safe
        // (at least not on Intel GPUs). So the safe solution is
        // to ensure underflow-safety in all cases.
        setOutput(
          mx == 0.0 ? 0.0 : mx * length(vec2(1, min(re, im)/mx))
        );
      }
    `}};function R0(r,e){return{dataId:e.dataId,dtype:e.dtype,shape:r.shape}}function gO(r){let{inputs:e,backend:t}=r,{x:n}=e,o=t.texData.get(n.dataId),s=new pp(n.shape),i=[R0(n,o.complexTensorInfos.real),R0(n,o.complexTensorInfos.imag)];return t.runWebGLProgram(s,i,i[0].dtype)}var $0={kernelName:Rs,backendName:"webgl",kernelFunc:gO};var mp=class{constructor(e){this.outputShape=[],this.outputShape=C.computeOutShape(e,1),this.variableNames=e.map((i,u)=>`T${u}`);let t=new Array(e.length-1);t[0]=e[0][1];for(let i=1;i<t.length;i++)t[i]=t[i-1]+e[i][1];let n=[`if (yC < ${t[0]}) setOutput(getT0(yR, yC));`];for(let i=1;i<t.length;i++){let u=t[i-1];n.push(`else if (yC < ${t[i]}) setOutput(getT${i}(yR, yC-${u}));`)}let o=t.length,s=t[t.length-1];n.push(`else setOutput(getT${o}(yR, yC-${s}));`),this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int yR = coords.x;
        int yC = coords.y;

        ${n.join(`
        `)}
      }
    `}};var fp=class{constructor(e,t){this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[],this.outputShape=C.computeOutShape(e,t);let n=this.outputShape,o=n.length,s=se(o),i=Ue("coords",o),u=["x","y","z","w","u","v"].slice(0,o);this.variableNames=e.map((h,g)=>`T${g}`);let l=new Array(e.length-1);l[0]=e[0][t];for(let h=1;h<l.length;h++)l[h]=l[h-1]+e[h][t];let a=u[t],c=u.slice(-2),p=u.join(),m=`if (${a} < ${l[0]}) {
        return getChannel(
            getT0(${p}), vec2(${c.join()}));
        }`;for(let h=1;h<l.length;h++){let g=l[h-1];m+=`
        if (${a} < ${l[h]}  && ${a} >= ${l[h-1]}) {
          return getChannel(
            getT${h}(${dp(u,a,g)}),
            vec2(${dp(c,a,g)}));
        }`}let d=l.length,f=l[l.length-1];m+=`
        return getChannel(
          getT${d}(${dp(u,a,f)}),
          vec2(${dp(c,a,f)}));`,this.userCode=`
      float getValue(${u.map(h=>"int "+h)}) {
        ${m}
      }

      void main() {
        ${s} coords = getOutputCoords();
        vec4 result = vec4(getValue(${i}), 0., 0., 0.);

        ${i[o-1]} = ${i[o-1]} + 1;
        if (${i[o-1]} < ${n[o-1]}) {
          result.g = getValue(${i});
        }

        ${i[o-2]} = ${i[o-2]} + 1;
        if (${i[o-2]} < ${n[o-2]}) {
          result.a = getValue(${i});
        }

        ${i[o-1]} = ${i[o-1]} - 1;
        if (${i[o-2]} < ${n[o-2]} &&
            ${i[o-1]} < ${n[o-1]}) {
          result.b = getValue(${i});
        }
        setOutput(result);
      }
    `}};function dp(r,e,t){let n=r.indexOf(e);return r.map((s,i)=>i===n?`${s} - ${t}`:s).join()}function ss(r){let{inputs:e,backend:t}=r,{input:n}=e,o=t.texData.get(n.dataId);return We({inputs:{x:o.complexTensorInfos.imag},backend:t})}var F0={kernelName:Cl,backendName:"webgl",kernelFunc:ss};function La(r,e,t){let n=r[0].dtype;if(n==="complex64"){let d=r.map(y=>ln({inputs:{input:y},backend:t})),f=r.map(y=>ss({inputs:{input:y},backend:t})),h=La(d,e,t),g=La(f,e,t),x=_t({inputs:{real:h,imag:g},backend:t});return d.forEach(y=>t.disposeIntermediateTensorInfo(y)),f.forEach(y=>t.disposeIntermediateTensorInfo(y)),t.disposeIntermediateTensorInfo(h),t.disposeIntermediateTensorInfo(g),x}let o=t.shouldExecuteOnCPU(r);if(n==="string"&&(o=!0),o){let d=r.map(v=>{let A=[-1,b.sizeFromShape(v.shape.slice(e))];return L({inputs:{x:v},backend:t,attrs:{shape:A}})}),f=d.map(v=>({vals:t.readSync(v.dataId),shape:v.shape})),h=C.computeOutShape(d.map(v=>v.shape),1),g=d[0].shape[0]===1,x=MI(f,h,n,g),y=C.computeOutShape(r.map(v=>v.shape),e),w=t.makeTensorInfo(y,n,x);return d.forEach(v=>t.disposeIntermediateTensorInfo(v)),w}let s=r.filter(d=>b.sizeFromShape(d.shape)>0),i=k().getBool("WEBGL_PACK_ARRAY_OPERATIONS")&&s[0].shape.length>1;if(s.length===1){let d=i?new st(r[0].shape,Rr):new It(r[0].shape,Rr);return t.runWebGLProgram(d,r,n)}let u=k().getNumber("WEBGL_MAX_TEXTURES_IN_SHADER");if(s.length>u){let d=[];for(let h=0;h<s.length;h+=u){let g=s.slice(h,h+u);d.push(La(g,e,t))}let f=La(d,e,t);for(let h of d)t.disposeIntermediateTensorInfo(h);return f}if(i){let d=new fp(s.map(f=>f.shape),e);return t.runWebGLProgram(d,s,n)}let{tensors2D:l,outShape:a}=xO(s,e,t),c=new mp(l.map(d=>d.shape)),p=t.runWebGLProgram(c,l,n);l.forEach(d=>t.disposeIntermediateTensorInfo(d));let m=L({inputs:{x:p},attrs:{shape:a},backend:t});return t.disposeIntermediateTensorInfo(p),m}function xO(r,e,t){let n=C.computeOutShape(r.map(s=>s.shape),e);return{tensors2D:r.map(s=>L({inputs:{x:s},attrs:{shape:[-1,b.sizeFromShape(s.shape.slice(e))]},backend:t})),outShape:n}}function mx(r){let{inputs:e,backend:t,attrs:n}=r,{axis:o}=n,s=b.parseAxisParam(o,e[0].shape)[0],i=e.map(a=>a.shape);C.assertParamsConsistent(i,s);let u=C.computeOutShape(e.map(a=>a.shape),s);if(b.sizeFromShape(u)===0)return t.makeTensorInfo(u,e[0].dtype,[]);let l=e.filter(a=>b.sizeFromShape(a.shape)>0);return l.length===1?We({inputs:{x:l[0]},backend:t}):La(l,s,t)}var D0={kernelName:yn,backendName:"webgl",kernelFunc:mx};var Ga=class{constructor(e,t=!1,n=null,o=!1,s=!1){this.variableNames=["x","W"],this.outputShape=e.outShape;let i=e.padInfo.top,u=e.padInfo.left,l=e.strideHeight,a=e.strideWidth,c=e.dilationHeight,p=e.dilationWidth,m=e.filterHeight,d=e.filterWidth,f=Math.floor(e.inChannels/4)*4,h=e.inChannels%4,g=e.dataFormat==="channelsLast",x=g?1:2,y=g?2:3,w=g?3:1,v="",_="";n&&(o?v=`float activation(float a) {
          float b = getPreluActivationWeightsAtOutCoords();
          ${n}
        }`:s?v=`float activation(float a) {
          float b = getLeakyreluAlphaAtOutCoords();
          ${n}
        }`:v=`
          float activation(float x) {
            ${n}
          }
        `,_="result = activation(result);");let A=t?"result += getBiasAtOutCoords();":"";t&&this.variableNames.push("bias"),o&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${v}

      const ivec2 strides = ivec2(${l}, ${a});
      const ivec2 pads = ivec2(${i}, ${u});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d2 = coords[${w}];

        ivec2 xRCCorner =
            ivec2(coords[${x}], coords[${y}]) * strides - pads;
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // Convolve x(?, ?, d1) with w(:, :, d1, d2) to get y(yR, yC, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${m}; wR++) {
          int xR = xRCorner + wR * ${c};

          if (xR < 0 || xR >= ${e.inHeight}) {
            continue;
          }

          for (int wC = 0; wC < ${d}; wC++) {
            int xC = xCCorner + wC * ${p};

            if (xC < 0 || xC >= ${e.inWidth}) {
              continue;
            }

            for (int d1 = 0; d1 < ${f}; d1 += 4) {
              vec4 wValues = vec4(
                getW(wR, wC, d1, d2),
                getW(wR, wC, d1 + 1, d2),
                getW(wR, wC, d1 + 2, d2),
                getW(wR, wC, d1 + 3, d2)
              );

              if (${g}) {
                vec4 xValues = vec4(
                  getX(batch, xR, xC, d1),
                  getX(batch, xR, xC, d1 + 1),
                  getX(batch, xR, xC, d1 + 2),
                  getX(batch, xR, xC, d1 + 3)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec4 xValues = vec4(
                  getX(batch, d1, xR, xC),
                  getX(batch, d1 + 1, xR, xC),
                  getX(batch, d1 + 2, xR, xC),
                  getX(batch, d1 + 3, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }
            }

            if (${h===1}) {

              if (${g}) {
                dotProd +=
                    getX(batch, xR, xC, ${f}) *
                    getW(wR, wC, ${f}, d2);
              } else {
                dotProd +=
                    getX(batch, ${f}, xR, xC) *
                    getW(wR, wC, ${f}, d2);
              }

            } else if (${h===2}) {
              vec2 wValues = vec2(
                getW(wR, wC, ${f}, d2),
                getW(wR, wC, ${f} + 1, d2)
              );

              if (${g}) {
                vec2 xValues = vec2(
                  getX(batch, xR, xC, ${f}),
                  getX(batch, xR, xC, ${f} + 1)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec2 xValues = vec2(
                  getX(batch, ${f}, xR, xC),
                  getX(batch, ${f} + 1, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }

            } else if (${h===3}) {
              vec3 wValues = vec3(
                getW(wR, wC, ${f}, d2),
                getW(wR, wC, ${f} + 1, d2),
                getW(wR, wC, ${f} + 2, d2)
              );

              if (${g}) {
                vec3 xValues = vec3(
                  getX(batch, xR, xC, ${f}),
                  getX(batch, xR, xC, ${f} + 1),
                  getX(batch, xR, xC, ${f} + 2)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec3 xValues = vec3(
                  getX(batch, ${f}, xR, xC),
                  getX(batch, ${f} + 1, xR, xC),
                  getX(batch, ${f} + 2, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }

            }
          }
        }

        float result = dotProd;
        ${A}
        ${_}
        setOutput(result);
      }
    `}},hp=class{constructor(e){this.variableNames=["x","W"],this.outputShape=e.outShape;let t=e.padInfo.front,n=e.padInfo.top,o=e.padInfo.left,s=e.strideDepth,i=e.strideHeight,u=e.strideWidth,l=e.dilationDepth,a=e.dilationHeight,c=e.dilationWidth,p=e.filterDepth,m=e.filterHeight,d=e.filterWidth,f=Math.floor(e.inChannels/4)*4,h=e.inChannels%4;this.userCode=`
      const ivec3 strides = ivec3(${s}, ${i}, ${u});
      const ivec3 pads = ivec3(${t}, ${n}, ${o});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int d2 = coords.u;

        ivec3 xFRCCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
        int xFCorner = xFRCCorner.x;
        int xRCorner = xFRCCorner.y;
        int xCCorner = xFRCCorner.z;

        // Convolve x(?, ?, ?, d1) with w(:, :, :, d1, d2) to get
        // y(yF, yR, yC, d2). ? = to be determined. : = across all
        // values in that axis.
        float dotProd = 0.0;
        for (int wF = 0; wF < ${p}; wF++) {
          int xF = xFCorner + wF * ${l};

          if (xF < 0 || xF >= ${e.inDepth}) {
            continue;
          }

          for (int wR = 0; wR < ${m}; wR++) {
            int xR = xRCorner + wR * ${a};

            if (xR < 0 || xR >= ${e.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${d}; wC++) {
              int xC = xCCorner + wC * ${c};

              if (xC < 0 || xC >= ${e.inWidth}) {
                continue;
              }

              for (int d1 = 0; d1 < ${f}; d1 += 4) {
                vec4 xValues = vec4(
                  getX(batch, xF, xR, xC, d1),
                  getX(batch, xF, xR, xC, d1 + 1),
                  getX(batch, xF, xR, xC, d1 + 2),
                  getX(batch, xF, xR, xC, d1 + 3)
                );
                vec4 wValues = vec4(
                  getW(wF, wR, wC, d1, d2),
                  getW(wF, wR, wC, d1 + 1, d2),
                  getW(wF, wR, wC, d1 + 2, d2),
                  getW(wF, wR, wC, d1 + 3, d2)
                );

                dotProd += dot(xValues, wValues);
              }

              if (${h===1}) {
                dotProd +=
                  getX(batch, xF, xR, xC, ${f}) *
                  getW(wF, wR, wC, ${f}, d2);
              } else if (${h===2}) {
                vec2 xValues = vec2(
                  getX(batch, xF, xR, xC, ${f}),
                  getX(batch, xF, xR, xC, ${f} + 1)
                );
                vec2 wValues = vec2(
                  getW(wF, wR, wC, ${f}, d2),
                  getW(wF, wR, wC, ${f} + 1, d2)
                );
                dotProd += dot(xValues, wValues);
              } else if (${h===3}) {
                vec3 xValues = vec3(
                  getX(batch, xF, xR, xC, ${f}),
                  getX(batch, xF, xR, xC, ${f} + 1),
                  getX(batch, xF, xR, xC, ${f} + 2)
                );
                vec3 wValues = vec3(
                  getW(wF, wR, wC, ${f}, d2),
                  getW(wF, wR, wC, ${f} + 1, d2),
                  getW(wF, wR, wC, ${f} + 2, d2)
                );
                dotProd += dot(xValues, wValues);
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}};var Ua=class{constructor(e,t=!1,n=null,o=!1,s=!1){this.variableNames=["x","W"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=e.outShape,this.enableShapeUniforms=ve(this.outputShape.length);let i=e.padInfo.left,u=e.strideWidth,l=e.dilationWidth,a=e.filterHeight,c=e.filterWidth,p=c,m=`
       int xR; int xC; int xCOffset;
       vec4 wTexel; vec4 previous; vec4 final;`;for(let g=0;g<c;g++)m+=`
           vec4 xTexelC${g*2};
           int xTexelC${g*2}Ready;
           vec4 xTexelC${g*2+1};
           int xTexelC${g*2+1}Ready;
           vec4 xC${g};`;m+=`
     for (int r = 0; r < ${a}; r++) {
      for (int d1 = 0; d1 < ${e.inChannels}; d1 += 2) {
       `;for(let g=0;g<c;g++)m+=`
           xTexelC${g*2} = vec4(0.0);
           xTexelC${g*2}Ready = 0;
           xTexelC${g*2+1} = vec4(0.0);
           xTexelC${g*2+1}Ready = 0;
           xC${g} = vec4(0.0);`;m+=`
         xR = xRCorner + r * dilations[0];
         if (xR >=0 && xR < inDims[0]) {
       `;for(let g=0;g<(p+1)/2;g++){let x=g*2;if(m+=`
           xC = xCCorner + ${x*l};
           `,u===1){if(x<c&&(i%2===1?(m+=`
                 xCOffset = xC + 1;
                 if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xCOffset, d1);

                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }
               `,l===1&&x>0?m+=`
                 xC${x} = vec4(xTexelC${x-2}.zw, xTexelC${x}.xy);
                 `:m+=`
                   xCOffset = xC + 1 - 2;

                   if (xCOffset >= 0 && xCOffset < inDims[1]) {
                     previous = getX(batch, xR, xCOffset, d1);

                     // Need to manually clear unused channels in case
                     // we're reading from recycled texture.
                     if (xCOffset + 1 >= inDims[1]) {
                       previous.zw = vec2(0.0);
                     }

                     xC${x} = vec4(previous.zw, xTexelC${x}.xy);
                   } else {
                     xC${x} = vec4(0.0, 0.0, xTexelC${x}.xy);
                   }
                   `):m+=`
                 if (xC >= 0 && xC < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xC, d1);
                   if (xC + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }

                 xC${x} = xTexelC${x};
                 `,x+1<c)){let y=i%2===0?b.nearestLargerEven(l):l;l%2===0&&i%2===1||l%2!==0&&i%2!==1?(m+=`
                   xCOffset = xC + imod(pads[1], 2) + ${y};

                   if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x+1}Ready == 0) {
                     xTexelC${x+1} = getX(batch, xR, xCOffset, d1);

                     // Need to manually clear unused channels in case
                     // we're reading from recycled texture.
                     if (xCOffset + 1 >= inDims[1]) {
                       xTexelC${x+1}.zw = vec2(0.0);
                     }
                     xTexelC${x+1}Ready = 1;
                   }
                   `,l>1?m+=`
                     xCOffset -= 2;
                     if (xCOffset >= 0 && xCOffset < inDims[1]) {
                      previous = getX(batch, xR, xCOffset, d1);
                      xC${x+1} = vec4(previous.zw, xTexelC${x+1}.xy);
                     } else {
                      xC${x+1} = vec4(0.0, 0.0, xTexelC${x+1}.xy);
                     }
                     `:m+=`
                     xC${x+1} = vec4(xTexelC${x}.zw, xTexelC${x+1}.xy);
                     `):y===1?m+=`
                     xC${x+1} = xTexelC${x};
                     `:m+=`
                     xCOffset = xC + ${y};

                     if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x+1}Ready == 0) {
                       xTexelC${x+1} = getX(batch, xR, xCOffset, d1);
                       if (xCOffset + 1 >= inDims[1]) {
                         xTexelC${x+1}.zw = vec2(0.0);
                       }
                       xTexelC${x+1}Ready = 1;
                     }

                     xC${x+1} = xTexelC${x+1};
                     `}}else x<c&&(i%2===1?(m+=`
                 xCOffset = xC + 1 - strides[1];
                 if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xCOffset, d1);
                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }

                 if(xC + 1 >= 0 && xC + 1 < inDims[1] && xTexelC${x+1}Ready == 0) {
                   xTexelC${x+1} = getX(batch, xR, xC + 1, d1);
                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xC + 2 >= inDims[1]) {
                     xTexelC${x+1}.zw = vec2(0.0);
                   }
                   xTexelC${x+1}Ready = 1;
                 }

                 xC${x} = vec4(xTexelC${x}.zw, xTexelC${x+1}.zw);
               `,x+1<c&&(m+=`
                   final = vec4(0.0);
                   xCOffset = xC + 1 + strides[1];
                   if(xCOffset >= 0 && xCOffset < inDims[1]) {
                     final = getX(batch, xR, xCOffset, d1);
                   }
                   xC${x+1} = vec4(xTexelC${x+1}.xy, final.xy);
                 `)):(m+=`
                 if(xC >= 0 && xC < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xC, d1);
                   if (xC + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }

                 xCOffset = xC + strides[1];
                 if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x+1}Ready == 0) {
                   xTexelC${x+1} = getX(batch, xR, xCOffset, d1);
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${x+1}.zw = vec2(0.);
                   }
                   xTexelC${x+1}Ready = 1;
                 }

                 xC${x} = vec4(
                   xTexelC${x}.xy, xTexelC${x+1}.xy);
               `,x+1<c&&(m+=`
                   xC${x+1} = vec4(xTexelC${x}.zw, xTexelC${x+1}.zw);
                 `)));x<c&&(m+=`
             wTexel = getW(r, ${x}, d1, d2);
             dotProd += xC${x}.xxzz * vec4(wTexel.xy, wTexel.xy);
             if(d1 + 1 < ${e.inChannels}) {
               dotProd += xC${x}.yyww * vec4(wTexel.zw, wTexel.zw);
             }
           `,x+1<c&&(m+=`
               wTexel = getW(r, ${x+1}, d1, d2);
               dotProd += xC${x+1}.xxzz * vec4(wTexel.xy, wTexel.xy);
               if(d1 + 1 < ${e.inChannels}) {
                 dotProd += xC${x+1}.yyww * vec4(wTexel.zw, wTexel.zw);
               }
             `))}m+=`
     }
   `,m+=`
     }
   `,m+=`
     }
   `;let d="",f="";n&&(o?d=`vec4 activation(vec4 a) {
           vec4 b = getPreluActivationWeightsAtOutCoords();
           ${n}
         }`:s?d=`vec4 activation(vec4 a) {
           vec4 b = getLeakyreluAlphaAtOutCoords();
           ${n}
         }`:d=`vec4 activation(vec4 x) {
           ${n}
         }`,f="result = activation(result);");let h=t?"result += getBiasAtOutCoords();":"";t&&this.variableNames.push("bias"),o&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
       ${d}

       void main() {
         ivec4 coords = getOutputCoords();
         int batch = coords.x;
         ivec2 xRCCorner = coords.yz * strides - pads;
         int d2 = coords.w;
         int xRCorner = xRCCorner.x;
         int xCCorner = xRCCorner.y;

         //intialize dotProd with a small epsilon seems to reduce GPU accuracy loss.
         vec4 dotProd = vec4(0.000000000000001);

         ${m}

         vec4 result = dotProd - vec4(0.000000000000001);
         ${h}
         ${f}
         setOutput(result);
       }
     `}};var gp=class{constructor(e,t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"inputShape",type:"ivec4"},{name:"pad",type:"ivec2"},{name:"stride",type:"ivec2"},{name:"dilation",type:"ivec2"},{name:"inChannels",type:"int"},{name:"itemsPerBlockRow",type:"int"},{name:"outWidth",type:"int"}],this.outputShape=e,this.enableShapeUniforms=ve(this.outputShape.length);let{dataFormat:n}=t,o=Pe(),s=n==="channelsLast",i=s?1:2,u=s?2:3,l=this.enableShapeUniforms?"if(blockIndex < outShape[2] && pos < outShape[1]) {":`if(blockIndex < ${e[2]} && pos < ${e[1]}) {`,a="";for(let c=0;c<=1;c++)for(let p=0;p<=1;p++)a+=`
          blockIndex = rc.z + ${p};
          pos = rc.y + ${c};

          ${l}
            offsetY = int(blockIndex / outWidth) * stride[0] - pad[0];
            d0 = offsetY + dilation[0] * (pos / itemsPerBlockRow);

            if(d0 < inputShape[${i}] && d0 >= 0) {
              // Use custom imod instead mod. On Intel GPU, mod may generate
              // unexpected value.
              // https://github.com/tensorflow/tfjs/issues/5447
              offsetX = imod(blockIndex, outWidth) * stride[1] - pad[1];
              d1 = offsetX + dilation[1] * (imod(pos, itemsPerBlockRow) /
                  inChannels);

              if(d1 < inputShape[${u}] && d1 >= 0) {

                ch = imod(pos, inChannels);

                if (${s}) {
                  innerDims = vec2(d1, ch);
                  result[${c*2+p}] = getChannel(
                    getA(rc.x, d0, int(innerDims.x),
                    int(innerDims.y)), innerDims);
                } else {
                  innerDims = vec2(d0, d1);
                  result[${c*2+p}] = getChannel(
                    getA(rc.x, ch, int(innerDims.x),
                    int(innerDims.y)), innerDims);
                }
              }
            }
          }
        `;this.userCode=`
      void main() {
        ivec3 rc = getOutputCoords();

        vec4 result = vec4(0);

        int blockIndex, pos, offsetY, d0, offsetX, d1, ch;
        vec2 innerDims;

        ${a}

        ${o.output} = result;
      }
    `}};function xp(r,e){let t=r.length;return t>=3?e?[...r.slice(0,-3),r[t-3]*r[t-2],r[t-1]]:[...r.slice(0,-3),r[t-3],r[t-2]*r[t-1]]:!e&&t===1&&r[0]>1?[r[0],1]:null}function bp({x:r,filter:e,convInfo:t,backend:n,bias:o=null,preluActivationWeights:s=null,leakyreluAlpha:i=0,activation:u=null}){let l=r.shape,a=n.texData.get(r.dataId),c=t.inChannels,p=l[0]*l[1]*l[2],m=t.outChannels,d=t.dataFormat==="channelsLast",f=!1,h=!1,g,x=[];if(s!=null){let v=xp(s.shape,d);v!=null&&(s=L({inputs:{x:s},backend:n,attrs:{shape:v}}),x.push(s))}if(o!=null){let v=xp(o.shape,d);v!=null&&(o=L({inputs:{x:o},backend:n,attrs:{shape:v}}),x.push(o))}if(!((p===1||m===1)&&c>ux)&&a.isPacked&&d&&a.texture!=null&&l[2]%2!==0&&b.arraysEqual(a.shape.slice(-3),l.slice(-3))){let v=l[0]*l[1]*(l[2]+1),_={dataId:r.dataId,shape:[1,v,t.inChannels],dtype:r.dtype},A=a.shape;a.shape=a.shape.slice(),a.shape[a.shape.length-2]++,b.assert(Jo(a.shape,_.shape),()=>`packed reshape ${a.shape} to ${_.shape} isn't free`);let F=L({inputs:{x:e},backend:n,attrs:{shape:[1,t.inChannels,t.outChannels]}});x.push(F);let P=os({a:_,b:F,backend:n,transposeA:f,transposeB:h,bias:o,activation:u,preluActivationWeights:s,leakyreluAlpha:i}),M=n.texData.get(P.dataId);b.assert(M.isPacked,()=>"batchMatMul result is expected to be packed"),a.shape=A,M.shape=t.outShape,g=We({inputs:{x:P},backend:n}),g.shape=t.outShape,x.push(P)}else{let v=t.outHeight*t.outWidth,_=L({inputs:{x:r},backend:n,attrs:{shape:d?[t.batchSize,v,t.inChannels]:[t.batchSize,t.inChannels,v]}}),A=L({inputs:{x:e},backend:n,attrs:{shape:[1,t.inChannels,t.outChannels]}}),F=os({a:d?_:A,b:d?A:_,transposeA:!d,transposeB:h,backend:n,bias:o,activation:u,preluActivationWeights:s,leakyreluAlpha:i});g=L({inputs:{x:F},backend:n,attrs:{shape:t.outShape}}),x.push(_),x.push(A),x.push(F)}for(let v of x)n.disposeIntermediateTensorInfo(v);return g}function yp({x:r,filter:e,convInfo:t,backend:n,bias:o=null,preluActivationWeights:s=null,leakyreluAlpha:i=0,activation:u=null}){let{filterWidth:l,filterHeight:a,inChannels:c,outWidth:p,outHeight:m,dataFormat:d}=t,f=d==="channelsLast",h=l*a*c,g=m*p,x=[t.batchSize,h,g],y=!0,w=!1,v=[];if(s!=null){let _e=xp(s.shape,f);_e!=null&&(s=L({inputs:{x:s},backend:n,attrs:{shape:_e}}),v.push(s))}if(o!=null){let _e=xp(o.shape,f);_e!=null&&(o=L({inputs:{x:o},backend:n,attrs:{shape:_e}}),v.push(o))}let _=L({inputs:{x:e},backend:n,attrs:{shape:[1,h,b.sizeFromShape(e.shape)/h]}});v.push(_);let A=new gp(x,t),F=[r.shape,[t.padInfo.top,t.padInfo.left],[t.strideHeight,t.strideWidth],[t.dilationHeight,t.dilationWidth],[t.inChannels],[t.filterWidth*t.inChannels],[t.outWidth]],P=n.runWebGLProgram(A,[r],"float32",F),M=L({inputs:{x:P},backend:n,attrs:{shape:x}});v.push(P),v.push(M);let B=o!=null,U=s!=null,z=u==="leakyrelu",ne=u?un(u,!0):null,ie=new Ba(f?M.shape:_.shape,f?_.shape:M.shape,f?[t.batchSize,g,t.outChannels]:[t.batchSize,t.outChannels,g],y,w,B,ne,U,z),me=f?[M,_]:[_,M];if(o&&me.push(o),U&&me.push(s),z){let _e=n.makeTensorInfo([],"float32",b.createScalarValue(i,"float32"));me.push(_e),v.push(_e)}let Ie=n.runWebGLProgram(ie,me,"float32"),ae=L({inputs:{x:Ie},backend:n,attrs:{shape:t.outShape}});v.push(Ie);for(let _e of v)n.disposeIntermediateTensorInfo(_e);return ae}function bO(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,filter:s}=e,{strides:i,pad:u,dataFormat:l,dilations:a,dimRoundingMode:c}=n,p=C.convertConv2DDataFormat(l),m=C.computeConv2DInfo(o.shape,s.shape,i,a,u,c,!1,p),d;if(m.filterHeight===1&&m.filterWidth===1&&m.dilationHeight===1&&m.dilationWidth===1&&m.strideHeight===1&&m.strideWidth===1&&(m.padInfo.type==="SAME"||m.padInfo.type==="VALID"))d=bp({x:o,filter:s,convInfo:m,backend:t});else if(m.strideWidth<=2&&p==="channelsLast"&&k().getBool("WEBGL_EXP_CONV")){let h=new Ua(m),g=[[m.padInfo.top,m.padInfo.left],[m.strideHeight,m.strideWidth],[m.dilationHeight,m.dilationWidth],[m.inHeight,m.inWidth]];d=t.runWebGLProgram(h,[o,s],"float32",g)}else if(k().getBool("WEBGL_CONV_IM2COL"))d=yp({x:o,filter:s,convInfo:m,backend:t});else{let h=new Ga(m);d=t.runWebGLProgram(h,[o,s],"float32")}let f=L({inputs:{x:d},backend:t,attrs:{shape:m.outShape}});return t.disposeIntermediateTensorInfo(d),f}var P0={kernelName:Br,backendName:"webgl",kernelFunc:bO};var Cp=class{constructor(e){this.variableNames=["x","dy"],this.outputShape=e.filterShape;let t=e.strideHeight,n=e.strideWidth,o=e.padInfo.top,s=e.padInfo.left,i=e.dataFormat==="channelsLast";this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int wR = coords.x;
        int wC = coords.y;
        int d1 = coords.z;
        int d2 = coords.w;

        // Convolve x(?, ?, d1) with dy(:, :, d2) to get dw(wR, wC, d1, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int b = 0; b < ${e.batchSize}; b++) {
          for (int yR = 0; yR < ${e.outHeight}; yR++) {
            int xR = wR + yR * ${t} - ${o};

            if (xR < 0 || xR >= ${e.inHeight}) {
              continue;
            }

            for (int yC = 0; yC < ${e.outWidth}; yC++) {
              int xC = wC + yC * ${n} - ${s};

              if (xC < 0 || xC >= ${e.inWidth}) {
                continue;
              }

              ${i?`float dyValue = getDy(b, yR, yC, d2);
              float xValue = getX(b, xR, xC, d1);
              dotProd += (xValue * dyValue);`:`float dyValue = getDy(b, d2, yR, yC);
              float xValue = getX(b, d1, xR, xC);
              dotProd += (xValue * dyValue);`}
            }
          }
        }
        setOutput(dotProd);
      }
    `}},wp=class{constructor(e){this.variableNames=["dy","W"],this.outputShape=e.inShape;let t=e.filterHeight,n=e.filterWidth,o=e.strideHeight,s=e.strideWidth,i=e.dataFormat==="channelsLast",u=t-1-e.padInfo.top,l=n-1-e.padInfo.left,a=i?1:2,c=i?2:3,p=i?3:1;this.userCode=`
      const ivec2 pads = ivec2(${u}, ${l});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d1 = coords[${p}];

        ivec2 dyCorner = ivec2(coords[${a}], coords[${c}]) - pads;
        int dyRCorner = dyCorner.x;
        int dyCCorner = dyCorner.y;

        // Convolve dy(?, ?, d2) with w(:, :, d1, d2) to compute dx(xR, xC, d1).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${t}; wR++) {
          float dyR = float(dyRCorner + wR) / ${o}.0;

          if (dyR < 0.0 || dyR >= ${e.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          int wRPerm = ${t} - 1 - wR;

          for (int wC = 0; wC < ${n}; wC++) {
            float dyC = float(dyCCorner + wC) / ${s}.0;

            if (dyC < 0.0 || dyC >= ${e.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            int wCPerm = ${n} - 1 - wC;

            for (int d2 = 0; d2 < ${e.outChannels}; d2++) {

              if (${i}) {
                float xValue = getDy(batch, idyR, idyC, d2);
                float wValue = getW(wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              } else {
                float xValue = getDy(batch, d2, idyR, idyC);
                float wValue = getW(wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              }

            }
          }
        }
        setOutput(dotProd);
      }
    `}},vp=class{constructor(e){this.variableNames=["x","dy"],this.outputShape=e.filterShape;let t=e.strideDepth,n=e.strideHeight,o=e.strideWidth,s=e.padInfo.front,i=e.padInfo.top,u=e.padInfo.left;this.userCode=`
      void main() {
        ivec5 coords = getOutputCoords();
        int wF = coords.x;
        int wR = coords.y;
        int wC = coords.z;
        int d1 = coords.w;
        int d2 = coords.u;

        float dotProd = 0.0;

        for (int b = 0; b < ${e.batchSize}; b++) {
          for (int yF = 0; yF < ${e.outDepth}; yF++) {
            int xF = wF + yF * ${t} - ${s};

            if (xF < 0 || xF >= ${e.inDepth}) {
              continue;
            }

            for (int yR = 0; yR < ${e.outHeight}; yR++) {
              int xR = wR + yR * ${n} - ${i};

              if (xR < 0 || xR >= ${e.inHeight}) {
                continue;
              }

              for (int yC = 0; yC < ${e.outWidth}; yC++) {
                int xC = wC + yC * ${o} - ${u};

                if (xC < 0 || xC >= ${e.inWidth}) {
                  continue;
                }

                float dyValue = getDy(b, yF, yR, yC, d2);
                float xValue = getX(b, xF, xR, xC, d1);
                dotProd += (xValue * dyValue);
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}},Ip=class{constructor(e){this.variableNames=["dy","W"],this.outputShape=e.inShape;let t=e.filterDepth,n=e.filterHeight,o=e.filterWidth,s=e.strideDepth,i=e.strideHeight,u=e.strideWidth,l=t-1-e.padInfo.front,a=n-1-e.padInfo.top,c=o-1-e.padInfo.left;this.userCode=`
      const ivec3 pads = ivec3(${l}, ${a}, ${c});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int d1 = coords.u;


        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyFCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        float dotProd = 0.0;
        for (int wF = 0; wF < ${t}; wF++) {
          float dyF = float(dyFCorner + wF) / ${s}.0;

          if (dyF < 0.0 || dyF >= ${e.outDepth}.0 || fract(dyF) > 0.0) {
            continue;
          }
          int idyF = int(dyF);

          int wFPerm = ${t} - 1 - wF;

          for (int wR = 0; wR < ${n}; wR++) {
            float dyR = float(dyRCorner + wR) / ${i}.0;

            if (dyR < 0.0 || dyR >= ${e.outHeight}.0 ||
              fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            int wRPerm = ${n} - 1 - wR;

            for (int wC = 0; wC < ${o}; wC++) {
              float dyC = float(dyCCorner + wC) / ${u}.0;

              if (dyC < 0.0 || dyC >= ${e.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              int wCPerm = ${o} - 1 - wC;

              for (int d2 = 0; d2 < ${e.outChannels}; d2++) {
                float xValue = getDy(batch, idyF, idyR, idyC, d2);
                float wValue = getW(wFPerm, wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function yO(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,dy:s}=e,{strides:i,pad:u,dataFormat:l,dimRoundingMode:a,filterShape:c}=n,p=C.convertConv2DDataFormat(l),m=C.computeConv2DInfo(o.shape,c,i,1,u,a,!1,p),d=new Cp(m);return t.runWebGLProgram(d,[o,s],"float32")}var M0={kernelName:hl,backendName:"webgl",kernelFunc:yO};var Sp=class{constructor(e){this.variableNames=["dy","W"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"strides",type:"vec2"}],this.outputShape=e.inShape,this.enableShapeUniforms=ve(this.outputShape.length);let t=e.filterHeight,n=e.filterWidth,o=t-1-e.padInfo.top,s=n-1-e.padInfo.left;this.userCode=`
      const ivec2 pads = ivec2(${o}, ${s});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d1 = coords[3];

        ivec2 dyCorner = ivec2(coords[1], coords[2]) - pads;
        int dyRCorner = dyCorner.x;
        int dyCCorner = dyCorner.y;

        vec4 result = vec4(0.);
        for (int wR = 0; wR < ${t}; wR++) {
          float dyR = float(dyRCorner + wR) / strides[0];
          if (dyR < 0.0 || dyR >= ${e.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);
          int wRPerm = ${t} - 1 - wR;

          for (int wC = 0; wC < ${n}; wC++) {
            int wCPerm = ${n} - 1 - wC;

            float dyC = float(dyCCorner + wC) / strides[1];
            bool idyCVal = (dyC >= 0.0) && (dyC < ${e.outWidth}.0)
              && (fract(dyC) == 0.0);
            int idyC = int(dyC);

            float dyC2 = float(dyCCorner + wC + 1) / strides[1];
            bool idyCVal2 = (dyC2 >= 0.0) && (dyC2 < ${e.outWidth}.0)
              && (fract(dyC2) == 0.0);
            int idyC2 = int(dyC2);

            if (idyCVal && idyCVal2) {
              for (int d2 = 0; d2 < ${e.outChannels}; d2 += 2) {
                vec4 wValue = getW(wRPerm, wCPerm, d1, d2);
                vec4 dySample = getDy(batch, idyR, idyC, d2);
                vec4 dySample2 = (idyC / 2 == idyC2 / 2) ?
                  dySample : getDy(batch, idyR, idyC2, d2);

                vec2 dyValue = mod(float(idyC), 2.) == 0. ?
                  dySample.xy : dySample.zw;
                result.xy += vec2(dot(dyValue, wValue.xy),
                  dot(dyValue, wValue.zw));

                dyValue = mod(float(idyC2), 2.) == 0. ?
                  dySample2.xy : dySample2.zw;
                result.zw += vec2(dot(dyValue, wValue.xy),
                  dot(dyValue, wValue.zw));
              }
            } else if (idyCVal) {
              for (int d2 = 0; d2 < ${e.outChannels}; d2 += 2) {
                vec4 wValue = getW(wRPerm, wCPerm, d1, d2);
                vec4 dySample = getDy(batch, idyR, idyC, d2);
                vec2 dyValue = mod(float(idyC), 2.) == 0. ?
                  dySample.xy : dySample.zw;
                result.xy += vec2(dot(dyValue, wValue.xy),
                  dot(dyValue, wValue.zw));
              }
            } else if (idyCVal2) {
              for (int d2 = 0; d2 < ${e.outChannels}; d2 += 2) {
                vec4 wValue = getW(wRPerm, wCPerm, d1, d2);
                vec4 dySample = getDy(batch, idyR, idyC2, d2);
                vec2 dyValue = mod(float(idyC2), 2.) == 0. ?
                  dySample.xy : dySample.zw;
                result.zw += vec2(dot(dyValue, wValue.xy),
                  dot(dyValue, wValue.zw));
              }
            }
          }
        }
        setOutput(result);
      }
    `}};function CO(r){let{inputs:e,backend:t,attrs:n}=r,{dy:o,filter:s}=e,{inputShape:i,strides:u,pad:l,dataFormat:a,dimRoundingMode:c}=n,p=C.convertConv2DDataFormat(a),m=C.computeConv2DInfo(i,s.shape,u,1,l,c,!1,p);if(k().getBool("WEBGL_PACK_CONV2DTRANSPOSE")&&p==="channelsLast"){let d=[[m.strideHeight,m.strideWidth]],f=new Sp(m);return t.runWebGLProgram(f,[o,s],"float32",d)}else{let d=new wp(m);return t.runWebGLProgram(d,[o,s],"float32")}}var O0={kernelName:Lr,backendName:"webgl",kernelFunc:CO};function wO(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,filter:s}=e,{strides:i,pad:u,dilations:l}=n,a=C.computeConv3DInfo(o.shape,s.shape,i,l,u),c=new hp(a);return t.runWebGLProgram(c,[o,s],"float32")}var B0={kernelName:po,backendName:"webgl",kernelFunc:wO};function vO(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,dy:s}=e,{strides:i,pad:u,filterShape:l}=n,a=C.computeConv3DInfo(o.shape,l,i,1,u),c=new vp(a);return t.runWebGLProgram(c,[o,s],"float32")}var L0={kernelName:mo,backendName:"webgl",kernelFunc:vO};function IO(r){let{inputs:e,backend:t,attrs:n}=r,{dy:o,filter:s}=e,{pad:i,strides:u,inputShape:l}=n,a=C.computeConv3DInfo(l,s.shape,u,1,i),c=new Ip(a);return t.runWebGLProgram(c,[o,s],"float32")}var G0={kernelName:fo,backendName:"webgl",kernelFunc:IO};var SO=Zt+`
  return cos(x);
`,_O=`
  vec4 result = cos(x);
  bvec4 isNaN = isnan(x);
  ${Pt}
  return result;
`,kO=j({opSnippet:SO,packedOpSnippet:_O}),U0={kernelName:"Cos",backendName:"webgl",kernelFunc:kO};var TO=`
  float e2x = exp(-x);
  return (e2x + 1.0 / e2x) / 2.0;
`,EO=j({opSnippet:TO}),W0={kernelName:Cn,backendName:"webgl",kernelFunc:EO};var _p=class{constructor(e,t,n,o,s){this.variableNames=["Image","Boxes","BoxInd"],this.outputShape=[];let[i,u,l,a]=e,[c]=t,[p,m]=n;this.outputShape=[c,p,m,a];let d=o==="bilinear"?1:0,[f,h]=[`${u-1}.0`,`${l-1}.0`],[g,x,y]=p>1?[`${(u-1)/(p-1)}`,"(y2-y1) * height_ratio",`y1*${f} + float(y)*(height_scale)`]:["0.0","0.0",`0.5 * (y1+y2) * ${f}`],[w,v,_]=m>1?[`${(l-1)/(m-1)}`,"(x2-x1) * width_ratio",`x1*${h} + float(x)*(width_scale)`]:["0.0","0.0",`0.5 * (x1+x2) * ${h}`];this.userCode=`
      const float height_ratio = float(${g});
      const float width_ratio = float(${w});
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int y = coords[1];
        int x = coords[2];
        int d = coords[3];

        // get box vals
        float y1 = getBoxes(b,0);
        float x1 = getBoxes(b,1);
        float y2 = getBoxes(b,2);
        float x2 = getBoxes(b,3);

        // get image in batch index
        int bInd = round(getBoxInd(b));
        if(bInd < 0 || bInd >= ${i}) {
          return;
        }

        float height_scale = ${x};
        float width_scale = ${v};

        float in_y = ${y};
        if( in_y < 0.0 || in_y > ${f} ) {
          setOutput(float(${s}));
          return;
        }
        float in_x = ${_};
        if( in_x < 0.0 || in_x > ${h} ) {
          setOutput(float(${s}));
          return;
        }

        vec2 sourceFracIndexCR = vec2(in_x,in_y);
        if(${d} == 1) {
          // Compute the four integer indices.
          ivec2 sourceFloorCR = ivec2(sourceFracIndexCR);
          ivec2 sourceCeilCR = ivec2(ceil(sourceFracIndexCR));

          float topLeft = getImage(b, sourceFloorCR.y, sourceFloorCR.x, d);
          float bottomLeft = getImage(b, sourceCeilCR.y, sourceFloorCR.x, d);
          float topRight = getImage(b, sourceFloorCR.y, sourceCeilCR.x, d);
          float bottomRight = getImage(b, sourceCeilCR.y, sourceCeilCR.x, d);

          vec2 fracCR = sourceFracIndexCR - vec2(sourceFloorCR);

          float top = topLeft + (topRight - topLeft) * fracCR.x;
          float bottom = bottomLeft + (bottomRight - bottomLeft) * fracCR.x;
          float newValue = top + (bottom - top) * fracCR.y;
          setOutput(newValue);
        } else {
          // Compute the coordinators of nearest neighbor point.
          ivec2 sourceNearestCR = ivec2(floor(
            sourceFracIndexCR + vec2(0.5,0.5)));
          float newValue = getImage(b, sourceNearestCR.y, sourceNearestCR.x, d);
          setOutput(newValue);
        }
      }
    `}};var NO=r=>{let{inputs:e,backend:t,attrs:n}=r,{image:o,boxes:s,boxInd:i}=e,{cropSize:u,method:l,extrapolationValue:a}=n,c=new _p(o.shape,s.shape,u,l,a);return t.runWebGLProgram(c,[o,s,i],"float32")},V0={kernelName:oi,backendName:"webgl",kernelFunc:NO};var as;(function(r){r.Prod="*",r.Sum="+"})(as||(as={}));var bu=class{constructor(e,t,n,o){this.op=e,this.outputShape=t,this.variableNames=["x"],this.customUniforms=[{name:"index",type:"float"}];let s=this.outputShape.length,i=this.op===as.Prod?"1.0":"0.0",u=n?i:`getX(${z0(s,"coords",this.op)})`,l=this.outputShape[this.outputShape.length-1],a="",c="";n?(a=o?`end != ${l-1}`:"end != 0",c=o?"end + 1":"end - 1"):(a=o?`end + pow2 < ${l}`:"end >= pow2",c=o?"end + pow2":"end - pow2"),this.userCode=`
      void main() {
        ${se(s)} coords = getOutputCoords();
        int end = ${H0(s,"coords",this.op)};
        float val = ${u};
        int pow2 = int(pow(2.0, index));
        if (${a}) {
          int idx = ${c};
          ${H0(s,"coords",this.op)} = idx;
          val ${this.op}= getX(${z0(s,"coords",this.op)});
        }
        setOutput(val);
      }
    `}};function z0(r,e,t){if(r===1)return`${e}`;if(r===2)return`${e}.x, ${e}.y`;if(r===3)return`${e}.x, ${e}.y, ${e}.z`;if(r===4)return`${e}.x, ${e}.y, ${e}.z, ${e}.w`;throw new Error(`Cumulative ${t} for rank ${r} is not yet supported`)}function H0(r,e,t){if(r===1)return`${e}`;if(r===2)return`${e}.y`;if(r===3)return`${e}.z`;if(r===4)return`${e}.w`;throw new Error(`Cumulative ${t} for rank ${r} is not yet supported`)}function kp(r,e,t,n,o,s){let i=e.shape.length,u=C.getAxesPermutation([n],i),l=e;u!=null&&(l=Fe({inputs:{x:e},backend:t,attrs:{perm:u}}));let a=C.getInnerMostAxes(1,i)[0];if(a!==i-1)throw new Error(`WebGL cumprod shader expects an inner-most axis=${e.shape.length-1} but got axis=${n}`);let c=l.shape[a],p=We({inputs:{x:l},backend:t});for(let m=0;m<=Math.ceil(Math.log2(c))-1;m++){let d=new bu(r,l.shape,!1,s),f=[[m]],h=p;p=t.runWebGLProgram(d,[p],p.dtype,f),t.disposeIntermediateTensorInfo(h)}if(o){let m=new bu(r,l.shape,o,s),d=p;p=t.runWebGLProgram(m,[p],p.dtype),t.disposeIntermediateTensorInfo(d)}if(u!=null){let m=C.getUndoAxesPermutation(u),d=Fe({inputs:{x:p},backend:t,attrs:{perm:m}});return t.disposeIntermediateTensorInfo(p),t.disposeIntermediateTensorInfo(l),d}return p}function AO(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{axis:s,exclusive:i,reverse:u}=n;return kp(as.Prod,o,t,s,i,u)}var q0={kernelName:ho,backendName:"webgl",kernelFunc:AO};function RO(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{axis:s,exclusive:i,reverse:u}=n;return kp(as.Sum,o,t,s,i,u)}var K0={kernelName:Gr,backendName:"webgl",kernelFunc:RO};function $O(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,weights:s}=e,{size:i,binaryOutput:u}=n;if(o.shape.length===1){let l=t.readSync(o.dataId),a=t.readSync(s.dataId),c=Lc(l,a,s.dtype,s.shape,i);return t.makeTensorInfo([i],s.dtype,c)}else if(o.shape.length===2){let l=t.bufferSync(o),a=t.bufferSync(s),c=$I(l,a,i,u);return t.makeTensorInfo(c.shape,s.dtype,c.values)}throw new Error(`Error in denseBincount: input must be at most rank 2, but got rank${o.shape.length}.`)}var X0={kernelName:gl,backendName:"webgl",kernelFunc:$O};var Tp=class{constructor(e,t,n){this.variableNames=["x"],this.outputShape=[],this.outputShape=e,this.blockSize=t,this.dataFormat=n,this.userCode=`
    void main() {
      ivec4 coords = getOutputCoords();
      int b = coords[0];
      int h = ${this.getHeightCoordString()};
      int w = ${this.getWidthCoordString()};
      int d = ${this.getDepthCoordString()};

      int in_h = h / ${t};
      int offset_h = imod(h, ${t});
      int in_w = w / ${t};
      int offset_w = imod(w, ${t});
      int offset_d = (offset_h * ${t} + offset_w) *
        ${this.getOutputDepthSize()};
      int in_d = d + offset_d;

      float result = ${this.getInputSamplingString()};
      setOutput(result);
    }
  `}getHeightCoordString(){return this.dataFormat==="NHWC"?"coords[1]":"coords[2]"}getWidthCoordString(){return this.dataFormat==="NHWC"?"coords[2]":"coords[3]"}getDepthCoordString(){return this.dataFormat==="NHWC"?"coords[3]":"coords[1]"}getOutputDepthSize(){return this.dataFormat==="NHWC"?this.outputShape[3]:this.outputShape[1]}getInputSamplingString(){return this.dataFormat==="NHWC"?"getX(b, in_h, in_w, in_d)":"getX(b, in_d, in_h, in_w)"}};function FO(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{blockSize:s,dataFormat:i}=n,u=o.shape[0],l=i==="NHWC"?o.shape[1]:o.shape[2],a=i==="NHWC"?o.shape[2]:o.shape[3],c=i==="NHWC"?o.shape[3]:o.shape[1],p=l*s,m=a*s,d=c/(s*s),f=i==="NHWC"?[u,p,m,d]:[u,d,p,m],h=new Tp(f,s,i);return t.runWebGLProgram(h,[o],o.dtype)}var j0={kernelName:si,backendName:"webgl",kernelFunc:FO};var Wa=class{constructor(e,t=!1,n=null,o=!1,s=!1){this.variableNames=["x","W"],this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=e.outShape,this.enableShapeUniforms=ve(this.outputShape.length);let i=e.filterHeight,u=e.filterWidth,l=e.outChannels/e.inChannels,a="",c="";n&&(o?a=`float activation(float a) {
          float b = getPreluActivationWeightsAtOutCoords();
          ${n}
        }`:s?a=`float activation(float a) {
          float b = getLeakyreluAlphaAtOutCoords();
          ${n}
        }`:a=`
          float activation(float x) {
            ${n}
          }
        `,c="result = activation(result);");let p=t?"result += getBiasAtOutCoords();":"";t&&this.variableNames.push("bias"),o&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${a}

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        ivec2 xRCCorner = coords.yz * strides - pads;
        int d2 = coords.w;
        int d1 = d2 / ${l};
        int q = d2 - d1 * ${l};

        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // Convolve x(?, ?, d1) with w(:, :, d1, q) to get y(yR, yC, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        // TO DO(dsmilkov): Flatten the two for loops and vec4 the operations.
        for (int wR = 0; wR < ${i}; wR++) {
          int xR = xRCorner + wR * dilations[0];

          if (xR < 0 || xR >= inDims[0]) {
            continue;
          }

          for (int wC = 0; wC < ${u}; wC++) {
            int xC = xCCorner + wC * dilations[1];

            if (xC < 0 || xC >= inDims[1]) {
              continue;
            }

            float xVal = getX(batch, xR, xC, d1);
            float wVal = getW(wR, wC, d1, q);
            dotProd += xVal * wVal;
          }
        }

        float result = dotProd;
        ${p}
        ${c}
        setOutput(result);
      }
    `}};var Va=class{constructor(e,t=!1,n=null,o=!1,s=!1){this.variableNames=["x","W"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=e.outShape,this.enableShapeUniforms=ve(this.outputShape.length);let i=e.outChannels/e.inChannels,u=e.padInfo.left,l=e.strideWidth,a=e.dilationWidth,c=e.filterHeight,p=e.filterWidth,m=p,d=`
      int xR; int xC; int xCOffset;
      vec4 wTexel; vec4 previous; vec4 final;`;for(let x=0;x<p;x++)d+=`
          vec4 xTexelC${x*2};
          int xTexelC${x*2}Ready;
          vec4 xTexelC${x*2+1};
          int xTexelC${x*2+1}Ready;
          vec4 xC${x};`;d+=`
    for (int r = 0; r < ${c}; r++) {
      `;for(let x=0;x<p;x++)d+=`
          xTexelC${x*2} = vec4(0.0);
          xTexelC${x*2}Ready = 0;
          xTexelC${x*2+1} = vec4(0.0);
          xTexelC${x*2+1}Ready = 0;
          xC${x} = vec4(0.0);`;d+=`
        xR = xRCorner + r * dilations[0];
        if (xR >=0 && xR < inDims[0]) {
      `;for(let x=0;x<(m+1)/2;x++){let y=x*2;if(d+=`
          xC = xCCorner + ${y*a};
          `,l===1){if(y<p&&(u%2===1?(d+=`
                xCOffset = xC + 1;
                if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${y}Ready == 0) {
                  xTexelC${y} = getX(batch, xR, xCOffset, d1);

                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${y}.zw = vec2(0.0);
                  }
                  xTexelC${y}Ready = 1;
                }
              `,a===1&&y>0?d+=`
                xC${y} = vec4(xTexelC${y-2}.zw, xTexelC${y}.xy);
                `:d+=`
                  xCOffset = xC + 1 - 2;

                  if (xCOffset >= 0 && xCOffset < inDims[1]) {
                    previous = getX(batch, xR, xCOffset, d1);

                    // Need to manually clear unused channels in case
                    // we're reading from recycled texture.
                    if (xCOffset + 1 >= inDims[1]) {
                      previous.zw = vec2(0.0);
                    }

                    xC${y} = vec4(previous.zw, xTexelC${y}.xy);
                  } else {
                    xC${y} = vec4(0.0, 0.0, xTexelC${y}.xy);
                  }
                  `):d+=`
                if (xC >= 0 && xC < inDims[1] && xTexelC${y}Ready == 0) {
                  xTexelC${y} = getX(batch, xR, xC, d1);
                  if (xC + 1 >= inDims[1]) {
                    xTexelC${y}.zw = vec2(0.0);
                  }
                  xTexelC${y}Ready = 1;
                }

                xC${y} = xTexelC${y};
                `,y+1<p)){let w=u%2===0?b.nearestLargerEven(a):a;a%2===0&&u%2===1||a%2!==0&&u%2!==1?(d+=`
                  xCOffset = xC + imod(pads[1], 2) + ${w};

                  if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${y+1}Ready == 0) {
                    xTexelC${y+1} = getX(batch, xR, xCOffset, d1);

                    // Need to manually clear unused channels in case
                    // we're reading from recycled texture.
                    if (xCOffset + 1 >= inDims[1]) {
                      xTexelC${y+1}.zw = vec2(0.0);
                    }
                    xTexelC${y+1}Ready = 1;
                  }
                  `,a>1?d+=`
                    xCOffset -= 2;
                    if (xCOffset >= 0 && xCOffset < inDims[1]) {
                     previous = getX(batch, xR, xCOffset, d1);
                     xC${y+1} = vec4(previous.zw, xTexelC${y+1}.xy);
                    } else {
                     xC${y+1} = vec4(0.0, 0.0, xTexelC${y+1}.xy);
                    }
                    `:d+=`
                    xC${y+1} = vec4(xTexelC${y}.zw, xTexelC${y+1}.xy);
                    `):w===1?d+=`
                    xC${y+1} = xTexelC${y};
                    `:d+=`
                    xCOffset = xC + ${w};

                    if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${y+1}Ready == 0) {
                      xTexelC${y+1} = getX(batch, xR, xCOffset, d1);
                      if (xCOffset + 1 >= inDims[1]) {
                        xTexelC${y+1}.zw = vec2(0.0);
                      }
                      xTexelC${y+1}Ready = 1;
                    }

                    xC${y+1} = xTexelC${y+1};
                    `}}else y<p&&(u%2===1?(d+=`
                xCOffset = xC + 1 - strides[1];
                if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${y}Ready == 0) {
                  xTexelC${y} = getX(batch, xR, xCOffset, d1);
                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${y}.zw = vec2(0.0);
                  }
                  xTexelC${y}Ready = 1;
                }

                if(xC + 1 >= 0 && xC + 1 < inDims[1] && xTexelC${y+1}Ready == 0) {
                  xTexelC${y+1} = getX(batch, xR, xC + 1, d1);
                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xC + 2 >= inDims[1]) {
                    xTexelC${y+1}.zw = vec2(0.0);
                  }
                  xTexelC${y+1}Ready = 1;
                }

                xC${y} = vec4(xTexelC${y}.zw, xTexelC${y+1}.zw);
              `,y+1<p&&(d+=`
                  final = vec4(0.0);
                  xCOffset = xC + 1 + strides[1];
                  if(xCOffset >= 0 && xCOffset < inDims[1]) {
                    final = getX(batch, xR, xCOffset, d1);
                  }
                  xC${y+1} = vec4(xTexelC${y+1}.xy, final.xy);
                `)):(d+=`
                if(xC >= 0 && xC < inDims[1] && xTexelC${y}Ready == 0) {
                  xTexelC${y} = getX(batch, xR, xC, d1);
                  if (xC + 1 >= inDims[1]) {
                    xTexelC${y}.zw = vec2(0.0);
                  }
                  xTexelC${y}Ready = 1;
                }

                xCOffset = xC + strides[1];
                if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${y+1}Ready == 0) {
                  xTexelC${y+1} = getX(batch, xR, xCOffset, d1);
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${y+1}.zw = vec2(0.);
                  }
                  xTexelC${y+1}Ready = 1;
                }

                xC${y} = vec4(
                  xTexelC${y}.xy, xTexelC${y+1}.xy);
              `,y+1<p&&(d+=`
                  xC${y+1} = vec4(xTexelC${y}.zw, xTexelC${y+1}.zw);
                `)));y<p&&(d+=`
            wTexel = getW(r, ${y}, d1, q);
            dotProd += xC${y} * vec4(wTexel.xz, wTexel.xz);
          `,y+1<p&&(d+=`
              wTexel = getW(r, ${y+1}, d1, q);
              dotProd += xC${y+1} * vec4(wTexel.xz, wTexel.xz);
            `))}d+=`
    }
  `,d+=`
      }
    `;let f="",h="";n&&(o?f=`vec4 activation(vec4 a) {
          vec4 b = getPreluActivationWeightsAtOutCoords();
          ${n}
        }`:s?f=`vec4 activation(vec4 a) {
          vec4 b = getLeakyreluAlphaAtOutCoords();
          ${n}
        }`:f=`vec4 activation(vec4 x) {
          ${n}
        }`,h="result = activation(result);");let g=t?"result += getBiasAtOutCoords();":"";t&&this.variableNames.push("bias"),o&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${f}

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        ivec2 xRCCorner = coords.yz * strides - pads;
        int d2 = coords.w;
        int d1 = d2 / ${i};
        int q = d2 - d1 * ${i};
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        //intialize dotProd with a small epsilon seems to reduce GPU accuracy loss.
        vec4 dotProd = vec4(0.000000000000001);

        ${d}

        vec4 result = dotProd - vec4(0.000000000000001);
        ${g}
        ${h}
        setOutput(result);
      }
    `}};function DO(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,filter:s}=e,{strides:i,pad:u,dilations:l,dimRoundingMode:a}=n,c=l;c==null&&(c=[1,1]),b.assert(C.eitherStridesOrDilationsAreOne(i,c),()=>`Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${i} and dilations '${c}'`);let p=C.computeConv2DInfo(o.shape,s.shape,i,c,u,a,!0),m;k().getBool("WEBGL_PACK_DEPTHWISECONV")&&p.strideWidth<=2&&p.outChannels/p.inChannels===1?m=new Va(p):m=new Wa(p);let d=[[p.padInfo.top,p.padInfo.left],[p.strideHeight,p.strideWidth],[p.dilationHeight,p.dilationWidth],[p.inHeight,p.inWidth]];return t.runWebGLProgram(m,[o,s],"float32",d)}var Y0={kernelName:Ur,backendName:"webgl",kernelFunc:DO};var Ep=class{constructor(e){this.variableNames=["x","dy"],this.outputShape=e.filterShape;let t=e.strideHeight,n=e.strideWidth,o=e.padInfo.top,s=e.padInfo.left,i=e.outChannels/e.inChannels;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int wR = coords.x;
        int wC = coords.y;
        int d1 = coords.z;
        int dm = coords.w;
        int d2 = d1 * ${i} + dm;

        float dotProd = 0.0;

        // TO DO: Vec4 over the batch size
        for (int b = 0; b < ${e.batchSize}; b++) {
          for (int yR = 0; yR < ${e.outHeight}; yR++) {
            int xR = wR + yR * ${t} - ${o};

            if (xR < 0 || xR >= ${e.inHeight}) {
              continue;
            }

            for (int yC = 0; yC < ${e.outWidth}; yC++) {
              int xC = wC + yC * ${n} - ${s};

              if (xC < 0 || xC >= ${e.inWidth}) {
                continue;
              }

              float dyValue = getDy(b, yR, yC, d2);
              float xValue = getX(b, xR, xC, d1);
              dotProd += (xValue * dyValue);
            }
          }
        }
        setOutput(dotProd);
      }
    `}},Np=class{constructor(e){this.variableNames=["dy","W"],this.outputShape=e.inShape;let t=e.filterHeight,n=e.filterWidth,o=e.strideHeight,s=e.strideWidth,i=t-1-e.padInfo.top,u=n-1-e.padInfo.left,l=e.outChannels/e.inChannels;this.userCode=`
      const ivec2 pads = ivec2(${i}, ${u});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d1 = coords[3];
        ivec2 dyCorner = coords.yz - pads;
        int dyRCorner = dyCorner.x;
        int dyCCorner = dyCorner.y;

        float dotProd = 0.0;

        for (int wR = 0; wR < ${t}; wR++) {
          float dyR = float(dyRCorner + wR) / ${o}.0;

          if (dyR < 0.0 || dyR >= ${e.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          int wRPerm = ${t} - 1 - wR;

          for (int wC = 0; wC < ${n}; wC++) {
            float dyC = float(dyCCorner + wC) / ${s}.0;

            if (dyC < 0.0 || dyC >= ${e.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            int wCPerm = ${n} - 1 - wC;

            // TO DO: Vec4 over the channelMul
            for (int dm = 0; dm < ${l}; dm++) {
              int d2 = d1 * ${l} + dm;
              float xValue = getDy(batch, idyR, idyC, d2);
              float wValue = getW(wRPerm, wCPerm, d1, dm);
              dotProd += xValue * wValue;
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function PO(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,dy:s}=e,{strides:i,dilations:u,pad:l,dimRoundingMode:a,filterShape:c}=n,p=C.computeConv2DInfo(o.shape,c,i,u,l,a,!0),m=new Ep(p);return t.runWebGLProgram(m,[o,s],"float32")}var Z0={kernelName:xl,backendName:"webgl",kernelFunc:PO};function MO(r){let{inputs:e,backend:t,attrs:n}=r,{dy:o,filter:s}=e,{strides:i,dilations:u,pad:l,dimRoundingMode:a,inputShape:c}=n,p=C.computeConv2DInfo(c,s.shape,i,u,l,a,!0),m=new Np(p);return t.runWebGLProgram(m,[o,s],"float32")}var Q0={kernelName:bl,backendName:"webgl",kernelFunc:MO};var Ap=class{constructor(e){this.variableNames=["X"],this.outputShape=[e,e],this.userCode=`
      void main() {
          ivec2 coords = getOutputCoords();
          float val = coords[0] == coords[1] ? getX(coords[0]) : 0.0;
          setOutput(val);
      }
    `}};function OO(r){let{inputs:e,backend:t}=r,{x:n}=e,o=[...n.shape,...n.shape],s=b.sizeFromShape(n.shape),i=L({inputs:{x:n},backend:t,attrs:{shape:[s]}}),u=new Ap(s),l=t.runWebGLProgram(u,[i],i.dtype),a=L({inputs:{x:l},backend:t,attrs:{shape:o}});return t.disposeIntermediateTensorInfo(i),t.disposeIntermediateTensorInfo(l),a}var J0={kernelName:yl,backendName:"webgl",kernelFunc:OO};var Rp=class{constructor(e){this.variableNames=["x","W"],this.outputShape=e.outShape;let{inHeight:t,inWidth:n,padInfo:o,strideHeight:s,strideWidth:i,filterHeight:u,filterWidth:l,dilationHeight:a,dilationWidth:c}=e,{top:p,left:m}=o;this.userCode=`
      const ivec2 strides = ivec2(${s}, ${i});
      const ivec2 pads = ivec2(${p}, ${m});
      const float neg_infinity = -3.4e38;

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        int d1 = coords.w;
        ivec2 outTopLeftCorner =
            coords.yz * strides - pads;
        int hBeg = outTopLeftCorner.x;
        int wBeg = outTopLeftCorner.y;

        float curVal = neg_infinity;
        for (int h = 0; h < ${u}; h++) {
          int hIn = hBeg + h * ${a};

          if (hIn >= 0 && hIn < ${t}) {
            for (int w = 0; w < ${l}; w++) {
              int wIn = wBeg + w * ${c};

              if (wIn >= 0 && wIn < ${n}) {
                float xVal = getX(batch, hIn, wIn, d1);
                float wVal = getW(h, w, d1);

                float val = xVal + wVal;
                if (val > curVal) {
                  curVal = val;
                }
              }
            }
          }
        }

        float result = curVal;
        setOutput(result);
      }
    `}};function BO(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,filter:s}=e,{strides:i,pad:u,dilations:l}=n,a=C.computeDilation2DInfo(o.shape,s.shape,i,u,"NHWC",l),c,p=new Rp(a);c=t.runWebGLProgram(p,[o,s],"float32");let m=L({inputs:{x:c},backend:t,attrs:{shape:a.outShape}});return t.disposeIntermediateTensorInfo(c),m}var e_={kernelName:go,backendName:"webgl",kernelFunc:BO};function LO(r){let{inputs:e,backend:t,attrs:n}=r,{equation:o}=n,s=e,{allDims:i,summedDims:u,idDims:l}=C.decodeEinsumEquation(o,s.length);C.checkEinsumDimSizes(i.length,l,s);let{path:a,steps:c}=C.getEinsumComputePath(u,l),p=c.length,m=null,d=i.length,f=[];for(let h=0;h<p;++h){for(let g of c[h]){let{permutationIndices:x,expandDims:y}=C.getEinsumPermutation(d,l[g]),w;C.isIdentityPermutation(x)?w=s[g]:(w=Fe({inputs:{x:s[g]},backend:t,attrs:{perm:x}}),f.push(w));let v=w.shape.slice();for(let _=0;_<y.length;++_)v.splice(y[_],0,1);b.arraysEqual(w.shape,v)||(w=L({inputs:{x:w},backend:t,attrs:{shape:v}}),f.push(w)),m===null?m=w:(m=gu({inputs:{a:w,b:m},backend:t}),f.push(m))}h<p-1&&(a[h]>=0&&(m=ns({inputs:{x:m},backend:t,attrs:{axis:a[h]-(i.length-d),keepDims:!1}}),f.push(m)),d--)}for(let h of f)h!==m&&t.disposeIntermediateTensorInfo(h);return m}var t_={kernelName:eb,backendName:"webgl",kernelFunc:LO};var GO="return (x >= 0.0) ? x : (exp(x) - 1.0);",UO=`
  vec4 result;

  result.r = (x.r >= 0.0) ? x.r : (exp(x.r) - 1.0);
  result.g = (x.g >= 0.0) ? x.g : (exp(x.g) - 1.0);
  result.b = (x.b >= 0.0) ? x.b : (exp(x.b) - 1.0);
  result.a = (x.a >= 0.0) ? x.a : (exp(x.a) - 1.0);

  return result;
`,WO=j({opSnippet:GO,packedOpSnippet:UO}),r_={kernelName:"Elu",backendName:"webgl",kernelFunc:WO};var VO="return (b >= 0.0) ? a : a * (b + 1.0);",zO=`
  vec4 bGTEZero = vec4(greaterThanEqual(b, vec4(0.)));
  return (bGTEZero * a) + ((vec4(1.0) - bGTEZero) * (a * (b + vec4(1.0))));
`,HO=r=>{let{inputs:e,backend:t}=r,{dy:n,y:o}=e,s=k().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new Dt(zO,n.shape,o.shape):new St(VO,n.shape,o.shape);return t.runWebGLProgram(s,[n,o],n.dtype)},n_={kernelName:xo,backendName:"webgl",kernelFunc:HO};var qO=`
  return vec4(equal(a, b));
`,KO="return float(a == b);",XO=Ce({opSnippet:KO,packedOpSnippet:qO,dtype:"bool",cpuKernelImpl:OI}),o_={kernelName:vn,backendName:"webgl",kernelFunc:XO};var jO=`
  // Error function is calculated approximately with elementary function.
  // See "Handbook of Mathematical Functions with Formulas,
  // Graphs, and Mathematical Tables", Abramowitz and Stegun.
  float p = ${C.ERF_P};
  float a1 = ${C.ERF_A1};
  float a2 = ${C.ERF_A2};
  float a3 = ${C.ERF_A3};
  float a4 = ${C.ERF_A4};
  float a5 = ${C.ERF_A5};

  float sign = sign(x);
  x = abs(x);
  float t = 1.0 / (1.0 + p * x);
  return sign * (1.0 - (((((a5*t + a4)*t) + a3)*t + a2)*t + a1)*t*exp(-x*x));
`,YO=j({opSnippet:jO}),s_={kernelName:"Erf",backendName:"webgl",kernelFunc:YO};var ZO=Zt+`
  return exp(x);
`,QO=`
  vec4 result = exp(x);
  bvec4 isNaN = isnan(x);
  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,dx=j({opSnippet:ZO,packedOpSnippet:QO,cpuKernelImpl:BI,dtype:"float32"}),a_={kernelName:"Exp",backendName:"webgl",kernelFunc:dx};function $p(r){let{inputs:e,attrs:t,backend:n}=r,{dim:o}=t,{input:s}=e,i=s.shape.length,u=s.shape.slice(),l=o;return o<0&&(b.assert(-(i+1)<=o,()=>`Axis must be in the interval [${-(i+1)}, ${i}]`),l=i+o+1),u.splice(l,0,1),L({inputs:{x:s},backend:n,attrs:{shape:u}})}var i_={kernelName:In,backendName:"webgl",kernelFunc:$p};var u_="return exp(x) - 1.0;",JO=j({opSnippet:u_,packedOpSnippet:u_,cpuKernelImpl:LI}),l_={kernelName:Sn,backendName:"webgl",kernelFunc:JO};var yu=class{constructor(e,t,n){this.variableNames=["real","imag"];let o=t[1];this.outputShape=t;let s=n?`2.0 * ${Math.PI}`:`-2.0 * ${Math.PI}`,i=n?`${o}.0`:"1.0",u;if(e==="real")u="return real * expR - imag * expI;";else if(e==="imag")u="return real * expI + imag * expR;";else throw new Error(`FFT component must be either "real" or "imag", got ${e}.`);this.userCode=`
      const float exponentMultiplier = ${s};

      float unaryOpComplex(float real, float expR, float imag, float expI) {
        ${u}
      }

      float mulMatDFT(int batch, int index) {
        float indexRatio = float(index) / float(${o});
        float exponentMultiplierTimesIndexRatio =
            exponentMultiplier * indexRatio;

        float result = 0.0;

        for (int i = 0; i < ${o}; i++) {
          // x = (-2|2 * PI / N) * index * i;
          float x = exponentMultiplierTimesIndexRatio * float(i);
          float expR = cos(x);
          float expI = sin(x);
          float real = getReal(batch, i);
          float imag = getImag(batch, i);

          result +=
              unaryOpComplex(real, expR, imag, expI) / ${i};
        }

        return result;
      }

      void main() {
        ivec2 coords = getOutputCoords();
        setOutput(mulMatDFT(coords[0], coords[1]));
      }
    `}};function Fp(r,e,t){let n=t.texData.get(r.dataId),o=b.sizeFromShape(r.shape),s=r.shape[r.shape.length-1],i=o/s,u=L({inputs:{x:r},backend:t,attrs:{shape:[i,s]}}),l=u.shape,a=new yu("real",l,e),c=new yu("imag",l,e),p=[{dataId:n.complexTensorInfos.real.dataId,dtype:n.complexTensorInfos.real.dtype,shape:l},{dataId:n.complexTensorInfos.imag.dataId,dtype:n.complexTensorInfos.imag.dtype,shape:l}],m=t.runWebGLProgram(a,p,"float32"),d=t.runWebGLProgram(c,p,"float32"),f=_t({inputs:{real:m,imag:d},backend:t});t.disposeIntermediateTensorInfo(m),t.disposeIntermediateTensorInfo(d);let h=L({inputs:{x:f},backend:t,attrs:{shape:r.shape}});return t.disposeIntermediateTensorInfo(u),t.disposeIntermediateTensorInfo(f),h}function tB(r){let{inputs:e,backend:t}=r,{input:n}=e;return Fp(n,!1,t)}var c_={kernelName:"FFT",backendName:"webgl",kernelFunc:tB};var Dp=class{constructor(e,t){this.outputShape=[],this.customUniforms=[{name:"value",type:"float"}],this.variableNames=["x"],this.outputShape=e,this.userCode=`
      void main() {
        // Input can be obtained from uniform value.
        setOutput(value);
      }
    `}};function cn(r){let{backend:e,attrs:t}=r,{shape:n,value:o}=t,{dtype:s}=t;if(s=s||b.inferDtype(o),s==="string"){let i=b.getArrayFromDType(s,b.sizeFromShape(n));return i.fill(o),e.makeTensorInfo(n,s,i)}else{let i=new Dp(n,o),u=[[o]];return e.runWebGLProgram(i,[],s,u)}}var p_={kernelName:$s,backendName:"webgl",kernelFunc:cn};var Pp=class{constructor(e){this.variableNames=["Image"],this.outputShape=[];let t=e[2];this.outputShape=e,this.userCode=`
        void main() {
          ivec4 coords = getOutputCoords();
          int x = coords[2];

          int coordX = ${t} - x - 1;
          float outputValue;
          if(coordX >= 0 && coordX < ${t}) {
            outputValue = getImage(coords[0], coords[1], coordX, coords[3]);
          } else {
            outputValue = getImage(coords[0], coords[1], coords[2], coords[3]);
          }
          setOutput(outputValue);
        }
    `}};var m_={kernelName:ui,backendName:"webgl",kernelFunc:({inputs:r,backend:e})=>{let{image:t}=r,n=e,o=new Pp(t.shape);return n.runWebGLProgram(o,[t],t.dtype)}};var d_="return floor(x);",rB=j({opSnippet:d_,packedOpSnippet:d_,cpuKernelImpl:GI}),f_={kernelName:pr,backendName:"webgl",kernelFunc:rB};var nB=`
  float s = sign(a) * sign(b);
  int ia = round(a);
  int ib = round(b);
  if (ib != 0) {
    // Windows (D3D) wants guaranteed non-zero int division at compile-time.
    return float(idiv(ia, ib, s));
  } else {
    return NAN;
  }
`,oB=`
  ivec4 ia = round(a);
  ivec4 ib = round(b);
  bvec4 cond = notEqual(ib, ivec4(0));
  ivec4 result = ivec4(0);
  vec4 s = sign(a) * sign(b);

  // Windows (D3D) wants guaranteed non-zero int division at compile-time.
  if (cond[0]) {
    result[0] = idiv(ia[0], ib[0], s[0]);
  }
  if (cond[1]) {
    result[1] = idiv(ia[1], ib[1], s[1]);
  }
  if (cond[2]) {
    result[2] = idiv(ia[2], ib[2], s[2]);
  }
  if (cond[3]) {
    result[3] = idiv(ia[3], ib[3], s[3]);
  }
  return vec4(result);
`,sB=Ce({opSnippet:nB,packedOpSnippet:oB,dtype:"int32"}),h_={kernelName:mr,backendName:"webgl",kernelFunc:sB};var Mp=class{constructor(e){this.variableNames=["A"];let t=Pe(),[n,o]=e;this.outputShape=e,this.userCode=`
      void main() {
        ivec3 coords = getOutputCoords();
        int texR = coords[0];
        int texC = coords[1];
        int depth = coords[2];
        vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${o}.0, ${n}.0);

        vec4 values = ${t.texture2D}(A, uv);
        float value;
        if (depth == 0) {
          value = values.r;
        } else if (depth == 1) {
          value = values.g;
        } else if (depth == 2) {
          value = values.b;
        } else if (depth == 3) {
          value = values.a;
        }

        setOutput(floor(value * 255.0 + 0.5));
      }
    `}};var Op=class{constructor(e){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0;let t=Pe(),[n,o]=e;this.outputShape=e,this.userCode=`
      void main() {
        ivec3 coords = getOutputCoords();
        int texR = coords[0];
        int texC = coords[1];
        int depth = coords[2];

        vec4 result = vec4(0.);

        for(int row=0; row<=1; row++) {
          for(int col=0; col<=1; col++) {
            texC = coords[1] + row;
            depth = coords[2] + col;

            vec2 uv = (vec2(texC, texR) + halfCR) /
                       vec2(${o}.0, ${n}.0);
            vec4 values = ${t.texture2D}(A, uv);
            float value;
            if (depth == 0) {
              value = values.r;
            } else if (depth == 1) {
              value = values.g;
            } else if (depth == 2) {
              value = values.b;
            } else if (depth == 3) {
              value = values.a;
            }

            result[row * 2 + col] = floor(value * 255.0 + 0.5);
          }
        }

        ${t.output} = result;
      }
    `}};var g_={kernelName:ib,backendName:"webgl",kernelFunc:aB},za,fx=k().getBool("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU");function aB(r){let{inputs:e,backend:t,attrs:n}=r,{pixels:o}=e,{numChannels:s}=n,i=typeof HTMLVideoElement<"u"&&o instanceof HTMLVideoElement,u=typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement,[l,a]=i?[o.videoWidth,o.videoHeight]:[o.width,o.height],c=[a,l],p=[a,l,s];if(u||i){let h=k().getBool("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU");(za==null||h!==fx)&&(fx=h,za=document.createElement("canvas").getContext("2d",{willReadFrequently:fx})),za.canvas.width=l,za.canvas.height=a,za.drawImage(o,0,0,l,a),o=za.canvas}let m=t.makeTensorInfo(c,"int32");t.texData.get(m.dataId).usage=at.PIXELS,t.gpgpu.uploadPixelDataToTexture(t.getTexture(m.dataId),o);let d=k().getBool("WEBGL_PACK")?new Op(p):new Mp(p),f=t.runWebGLProgram(d,[m],"int32");return t.disposeData(m.dataId),f}function iB(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,filter:s,bias:i,preluActivationWeights:u}=e,{strides:l,pad:a,dataFormat:c,dilations:p,dimRoundingMode:m,activation:d,leakyreluAlpha:f}=n,h=C.convertConv2DDataFormat(c),g=C.computeConv2DInfo(o.shape,s.shape,l,p,a,m,!1,h),x,y=[],w=i!=null,v=u!=null,_=d==="leakyrelu",A=()=>{let P=[o,s],M=(B,U)=>{if(U==="NCHW"&&B.shape.length===1&&B.shape[0]!==1){let z=L({inputs:{x:B},backend:t,attrs:{shape:[B.shape[0],1,1]}});return y.push(z),z}return B};if(w&&P.push(M(i,c)),v&&P.push(M(u,c)),_){let B=t.makeTensorInfo([],"float32",b.createScalarValue(f,"float32"));P.push(B),y.push(B)}return P};if(g.filterHeight===1&&g.filterWidth===1&&g.dilationHeight===1&&g.dilationWidth===1&&g.strideHeight===1&&g.strideWidth===1&&(g.padInfo.type==="SAME"||g.padInfo.type==="VALID"))x=bp({x:o,filter:s,convInfo:g,backend:t,bias:i,activation:d,preluActivationWeights:u,leakyreluAlpha:f});else if(g.strideWidth<=2&&h==="channelsLast"&&k().getBool("WEBGL_EXP_CONV")){let P=d?un(d,!0):null,M=new Ua(g,w,P,v,_),B=[[g.padInfo.top,g.padInfo.left],[g.strideHeight,g.strideWidth],[g.dilationHeight,g.dilationWidth],[g.inHeight,g.inWidth]],U=A();x=t.runWebGLProgram(M,U,"float32",B)}else if(k().getBool("WEBGL_CONV_IM2COL"))x=yp({x:o,filter:s,convInfo:g,backend:t,bias:i,activation:d,preluActivationWeights:u,leakyreluAlpha:f});else{let P=d?un(d,!1):null,M=new Ga(g,w,P,v,_),B=A();x=t.runWebGLProgram(M,B,"float32")}let F=L({inputs:{x},backend:t,attrs:{shape:g.outShape}});return y.push(x),y.forEach(P=>t.disposeIntermediateTensorInfo(P)),F}var x_={kernelName:Vn,backendName:"webgl",kernelFunc:iB};function uB(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,filter:s,bias:i,preluActivationWeights:u}=e,{strides:l,pad:a,dilations:c,dimRoundingMode:p,activation:m,leakyreluAlpha:d}=n,f=[],h=c;h==null&&(h=[1,1]),b.assert(C.eitherStridesOrDilationsAreOne(l,h),()=>`Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${l} and dilations '${h}'`);let g=C.computeConv2DInfo(o.shape,s.shape,l,h,a,p,!0),x=k().getBool("WEBGL_PACK_DEPTHWISECONV")&&g.strideWidth<=2&&g.outChannels/g.inChannels===1,y=m?un(m,x):null,w=[o,s],v=i!=null,_=u!=null,A=m==="leakyrelu";if(v&&w.push(i),_&&w.push(u),A){let B=t.makeTensorInfo([],"float32",b.createScalarValue(d,"float32"));w.push(B),f.push(B)}let F;x?F=new Va(g,v,y,_,A):F=new Wa(g,v,y,_,A);let P=[[g.padInfo.top,g.padInfo.left],[g.strideHeight,g.strideWidth],[g.dilationHeight,g.dilationWidth],[g.inHeight,g.inWidth]],M=t.runWebGLProgram(F,w,"float32",P);return f.forEach(B=>t.disposeIntermediateTensorInfo(B)),M}var b_={kernelName:zn,backendName:"webgl",kernelFunc:uB};var Bp=class{constructor(e,t,n,o){this.sliceDim=e,this.strides=t,this.paramsShape=o,this.variableNames=["x","indices"],this.outputShape=n;let s=se(n.length),i=`
    int index;`;for(let u=0;u<this.sliceDim;u++)i+=`
          index = round(getIndices(coords[0], ${u}));
          out_of_bounds = out_of_bounds || index < 0;
          out_of_bounds = out_of_bounds || index >= ${this.paramsShape[u]};
          flattenIndex += index * ${this.strides[u]};`;this.userCode=`
         void main() {
          ${s} coords = getOutputCoords();
          int flattenIndex = 0;
          bool out_of_bounds = false;

          ${i}

          setOutput(out_of_bounds ? 0.0 : getX(flattenIndex, coords[1]));
        }
      `}};function lB(r){let{inputs:e,backend:t}=r,{params:n,indices:o}=e,s=o.shape,i=s[s.length-1],u=b.sizeFromShape(n.shape),[l,a,c,p]=C.prepareAndValidate(n,o),m=L({inputs:{x:o},backend:t,attrs:{shape:[a,i]}}),d=L({inputs:{x:n},backend:t,attrs:{shape:[b.sizeFromShape(n.shape)/c,c]}});if(t.shouldExecuteOnCPU([n,o])||n.dtype==="string"){let x=t.readSync(o.dataId),y=t.bufferSync(n),w=UI(x,y,n.dtype,a,i,c,p,n.shape,u);return t.makeTensorInfo(l,n.dtype,w.values)}let f=new Bp(i,p,[a,c],n.shape),h=t.runWebGLProgram(f,[d,m],d.dtype),g=L({inputs:{x:h},backend:t,attrs:{shape:l}});return t.disposeIntermediateTensorInfo(m),t.disposeIntermediateTensorInfo(d),t.disposeIntermediateTensorInfo(h),g}var y_={kernelName:li,backendName:"webgl",kernelFunc:lB};var Lp=class{constructor(e,t){this.variableNames=["A","indices"],this.outputShape=t,this.rank=t.length;let n=se(this.rank),o=cB(e,2);this.userCode=`
      void main() {
        ${n} resRC = getOutputCoords();
        int index = int(getIndices(resRC.x, resRC.z));
        float inBounds = (index >= 0) && (index < ${e[2]}) ? 1.0 : 0.0;
        setOutput(inBounds * getA(${o}));
      }
    `}};function cB(r,e){let t=["resRC.x","resRC.y","resRC.z","resRC.w"],n=[];for(let o=0;o<r.length;o++)o===2?n.push("index"):n.push(`${t[o]}`);return n.join()}function hx(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,indices:s}=e,{axis:i,batchDims:u}=n,l=b.parseAxisParam(i,o.shape)[0];if(k().get("DEBUG")){let y=t.readSync(s.dataId),w=o.shape[l];for(let v=0;v<y.length;++v){let _=y[v];b.assert(_<=w-1&&_>=0,()=>`GatherV2: the index value ${_} is not in [0, ${w-1}]`)}}let a=C.segment_util.collectGatherOpShapeInfo(o,s,l,u),c=b.sizeFromShape(s.shape),p=[],m=L({inputs:{x:o},backend:t,attrs:{shape:[a.batchSize,a.outerSize,a.dimSize,a.sliceSize]}}),d=L({inputs:{x:s},backend:t,attrs:{shape:[a.batchSize,c/a.batchSize]}});p.push(m),p.push(d);let f=[a.batchSize,a.outerSize,c/a.batchSize,a.sliceSize];if(t.shouldExecuteOnCPU([o,s])||o.dtype==="string"){let y=t.bufferSync(d),w=t.bufferSync(m),v=WI(w,y,f);return p.forEach(_=>t.disposeIntermediateTensorInfo(_)),t.makeTensorInfo(a.outputShape,v.dtype,v.values)}let h=new Lp(m.shape,f),g=t.runWebGLProgram(h,[m,d],m.dtype);p.push(g);let x=L({inputs:{x:g},backend:t,attrs:{shape:a.outputShape}});return p.forEach(y=>t.disposeIntermediateTensorInfo(y)),x}var C_={kernelName:_n,backendName:"webgl",kernelFunc:hx};var pB="return float(a > b);",mB=`
  return vec4(greaterThan(a, b));
`,dB=Ce({opSnippet:pB,packedOpSnippet:mB,cpuKernelImpl:VI,dtype:"bool"}),w_={kernelName:kn,backendName:"webgl",kernelFunc:dB};var fB="return float(a >= b);",hB=`
  return vec4(greaterThanEqual(a, b));
`,gB=Ce({opSnippet:fB,packedOpSnippet:hB,dtype:"bool",cpuKernelImpl:zI}),v_={kernelName:dr,backendName:"webgl",kernelFunc:gB};function xB(r){let{inputs:e,backend:t}=r,{input:n}=e;return Fp(n,!0,t)}var I_={kernelName:tb,backendName:"webgl",kernelFunc:xB};var bB="return float(!isnan(x) && !isinf(x));",yB=j({opSnippet:bB,dtype:"bool"}),S_={kernelName:Fs,backendName:"webgl",kernelFunc:yB};var CB="return float(isinf(x));",wB=j({opSnippet:CB,dtype:"bool"}),__={kernelName:Ds,backendName:"webgl",kernelFunc:wB};var vB="return float(isnan(x));",IB=j({opSnippet:vB,dtype:"bool"}),k_={kernelName:Ps,backendName:"webgl",kernelFunc:IB};var SB="return float(a < b);",_B=`
  return vec4(lessThan(a, b));
`,kB=Ce({opSnippet:SB,packedOpSnippet:_B,cpuKernelImpl:HI,dtype:"bool"}),T_={kernelName:Tn,backendName:"webgl",kernelFunc:kB};var TB="return float(a <= b);",EB=`
  return vec4(lessThanEqual(a, b));
`,NB=Ce({opSnippet:TB,packedOpSnippet:EB,cpuKernelImpl:qI,dtype:"bool"}),E_={kernelName:En,backendName:"webgl",kernelFunc:NB};function AB(r){let{backend:e,attrs:t}=r,{start:n,stop:o,num:s}=t,i=KI(n,o,s);return e.makeTensorInfo([i.length],"float32",i)}var N_={kernelName:ci,backendName:"webgl",kernelFunc:AB};var RB=Zt+`
  return x < 0.0 ? 0./0. : log(x);
`,$B=`
  vec4 result = log(x);
  bvec4 isNaN = isnan(x);
  result.r = isNaN.r ? x.r : (x.r < 0.0 ? 0./0. : result.r);
  result.g = isNaN.g ? x.g : (x.g < 0.0 ? 0./0. : result.g);
  result.b = isNaN.b ? x.b : (x.b < 0.0 ? 0./0. : result.b);
  result.a = isNaN.a ? x.a : (x.a < 0.0 ? 0./0. : result.a);
  return result;
`,FB=j({opSnippet:RB,packedOpSnippet:$B,cpuKernelImpl:XI}),A_={kernelName:"Log",backendName:"webgl",kernelFunc:FB};var DB=Zt+`
  return log(1.0 + x);
`,PB=j({opSnippet:DB}),R_={kernelName:Ms,backendName:"webgl",kernelFunc:PB};var MB="return float(a >= 1.0 && b >= 1.0);",OB=`
  return vec4(
    vec4(greaterThanEqual(a, vec4(1.0))) *
    vec4(greaterThanEqual(b, vec4(1.0))));
`,BB=Ce({opSnippet:MB,packedOpSnippet:OB,dtype:"bool"}),$_={kernelName:Os,backendName:"webgl",kernelFunc:BB};var LB="return float(!(x >= 1.0));",GB=j({opSnippet:LB}),F_={kernelName:Bs,backendName:"webgl",kernelFunc:GB};var UB="return float(a >= 1.0 || b >= 1.0);",WB=`
  return min(
    vec4(greaterThanEqual(a, vec4(1.0))) +
    vec4(greaterThanEqual(b, vec4(1.0))),
    vec4(1.0));
`,VB=Ce({opSnippet:UB,packedOpSnippet:WB,dtype:"bool"}),D_={kernelName:wl,backendName:"webgl",kernelFunc:VB};var Gp=class{constructor(e,t,n,o,s){this.variableNames=["x"],this.outputShape=[];let i=t,u=e[3]-1;this.outputShape=e;let l,a=`float(${n}) + float(${o}) * sum`;s===.5?l=`inversesqrt(${a})`:s===1?l=`1.0/(${a})`:l=`exp(log(${a}) * float(-${s}));`,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int r = coords[1];
        int c = coords[2];
        int d = coords[3];
        float x = getX(b, r, c, d);
        float sum = 0.0;
        for (int j = -${i}; j <= ${i}; j++) {
          int idx = d + j;
          if (idx >= 0 && idx <=  ${u}) {
            float z = getX(b, r, c, idx);
            sum += z * z;
          }
        }
        float val = x * ${l};
        setOutput(val);
      }
    `}};var Up=class{constructor(e,t,n,o,s){this.variableNames=["x"],this.outputShape=[],this.packedInputs=!0,this.packedOutput=!0;let i=t,u=e[3]-1;this.outputShape=e;let l,a=`float(${n}) + float(${o}) * sum`;s===.5?l=`inversesqrt(${a})`:s===1?l=`1.0/(${a})`:l=`exp(log(${a}) * float(-${s}));`,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords.x;
        int r = coords.y;
        int c = coords.z;
        int d = coords.w;

        bool hasNextCol = d < ${this.outputShape[3]};
        bool hasNextRow = c < ${this.outputShape[2]};

        vec4 sum = vec4(0.);
        vec4 xFragAtOutputCoords = getX(b, r, c, d);

        vec4 xAtOutputCoords = vec4(
          getChannel(xFragAtOutputCoords, vec2(c, d)),
          hasNextCol ?
            getChannel(xFragAtOutputCoords, vec2(c, d + 1)) : 0.0,
          hasNextRow ?
            getChannel(xFragAtOutputCoords , vec2(c + 1, d)) : 0.0,
          (hasNextRow && hasNextCol) ?
            getChannel(xFragAtOutputCoords, vec2(c + 1, d + 1)) : 0.0
        );

        int firstChannel = d - ${i};
        vec2 cache = vec2(0.);
        if(firstChannel >= 0){
          vec4 firstChannelFrag = getX(b, r, c, firstChannel);
          cache.x = getChannel(firstChannelFrag, vec2(c, firstChannel));
            if(hasNextRow){
              cache.y = getChannel(firstChannelFrag, vec2(c + 1, firstChannel));
            }
        }

        ivec2 depth = ivec2(d, d + 1);
        for (int j = - ${i}; j <= ${i}; j++) {
          ivec2 idx = depth + j;
          bvec2 aboveLowerBound = greaterThanEqual(idx, ivec2(0));
          bvec2 belowUpperBound = lessThanEqual(idx, ivec2(${u}));

          bool depthInRange = aboveLowerBound.x && belowUpperBound.x;
          bool depthPlusOneInRange = aboveLowerBound.y && belowUpperBound.y;

          if(depthInRange || depthPlusOneInRange){
            vec4 z = vec4(0.);
            vec4 xFragAtCurrentDepth;
            z.xz = cache.xy;
            if(depthPlusOneInRange && hasNextCol){
              xFragAtCurrentDepth = idx.y != d ?
                getX(b, r, c, idx.y) : xFragAtOutputCoords;
              z.y = getChannel(xFragAtCurrentDepth, vec2(c, idx.y));
              if(hasNextRow){
                z.w = getChannel(xFragAtCurrentDepth, vec2(c + 1, idx.y));
              }
            }
            cache.xy = z.yw;
            sum += z * z;
          }
        }
        vec4 result = xAtOutputCoords * ${l};
        setOutput(result);
      }
    `}};var zB=r=>{let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{depthRadius:s,bias:i,alpha:u,beta:l}=n,a=k().getBool("WEBGL_PACK_NORMALIZATION")?new Up(o.shape,s,i,u,l):new Gp(o.shape,s,i,u,l);return t.runWebGLProgram(a,[o],o.dtype)},P_={kernelName:"LRN",backendName:"webgl",kernelFunc:zB};var Wp=class{constructor(e,t,n,o,s){this.variableNames=["inputImage","outputImage","dy"],this.outputShape=[],this.outputShape=e,this.depth=e[3],this.depthRadius=t,this.bias=n,this.alpha=o,this.beta=s,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int r = coords[1];
        int c = coords[2];

        float result = 0.0;
        for (int d = 0; d < ${this.depth}; ++d) {
          int depthBegin = int(max(0.0, float(d - ${t})));
          int depthEnd = int(min(float(${this.depth}),
              float(d + ${t} + 1)));

          const int MIN_DEPTH_BEGIN = 0;
          const int MAX_DEPTH_END = ${this.depth};

          float norm = 0.0;
          for (int k = MIN_DEPTH_BEGIN; k < MAX_DEPTH_END; ++k) {
            if (k < depthBegin){
              continue;
            }
            else if (k >= depthBegin && k < depthEnd) {
              norm += getInputImage(b, r, c, k) * getInputImage(b, r, c, k);
            }
            else {
              break;
            }
          }

          norm = float(${o}) * norm + float(${n});

          for(int k = MIN_DEPTH_BEGIN; k < MAX_DEPTH_END; ++k){
            if (k < depthBegin){
              continue;
            }
            else if (k >= depthBegin && k < depthEnd){
              float dyi = -2.0 * float(${o})
                * float(${s})
                * getInputImage(b, r, c, k) * getOutputImage(b, r, c, d)
                / norm;
              if (k == d) {
                dyi += pow(norm, -1.0 * ${s});
              }
              if (k == coords[3]) {
                dyi *= getDy(b, r, c, d);
                result += dyi;
              }
            }
            else {
              break;
            }
          }
      }
      setOutput(result);
      }
    `}};var HB=r=>{let{inputs:e,backend:t,attrs:n}=r,{x:o,y:s,dy:i}=e,{depthRadius:u,bias:l,alpha:a,beta:c}=n,p=new Wp(o.shape,u,l,a,c);return t.runWebGLProgram(p,[o,s,i],o.dtype)},M_={kernelName:yo,backendName:"webgl",kernelFunc:HB};function O_(r,e,t,n){let o=b.sizeFromShape(e),i=b.sizeFromShape(r.shape)/o,u=L({inputs:{x:r},attrs:{shape:[i,o]},backend:n}),l=Mt(u,r.dtype,"max",n),a=L({inputs:{x:l},attrs:{shape:t},backend:n});return n.disposeIntermediateTensorInfo(u),n.disposeIntermediateTensorInfo(l),a}function gx(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{reductionIndices:s,keepDims:i}=n,u=o.shape.length,l=b.parseAxisParam(s,o.shape),a=l,c=C.getAxesPermutation(a,u),p=c!=null,m=t.shouldExecuteOnCPU([o]),d=o;if(p){if(m){let w=t.texData.get(d.dataId).values,v=new Array(u);for(let F=0;F<v.length;F++)v[F]=o.shape[c[F]];let _=rs(w,o.shape,o.dtype,c,v);d=t.makeTensorInfo(v,o.dtype);let A=t.texData.get(d.dataId);A.values=_}else d=to(o,c,t);a=C.getInnerMostAxes(a.length,u)}C.assertAxesAreInnerMostDims("max",a,u);let[f,h]=C.computeOutAndReduceShapes(d.shape,a),g=f;i&&(g=C.expandShapeToKeepDim(f,l));let x;if(m){let w=t.texData.get(d.dataId).values,v=jI(w,b.sizeFromShape(h),g,o.dtype);x=t.makeTensorInfo(g,o.dtype);let _=t.texData.get(x.dataId);_.values=v}else x=O_(d,h,g,t);return p&&t.disposeIntermediateTensorInfo(d),x}var B_={kernelName:"Max",backendName:"webgl",kernelFunc:gx};var qB=Oa+`
  return max(a, b);
`,KB=`
  vec4 result = vec4(max(a, b));
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+Pt+`
  return result;
`,XB=Ce({opSnippet:qB,packedOpSnippet:KB,cpuKernelImpl:YI}),L_={kernelName:fr,backendName:"webgl",kernelFunc:XB};function jB(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e;Ar(o,"maxPool");let{filterSize:s,strides:i,pad:u,dimRoundingMode:l}=n,a=1;b.assert(C.eitherStridesOrDilationsAreOne(i,a),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${i} and dilations '${a}'`);let c=C.computePool2DInfo(o.shape,s,i,a,u,l);if(c.filterWidth===1&&c.filterHeight===1&&b.arraysEqual(c.inShape,c.outShape))return We({inputs:{x:o},backend:t});let p=new lr(c,"max",!1);return t.runWebGLProgram(p,[o],o.dtype)}var G_={kernelName:Vr,backendName:"webgl",kernelFunc:jB};function YB(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{filterSize:s,strides:i,pad:u,dataFormat:l,dimRoundingMode:a}=n,c=[1,1,1],p=C.computePool3DInfo(o.shape,s,i,c,u,a,l),m=new ro(p,"max",!1);return t.runWebGLProgram(m,[o],o.dtype)}var U_={kernelName:Gs,backendName:"webgl",kernelFunc:YB};var Vp=class{constructor(e){this.variableNames=["dy","maxPos"],this.outputShape=e.inShape;let t=e.strideHeight,n=e.strideWidth,o=e.dilationHeight,s=e.effectiveFilterHeight,i=e.effectiveFilterWidth,u=s-1-e.padInfo.top,l=i-1-e.padInfo.left,a=s*i-1;this.userCode=`
      const ivec2 pads = ivec2(${u}, ${l});

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];

        ivec2 dyRCCorner = coords.yz - pads;
        int dyRCorner = dyRCCorner.x;
        int dyCCorner = dyRCCorner.y;

        // Convolve dy(?, ?, d) with pos mask(:, :, d) to get dx(xR, xC, d).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${s};
          wR += ${o}) {
          float dyR = float(dyRCorner + wR) / ${t}.0;

          if (dyR < 0.0 || dyR >= ${e.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          for (int wC = 0; wC < ${i}; wC++) {
            float dyC = float(dyCCorner + wC) / ${n}.0;

            if (dyC < 0.0 || dyC >= ${e.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            float dyValue = getDy(b, idyR, idyC, d);
            int maxPosValue = ${a} - int(getMaxPos(b, idyR, idyC, d));

            // Get the current value, check it against the value from the
            // position matrix.
            int curPosValue = wR * ${i} + wC;
            float mask = float(maxPosValue == curPosValue ? 1.0 : 0.0);

            dotProd += dyValue * mask;
          }
        }
        setOutput(dotProd);
      }
    `}},zp=class{constructor(e){this.variableNames=["dy","maxPos"],this.outputShape=e.inShape;let t=e.strideDepth,n=e.strideHeight,o=e.strideWidth,s=e.dilationDepth,i=e.dilationHeight,u=e.dilationWidth,l=e.effectiveFilterDepth,a=e.effectiveFilterHeight,c=e.effectiveFilterWidth,p=l-1-e.padInfo.front,m=a-1-e.padInfo.top,d=c-1-e.padInfo.left,f=l*a*c-1;this.userCode=`
      const ivec3 pads = ivec3(${p}, ${m}, ${d});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyDCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        // Convolve dy(?, ?, ?, ch) with pos mask(:, :, :, d) to get
        // dx(xD, xR, xC, ch).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int wD = 0; wD < ${l};
           wD += ${s}) {
          float dyD = float(dyDCorner + wD) / ${t}.0;

          if (dyD < 0.0 || dyD >= ${e.outDepth}.0 || fract(dyD) > 0.0) {
            continue;
          }
          int idyD = int(dyD);

          for (int wR = 0; wR < ${a};
              wR += ${i}) {
            float dyR = float(dyRCorner + wR) / ${n}.0;

            if (dyR < 0.0 || dyR >= ${e.outHeight}.0 ||
                fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            for (int wC = 0; wC < ${c};
                wC += ${u}) {
              float dyC = float(dyCCorner + wC) / ${o}.0;

              if (dyC < 0.0 || dyC >= ${e.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              float dyValue = getDy(batch, idyD, idyR, idyC, ch);
              int maxPosValue = ${f} -
                  int(getMaxPos(batch, idyD, idyR, idyC, ch));

              // Get the current value, check it against the value from the
              // position matrix.
              int curPosValue =
                  wD * ${a} * ${c} +
                  wR * ${c} + wC;
              float mask = float(maxPosValue == curPosValue ? 1.0 : 0.0);

              dotProd += dyValue * mask;
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function ZB(r){let{inputs:e,backend:t,attrs:n}=r,{dy:o,input:s}=e,i=s,{filterSize:u,strides:l,pad:a,dimRoundingMode:c}=n,p=[1,1,1],m=C.computePool3DInfo(i.shape,u,l,p,a,c),d=new ro(m,"max",!0),f=t.runWebGLProgram(d,[i],i.dtype),h=new zp(m),g=t.runWebGLProgram(h,[o,f],i.dtype);return t.disposeIntermediateTensorInfo(f),g}var W_={kernelName:Us,backendName:"webgl",kernelFunc:ZB};function QB(r){let{inputs:e,backend:t,attrs:n}=r,{dy:o,input:s,output:i}=e,u=s;Ar([s,i],"maxPoolGrad");let{filterSize:l,strides:a,pad:c,dimRoundingMode:p}=n,m=C.computePool2DInfo(u.shape,l,a,1,c,p),d=!0,f=new lr(m,"max",d),h=t.runWebGLProgram(f,[u],u.dtype),g=new Vp(m),x=t.runWebGLProgram(g,[o,h],u.dtype);return t.disposeIntermediateTensorInfo(h),x}var V_={kernelName:Ls,backendName:"webgl",kernelFunc:QB};function z_(r,e,t,n){let o=new lr(t,"max",!1),s=n.runWebGLProgram(o,[r],"float32");o=new lr(t,"max",!0,!0,e);let i=n.runWebGLProgram(o,[r],"float32");return[s,i]}var H_={kernelName:vl,backendName:"webgl",kernelFunc:({inputs:r,attrs:e,backend:t})=>{let{x:n}=r,{filterSize:o,strides:s,pad:i,includeBatchInIndex:u}=e,l=t;b.assert(n.shape.length===4,()=>`Error in maxPool: input must be rank 4 but got rank ${n.shape.length}.`);let a=[1,1];b.assert(C.eitherStridesOrDilationsAreOne(s,a),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${s} and dilations '${a}'`);let c=C.computePool2DInfo(n.shape,o,s,a,i),[p,m]=z_(n,u,c,l);return[p,m]}};function q_(r,e,t,n){let o=b.sizeFromShape(e),i=b.sizeFromShape(r.shape)/o,u=L({inputs:{x:r},attrs:{shape:[i,o]},backend:n}),l=Mt(u,"float32","mean",n),a=L({inputs:{x:l},attrs:{shape:t},backend:n});return n.disposeIntermediateTensorInfo(u),n.disposeIntermediateTensorInfo(l),a}var K_={kernelName:zr,backendName:"webgl",kernelFunc:({inputs:r,attrs:e,backend:t})=>{let{x:n}=r,{keepDims:o,axis:s}=e,i=t,u=n.shape.length,l=b.parseAxisParam(s,n.shape),a=l,c=C.getAxesPermutation(a,u),p=c!=null,m=i.shouldExecuteOnCPU([n]),d=[],f=n;if(p){if(m){let v=i.texData.get(f.dataId).values,_=new Array(u);for(let P=0;P<_.length;P++)_[P]=n.shape[c[P]];let A=rs(v,n.shape,n.dtype,c,_);f=i.makeTensorInfo(_,n.dtype);let F=i.texData.get(f.dataId);F.values=A}else f=to(n,c,i);d.push(f),a=C.getInnerMostAxes(a.length,u)}C.assertAxesAreInnerMostDims("sum",a,u);let[h,g]=C.computeOutAndReduceShapes(f.shape,a),x=h;o&&(x=C.expandShapeToKeepDim(h,l));let y=q_(f,g,x,i);for(let w of d)i.disposeIntermediateTensorInfo(w);return y}};function JB(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{axis:s,keepDims:i}=n,u=o.shape.length,l=b.parseAxisParam(s,o.shape),a=l,c=C.getAxesPermutation(a,u),p=o;c!=null&&(p=Fe({inputs:{x:o},backend:t,attrs:{perm:c}}),a=C.getInnerMostAxes(a.length,o.shape.length)),C.assertAxesAreInnerMostDims("min",a,u);let[m,d]=C.computeOutAndReduceShapes(p.shape,a),f=b.sizeFromShape(d),h=L({inputs:{x:p},backend:t,attrs:{shape:[-1,f]}}),g=Mt(h,h.dtype,"min",t),x;if(i){let y=C.expandShapeToKeepDim(m,l);x=L({inputs:{x:g},backend:t,attrs:{shape:y}})}else x=L({inputs:{x:g},backend:t,attrs:{shape:m}});return t.disposeIntermediateTensorInfo(h),t.disposeIntermediateTensorInfo(g),c!=null&&t.disposeIntermediateTensorInfo(p),x}var X_={kernelName:"Min",backendName:"webgl",kernelFunc:JB};var eL=Oa+`
  return min(a, b);
`,tL=`
  vec4 result = vec4(min(a, b));
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+Pt+`
  return result;
`,rL=Ce({opSnippet:eL,packedOpSnippet:tL,cpuKernelImpl:ZI}),j_={kernelName:Nn,backendName:"webgl",kernelFunc:rL};var Hp=class{constructor(e,t,n){this.variableNames=["x"],this.outputShape=t.map((c,p)=>c[0]+e[p]+c[1]);let o=e.length,s=se(o),i=t.map(c=>c[0]).join(","),u=t.map((c,p)=>c[0]+e[p]).join(","),l=["coords[0]","coords[1]","coords[2]","coords[3]"].slice(0,o),a=n==="reflect"?0:1;if(o===1){this.userCode=`
        int start = ${i};
        int end = ${u};

        void main() {
          int outC = getOutputCoords();
          if (outC < start) {
            outC = start * 2 - outC - ${a};
          } else if(outC >= end) {
            outC = (end - 1) * 2 - outC + ${a};
          }
          setOutput(getX(outC - start));
        }
      `;return}this.userCode=`
      ${s} start = ${s}(${i});
      ${s} end = ${s}(${u});

      void main() {
        ${s} outC = getOutputCoords();
        for (int i = 0; i < ${o}; i++) {
          if (outC[i] < start[i]) {
            outC[i] = start[i] * 2 - outC[i] - ${a};
          } else if(outC[i] >= end[i]) {
            outC[i] = (end[i] - 1) * 2 - outC[i] + ${a};
          }
        }
        ${s} coords = outC - start;
        setOutput(getX(${l}));
      }
    `}};var qp=class{constructor(e,t,n){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=t.map((f,h)=>f[0]+e[h]+f[1]);let o=e.length,s=se(o),i=t.map(f=>f[0]).join(","),u=t.map((f,h)=>f[0]+e[h]).join(","),l=Ue("rc",o),a=Ue("source",o),c=`${l[o-1]} < ${this.outputShape[o-1]}`,p=o===1?"source":`vec2(${a.slice(-2).join()})`,m=n==="reflect"?0:1,d="";if(o===1){let f=`
        ${s} source = rc;
        if (source < start) {
          source = start * 2 - source - ${m};
        } else if (source >= end) {
          source = (end - 1) * 2 - source + ${m};
        }
        source -= start;
      `;d=`
        ${s} rc = outputLoc;
        ${f}
        result[0] = getChannel(getX(${a.join()}), ${p});
        ${l[o-1]} += 1;
        if(${c}) {
          ${f}
          result[1] = getChannel(getX(${a.join()}), ${p});
        }
      `}else{let f=`
        ${s} source = rc;
        ${s} lt = ${s}(lessThan(source, start));
        ${s} gte = ${s}(greaterThanEqual(source, end));
        ${s} orig = 1 - (lt + gte);
        source = orig * source +
                lt * (start * 2 - source - ${m}) +
                gte * ((end - 1) * 2 - source + ${m});
        source -= start;
      `;d=`
        ${s} rc = outputLoc;
        ${f}
        result[0] = getChannel(getX(${a.join()}), ${p});
        ${l[o-1]} += 1;
        if(${c}) {
          ${f}
          result[1] = getChannel(getX(${a.join()}), ${p});
        }
        rc = outputLoc;
        ${l[o-2]} += 1;
        if(${l[o-2]} < ${this.outputShape[o-2]}) {
          ${f}
          result[2] = getChannel(getX(${a.join()}), ${p});
          ${l[o-1]} += 1;
          if(${c}) {
            ${f}
            result[3] = getChannel(getX(${a.join()}), ${p});
          }
        }
      `}this.userCode=`
      const ${s} start = ${s}(${i});
      const ${s} end = ${s}(${u});

      void main() {
        ${s} outputLoc = getOutputCoords();
        vec4 result = vec4(0.);
        ${d}
        setOutput(result);
      }
    `}};var nL=({inputs:r,backend:e,attrs:t})=>{let{x:n}=r,{paddings:o,mode:s}=t,i=k().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new qp(n.shape,o,s):new Hp(n.shape,o,s);return e.runWebGLProgram(i,[n],n.dtype)},Y_={kernelName:Co,backendName:"webgl",kernelFunc:nL};var oL=`if (b == 0.0) return NAN;
  return mod(a, b);`,sL=`
  vec4 result = mod(a, b);
  bvec4 isNaN = equal(b, vec4(0.0));
  `+Pt+`
  return result;
`,aL=Ce({opSnippet:oL,packedOpSnippet:sL}),Z_={kernelName:"Mod",backendName:"webgl",kernelFunc:aL};var Kp=class{constructor(e,t,n){this.variableNames=["probs"],this.customUniforms=[{name:"seed",type:"float"}],this.outputShape=[e,n],this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];

        float r = random(seed);
        float cdf = 0.0;

        for (int i = 0; i < ${t-1}; i++) {
          cdf += getProbs(batch, i);

          if (r < cdf) {
            setOutput(float(i));
            return;
          }
        }

        // If no other event happened, last event happened.
        setOutput(float(${t-1}));
      }
    `}};var iL=`
if (a == b) {
  return 1.0;
};
return a / b;`,uL=`
  // vec4 one = vec4(equal(a, b));
  // return one + (vec4(1.0) - one) * a / b;
  vec4 result = a / b;
  if(a.x == b.x) {
    result.x = 1.;
  }
  if(a.y == b.y) {
    result.y = 1.;
  }
  if(a.z == b.z) {
    result.z = 1.;
  }
  if(a.w == b.w) {
    result.w = 1.;
  }

  return result;
`,xx=Ce({opSnippet:iL,packedOpSnippet:uL,checkOutOfBounds:!0}),Q_={kernelName:wn,backendName:"webgl",kernelFunc:xx};var J_="return a - b;",bx=Ce({opSnippet:J_,packedOpSnippet:J_,supportsComplex:!0,cpuKernelImpl:bS}),ek={kernelName:"Sub",backendName:"webgl",kernelFunc:bx};function yx(r){let{inputs:e,backend:t,attrs:n}=r,{logits:o}=e,{dim:s}=n,i=b.parseAxisParam([s],o.shape),u=gx({inputs:{x:o},backend:t,attrs:{reductionIndices:i,keepDims:!1}}),l=C.expandShapeToKeepDim(u.shape,i),a=L({inputs:{x:u},backend:t,attrs:{shape:l}}),c=bx({inputs:{a:o,b:a},backend:t}),p=dx({inputs:{x:c},backend:t}),m=ns({inputs:{x:p},backend:t,attrs:{axis:i,keepDims:!1}}),d=L({inputs:{x:m},backend:t,attrs:{shape:l}}),f=xx({inputs:{a:p,b:d},backend:t});return t.disposeIntermediateTensorInfo(u),t.disposeIntermediateTensorInfo(a),t.disposeIntermediateTensorInfo(c),t.disposeIntermediateTensorInfo(p),t.disposeIntermediateTensorInfo(m),t.disposeIntermediateTensorInfo(d),f}var tk={kernelName:Yr,backendName:"webgl",kernelFunc:yx};function lL(r){let{inputs:e,backend:t,attrs:n}=r,{logits:o}=e,{numSamples:s,seed:i,normalized:u}=n,l=u?o:yx({inputs:{logits:o},backend:t,attrs:{dim:o.shape.length-1}}),a=l.shape[0],c=l.shape[1],p=new Kp(a,c,s),m=[[i]],d=t.runWebGLProgram(p,[l],"int32",m);return u||t.disposeIntermediateTensorInfo(l),d}var rk={kernelName:pi,backendName:"webgl",kernelFunc:lL};var cL=Ze+`
  return -x;
`,pL=`
  vec4 result = -x;
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`;function mL(r){let{inputs:e,backend:t}=r,{x:n}=e;if(t.shouldExecuteOnCPU([n])){let s=t.texData.get(n.dataId),[i,u]=JI(s.values,n.shape,n.dtype);return t.makeTensorInfo(u,n.dtype,i)}let o;return k().getBool("WEBGL_PACK_UNARY_OPERATIONS")?o=new It(n.shape,pL):o=new st(n.shape,cL),t.runWebGLProgram(o,[n],n.dtype)}var nk={kernelName:"Neg",backendName:"webgl",kernelFunc:mL};var dL=Er.nonMaxSuppressionV3Impl;function fL(r){C.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:e,backend:t,attrs:n}=r,{boxes:o,scores:s}=e,{maxOutputSize:i,iouThreshold:u,scoreThreshold:l}=n,a=t.readSync(o.dataId),c=t.readSync(s.dataId),{selectedIndices:p}=dL(a,c,i,u,l);return t.makeTensorInfo([p.length],"int32",new Int32Array(p))}var ok={kernelName:mi,backendName:"webgl",kernelFunc:fL};var hL=Er.nonMaxSuppressionV4Impl;function gL(r){C.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:e,backend:t,attrs:n}=r,{boxes:o,scores:s}=e,{maxOutputSize:i,iouThreshold:u,scoreThreshold:l,padToMaxOutputSize:a}=n,c=t.readSync(o.dataId),p=t.readSync(s.dataId),{selectedIndices:m,validOutputs:d}=hL(c,p,i,u,l,a);return[t.makeTensorInfo([m.length],"int32",new Int32Array(m)),t.makeTensorInfo([],"int32",new Int32Array([d]))]}var sk={kernelName:di,backendName:"webgl",kernelFunc:gL};var xL=Er.nonMaxSuppressionV5Impl;function bL(r){C.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:e,backend:t,attrs:n}=r,{boxes:o,scores:s}=e,{maxOutputSize:i,iouThreshold:u,scoreThreshold:l,softNmsSigma:a}=n,c=t.readSync(o.dataId),p=t.readSync(s.dataId),m=i,d=u,f=l,h=a,{selectedIndices:g,selectedScores:x}=xL(c,p,m,d,f,h);return[t.makeTensorInfo([g.length],"int32",new Int32Array(g)),t.makeTensorInfo([x.length],"float32",new Float32Array(x))]}var ak={kernelName:fi,backendName:"webgl",kernelFunc:bL};var Xp=class{constructor(e,t,n,o){this.variableNames=["indices"],this.outputShape=[e,t],this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int index = round(getIndices(coords.x));
        setOutput(mix(float(${o}), float(${n}),
                      float(index == coords.y)));
      }
    `}};var yL=r=>{let{inputs:e,backend:t,attrs:n}=r,{indices:o}=e,{dtype:s,depth:i,onValue:u,offValue:l}=n,a=b.sizeFromShape(o.shape),c=new Xp(a,i,u,l),p=L({inputs:{x:o},backend:t,attrs:{shape:[a]}}),m=t.runWebGLProgram(c,[p],s);t.disposeIntermediateTensorInfo(p);let d=[...o.shape,i],f=L({inputs:{x:m},backend:t,attrs:{shape:d}});return t.disposeIntermediateTensorInfo(m),f},ik={kernelName:Hr,backendName:"webgl",kernelFunc:yL};function Cu(r){let{inputs:e,backend:t}=r,{x:n}=e;if(n.dtype==="complex64"){let o=ln({inputs:{input:n},backend:t}),s=Cu({inputs:{x:o},backend:t}),i=ss({inputs:{input:n},backend:t}),u=Cu({inputs:{x:i},backend:t}),l=_t({inputs:{real:s,imag:u},backend:t});return t.disposeIntermediateTensorInfo(o),t.disposeIntermediateTensorInfo(s),t.disposeIntermediateTensorInfo(i),t.disposeIntermediateTensorInfo(u),l}else return cn({attrs:{shape:n.shape,dtype:n.dtype,value:n.dtype==="string"?"":0},backend:t})}var uk={kernelName:Un,backendName:"webgl",kernelFunc:Cu};function lk(r){let{inputs:e,backend:t}=r,{x:n}=e;if(n.dtype==="string")throw new Error("onesLike is not supported under string dtype");if(n.dtype==="complex64"){let o=ln({inputs:{input:n},backend:t}),s=lk({inputs:{x:o},backend:t}),i=ss({inputs:{input:n},backend:t}),u=Cu({inputs:{x:i},backend:t}),l=_t({inputs:{real:s,imag:u},backend:t});return t.disposeIntermediateTensorInfo(o),t.disposeIntermediateTensorInfo(s),t.disposeIntermediateTensorInfo(i),t.disposeIntermediateTensorInfo(u),l}else return cn({attrs:{shape:n.shape,dtype:n.dtype,value:1},backend:t})}var ck={kernelName:Vs,backendName:"webgl",kernelFunc:lk};function CL(r){let{inputs:e,backend:t,attrs:n}=r,{axis:o}=n;if(e.length===1)return $p({inputs:{input:e[0]},backend:t,attrs:{dim:o}});let s=e[0].shape,i=e[0].dtype;e.forEach(c=>{b.assertShapesMatch(s,c.shape,"All tensors passed to stack must have matching shapes"),b.assert(i===c.dtype,()=>"All tensors passed to stack must have matching dtypes")});let u=[],l=e.map(c=>{let p=$p({inputs:{input:c},backend:t,attrs:{dim:o}});return u.push(p),p}),a=mx({inputs:l,backend:t,attrs:{axis:o}});return u.forEach(c=>t.disposeIntermediateTensorInfo(c)),a}var pk={kernelName:An,backendName:"webgl",kernelFunc:CL};var jp=class{constructor(e,t,n){this.variableNames=["x"],this.customUniforms=[{name:"value",type:"float"}],this.outputShape=t.map((a,c)=>a[0]+e[c]+a[1]);let o=e.length,s=se(o),i=t.map(a=>a[0]).join(","),u=t.map((a,c)=>a[0]+e[c]).join(","),l=["coords[0]","coords[1]","coords[2]","coords[3]"].slice(0,o);if(o===1){this.userCode=`
        int start = ${i};
        int end = ${u};

        void main() {
          int outC = getOutputCoords();
          if (outC < start || outC >= end) {
            setOutput(value);
          } else {
            setOutput(getX(outC - start));
          }
        }
      `;return}this.userCode=`
      ${s} start = ${s}(${i});
      ${s} end = ${s}(${u});

      void main() {
        ${s} outC = getOutputCoords();
        if (any(lessThan(outC, start)) || any(greaterThanEqual(outC, end))) {
          setOutput(value);
        } else {
          ${s} coords = outC - start;
          setOutput(getX(${l}));
        }
      }
    `}};var Yp=class{constructor(e,t,n){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"value",type:"float"}],this.outputShape=t.map((h,g)=>h[0]+e[g]+h[1]);let o=e.length,s=se(o),i=t.map(h=>h[0]).join(","),u=t.map((h,g)=>h[0]+e[g]).join(","),l=Ue("rc",o),a=Ue("source",o),c=`${l[o-1]} < ${this.outputShape[o-1]}`,p=o===1?"source":`vec2(${a.slice(-2).join()})`,m=[`${s} rc = outputLoc;`,`${l[o-1]} += 1;
       if(${c}) {
      `,o===1?"":`}
       rc = outputLoc;
       ${l[o-2]} += 1;
       if(${l[o-2]} < ${this.outputShape[o-2]}) {`,o===1?"":`  ${l[o-1]} += 1;
         if(${c}) {`],d=o===1?"rc < start || rc >= end":"any(lessThan(rc, start)) || any(greaterThanEqual(rc, end))",f="";for(let h=0,g=o===1?2:4;h<g;h++)f+=`
        ${m[h]}
        if (${d}) {
          result[${h}] = float(value);
        } else {
          ${s} source = rc - start;
          result[${h}] = getChannel(getX(${a.join()}), ${p});
        }
      `;f+=o===1?"} ":"}}",this.userCode=`
      const ${s} start = ${s}(${i});
      const ${s} end = ${s}(${u});

      void main() {
        ${s} outputLoc = getOutputCoords();
        vec4 result = vec4(0.);
        ${f}
        setOutput(result);
      }
    `}};var Cx=r=>{let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{paddings:s,constantValue:i}=n;if(b.sizeFromShape(o.shape)===0){let a=s.map((c,p)=>c[0]+o.shape[p]+c[1]);return cn({backend:t,attrs:{shape:a,value:i,dtype:o.dtype}})}let u=k().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new Yp(o.shape,s,i):new jp(o.shape,s,i),l=[[i]];return t.runWebGLProgram(u,[o],o.dtype,l)},mk={kernelName:qr,backendName:"webgl",kernelFunc:Cx};var wL=`
  if(a < 0.0 && floor(b) < b){
    return NAN;
  }
  if (b == 0.0) {
    return 1.0;
  }
  return (round(mod(b, 2.0)) != 1) ?
      pow(abs(a), b) : sign(a) * pow(abs(a), b);
`,vL=`
  // isModRound1 has 1 for components with round(mod(b, 2.0)) == 1, 0 otherwise.
  vec4 isModRound1 = vec4(equal(round(mod(b, 2.0)), ivec4(1)));
  vec4 multiplier = sign(a) * isModRound1 + (vec4(1.0) - isModRound1);
  vec4 result = multiplier * pow(abs(a), b);

  // Ensure that a^0 = 1, including 0^0 = 1 as this correspond to TF and JS
  bvec4 isExpZero = equal(b, vec4(0.0));
  result.r = isExpZero.r ? 1.0 : result.r;
  result.g = isExpZero.g ? 1.0 : result.g;
  result.b = isExpZero.b ? 1.0 : result.b;
  result.a = isExpZero.a ? 1.0 : result.a;

  bvec4 isNaN1 = lessThan(a, vec4(0.0));
  bvec4 isNaN2 = lessThan(floor(b), b);
  bvec4 isNaN = bvec4(isNaN1.x && isNaN2.x, isNaN1.y && isNaN2.y, isNaN1.z && isNaN2.z, isNaN1.w && isNaN2.w);
  `+Pt+`
  return result;
`,IL=Ce({opSnippet:wL,packedOpSnippet:vL}),dk={kernelName:"Pow",backendName:"webgl",kernelFunc:IL};function SL(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{axis:s,keepDims:i}=n,u=o.shape.length,l=[],a=b.parseAxisParam(s,o.shape),c=a,p=C.getAxesPermutation(c,u),m=o;p!=null&&(m=Fe({inputs:{x:o},backend:t,attrs:{perm:p}}),c=C.getInnerMostAxes(c.length,u),l.push(m)),C.assertAxesAreInnerMostDims("prod",c,u);let d;if(t.shouldExecuteOnCPU([m])){let f=t.texData.get(m.dataId).values,{outVals:h,outShape:g,outDtype:x}=tS(m.shape,m.dtype,f,c);d=t.makeTensorInfo(g,x,h)}else{let[f,h]=C.computeOutAndReduceShapes(m.shape,c),g=b.sizeFromShape(h),x=L({inputs:{x:m},backend:t,attrs:{shape:[-1,g]}}),y=Mo(o.dtype),w=Mt(x,y,"prod",t);d=L({inputs:{x:w},backend:t,attrs:{shape:f}}),l.push(x),l.push(w)}if(i){l.push(d);let f=C.expandShapeToKeepDim(d.shape,a);d=L({inputs:{x:d},backend:t,attrs:{shape:f}})}return l.forEach(f=>t.disposeIntermediateTensorInfo(f)),d}var fk={kernelName:Rn,backendName:"webgl",kernelFunc:SL};function _L(r){let{inputs:e,backend:t,attrs:n}=r,{paramsNestedSplits:o,paramsDenseValues:s,indices:i}=e,{outputRaggedRank:u}=n,l=o.map(x=>t.readSync(x.dataId)),a=o.map(x=>x.shape),c=t.readSync(s.dataId),p=t.readSync(i.dataId),[m,d,f]=rS(l,a,c,s.shape,s.dtype,p,i.shape,u),h=m.map(x=>t.makeTensorInfo([x.length],"int32",x)),g=t.makeTensorInfo(f,s.dtype,d);return h.concat([g])}var hk={kernelName:ob,backendName:"webgl",kernelFunc:_L};function kL(r){let{inputs:e,backend:t}=r,{starts:n,limits:o,deltas:s}=e,i=t.readSync(n.dataId),u=t.readSync(o.dataId),l=t.readSync(s.dataId),[a,c]=nS(i,n.shape,n.dtype,u,o.shape,l,s.shape),p=t.makeTensorInfo([a.length],"int32",a),m=t.makeTensorInfo([c.length],n.dtype,c);return[p,m]}var gk={kernelName:sb,backendName:"webgl",kernelFunc:kL};function TL(r){let{inputs:e,backend:t,attrs:n}=r,{shape:o,values:s,defaultValue:i,rowPartitionTensors:u}=e,{rowPartitionTypes:l}=n,a=t.readSync(o.dataId),c=t.readSync(s.dataId),p=t.readSync(i.dataId),m=u.map(g=>t.readSync(g.dataId)),d=u.map(g=>g.shape),[f,h]=oS(a,o.shape,c,s.shape,s.dtype,p,i.shape,m,d,l);return t.makeTensorInfo(f,s.dtype,h)}var xk={kernelName:ab,backendName:"webgl",kernelFunc:TL};var wx=r=>{let{backend:e,attrs:t}=r,{start:n,stop:o,step:s,dtype:i}=t,u=sS(n,o,s,i);return e.makeTensorInfo([u.length],i,u)},bk={kernelName:Il,backendName:"webgl",kernelFunc:wx};var EL="return 1.0 / x;",NL=j({opSnippet:EL}),yk={kernelName:zs,backendName:"webgl",kernelFunc:NL};var AL=Ze+`
  return (x < 0.0) ? 0.0 : x;
`,RL=`
  vec4 result = x * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,$L=j({opSnippet:AL,packedOpSnippet:RL}),Ck={kernelName:$n,backendName:"webgl",kernelFunc:$L};var FL=Ze+`
  return (x < 0.0) ? 0.0 : min(6.0, x);
`,DL=`
  vec4 result = min(x, vec4(6.)) * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,PL=j({opSnippet:FL,packedOpSnippet:DL}),wk={kernelName:Dn,backendName:"webgl",kernelFunc:PL};var Zp=class{constructor(e,t,n,o,s){this.variableNames=["A"],this.outputShape=[];let[i,u,l,a]=e;this.outputShape=[i,t,n,a];let c=[o&&t>1?u-1:u,o&&n>1?l-1:l],p=[o&&t>1?t-1:t,o&&n>1?n-1:n],m;s?m="(vec2(yRC) + vec2(0.5)) * effectiveInputOverOutputRatioRC - vec2(0.5)":m="vec2(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec2 effectiveInputOverOutputRatioRC = vec2(
          ${c[0]/p[0]},
          ${c[1]/p[1]});
      const vec2 inputShapeRC = vec2(${u}.0, ${l}.0);

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        ivec2 yRC = coords.yz;

        // Fractional source index.
        vec2 sourceFracIndexRC = ${m};

        // Compute the four integer indices.
        ivec2 sourceFloorRC = ivec2(max(sourceFracIndexRC, vec2(0.0)));
        ivec2 sourceCeilRC = ivec2(
          min(inputShapeRC - 1.0, ceil(sourceFracIndexRC)));

        float topLeft = getA(b, sourceFloorRC.x, sourceFloorRC.y, d);
        float bottomLeft = getA(b, sourceCeilRC.x, sourceFloorRC.y, d);
        float topRight = getA(b, sourceFloorRC.x, sourceCeilRC.y, d);
        float bottomRight = getA(b, sourceCeilRC.x, sourceCeilRC.y, d);

        vec2 fracRC = sourceFracIndexRC - vec2(sourceFloorRC);

        float top = topLeft + (topRight - topLeft) * fracRC.y;
        float bottom = bottomLeft + (bottomRight - bottomLeft) * fracRC.y;
        float newValue = top + (bottom - top) * fracRC.x;

        setOutput(newValue);
      }
    `}};var Qp=class{constructor(e,t,n,o,s){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[];let[i,u,l,a]=e;this.outputShape=[i,t,n,a];let c=[o&&t>1?u-1:u,o&&n>1?l-1:l],p=[o&&t>1?t-1:t,o&&n>1?n-1:n],m;s?m="(vec3(yRC) + vec3(0.5)) * effectiveInputOverOutputRatioRC - vec3(0.5)":m="vec3(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec3 effectiveInputOverOutputRatioRC = vec3(
          ${c[0]/p[0]},
          ${c[1]/p[1]},
          ${c[1]/p[1]});
      const vec3 inputShapeRC = vec3(${u}.0, ${l}.0,
                                     ${l}.0);

      float getAValue(int b, int r, int c, int d) {
        return getChannel(getA(b, r, c, d), vec2(c, d));
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        // Calculate values for next column in yRC.z.
        ivec3 yRC = coords.yzz + ivec3(0, 0, 1);

        // Fractional source index.
        vec3 sourceFracIndexRC = ${m};

        // Compute the four integer indices.
        ivec3 sourceFloorRC = ivec3(max(sourceFracIndexRC, vec3(0.0)));
        ivec3 sourceCeilRC = ivec3(
          min(inputShapeRC - 1.0, ceil(sourceFracIndexRC)));

        // Should we calculate next column and row elements in 2x2 packed cell.
        bool hasNextCol = d < ${a-1};
        bool hasNextRow = coords.z < ${n-1};

        // In parallel, construct four corners for all four components in
        // packed 2x2 cell.
        vec4 topLeft = vec4(
          getAValue(b, sourceFloorRC.x, sourceFloorRC.y, d),
          hasNextCol ? getAValue(b, sourceFloorRC.x, sourceFloorRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceFloorRC.x, sourceFloorRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceFloorRC.x, sourceFloorRC.z, d + 1) : 0.0);

        vec4 bottomLeft = vec4(
          getAValue(b, sourceCeilRC.x, sourceFloorRC.y, d),
          hasNextCol ? getAValue(b, sourceCeilRC.x, sourceFloorRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceCeilRC.x, sourceFloorRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceCeilRC.x, sourceFloorRC.z, d + 1) : 0.0);

        vec4 topRight = vec4(
          getAValue(b, sourceFloorRC.x, sourceCeilRC.y, d),
          hasNextCol ? getAValue(b, sourceFloorRC.x, sourceCeilRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceFloorRC.x, sourceCeilRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceFloorRC.x, sourceCeilRC.z, d + 1) : 0.0);

        vec4 bottomRight = vec4(
          getAValue(b, sourceCeilRC.x, sourceCeilRC.y, d),
          hasNextCol ? getAValue(b, sourceCeilRC.x, sourceCeilRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceCeilRC.x, sourceCeilRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceCeilRC.x, sourceCeilRC.z, d + 1) : 0.0);

        vec3 fracRC = sourceFracIndexRC - vec3(sourceFloorRC);

        vec4 top = mix(topLeft, topRight, fracRC.yyzz);
        vec4 bottom = mix(bottomLeft, bottomRight, fracRC.yyzz);
        vec4 newValue = mix(top, bottom, fracRC.x);

        setOutput(newValue);
      }
    `}};function ML(r){let{inputs:e,backend:t,attrs:n}=r,{images:o}=e,{alignCorners:s,halfPixelCenters:i,size:u}=n,[l,a]=u,c=k().getBool("WEBGL_PACK_IMAGE_OPERATIONS")?new Qp(o.shape,l,a,s,i):new Zp(o.shape,l,a,s,i);return t.runWebGLProgram(c,[o],"float32")}var vk={kernelName:Io,backendName:"webgl",kernelFunc:ML};var Jp=class{constructor(e,t,n){this.variableNames=["dy"],this.outputShape=[],this.outputShape=t;let[,o,s]=t,[,i,u]=e,l=[n&&i>1?o-1:o,n&&u>1?s-1:s],a=[n&&i>1?i-1:i,n&&u>1?u-1:u],c=l[0]/a[0],p=l[1]/a[1],m=1/c,d=1/p,f=Math.ceil(m)*2+2,h=Math.ceil(d)*2+2;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        int r = coords[1];
        int c = coords[2];

        float accumulator = 0.0;

        const float heightScale = float(${c});
        const float widthScale = float(${p});

        const float invHeightScale = float(${m});
        const float invWidthScale = float(${d});

        const int winHeight = int(${f});
        const int winWidth = int(${h});

        // Compute bounds for where in dy we will look
        float startRLerp = floor(float(r) * invHeightScale);
        int startDyR = int(startRLerp - float(winHeight / 2));

        float startCLerp = floor(float(c) * invWidthScale);
        int startDyC = int(startCLerp - float(winWidth / 2));

        // Loop over dy
        for (int dyROffset = 0; dyROffset < winHeight; dyROffset++) {
          int dyR = dyROffset + startDyR;

          // Guard against the window exceeding the bounds of dy
          if (dyR < 0 || dyR >= ${i}) {
            continue;
          }

          for (int dyCOffset = 0; dyCOffset < winWidth; dyCOffset++) {
            int dyC = dyCOffset + startDyC;

            // Guard against the window exceeding the bounds of dy
            if (dyC < 0 || dyC >= ${u}) {
              continue;
            }

            float dxR = float(dyR) * heightScale;
            int topDxRIndex = int(floor(dxR));
            int bottomDxRIndex = int(min(ceil(dxR), ${o-1}.0));
            float dxRLerp = dxR - float(topDxRIndex);
            float inverseDxRLerp = 1.0 - dxRLerp;

            float dxC = float(dyC) * widthScale;
            int leftDxCIndex = int(floor(dxC));
            int rightDxCIndex = int(min(ceil(dxC), ${s-1}.0));
            float dxCLerp = dxC - float(leftDxCIndex);
            float inverseDxCLerp = 1.0 - dxCLerp;

            if (r == topDxRIndex && c == leftDxCIndex) {
              // topLeft
              accumulator +=
                getDy(b, dyR, dyC, d) * inverseDxRLerp * inverseDxCLerp;
            }

            if (r == topDxRIndex && c == rightDxCIndex) {
              // topRight
              accumulator += getDy(b, dyR, dyC, d) * inverseDxRLerp * dxCLerp;
            }

            if (r == bottomDxRIndex && c == leftDxCIndex) {
              // bottomLeft
              accumulator += getDy(b, dyR, dyC, d) * dxRLerp * inverseDxCLerp;
            }

            if (r == bottomDxRIndex && c == rightDxCIndex) {
              // bottomRight
              accumulator += getDy(b, dyR, dyC, d) * dxRLerp * dxCLerp;
            }
          }
        }
        // End loop over dy

        setOutput(accumulator);
      }
    `}};function OL(r){let{inputs:e,backend:t,attrs:n}=r,{images:o,dy:s}=e,{alignCorners:i}=n,u=new Jp(s.shape,o.shape,i);return t.runWebGLProgram(u,[s],s.dtype)}var Ik={kernelName:So,backendName:"webgl",kernelFunc:OL};var em=class{constructor(e,t,n,o,s){this.variableNames=["A"],this.outputShape=[];let[i,u,l,a]=e;this.outputShape=[i,t,n,a];let c=[o&&t>1?u-1:u,o&&n>1?l-1:l],p=[o&&t>1?t-1:t,o&&n>1?n-1:n],m=o?"0.5":"0.0",d;s?d="max((vec2(yRC) + vec2(0.5)) * effectiveInputOverOutputRatioRC, vec2(0.0))":d="vec2(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec2 effectiveInputOverOutputRatioRC = vec2(
          ${c[0]/p[0]},
          ${c[1]/p[1]});
      const vec2 inputShapeRC = vec2(${u}.0, ${l}.0);

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        ivec2 yRC = coords.yz;

        // Fractional source index.
        vec2 sourceFracIndexRC = ${d};

        // Compute the coordinators of nearest neighbor point.
        ivec2 sourceNearestRC = ivec2(
          min(inputShapeRC - 1.0, floor(sourceFracIndexRC + ${m})));
        float newValue = getA(b, sourceNearestRC.x, sourceNearestRC.y, d);

        setOutput(newValue);
      }
    `}};var tm=class{constructor(e,t,n,o,s){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[];let[i,u,l,a]=e;this.outputShape=[i,t,n,a];let c=[o&&t>1?u-1:u,o&&n>1?l-1:l],p=[o&&t>1?t-1:t,o&&n>1?n-1:n],m=o?"0.5":"0.0",d;s?d="max((vec3(yRC) + vec3(0.5)) * effectiveInputOverOutputRatioRC, vec3(0.0))":d="vec3(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec3 effectiveInputOverOutputRatioRC = vec3(
          ${c[0]/p[0]},
          ${c[1]/p[1]},
          ${c[1]/p[1]});
      const vec3 inputShapeRC = vec3(${u}.0, ${l}.0,
                                     ${l}.0);

      float getAValue(int b, int r, int c, int d) {
        return getChannel(getA(b, r, c, d), vec2(c, d));
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        // Calculate values for next column in yRC.z.
        ivec3 yRC = coords.yzz + ivec3(0, 0, 1);

        // Fractional source index.
        vec3 sourceFracIndexRC = ${d};

        // Compute the coordinators of nearest neighbor point.
        ivec3 sourceNearestRC = ivec3(
          min(inputShapeRC - 1.0, floor(sourceFracIndexRC + ${m})));

        // Should we calculate next column and row elements in 2x2 packed cell.
        bool hasNextCol = d < ${a-1};
        bool hasNextRow = coords.z < ${n-1};

        vec4 newValue = vec4(
          getAValue(b, sourceNearestRC.x, sourceNearestRC.y, d),
          hasNextCol ? getAValue(b, sourceNearestRC.x, sourceNearestRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceNearestRC.x, sourceNearestRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceNearestRC.x, sourceNearestRC.z, d + 1) : 0.0);

        setOutput(newValue);
      }
    `}};function BL(r){let{inputs:e,backend:t,attrs:n}=r,{images:o}=e,{alignCorners:s,halfPixelCenters:i,size:u}=n,[l,a]=u,c=k().getBool("WEBGL_PACK_IMAGE_OPERATIONS")?new tm(o.shape,l,a,s,i):new em(o.shape,l,a,s,i);return t.runWebGLProgram(c,[o],o.dtype)}var Sk={kernelName:wo,backendName:"webgl",kernelFunc:BL};var rm=class{constructor(e,t,n){this.variableNames=["dy"],this.outputShape=[],this.outputShape=t;let[,o,s]=t,[,i,u]=e,l=[n&&i>1?o-1:o,n&&u>1?s-1:s],a=[n&&i>1?i-1:i,n&&u>1?u-1:u],c=l[0]/a[0],p=l[1]/a[1],m=1/c,d=1/p,f=Math.ceil(m)*2+2,h=Math.ceil(d)*2+2;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        int r = coords[1];
        int c = coords[2];

        float accumulator = 0.0;

        const float heightScale = float(${c});
        const float widthScale = float(${p});

        const float invHeightScale = float(${m});
        const float invWidthScale = float(${d});

        const int winHeight = int(${f});
        const int winWidth = int(${h});

        // Compute bounds for where in dy we will look
        float startRLerp = floor(float(r) * invHeightScale);
        int startDyR = int(floor(startRLerp - float(winHeight / 2)));

        float startCLerp = floor(float(c) * invWidthScale);
        int startDyC = int(floor(startCLerp - float(winWidth / 2)));

        // Loop over dy
        for (int dyROffset = 0; dyROffset < winHeight; dyROffset++) {
          int dyR = dyROffset + startDyR;

          // Guard against the window exceeding the bounds of dy
          if (dyR < 0 || dyR >= ${i}) {
            continue;
          }

          for (int dyCOffset = 0; dyCOffset < winWidth; dyCOffset++) {
            int dyC = dyCOffset + startDyC;

            // Guard against the window exceeding the bounds of dy
            if (dyC < 0 || dyC >= ${u}) {
              continue;
            }

            float sourceFracRow =
              float(${l[0]}) *
                (float(dyR) / float(${a[0]}));

            float sourceFracCol =
                float(${l[1]}) *
                  (float(dyC) / float(${a[1]}));

            int sourceNearestRow = int(min(
                float(int(${o}) - 1),
                ${n} ? float(round(sourceFracRow)) :
                                  float(floor(sourceFracRow))));

            int sourceNearestCol = int(min(
                float(int(${s}) - 1),
                ${n} ? float(round(sourceFracCol)) :
                                  float(floor(sourceFracCol))));

            if (r == sourceNearestRow && c == sourceNearestCol) {
              accumulator += getDy(b, dyR, dyC, d);
            }
          }
        }
        // End loop over dy

        setOutput(accumulator);
      }
    `}};function LL(r){let{inputs:e,backend:t,attrs:n}=r,{images:o,dy:s}=e,{alignCorners:i}=n,u=new rm(s.shape,o.shape,i);return t.runWebGLProgram(u,[s],s.dtype)}var _k={kernelName:vo,backendName:"webgl",kernelFunc:LL};var nm=class{constructor(e,t){this.variableNames=["x"];let n=e.length;if(n>4)throw new Error(`WebGL backend: Reverse of rank-${n} tensor is not yet supported`);if(this.outputShape=e,n===1){this.userCode=`
        void main() {
          int coord = getOutputCoords();
          setOutput(getX(${e[0]} - coord - 1));
        }
      `;return}let o=u=>t.indexOf(u)!==-1&&e[u]!==1?`${e[u]} - coords[${u}] - 1`:`coords[${u}]`,s=e.map((u,l)=>o(l)).join(","),i=se(n);this.userCode=`
      void main() {
        ${i} coords = getOutputCoords();
        setOutput(getX(${s}));
      }
    `}};var om=class{constructor(e,t){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0;let n=e.length;if(n>4)throw new Error(`WebGL backend: Reverse of rank-${n} tensor is not yet supported`);this.outputShape=e;let o=Ue("rc",n),s=`${o[n-1]} + 1 < ${this.outputShape[n-1]}`,i=`${o[n-2]} + 1 < ${this.outputShape[n-2]}`,u=se(n);n===1?this.userCode=`
        void main(){
          int rc = getOutputCoords();
          vec4 result = vec4(0.);
          result.r = getChannel(getX(${e[0]} - rc - 1),
            ${e[0]} - rc - 1);
          if(${s}){
              result.g = getChannel(getX(${e[0]} - (rc  + 1) - 1),
                ${e[0]} - (rc  + 1) - 1);
          }
          setOutput(result);
        }
      `:this.userCode=`
        void main() {
          ${u} rc = getOutputCoords();
          vec4 result = vec4(0.);
          result.r = ${l(o.slice())};
          if(${s}){
            result.g = ${a(o.slice())};
          }
          if(${i}) {
            result.b = ${c(o.slice())};
            if(${s}) {
              result.a = ${p(o.slice())};
            }
          }
          setOutput(result);
        }
    `;function l(f){return m(f)}function a(f){return f[n-1]="("+f[n-1]+" + 1)",m(f)}function c(f){return f[n-2]="("+f[n-2]+" + 1)",m(f)}function p(f){return f[n-1]="("+f[n-1]+" + 1)",f[n-2]="("+f[n-2]+" + 1)",m(f)}function m(f){let h=e.map((y,w)=>d(w,f)),g=h.join(","),x=h.slice(-2).join(",");return`getChannel(getX(${g}), vec2(${x}))`}function d(f,h){return t.indexOf(f)!==-1&&e[f]!==1?`${e[f]} - ${h[f]} - 1`:`${h[f]}`}}};function GL(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{dims:s}=n,i=o.shape.length,u=b.parseAxisParam(s,o.shape);if(i===0)return We({inputs:{x:o},backend:t});let l=k().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new om(o.shape,u):new nm(o.shape,u);return t.runWebGLProgram(l,[o],o.dtype)}var kk={kernelName:Xr,backendName:"webgl",kernelFunc:GL};var sm=class{constructor(e,t){this.variableNames=["Image"],this.outputShape=[],this.customUniforms=[{name:"params",type:"vec4"}];let n=e[1],o=e[2];this.outputShape=e;let s="";typeof t=="number"?s=`float outputValue = ${t.toFixed(2)};`:s=`
        vec3 fill = vec3(${t.join(",")});
        float outputValue = fill[coords[3]];`,this.userCode=`
        void main() {
          ivec4 coords = getOutputCoords();
          int x = coords[2];
          int y = coords[1];
          float coordXFloat = (float(x) - params[0]) * params[3] -
            (float(y) - params[1]) * params[2];
          float coordYFloat = (float(x) - params[0]) * params[2] +
            (float(y) - params[1]) * params[3];
          int coordX = int(round(coordXFloat + params[0]));
          int coordY = int(round(coordYFloat + params[1]));
          ${s}
          if(coordX >= 0 && coordX < ${o} && coordY >= 0 && coordY < ${n}) {
            outputValue = getImage(coords[0], coordY, coordX, coords[3]);
          }
          setOutput(outputValue);
        }
    `}};var Tk={kernelName:Si,backendName:"webgl",kernelFunc:({inputs:r,attrs:e,backend:t})=>{let{image:n}=r,{radians:o,fillValue:s,center:i}=e,u=t,l=new sm(n.shape,s),[a,c]=C.getImageCenter(i,n.shape[1],n.shape[2]),p=[[a,c,Math.sin(o),Math.cos(o)]];return u.runWebGLProgram(l,[n],n.dtype,p)}};var UL=`
  // OpenGL ES does not support round function.
  // The algorithm is based on banker's rounding.
  float base = floor(x);
  if ((x - base) < 0.5) {
    return floor(x);
  } else if ((x - base) > 0.5) {
    return ceil(x);
  } else {
    if (mod(base, 2.0) == 0.0) {
      return base;
    } else {
      return base + 1.0;
    }
  }
`,WL=j({opSnippet:UL}),Ek={kernelName:Hs,backendName:"webgl",kernelFunc:WL};var VL="return inversesqrt(x);",zL=j({opSnippet:VL,cpuKernelImpl:aS}),Nk={kernelName:gr,backendName:"webgl",kernelFunc:zL};var no=class{constructor(e,t,n,o,s,i,u=!0,l=!1){this.variableNames=["updates","indices","defaultValue"],this.outputShape=i;let a=se(s.length),c=se(i.length),p="";n===1?p="i":n===2&&(p="i, j");let m=`getIndices(${p})`,d="";o===1?d="i":o===2&&(d="i, coords[1]");let f=`getUpdates(${d})`,h="";l&&(h="coords[0], coords[1]");let g=`getDefaultValue(${h})`,x=t>1?"strides[j]":"strides";this.userCode=`
        ${a} strides = ${a}(${s});

        void main() {
          ${c} coords = getOutputCoords();
          float sum = 0.0;
          bool found = false;
          for (int i = 0; i < ${e}; i++) {
            int flattenedIndex = 0;
            for (int j = 0; j < ${t}; j++) {
              int index = round(${m});
              flattenedIndex += index * ${x};
            }
            if (flattenedIndex == coords[0]) {
              sum += ${f};
              found = true;
            }
          }
          setOutput(mix(${g}, sum, float(found)));
        }
      `}};var am=class{constructor(e,t,n,o,s,i,u=!0,l=!1){this.variableNames=["updates","indices","defaultValue"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=i;let a=se(s.length),c=se(i.length),p="";n===1?p="i":n===2&&(p="i, j");let m=`getIndices(${p})`,d="";o===1?d="i":o===2&&(d="i, coords[1]");let f=`getUpdates(${d})`,h="";l&&(h="coords[0], coords[1]");let g=`getDefaultValue(${h})`,x=t>1?"strides[j]":"strides",y=t>1?"strides[j + 1]":"strides";this.userCode=`
        ${a} strides = ${a}(${s});

        void main() {
          ${c} coords = getOutputCoords();
          vec4 sum = vec4(0.);
          vec4 found = vec4(0.);
          for (int i = 0; i < ${e}; i+=2) {
            ivec2 flattenedIndex = ivec2(0);
            for (int j = 0; j < ${t}; j+=2) {
              ivec4 index = round(${m});
              flattenedIndex += index.xz * ${x};
              if (j + 1 < ${t}) {
                flattenedIndex += index.yw * ${y};
              }
            }
            if (flattenedIndex[0] == coords[0] || flattenedIndex[1] == coords[0] ||
                flattenedIndex[0] == coords[0] + 1 || flattenedIndex[1] == coords[0] + 1) {
              vec4 updVals = ${f};
              if (flattenedIndex[0] == coords[0]) {
                sum.xy += updVals.xy;
                found.xy = vec2(1.);
              } else if (flattenedIndex[0] == coords[0] + 1) {
                sum.zw += updVals.xy;
                found.zw = vec2(1.);
              }
              if (flattenedIndex[1] == coords[0]) {
                sum.xy += updVals.zw;
                found.xy = vec2(1.);
              } else if (flattenedIndex[1] == coords[0] + 1) {
                sum.zw += updVals.zw;
                found.zw = vec2(1.);
              }
            }
          }
          setOutput(mix(${g}, sum, found));
        }
      `}};function HL(r){let{inputs:e,backend:t,attrs:n}=r,{indices:o,updates:s}=e,{shape:i}=n,{sliceRank:u,numUpdates:l,sliceSize:a,strides:c,outputSize:p}=C.calculateShapes(s,o,i),m=[p/a,a];if(p===0)return t.makeTensorInfo(i,o.dtype);let d=L({inputs:{x:o},backend:t,attrs:{shape:[l,u]}}),f=L({inputs:{x:s},backend:t,attrs:{shape:[l,a]}}),h=t.makeTensorInfo([],"float32",new Float32Array([0])),g;k().getBool("WEBGL_PACK")?g=new am(l,u,d.shape.length,f.shape.length,c,m):g=new no(l,u,d.shape.length,f.shape.length,c,m);let x=t.runWebGLProgram(g,[f,d,h],f.dtype),y=L({inputs:{x},backend:t,attrs:{shape:i}});return t.disposeIntermediateTensorInfo(d),t.disposeIntermediateTensorInfo(f),t.disposeIntermediateTensorInfo(x),t.disposeIntermediateTensorInfo(h),y}var Ak={kernelName:gi,backendName:"webgl",kernelFunc:HL};var im=class{constructor(e,t,n,o){this.variableNames=["sortedSequence","values"],this.customUniforms=[{name:"numInputs",type:"int"}],this.outputShape=[e,n];let s="while (left < right) {",i=`for (int i = 0; i < ${Math.ceil(Math.log2(t+1))}; ++i) { if (left >= right) break;`,u=k().getNumber("WEBGL_VERSION")===2?s:i,l=o==="left"?"<":"<=";this.userCode=`
       int findBound(int batch, float value) {
         int left = 0;
         int right = numInputs;
         int mid;
         ${u}
           mid = (left + right) / 2;
           if (getSortedSequence(batch, mid) ${l} value) {
             left = mid + 1;
           } else {
             right = mid;
           }
         }
         return right;
       }

       void main() {
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int valueIndex = coords[1];

         float value = getValues(batch, valueIndex);

         setOutput(float(findBound(batch, value)));
       }
     `}};function qL(r){let{inputs:e,backend:t,attrs:n}=r,{sortedSequence:o,values:s}=e,{side:i}=n,u=new im(o.shape[0],o.shape[1],s.shape[1],i),l=[[o.shape[1]]];return t.runWebGLProgram(u,[o,s],"int32",l)}var Rk={kernelName:bi,backendName:"webgl",kernelFunc:qL};var um=class{constructor(e,t,n){this.variableNames=["c","a","b"],this.outputShape=t;let o,s;if(n>4)throw Error(`Where for rank ${n} is not yet supported`);if(n===1)s="resRC",o="resRC";else{let u=["resRC.x","resRC.y","resRC.z","resRC.w"],l=[],a=[];for(let c=0;c<t.length;c++)a.push(`${u[c]}`),c<e&&l.push(`${u[c]}`);o=l.join(),s=a.join()}let i=se(n);this.userCode=`
      void main() {
        ${i} resRC = getOutputCoords();
        float cVal = getC(${o});
        if (cVal >= 1.0) {
          setOutput(getA(${s}));
        } else {
          setOutput(getB(${s}));
        }
      }
    `}};function KL(r){let{inputs:e,backend:t}=r,{condition:n,t:o,e:s}=e,i=new um(n.shape.length,o.shape,o.shape.length);return t.runWebGLProgram(i,[n,o,s],dt(o.dtype,s.dtype))}var $k={kernelName:Pn,backendName:"webgl",kernelFunc:KL};var XL=`
  // Stable and Attracting Fixed Point (0, 1) for Normalized Weights.
  // see: https://arxiv.org/abs/1706.02515
  float scaleAlpha = ${C.SELU_SCALEALPHA};
  float scale = ${C.SELU_SCALE};
  return (x >= 0.0) ? scale * x : scaleAlpha * (exp(x) - 1.0);
`,jL=j({opSnippet:XL}),Fk={kernelName:qs,backendName:"webgl",kernelFunc:jL};var YL=Zt+`
  return 1.0 / (1.0 + exp(-1.0 * x));
`,ZL=`
  vec4 result = 1.0 / (1.0 + exp(-1.0 * x));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,QL=j({opSnippet:YL,packedOpSnippet:ZL,cpuKernelImpl:uS}),Dk={kernelName:xr,backendName:"webgl",kernelFunc:QL};var JL=`
  if (isnan(x)) { return 0.0; }
  return sign(x);
`,e3=j({opSnippet:JL}),Pk={kernelName:Ks,backendName:"webgl",kernelFunc:e3};var t3=Zt+`
  return sin(x);
`,r3=`
  vec4 result = sin(x);
  bvec4 isNaN = isnan(x);
  ${Pt}
  return result;
`,n3=j({opSnippet:t3,packedOpSnippet:r3}),Mk={kernelName:"Sin",backendName:"webgl",kernelFunc:n3};var o3=`
  float e2x = exp(x);
  return (e2x - 1.0 / e2x) / 2.0;
`,s3=j({opSnippet:o3}),Ok={kernelName:Mn,backendName:"webgl",kernelFunc:s3};var a3=`
  float epsilon = 1.1920928955078125e-7;
  float threshold = log(epsilon) + 2.0;

  bool too_large = x > -threshold;
  bool too_small = x < threshold;

  float result;
  float exp_x = exp(x);

  if (too_large){
    result = x;
  }
  else if (too_small){
    result = exp_x;
  }
  else{
    result = log(exp_x + 1.0);
  }
  return result;
`,i3=j({opSnippet:a3}),Bk={kernelName:Xs,backendName:"webgl",kernelFunc:i3};var u3=r=>{let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{blockShape:s,paddings:i}=n;b.assert(o.shape.length<=4,()=>"spaceToBatchND for rank > 4 with a WebGL backend not implemented yet");let u=s.reduce((x,y)=>x*y),l=[[0,0]];l.push(...i);for(let x=1+s.length;x<o.shape.length;++x)l.push([0,0]);let a=[],c=Cx({inputs:{x:o},backend:t,attrs:{paddings:l,constantValue:0}}),p=C.getReshaped(c.shape,s,u,!1),m=C.getPermuted(p.length,s.length,!1),d=C.getReshapedPermuted(c.shape,s,u,!1),f=L({inputs:{x:c},backend:t,attrs:{shape:p}}),h=Fe({inputs:{x:f},backend:t,attrs:{perm:m}}),g=L({inputs:{x:h},backend:t,attrs:{shape:d}});return a.push(c),a.push(f),a.push(h),a.forEach(x=>t.disposeIntermediateTensorInfo(x)),g},Lk={kernelName:On,backendName:"webgl",kernelFunc:u3};function l3(r){let{inputs:e,backend:t}=r,{indices:n,values:o,denseShape:s,defaultValue:i}=e;if(s.shape.length!==1)throw new Error(`Dense shape must be a vector, saw:
         ${s.shape}`);if(n.shape.length!==2)throw new Error(`Indices must be a matrix, saw:
         ${n.shape}`);if(o.shape.length!==1)throw new Error(`Values must be a vector, saw:
         ${o.shape}`);if(i.shape.length!==0)throw new Error(`Default value must be a scalar, saw:
        ${i.shape}`);let u=t.readSync(n.dataId),l=t.readSync(o.dataId),a=t.readSync(s.dataId),c=t.readSync(i.dataId)[0],[p,m,d,f,h]=cS(u,n.shape,n.dtype,l,o.dtype,a,c);return[t.makeTensorInfo(m,n.dtype,p),t.makeTensorInfo([m[0]],o.dtype,d),t.makeTensorInfo([f.length],"bool",new Uint8Array(f.map(g=>Number(g)))),t.makeTensorInfo([h.length],n.dtype,new Int32Array(h))]}var Gk={kernelName:Sl,backendName:"webgl",kernelFunc:l3};function c3(r){let{inputs:e,backend:t}=r,{inputIndices:n,inputShape:o,newShape:s}=e;if(n.shape.length!==2)throw new Error(`Input indices should be a matrix but received shape ${n.shape}`);if(o.shape.length!==1)throw new Error(`Input shape should be a vector but received shape ${o.shape}`);if(s.shape.length!==1)throw new Error(`Target shape should be a vector but received shape ${s.shape}`);let i=Array.from(t.readSync(o.dataId)),u=t.readSync(n.dataId),l=Array.from(t.readSync(s.dataId)),[a,c,p]=pS(u,n.shape,n.dtype,i,l);return[t.makeTensorInfo(c,n.dtype,a),t.makeTensorInfo([p.length],s.dtype,new Int32Array(p))]}var Uk={kernelName:yi,backendName:"webgl",kernelFunc:c3};function p3(r){let{inputs:e,backend:t}=r,{data:n,indices:o,segmentIds:s}=e;if(n.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(o.shape.length!==1)throw new Error(`Indices should be a vector but received shape
              ${o.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
              ${s.shape}`);let i=t.readSync(n.dataId),u=t.readSync(o.dataId),l=t.readSync(s.dataId),[a,c]=Uc(i,n.shape,n.dtype,u,l,!0);return t.makeTensorInfo(c,n.dtype,a)}var Wk={kernelName:_l,backendName:"webgl",kernelFunc:p3};function m3(r){let{inputs:e,backend:t}=r,{data:n,indices:o,segmentIds:s}=e;if(n.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(o.shape.length!==1)throw new Error(`Indices should be a vector but received shape
             ${o.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
             ${s.shape}`);let i=t.readSync(n.dataId),u=t.readSync(o.dataId),l=t.readSync(s.dataId),[a,c]=Uc(i,n.shape,n.dtype,u,l);return t.makeTensorInfo(c,n.dtype,a)}var Vk={kernelName:kl,backendName:"webgl",kernelFunc:m3};function d3(r){let{inputs:e,backend:t,attrs:n}=r,{sparseIndices:o,sparseValues:s,defaultValue:i}=e,{outputShape:u}=n,{sliceRank:l,numUpdates:a,sliceSize:c,strides:p,outputSize:m}=C.calculateShapes(s,o,u),d=!1;if(s.dtype==="string"){let x=t.bufferSync(o),y=t.bufferSync(s),w=b.decodeString(t.readSync(i.dataId)[0]),v=iS(x,y,u,m,c,a,l,p,w,d);return t.makeTensorInfo(u,v.dtype,v.values)}let f=new no(a,l,o.shape.length,s.shape.length,p,[m,1],d),h=t.runWebGLProgram(f,[s,o,i],s.dtype),g=L({inputs:{x:h},backend:t,attrs:{shape:u}});return t.disposeIntermediateTensorInfo(h),g}var zk={kernelName:Ci,backendName:"webgl",kernelFunc:d3};function f3(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{numOrSizeSplits:s,axis:i}=n,u=b.parseAxisParam(i,o.shape)[0],l=C.prepareSplitSize(o,s,u),a=o.shape.length,c=new Array(a).fill(0),p=o.shape.slice();return l.map(m=>{let d=[...p];d[u]=m;let f=cr({inputs:{x:o},backend:t,attrs:{begin:c,size:d}});return c[u]+=m,f})}var Hk={kernelName:Bn,backendName:"webgl",kernelFunc:f3};var qk="return sqrt(x);",h3=j({opSnippet:qk,packedOpSnippet:qk,cpuKernelImpl:mS}),Kk={kernelName:br,backendName:"webgl",kernelFunc:h3};var g3="return x * x;",x3=j({opSnippet:g3}),Xk={kernelName:js,backendName:"webgl",kernelFunc:x3};var jk="return (a - b) * (a - b);",b3=Ce({opSnippet:jk,packedOpSnippet:jk}),Yk={kernelName:Ln,backendName:"webgl",kernelFunc:b3};function y3(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e;if(o.dtype!=="string")throw new Error("Input must be of datatype string");let s=t.readSync(o.dataId),i=C.fromUint8ToStringArray(s),u=dS(i,"string",n);return t.makeTensorInfo(o.shape,"string",u)}var Zk={kernelName:Tl,backendName:"webgl",kernelFunc:y3};function C3({inputs:r,attrs:e,backend:t}){let{x:n}=r,o=Ze+`
    return x > 0.0 ? 1.0 : float(${e.alpha});
  `,s=new st(n.shape,o);return t.runWebGLProgram(s,[n],n.dtype)}var Qk={kernelName:Zr,backendName:"webgl",kernelFunc:C3};var lm=class{constructor(e,t,n){this.variableNames=["x"],this.outputShape=n;let o=n.length,s=se(n.length),i=se(n.length),u="";if(o===1)u="coords * strides + begin";else{let l=0;u=n.map((a,c)=>(l++,n.length===1?`coords * strides[${c}] + begin[${c}]`:`coords[${l-1}] * strides[${c}] + begin[${c}]`)).join(",")}this.userCode=`
      ${s} begin = ${s}(${e});
      ${s} strides = ${s}(${t});

      void main() {
        ${i} coords = getOutputCoords();
        setOutput(getX(${u}));
      }
    `}};function w3(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{begin:s,end:i,strides:u,beginMask:l,endMask:a,ellipsisMask:c,newAxisMask:p,shrinkAxisMask:m}=n,{finalShapeSparse:d,finalShape:f,isIdentity:h,sliceDim0:g,isSimpleSlice:x,begin:y,end:w,strides:v}=Ye.sliceInfo(o.shape,s,i,u,l,a,c,p,m),_;if(h)_=L({inputs:{x:o},backend:t,attrs:{shape:f}});else if(g||x){b.assert(o.shape.length>=1,()=>`Input must have rank at least 1, got: ${o.shape.length}`);let F=Ye.computeOutShape(y,w,v),P=cr({inputs:{x:o},backend:t,attrs:{begin:y,size:F}});_=L({inputs:{x:P},backend:t,attrs:{shape:f}}),t.disposeIntermediateTensorInfo(P)}else if(t.shouldExecuteOnCPU([o])){let P=t.readSync(o.dataId),M=Ee(o.shape,o.dtype,P),B=fS(d,M,v,y);_=t.makeTensorInfo(f,o.dtype,B.values)}else{let P=new lm(y,v,d);_=t.runWebGLProgram(P,[o],o.dtype)}let A=L({inputs:{x:_},backend:t,attrs:{shape:f}});return t.disposeIntermediateTensorInfo(_),A}var Jk={kernelName:wi,backendName:"webgl",kernelFunc:w3};function v3(r){let{inputs:e,backend:t,attrs:n}=r,{separator:o,nGramWidths:s,leftPad:i,rightPad:u,padWidth:l,preserveShortSequences:a}=n,{data:c,dataSplits:p}=e,m=t.readSync(c.dataId),d=t.readSync(p.dataId),[f,h]=hS(m,d,o,s,i,u,l,a);return[t.makeTensorInfo([f.length],"string",f),t.makeTensorInfo(p.shape,"int32",h)]}var e1={kernelName:El,backendName:"webgl",kernelFunc:v3};function I3(r){let{inputs:e,backend:t,attrs:n}=r,{skipEmpty:o}=n,{input:s,delimiter:i}=e;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(s.shape.length!==1)throw new Error(`Input must be a vector, got shape: ${s.shape}`);if(i.shape.length!==0)throw new Error(`Delimiter must be a scalar, got shape: ${i.shape}`);let u=t.readSync(s.dataId),l=t.readSync(i.dataId)[0],[a,c,p]=gS(u,l,o),m=c.length;return[t.makeTensorInfo([m,2],"int32",a),t.makeTensorInfo([m],"string",c),t.makeTensorInfo([2],"int32",new Int32Array(p))]}var t1={kernelName:Nl,backendName:"webgl",kernelFunc:I3};function S3(r){let{inputs:e,backend:t,attrs:n}=r,{numBuckets:o}=n,{input:s}=e;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(o<=0)throw new Error("Number of buckets must be at least 1");let i=t.readSync(s.dataId),u=xS(i,o);return t.makeTensorInfo(s.shape,"int32",u)}var r1={kernelName:Al,backendName:"webgl",kernelFunc:S3};var _3="return tan(x);",k3=j({opSnippet:_3}),n1={kernelName:"Tan",backendName:"webgl",kernelFunc:k3};var T3=`
  float e2x = exp(-2.0 * abs(x));
  return sign(x) * (1.0 - e2x) / (1.0 + e2x);
`,E3=j({opSnippet:T3}),o1={kernelName:Ys,backendName:"webgl",kernelFunc:E3};function N3(r){let{inputs:e,backend:t,attrs:n}=r,{tensor:o,indices:s,updates:i}=e,{}=n,{sliceRank:u,numUpdates:l,sliceSize:a,strides:c,outputSize:p}=C.calculateShapes(i,s,o.shape),m=[p/a,a];if(p===0)return t.makeTensorInfo(o.shape,s.dtype);let d=L({inputs:{x:s},backend:t,attrs:{shape:[l,u]}}),f=L({inputs:{x:i},backend:t,attrs:{shape:[l,a]}}),h=L({inputs:{x:o},backend:t,attrs:{shape:m}}),g=new no(l,u,d.shape.length,f.shape.length,c,m,!1,!0),x=t.runWebGLProgram(g,[f,d,h],h.dtype),y=L({inputs:{x},backend:t,attrs:{shape:o.shape}});return t.disposeIntermediateTensorInfo(d),t.disposeIntermediateTensorInfo(f),t.disposeIntermediateTensorInfo(h),t.disposeIntermediateTensorInfo(x),y}var s1={kernelName:xi,backendName:"webgl",kernelFunc:N3};var cm=class{constructor(e,t){this.variableNames=["A"];let n=new Array(e.length);for(let i=0;i<n.length;i++)n[i]=e[i]*t[i];this.outputShape=n,this.rank=n.length;let o=se(this.rank),s=A3(e);this.userCode=`
      void main() {
        ${o} resRC = getOutputCoords();
        setOutput(getA(${s}));
      }
    `}};function A3(r){let e=r.length;if(e>5)throw Error(`Tile for rank ${e} is not yet supported`);if(e===1)return`imod(resRC, ${r[0]})`;let t=["resRC.x","resRC.y","resRC.z","resRC.w","resRC.u"],n=[];for(let o=0;o<r.length;o++)n.push(`imod(${t[o]}, ${r[o]})`);return n.join()}function vx(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{reps:s}=n;if(o.dtype==="string"||o.shape.length>5){let l=t.readSync(o.dataId),a=o.dtype==="string"?l.map(m=>b.decodeString(m)):l,c=Ee(o.shape,o.dtype,a),p=yS(c,s);return t.makeTensorInfo(p.shape,p.dtype,p.values)}let i=new cm(o.shape,s);return t.runWebGLProgram(i,[o],o.dtype)}var a1={kernelName:rr,backendName:"webgl",kernelFunc:vx};var pm=class{constructor(e){this.variableNames=["x","indices"],this.customUniforms=[{name:"n",type:"int"},{name:"firstPass",type:"int"},{name:"negativeInf",type:"float"},{name:"dir",type:"int"},{name:"inc",type:"int"}],this.outputShape=e,this.userCode=`
       void main() {
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int elemIdx = coords[1];

         // We compare elements pair-wise within a group of size 2 * inc.
         // The comparing rule for each group alternates between ascending
         // and descending. Within each group, we compare each pair at
         // positions i and i+inc. To decide whether an element at position i
         // is x0 or x1, we mod it by 2 * inc, if the result is smaller than
         // inc, it is in the first half of the group, we denote it as x0,
         // otherwise we denote it as x1.
         // For example, as shown in the Bitonic top K paper referenced above,
         // Figure5(a) shows that element[1] is in the
         // second half of the group when group size is 2, but it is in the
         // first half of the group when group size is 4.

         bool isFirstInPair = imod(elemIdx, 2 * inc) < inc;
         int i = isFirstInPair ? elemIdx : elemIdx - inc;

         int i0 = firstPass == 1 ? i : int(getIndices(batch, i));
         int i1 = firstPass == 1 ? i + inc : int(getIndices(batch, i + inc));
         float x0 = i0 < n ? getX(batch, i0) : negativeInf;
         float x1 = i1 < n ? getX(batch, i1) : negativeInf;

         // Denotes which direction indices are in (ascending or descending).
         bool reverse = imod(elemIdx, 2 * dir) >= dir;
         bool isGreater = x0 > x1 || (x0 == x1 && i1 > i0);
         if (reverse == isGreater) { // Elements in opposite order of direction
           int iTemp = i0;
           i0 = i1;
           i1 = iTemp;
         }
         if (isFirstInPair) {
            setOutput(float(i0));
         } else {
            setOutput(float(i1));
         }
       }
     `}},mm=class{constructor(e){this.variableNames=["x","indices"],this.customUniforms=[{name:"n",type:"int"},{name:"firstPass",type:"int"},{name:"k",type:"int"}],this.outputShape=e,this.userCode=`
    void main() {
         // Takes max of indices (0, k), (1, k + 1), (2, k + 2) ...
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int elemIdx = coords[1];

         // The output size is half of the previous size.
         // If the previous sequence is | | | | _ _ _ _  | | | |  _ _ _ _ (k=4),
         // we only need to output the indices at positions |, the indices at
         // positions _ can be thrown away, see Figure5(b) After Phase 2
         // (Merge phase) in the Bitonic Top K paper referenced above.
         // For example, the paper shows we only need to output the orange bars.
         // The output sequence should look like this | | | | | | | |.
         // Because the sequence is halved, to map the output index back
         // to the previous sequence to find the corresponding value,
         // we need to double the index. When we double the index,
         // we basically interpolate a position, so 2i looks like
         // | _ | _ | _ | _ | _ | _ | _. We move the | to the first k position
         // of each 2k positions by - elemIdx % k. E.g. for output at
         // index 4,5,6,7, we want to get the corresponding element at
         // original index 8,9,10,11, for output at index 8,9,10,11,
         // we want to get the corresponding element at original index
         // 16,17,18,19, so on and so forth.

         int i = elemIdx < k ? elemIdx : (elemIdx * 2 - imod(elemIdx, k));
         int i0 = firstPass == 1 ? i : int(getIndices(batch, i));
         int i1 = firstPass == 1 ? i + k : int(getIndices(batch, i + k));

         float x0 = getX(batch, i0);
         float x1 = i1 < n ? getX(batch, i1) : x0;

         setOutput(x0 >= x1 ? float(i0) : float(i1));
       }
     `}};function is(r,e){e!==null&&r.disposeIntermediateTensorInfo(e)}function i1(r){let e=1;for(;e<r;)e*=2;return e}function R3(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{k:s,sorted:i}=n,u=k().getNumber("TOPK_LAST_DIM_CPU_HANDOFF_SIZE_THRESHOLD"),l=k().getNumber("TOPK_K_CPU_HANDOFF_THRESHOLD"),a=o.shape,c=a[a.length-1];if(t.shouldExecuteOnCPU([o])||c<u||s>l){let B=t.readSync(o.dataId),[U,z]=CS(B,a,o.dtype,s,i);return[t.makeTensorInfo(U.shape,U.dtype,U.values),t.makeTensorInfo(z.shape,z.dtype,z.values)]}if(s===0)return a[a.length-1]=0,[t.makeTensorInfo(a,o.dtype,[]),t.makeTensorInfo(a,"int32",[])];if(c===1)return[o,cn({attrs:{shape:a,dtype:"int32",value:0},backend:t})];let p=t.texData.get(o.dataId),m=p!==null&&p.isPacked,d=m?t.unpackTensor(o):o,h=b.sizeFromShape(a)/c,g=L({inputs:{x:d},attrs:{shape:[h,c]},backend:t});m&&is(t,d);let x=i1(s),y=i1(c),w=null,v=()=>w===null?[g,g]:[g,w],_=(B,U,z)=>{let ne=v(),ie=new pm(z),Ie=[[c],[w===null?1:0],[Number.NEGATIVE_INFINITY],[B],[U]],ae=w;w=t.runWebGLProgram(ie,ne,"int32",Ie),is(t,ae)};for(let B=1;B<x;B*=2){let U=B*2;for(let z=B;z>=1;z/=2)_(U,z,[h,y])}for(let B=y;B>x;B/=2){let U=v(),z=new mm([h,B/2]),ie=[[c],[w===null?1:0],[x]],me=w;w=t.runWebGLProgram(z,U,"int32",ie),is(t,me);let Ie=x/2,ae=Ie*2;for(let _e=Ie;_e>=1;_e/=2)_(ae,_e,w.shape)}let A=w;w=cr({inputs:{x:w},backend:t,attrs:{begin:0,size:[h,s]}}),is(t,A);let F=hx({inputs:{x:g,indices:w},backend:t,attrs:{axis:1,batchDims:1}});is(t,g);let P=a.slice(0,-1);P.push(s),A=w,w=L({inputs:{x:w},attrs:{shape:P},backend:t}),is(t,A);let M=F;return F=L({inputs:{x:F},attrs:{shape:P},backend:t}),is(t,M),[F,w]}var u1={kernelName:vi,backendName:"webgl",kernelFunc:R3};var dm=class{constructor(e,t,n,o,s,i){this.variableNames=["Image","Transforms"],this.outputShape=i;let u=n==="nearest"?1:2,l;switch(o){case"constant":l=1;break;case"reflect":l=2;break;case"wrap":l=3;break;case"nearest":l=4;break;default:l=1;break}this.userCode=`
            float mapCoord(float outCoord, float len) {
              float inCoord = outCoord;
              if(${l} == 2) {
                if (inCoord < 0.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz2 = 2.0 * len;
                    if (inCoord < sz2) {
                      inCoord = sz2 * float(int(float(-inCoord / sz2))) +
                      inCoord;
                    }
                    inCoord = inCoord < -len ? inCoord + sz2 : -inCoord - 1.0;
                  }
                } else if (inCoord > len - 1.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz2 = 2.0 * len;
                    inCoord -= sz2 * float(int(float(inCoord / sz2)));
                    if (inCoord >= len) {
                      inCoord = sz2 - inCoord - 1.0;
                    }
                  }
                }
                return clamp(inCoord, 0.0, len - 1.0);
              } else if (${l} == 3) {
                if (inCoord < 0.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz = len - 1.0;
                    inCoord += len * (float(int(float(-inCoord / sz))) + 1.0);
                  }
                } else if (inCoord > len - 1.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz = len - 1.0;
                    inCoord -= len * float(int(float(inCoord / sz)));
                  }
                }
                return clamp(inCoord, 0.0, len - 1.0);
              } else if (${l} == 4) {
                return clamp(outCoord, 0.0, len - 1.0);
              } else {
                return outCoord;
              }
            }

            float readWithFillValue(int batch, int coordY, int coordX,
              int channel) {
              float outputValue;
              if (0 <= coordY && coordY < ${e} && 0 <= coordX && coordX < ${t}) {
                  outputValue = getImage(batch, coordY, coordX, channel);
              } else {
                outputValue = float(${s});
              }
              return outputValue;
            }

            void main() {
              ivec4 coords = getOutputCoords();
              float outputValue;
              int batch = coords[0];
              int x = coords[2];
              int y = coords[1];
              int channel = coords[3];
              float xf = float(x);
              float yf = float(y);
              float a1 = getTransforms(batch, 0);
              float a2 = getTransforms(batch, 1);
              float a3 = getTransforms(batch, 2);
              float b1 = getTransforms(batch, 3);
              float b2 = getTransforms(batch, 4);
              float b3 = getTransforms(batch, 5);
              float c1 = getTransforms(batch, 6);
              float c2 = getTransforms(batch, 7);
              float projection = c1 * xf + c2 * yf + 1.0;
              if (projection == 0.0) {
                outputValue = float(${s});
              } else {
                float inX = (a1 * xf + a2 * yf + a3) / projection;
                float inY = (b1 * xf + b2 * yf + b3) / projection;
                float mapX = mapCoord(inX, float(${t}));
                float mapY = mapCoord(inY, float(${e}));

                if (${u} == 1) {
                  int coordY = int(round(mapY));
                  int coordX = int(round(mapX));
                  outputValue = readWithFillValue(batch, coordY, coordX,
                    channel);
                } else {
                  float yFloor = floor(mapY);
                  float xFloor = floor(mapX);
                  float yCeil = yFloor + 1.0;
                  float xCeil = xFloor + 1.0;
                  float valueYFloor = (xCeil - mapX) *
                  readWithFillValue(batch, int(yFloor), int(xFloor), channel) +
                  (mapX - xFloor) *
                  readWithFillValue(batch, int(yFloor), int(xCeil), channel);
                  float valueYCeil = (xCeil - mapX) *
                  readWithFillValue(batch, int(yCeil), int(xFloor), channel) +
                  (mapX - xFloor) *
                  readWithFillValue(batch, int(yCeil), int(xCeil), channel);
                  outputValue = (yCeil - mapY) * valueYFloor +
                  (mapY - yFloor) * valueYCeil;
                }
              }
              setOutput(outputValue);
            }
        `}};function $3(r){let{inputs:e,backend:t,attrs:n}=r,{image:o,transforms:s}=e,{interpolation:i,fillMode:u,fillValue:l,outputShape:a}=n,[c,p,m,d]=o.shape,[f,h]=a??[p,m],g=[c,f,h,d],x=new dm(p,m,i,u,l,g);return t.runWebGLProgram(x,[o,s],"float32")}var l1={kernelName:Ii,backendName:"webgl",kernelFunc:$3};function F3(r){let{inputs:e,attrs:t,backend:n}=r,{axis:o}=t,{x:s}=e;Ar(s,"unique"),console.warn("WARNING: ","UI might be locked temporarily as data is being downloaded");let i=n.readSync(s.dataId),{outputValues:u,outputShape:l,indices:a}=wS(i,o,s.shape,s.dtype);return[n.makeTensorInfo(l,s.dtype,u),n.makeTensorInfo([a.length],"int32",a)]}var c1={kernelName:Rl,backendName:"webgl",kernelFunc:F3};function D3(r){let{inputs:e,backend:t,attrs:n}=r,{value:o}=e,{axis:s}=n;s<0&&(s+=o.shape.length);let i=o,u=i.shape.length,l=o.shape[s],a=new Array(u-1),c=0;for(let h=0;h<u;h++)h!==s&&(a[c++]=i.shape[h]);let p=[],m=new Array(u).fill(0),d=i.shape.slice();d[s]=1;let f=new Array(l);for(let h=0;h<f.length;h++){m[s]=h;let g=cr({inputs:{x:i},backend:t,attrs:{begin:m,size:d}}),x=L({inputs:{x:g},backend:t,attrs:{shape:a}});f[h]=x,p.push(g)}return p.forEach(h=>t.disposeIntermediateTensorInfo(h)),f}var p1={kernelName:Gn,backendName:"webgl",kernelFunc:D3};var fm=class{constructor(e,t){this.variableNames=["x","segmentIds"];let n=e.windowSize,o=e.batchSize,s=e.inSize,i=e.numSegments,u=i*Math.ceil(s/n);this.outputShape=[o,u];let l="0.0",a="sumValue",c=Math.floor(n/4)*4,p=n%4,m=`
        sumValue += dot(values, segFilter);
    `,d="";s%n>0&&(d=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return initializationValue;
        }
      `);let f="";s%n>0&&(f=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return -1.0;
        }
      `),this.userCode=`
      const float initializationValue = ${l};

      float getValue(int batch, int inIdx) {
        ${d}
        return getX(batch, inIdx);
      }

      float getSegmentIdAtIndex(int inIdx) {
        ${f}
        return getSegmentIds(inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = int(floor(float(outIdx) / float(
          ${i})) * float(${n}));
        int currentSeg = int(mod(float(outIdx), float(${i})));

        float sumValue = 0.0;

        for (int i = 0; i < ${c}; i += 4) {
          int inIdx = inOffset + i;
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 2)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 3)) == currentSeg ? 1 : 0
          );

          ${m}
        }

        int inIdx = inOffset + ${c};
        if (${p===1}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            initializationValue,
            initializationValue,
            initializationValue
          );

          int inIdxSeg = int(getSegmentIdAtIndex(inIdx));

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            0,
            0,
            0
          );

          ${m}
        } else if (${p===2}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            initializationValue,
            initializationValue
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
              0,
              0
          );

          ${m}
        } else if (${p===3}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            initializationValue
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 2)) == currentSeg ? 1 : 0,
            0
          );

          ${m}
        }
        setOutput(${a});
      }
    `}};function P3(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,segmentIds:s}=e,{numSegments:i}=n,u=o.shape.length,l=[],a=0,c=C.getAxesPermutation([a],u),p=o;c!=null&&(p=Fe({inputs:{x:o},backend:t,attrs:{perm:c}}),l.push(p),a=C.getInnerMostAxes(1,u)[0]);let m=C.segment_util.computeOutShape(p.shape,a,i),d=b.sizeFromShape([p.shape[a]]),f=L({inputs:{x:p},backend:t,attrs:{shape:[-1,d]}});l.push(f);let h=Mo(o.dtype),g=(v,_,A,F,P)=>{let M=v.shape[0],B=v.shape[1],U=C.segment_util.segOpComputeOptimalWindowSize(B,P),z={windowSize:U,inSize:B,batchSize:M,numSegments:P},ne=new fm(z,_),ie=t.compileAndRun(ne,[v,A],F);if(l.push(ie),ie.shape[1]===P)return ie;let me=wx({backend:t,attrs:{start:0,stop:P,step:1,dtype:"float32"}}),Ie=vx({inputs:{x:me},backend:t,attrs:{reps:[B/U]}});return l.push(me),l.push(Ie),g(ie,_,Ie,F,P)},x=g(f,"unsortedSegmentSum",s,h,i),y=L({inputs:{x},backend:t,attrs:{shape:m}}),w=y;if(c!=null){l.push(y);let v=C.getUndoAxesPermutation(c);w=Fe({inputs:{x:w},backend:t,attrs:{perm:v}})}return l.forEach(v=>t.disposeIntermediateTensorInfo(v)),w}var m1={kernelName:Zs,backendName:"webgl",kernelFunc:P3};var M3=[XS,YS,ZS,QS,e0,t0,r0,n0,a0,i0,u0,l0,c0,p0,m0,d0,f0,h0,g0,x0,b0,C0,w0,v0,I0,T0,N0,A0,BS,$0,D0,P0,M0,O0,B0,L0,G0,U0,W0,V0,q0,K0,X0,j0,Y0,Z0,Q0,J0,e_,t_,r_,n_,o_,s_,a_,i_,l_,c_,p_,m_,f_,h_,g_,x_,b_,y_,C_,w_,v_,OS,I_,F0,S_,__,k_,LS,T_,E_,N_,A_,R_,$_,F_,D_,P_,M_,B_,L_,G_,U_,W_,V_,H_,K_,X_,j_,Y_,Z_,rk,WS,nk,ok,sk,ak,S0,ik,ck,pk,mk,dk,GS,fk,hk,gk,xk,bk,_0,Q_,yk,Ck,wk,zS,vk,Ik,Sk,_k,kk,Tk,Ek,Nk,Ak,Rk,$k,Fk,Dk,Pk,Mk,Ok,y0,tk,Bk,Lk,Gk,Uk,Wk,Vk,zk,Hk,Kk,Xk,Yk,Zk,Qk,Jk,e1,t1,r1,ek,qS,n1,o1,s1,a1,u1,l1,KS,c1,p1,m1,uk];for(let r of M3)Pl(r);var Y;(function(r){r[r.float32=0]="float32",r[r.int32=1]="int32",r[r.bool=2]="bool",r[r.string=3]="string",r[r.complex64=4]="complex64"})(Y||(Y={}));var oo;(function(r){r[r.linear=0]="linear",r[r.relu=1]="relu",r[r.relu6=2]="relu6",r[r.prelu=3]="prelu",r[r.leakyrelu=4]="leakyrelu",r[r.sigmoid=5]="sigmoid",r[r.elu=6]="elu"})(oo||(oo={}));var d1;function O3(r){d1=r.wasm.cwrap(Wn,null,["number","array","number","number","array","number","number","number","number","number","number","number","number"])}function B3(r){let{inputs:e,backend:t,attrs:n}=r,{a:o,b:s,bias:i,preluActivationWeights:u}=e;if(o.dtype!=="float32"||s.dtype!=="float32")throw new Error("_FusedMatMul for non non-float32 tensors not yet supported.");let{transposeA:l,transposeB:a,activation:c,leakyreluAlpha:p}=n,m=t.dataIdMap.get(o.dataId).id,d=t.dataIdMap.get(s.dataId).id,f=0;if(i!=null){let P=t.dataIdMap.get(i.dataId);if(P.shape.length!==1)throw new Error(`_FusedMatMul only supports rank-1 bias but got rank ${P.shape.length}.`);f=P.id}let h=u==null?0:t.dataIdMap.get(u.dataId).id,g=oo[c];if(g==null)throw new Error(`${c} activation not yet supported for FusedConv2D in the wasm backend.`);let x=l?o.shape[2]:o.shape[1],y=a?s.shape[1]:s.shape[2],w=bt.assertAndGetBroadcastShape(o.shape.slice(0,-2),s.shape.slice(0,-2)),v=t.makeOutput([...w,x,y],o.dtype),_=t.dataIdMap.get(v.dataId).id,A=new Uint8Array(new Int32Array(o.shape).buffer),F=new Uint8Array(new Int32Array(s.shape).buffer);return d1(m,A,o.shape.length,d,F,s.shape.length,l,a,g,f,h,p||0,_),v}var f1={kernelName:Wn,backendName:"wasm",setupFunc:O3,kernelFunc:B3};function q(r,e){let t;function n(s){t=s.wasm.cwrap(r,null,["number","number","number"])}function o(s){let{backend:i,inputs:{x:u}}=s,l=i.dataIdMap.get(u.dataId).id,a=i.makeOutput(u.shape,e||u.dtype),c=i.dataIdMap.get(a.dataId).id;return b.sizeFromShape(a.shape)===0||t(l,Y[u.dtype],c),a}return{kernelName:r,backendName:"wasm",setupFunc:n,kernelFunc:o}}var h1=q("Abs");var g1=q(bs);var x1=q(ys);function he(r,e,t){let n;function o(i){n=i.wasm.cwrap(r,null,["number","array","number","number","array","number","number","number"])}function s(i){let{backend:u,inputs:l}=i,{a,b:c}=l,p=u.dataIdMap.get(a.dataId).id,m=u.dataIdMap.get(c.dataId).id,d=t??a.dtype,f=C.assertAndGetBroadcastShape(a.shape,c.shape),h=u.makeOutput(f,d);if(b.sizeFromShape(f)===0)return h;let g=new Uint8Array(new Int32Array(a.shape).buffer),x=new Uint8Array(new Int32Array(c.shape).buffer),y=u.dataIdMap.get(h.dataId).id;return n(p,g,a.shape.length,m,x,c.shape.length,Y[a.dtype],y),h}return{kernelName:r,backendName:"wasm",setupFunc:o,kernelFunc:s}}var L3=!0,b1=he("Add",L3);var y1;function G3(r){y1=r.wasm.cwrap(lo,null,["array","number","number","number"])}function U3(r){let{inputs:e,backend:t}=r,n=t.makeOutput(e[0].shape,e[0].dtype);if(b.sizeFromShape(n.shape)===0)return n;let o=e.map(u=>t.dataIdMap.get(u.dataId).id),s=new Uint8Array(new Int32Array(o).buffer),i=t.dataIdMap.get(n.dataId).id;return y1(s,o.length,Y[n.dtype],i),n}var C1={kernelName:lo,backendName:"wasm",setupFunc:G3,kernelFunc:U3};function us(r){let{inputs:{x:e},backend:t}=r;if(e.dtype==="string")return Ho(t.readSync(e.dataId),e.shape,e.dtype);let n=t.makeOutput(e.shape,e.dtype),o=t.typedArrayFromHeap(e);return t.typedArrayFromHeap(n).set(o),n}var w1={kernelName:tr,backendName:"wasm",kernelFunc:us};var v1;function W3(r){v1=r.wasm.cwrap(nr,null,["number","array","number","number","number","array","number"])}function Ht(r){let{inputs:e,backend:t,attrs:n}=r,[o,s]=z3(e.x.shape,n.perm),i=!0;for(let f=0;f<s.length;f++)s[f]!==f&&(i=!1);let u=V3(e.x.shape,n.perm),l={dataId:e.x.dataId,shape:o,dtype:e.x.dtype};if(i){let f=us({inputs:e,backend:t});return f.shape=u,f}let a=t.makeOutput(u,l.dtype),c=t.dataIdMap.get(l.dataId).id,p=t.dataIdMap.get(a.dataId).id,m=new Uint8Array(new Int32Array(s).buffer),d=new Uint8Array(new Int32Array(l.shape).buffer);return v1(c,d,l.shape.length,Y[l.dtype],p,m,s.length),a}function V3(r,e){let t=new Array(r.length);for(let n=0;n<t.length;n++)t[n]=r[e[n]];return t}function z3(r,e){let t=[],n=[];for(let o=0;o<r.length;++o)r[o]!==1&&t.push(r[o]),r[e[o]]!==1&&n.push(e[o]);for(let o=0;o<n.length;++o){let s=-1;for(let i=0;i<n.length;++i)n[i]>=o&&(s===-1||n[s]>n[i])&&(s=i);n[s]=o}return[t,n]}var I1={kernelName:nr,backendName:"wasm",kernelFunc:Ht,setupFunc:W3};function yt(r,e,t){let n=r.shape,o=r.shape.length,s=b.parseAxisParam(e,n),i=s,u=C.getAxesPermutation(i,o),l=null,a=!1;if(u!=null){let c=new Array(o);for(let d=0;d<c.length;d++)c[d]=n[u[d]];i=C.getInnerMostAxes(i.length,o),l=Ht({inputs:{x:r},attrs:{perm:u},backend:t});let p=t.dataIdMap.get(r.dataId).id;t.dataIdMap.get(l.dataId).id!==p&&(a=!0)}return{transposed:l,originalAxes:s,axes:i,inputWasTransposed:a}}var S1;function H3(r){S1=r.wasm.cwrap("All",null,["number, number, number"])}function q3(r){let{backend:e,inputs:t,attrs:n}=r,{axis:o,keepDims:s}=n,{x:i}=t,l=e.dataIdMap.get(i.dataId).id,a=i,{transposed:c,axes:p,originalAxes:m,inputWasTransposed:d}=yt(i,o,e);if(d){let w=e.dataIdMap.get(c.dataId).id;a=c,l=w}let f=a.shape.length;C.assertAxesAreInnerMostDims("all",p,f);let[h,g]=C.computeOutAndReduceShapes(a.shape,p),x=b.sizeFromShape(g),y=e.makeOutput(h,i.dtype);if(b.sizeFromShape(a.shape)!==0){let w=e.dataIdMap.get(y.dataId).id;S1(l,x,w)}if(d&&e.disposeData(c.dataId),s){let w=C.expandShapeToKeepDim(y.shape,m);y.shape=w}return y}var _1={kernelName:"All",backendName:"wasm",setupFunc:H3,kernelFunc:q3};var k1;function K3(r){k1=r.wasm.cwrap("Any",null,["number, number, number"])}function X3(r){let{backend:e,inputs:t,attrs:n}=r,{axis:o,keepDims:s}=n,{x:i}=t,l=e.dataIdMap.get(i.dataId).id,a=i,{transposed:c,axes:p,originalAxes:m,inputWasTransposed:d}=yt(i,o,e);if(d){let w=e.dataIdMap.get(c.dataId).id;a=c,l=w}let f=a.shape.length;C.assertAxesAreInnerMostDims("any",p,f);let[h,g]=C.computeOutAndReduceShapes(a.shape,p),x=b.sizeFromShape(g),y=e.makeOutput(h,i.dtype);if(b.sizeFromShape(a.shape)!==0){let w=e.dataIdMap.get(y.dataId).id;k1(l,x,w)}if(d&&e.disposeData(c.dataId),s){let w=C.expandShapeToKeepDim(y.shape,m);y.shape=w}return y}var T1={kernelName:"Any",backendName:"wasm",setupFunc:K3,kernelFunc:X3};function hm(r){let e;function t(o){e=o.wasm.cwrap(r,null,["number","number","number","number","number"])}function n(o){let{backend:s,inputs:i,attrs:u}=o,{axis:l}=u,{x:a}=i,c=s.dataIdMap.get(a.dataId).id,p=c,m=a,{transposed:d,axes:f,inputWasTransposed:h}=yt(a,l,s);if(h){let _=s.dataIdMap.get(d.dataId).id;_!==c&&(m=d,p=_)}let g=m.shape.slice(0,-1),x=s.makeOutput(g,"int32"),y=s.dataIdMap.get(x.dataId).id,w=b.sizeFromShape(x.shape),v=m.shape[f[0]];return e(p,Y[m.dtype],w,v,y),h&&s.disposeData(d.dataId),x}return{kernelName:r,backendName:"wasm",setupFunc:t,kernelFunc:n}}var E1=hm(Cs);var N1=hm(ws);var A1=q(vs);var R1=q(Is);var $1=q(Ss);var F1=he(ks,!1);var D1=q(_s);var P1;function j3(r){P1=r.wasm.cwrap(Mr,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function Y3(r){let{inputs:e,attrs:t,backend:n}=r,o=e.x,s=n.dataIdMap.get(o.dataId).id,{filterSize:i,strides:u,pad:l,dimRoundingMode:a}=t,c=C.computePool2DInfo(o.shape,i,u,1,l,a),p=c.filterHeight,m=c.filterWidth,d=c.padInfo.top,f=c.padInfo.right,h=c.padInfo.bottom,g=c.padInfo.left,x=c.strideHeight,y=c.strideWidth,w=c.inChannels;if(c.dataFormat!=="channelsLast")throw new Error(`wasm backend does not support dataFormat:'${c.dataFormat}'. Please use 'channelsLast'.`);if(c.dilationWidth!==1||c.dilationHeight!==1)throw new Error(`was backend only supports average pooling with dilation = [1, 1], got [${c.dilationHeight}, ${c.dilationWidth}].`);let v=n.makeOutput(c.outShape,"float32"),_=n.dataIdMap.get(v.dataId).id;return P1(s,o.shape[0],o.shape[1],o.shape[2],p,m,d,f,h,g,x,y,w,_),v}var M1={kernelName:Mr,backendName:"wasm",setupFunc:j3,kernelFunc:Y3};var O1;function Z3(r){O1=r.wasm.cwrap("AvgPool3D",null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function Q3(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{filterSize:s,strides:i,pad:u,dimRoundingMode:l,dataFormat:a}=n,c=C.computePool3DInfo(o.shape,s,i,1,u,l,a),p=t.makeOutput(c.outShape,o.dtype);return O1(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(p.dataId).id,c.batchSize,c.inChannels,c.inDepth,c.inHeight,c.inWidth,c.outDepth,c.outHeight,c.outWidth,c.strideDepth,c.strideHeight,c.strideWidth,c.dilationDepth,c.dilationHeight,c.dilationWidth,c.effectiveFilterDepth,c.effectiveFilterHeight,c.effectiveFilterWidth,c.padInfo.front,c.padInfo.top,c.padInfo.left),p}var B1={kernelName:Es,backendName:"wasm",setupFunc:Z3,kernelFunc:Q3};var L1;function J3(r){L1=r.wasm.cwrap("AvgPool3DGrad",null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function eG(r){let{inputs:e,backend:t,attrs:n}=r,{dy:o,input:s}=e,{filterSize:i,strides:u,pad:l,dimRoundingMode:a}=n,c=C.computePool3DInfo(s.shape,i,u,1,l,a),p=t.makeOutput(s.shape,s.dtype);return L1(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(p.dataId).id,c.batchSize,c.inChannels,c.inDepth,c.inHeight,c.inWidth,c.outDepth,c.outHeight,c.outWidth,c.strideDepth,c.strideHeight,c.strideWidth,c.dilationDepth,c.dilationHeight,c.dilationWidth,c.effectiveFilterDepth,c.effectiveFilterHeight,c.effectiveFilterWidth,c.padInfo.front,c.padInfo.top,c.padInfo.left,c.filterDepth,c.filterHeight,c.filterWidth),p}var G1={kernelName:Ns,backendName:"wasm",setupFunc:J3,kernelFunc:eG};var U1;function tG(r){U1=r.wasm.cwrap("AvgPoolGrad",null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function rG(r){let{inputs:e,backend:t,attrs:n}=r,{dy:o,input:s}=e,{filterSize:i,strides:u,pad:l}=n,a=C.computePool2DInfo(s.shape,i,u,1,l),c=t.makeOutput(s.shape,s.dtype);return U1(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(c.dataId).id,a.batchSize,a.inChannels,a.inHeight,a.inWidth,a.outHeight,a.outWidth,a.strideHeight,a.strideWidth,a.dilationHeight,a.dilationWidth,a.effectiveFilterHeight,a.effectiveFilterWidth,a.padInfo.top,a.padInfo.left,a.filterHeight,a.filterWidth),c}var W1={kernelName:Ts,backendName:"wasm",setupFunc:tG,kernelFunc:rG};function Ke(r){let{inputs:e,attrs:t}=r,{x:n}=e,{shape:o}=t,s=b.sizeFromShape(n.shape),i=b.inferFromImplicitShape(o,s);return b.assert(s===b.sizeFromShape(i),()=>`new shape: ${i}, old shape: ${n.shape}. New shape and old shape must have the same number of elements.`),r.backend.incRef(n.dataId),{dataId:n.dataId,shape:i,dtype:n.dtype}}var V1={kernelName:Fn,backendName:"wasm",kernelFunc:Ke};var z1;function nG(r){z1=r.wasm.cwrap(Or,null,["number","array","number","number","array","number","number","number","number"])}function oG(r){let{inputs:e,backend:t,attrs:n}=r,{a:o,b:s}=e,{transposeA:i,transposeB:u}=n;if(o.dtype!=="float32"||s.dtype!=="float32")throw new Error("BatchMatMul for non non-float32 tensors not yet supported.");let l=o.shape.length,a=s.shape.length,c=i?o.shape[l-2]:o.shape[l-1],p=u?s.shape[a-1]:s.shape[a-2],m=i?o.shape[l-1]:o.shape[l-2],d=u?s.shape[a-2]:s.shape[a-1],f=o.shape.slice(0,-2),h=s.shape.slice(0,-2),g=b.sizeFromShape(f),x=b.sizeFromShape(h),w=bt.assertAndGetBroadcastShape(o.shape.slice(0,-2),s.shape.slice(0,-2)).concat([m,d]);b.assert(c===p,()=>`Error in matMul: inner shapes (${c}) and (${p}) of Tensors with shapes ${o.shape} and ${s.shape} and transposeA=${i} and transposeB=${u} must match.`);let v=i?[g,c,m]:[g,m,c],_=u?[x,d,p]:[x,p,d],A=Ke({inputs:{x:o},backend:t,attrs:{shape:v}}),F=Ke({inputs:{x:s},backend:t,attrs:{shape:_}}),P=t.dataIdMap.get(A.dataId).id,M=t.dataIdMap.get(F.dataId).id,B=i?A.shape[2]:A.shape[1],U=u?F.shape[1]:F.shape[2],z=Math.max(g,x),ne=t.makeOutput([z,B,U],A.dtype),ie=t.dataIdMap.get(ne.dataId).id,me=new Uint8Array(new Int32Array(A.shape).buffer),Ie=new Uint8Array(new Int32Array(F.shape).buffer);return z1(P,me,A.shape.length,M,Ie,F.shape.length,i,u,ie),t.disposeData(A.dataId),t.disposeData(F.dataId),ne.shape=w,ne}var H1={kernelName:Or,backendName:"wasm",setupFunc:nG,kernelFunc:oG};function Qt(r){let{inputs:{x:e},attrs:{begin:t,size:n},backend:o}=r,[s,i]=Ye.parseSliceParams(e,t,n),u=Ye.isSliceContinous(e.shape,s,i),l=o.readSync(e.dataId),a=o.makeOutput(i,e.dtype),c=b.computeStrides(e.shape),p=o.dataIdMap.get(a.dataId);if(u){let f=Ye.computeFlatOffset(s,c);return e.dtype==="string"?p.stringBytes=l.slice(f,f+b.sizeFromShape(i)):o.typedArrayFromHeap(a).set(l.subarray(f,f+b.sizeFromShape(i))),a}if(e.dtype==="string"){let f=Pa(l,s,i,e.shape,e.dtype);return p.stringBytes=f,a}let m=o.typedArrayFromHeap(a),d=e.shape.length;if(d===2)sG(l,c[0],m,s,i);else if(d===3)aG(l,c[0],c[1],m,s,i);else if(d===4)iG(l,c[0],c[1],c[2],m,s,i);else{let f=Pa(l,s,i,e.shape,e.dtype);m.set(f)}return a}function sG(r,e,t,n,o){let s=0,i=n[0],u=n[1],l=i+o[0];for(let a=i;a<l;a++){let c=a*e+u;t.set(r.subarray(c,c+o[1]),s),s+=o[1]}}function aG(r,e,t,n,o,s){let i=0,u=o[0],l=o[1],a=o[2],c=u+s[0],p=l+s[1];for(let m=u;m<c;m++)for(let d=l;d<p;d++){let f=m*e+d*t+a;n.set(r.subarray(f,f+s[2]),i),i+=s[2]}}function iG(r,e,t,n,o,s,i){let u=0,l=s[0],a=s[1],c=s[2],p=l+i[0],m=a+i[1],d=c+i[2],f=s[3];for(let h=l;h<p;h++)for(let g=a;g<m;g++)for(let x=c;x<d;x++){let y=h*e+g*t+x*n+f;o.set(r.subarray(y,y+i[3]),u),u+=i[3]}}var q1={kernelName:jr,backendName:"wasm",kernelFunc:Qt};function uG(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{blockShape:s,crops:i}=n,u=s.reduce((x,y)=>x*y),l=C.getReshaped(o.shape,s,u),a=C.getPermuted(l.length,s.length),c=C.getReshapedPermuted(o.shape,s,u),p=C.getSliceBeginCoords(i,s.length),m=C.getSliceSize(c,i,s.length),d=Ke({inputs:{x:o},backend:t,attrs:{shape:l}}),f=Ht({inputs:{x:d},backend:t,attrs:{perm:a}}),h=Ke({inputs:{x:f},backend:t,attrs:{shape:c}}),g=Qt({inputs:{x:h},backend:t,attrs:{begin:p,size:m}});return t.disposeData(d.dataId),t.disposeData(f.dataId),t.disposeData(h.dataId),g}var K1={kernelName:xn,backendName:"wasm",kernelFunc:uG};var X1;function lG(r){X1=r.wasm.cwrap(ri,null,["number","number","boolean","number","number","number"])}function cG(r){let{backend:e,inputs:t,attrs:n}=r,{x:o,weights:s}=t,{size:i}=n,u=s.shape.reduce((p,m)=>p*m,1)!==0,l=o.shape.length===1?[i]:[o.shape[0],i],a=e.makeOutput(l,s.dtype);function c(p){return e.dataIdMap.get(p.dataId).id}return X1(c(o),i,u,c(s),Y[s.dtype],c(a)),a}var j1={kernelName:ri,backendName:"wasm",setupFunc:lG,kernelFunc:cG};var pG=!0,Y1=he(As,pG);function mG(r){let{inputs:e,backend:t}=r,{s0:n,s1:o}=e,s=t.typedArrayFromHeap(n),i=t.typedArrayFromHeap(o),u=C.assertAndGetBroadcastShape(Array.from(s),Array.from(i));return t.makeOutput([u.length],"int32",void 0,new Int32Array(u))}var Z1={kernelName:fl,backendName:"wasm",kernelFunc:mG};function kt(r){let{inputs:{x:e},attrs:{dtype:t},backend:n}=r,o=n.makeOutput(e.shape,t),s=n.typedArrayFromHeap(e);return n.typedArrayFromHeap(o).set(s),o}var Q1={kernelName:er,backendName:"wasm",kernelFunc:kt};var J1=q(bn);var eT;function dG(r){eT=r.wasm.cwrap(co,null,["number","number","number","number"])}function fG(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{clipValueMin:s,clipValueMax:i}=n,u=t.dataIdMap.get(o.dataId).id,l=t.makeOutput(o.shape,o.dtype),a=t.dataIdMap.get(l.dataId).id;return eT(u,s,i,a),l}var tT={kernelName:co,backendName:"wasm",setupFunc:dG,kernelFunc:fG};function Ix(r){let{inputs:e,backend:t}=r,n=b.parseAxisParam(r.attrs.axis,e[0].shape)[0],o=e.map(d=>d.shape);C.assertParamsConsistent(o,n);let s=C.computeOutShape(e.map(d=>d.shape),n),i=e.filter(d=>b.sizeFromShape(d.shape)>0);if(i.length===1)return us({inputs:{x:i[0]},backend:t});let u=t.makeOutput(s,e[0].dtype);if(b.sizeFromShape(s)===0)return u;if(i[0].dtype==="string"){let d=i.map(w=>{let _=[-1,b.sizeFromShape(w.shape.slice(n))];return Ke({inputs:{x:w},backend:t,attrs:{shape:_}})}),f=d.map(w=>({vals:t.readSync(w.dataId),shape:w.shape}));s=C.computeOutShape(d.map(w=>w.shape),1);let h=d[0].shape[0]===1,g=au(f,s,e[0].dtype,h),x=C.computeOutShape(i.map(w=>w.shape),n);u.shape=x;let y=t.dataIdMap.get(u.dataId);return y.stringBytes=C.fromStringArrayToUint8(g),d.forEach(w=>t.disposeData(w.dataId)),u}let l=b.sizeFromShape(i[0].shape.slice(0,n)),a=0,c=i.map(d=>{let f=b.sizeFromShape(d.shape.slice(n));return a+=f,f}),p=i.map(d=>t.typedArrayFromHeap(d)),m=t.typedArrayFromHeap(u);for(let d=0;d<l;d++){let f=d*a;for(let h=0;h<p.length;h++){let g=c[h],x=d*g,y=p[h].subarray(x,x+g);m.set(y,f),f+=g}}return u}var rT={kernelName:yn,backendName:"wasm",kernelFunc:Ix};var nT;function hG(r){nT=r.wasm.cwrap(Br,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function gG(r){let{inputs:e,attrs:t,backend:n}=r,{x:o,filter:s}=e,i=n.dataIdMap.get(o.dataId).id,u=n.dataIdMap.get(s.dataId).id,{strides:l,dilations:a,pad:c,dimRoundingMode:p,dataFormat:m}=t,d=C.convertConv2DDataFormat(m),f=C.computeConv2DInfo(o.shape,s.shape,l,a,c,p,!1,d),h=f.filterHeight,g=f.filterWidth,x=f.padInfo.top,y=f.padInfo.right,w=f.padInfo.bottom,v=f.padInfo.left,_=f.dilationHeight,A=f.dilationWidth,F=f.strideHeight,P=f.strideWidth,M=f.inChannels,B=f.outChannels,U=f.padInfo.type==="SAME"?1:0;if(f.dataFormat!=="channelsLast")throw new Error(`wasm backend Conv2D does not support dataFormat:'${f.dataFormat}'. Please use 'channelsLast'.`);let z=n.makeOutput(f.outShape,"float32"),ne=n.dataIdMap.get(z.dataId).id;return nT(i,o.shape[0],o.shape[1],o.shape[2],u,h,g,x,y,w,v,U,_,A,F,P,M,B,ne),z}var oT={kernelName:Br,backendName:"wasm",setupFunc:hG,kernelFunc:gG};var sT;function xG(r){sT=r.wasm.cwrap(Lr,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function bG(r){let{backend:e,inputs:t,attrs:n}=r,{dy:o,filter:s}=t,{strides:i,pad:u,dataFormat:l,dimRoundingMode:a,inputShape:c}=n,p=1,m=C.convertConv2DDataFormat(l),d=C.computeConv2DInfo(c,s.shape,i,p,u,a,!1,m),{batchSize:f,filterHeight:h,filterWidth:g,inChannels:x,inHeight:y,inWidth:w,outChannels:v,outHeight:_,outWidth:A,strideHeight:F,strideWidth:P}=d,M=h-1-d.padInfo.top,B=g-1-d.padInfo.left,U=d.dataFormat==="channelsLast",z=b.computeStrides(d.inShape),ne=b.computeStrides(o.shape),[ie,me,Ie]=b.computeStrides(s.shape),ae=z[0],_e=U?z[1]:z[2],Ve=U?z[2]:1,et=U?1:z[1],ft=ne[0],qe=U?ne[1]:ne[2],Xe=U?ne[2]:1,Ne=U?1:ne[1],qt=e.makeOutput(d.inShape,"float32"),Ot=e.dataIdMap.get(qt.dataId).id,$r=e.dataIdMap.get(o.dataId).id,qa=e.dataIdMap.get(s.dataId).id;return sT($r,qa,f,h,g,y,w,x,_,A,v,F,P,M,B,ie,me,Ie,ae,_e,Ve,et,ft,qe,Xe,Ne,Ot),qt}var aT={kernelName:Lr,backendName:"wasm",setupFunc:xG,kernelFunc:bG};var iT;function yG(r){iT=r.wasm.cwrap(po,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function CG(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,filter:s}=e,{strides:i,pad:u,dilations:l}=n;if(o.dtype!=="float32")throw new Error(`Tensor x must have dtype float32, got ${o.dtype}`);if(s.dtype!=="float32")throw new Error(`Tensor filter must have dtype float32, got ${s.dtype}`);let a=C.computeConv3DInfo(o.shape,s.shape,i,l,u),c=t.makeOutput(a.outShape,o.dtype);return iT(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(s.dataId).id,t.dataIdMap.get(c.dataId).id,a.batchSize,a.inDepth,a.inHeight,a.inWidth,a.inChannels,a.outDepth,a.outHeight,a.outWidth,a.outChannels,a.strideDepth,a.strideHeight,a.strideWidth,a.dilationDepth,a.dilationHeight,a.dilationWidth,a.filterDepth,a.filterHeight,a.filterWidth,a.padInfo.front,a.padInfo.top,a.padInfo.left),c}var uT={kernelName:po,backendName:"wasm",setupFunc:yG,kernelFunc:CG};var lT;function wG(r){lT=r.wasm.cwrap(mo,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function vG(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,dy:s}=e,{strides:i,pad:u,filterShape:l}=n;if(o.dtype!=="float32")throw new Error(`Tensor dy must have dtype float32, got ${o.dtype}`);if(s.dtype!=="float32")throw new Error(`Tensor filter must have dtype float32, got ${s.dtype}`);let a=C.computeConv3DInfo(o.shape,l,i,1,u),c=t.makeOutput(a.filterShape,s.dtype);return lT(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(s.dataId).id,t.dataIdMap.get(c.dataId).id,a.batchSize,a.inDepth,a.inHeight,a.inWidth,a.inChannels,a.outDepth,a.outHeight,a.outWidth,a.outChannels,a.strideDepth,a.strideHeight,a.strideWidth,a.dilationDepth,a.dilationHeight,a.dilationWidth,a.filterDepth,a.filterHeight,a.filterWidth,a.padInfo.front,a.padInfo.top,a.padInfo.left),c}var cT={kernelName:mo,backendName:"wasm",setupFunc:wG,kernelFunc:vG};var pT;function IG(r){pT=r.wasm.cwrap(fo,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function SG(r){let{inputs:e,backend:t,attrs:n}=r,{dy:o,filter:s}=e,{pad:i,strides:u,inputShape:l}=n;if(o.dtype!=="float32")throw new Error(`Tensor dy must have dtype float32, got ${o.dtype}`);if(s.dtype!=="float32")throw new Error(`Tensor filter must have dtype float32, got ${s.dtype}`);let a=C.computeConv3DInfo(l,s.shape,u,1,i),c=t.makeOutput(a.inShape,o.dtype);return pT(t.dataIdMap.get(s.dataId).id,t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(c.dataId).id,a.batchSize,a.inDepth,a.inHeight,a.inWidth,a.inChannels,a.outDepth,a.outHeight,a.outWidth,a.outChannels,a.strideDepth,a.strideHeight,a.strideWidth,a.dilationDepth,a.dilationHeight,a.dilationWidth,a.filterDepth,a.filterHeight,a.filterWidth,a.padInfo.front,a.padInfo.top,a.padInfo.left),c}var mT={kernelName:fo,backendName:"wasm",setupFunc:IG,kernelFunc:SG};var dT=q("Cos");var fT=q(Cn);var Sx;(function(r){r[r.bilinear=0]="bilinear",r[r.nearest=1]="nearest"})(Sx||(Sx={}));var hT;function _G(r){hT=r.wasm.cwrap(oi,null,["number","number","number","number","array","number","number","number","number","number"])}function kG(r){let{backend:e,inputs:t,attrs:n}=r,{method:o,extrapolationValue:s,cropSize:i}=n,{image:u,boxes:l,boxInd:a}=t,c=l.shape[0],[p,m]=i,d=[c,p,m,u.shape[3]],f=e.dataIdMap.get(u.dataId),h;u.dtype!=="float32"&&(h=kt({backend:e,inputs:{x:u},attrs:{dtype:"float32"}}),f=e.dataIdMap.get(h.dataId));let g=f.id,x=e.dataIdMap.get(l.dataId).id,y=e.dataIdMap.get(a.dataId).id,w=e.makeOutput(d,"float32"),v=e.dataIdMap.get(w.dataId).id,_=new Uint8Array(new Int32Array(u.shape).buffer);return hT(g,x,y,c,_,p,m,Sx[o],s,v),h!=null&&e.disposeData(h.dataId),w}var gT={kernelName:oi,backendName:"wasm",setupFunc:_G,kernelFunc:kG};var xT;function TG(r){xT=r.wasm.cwrap(ho,null,["number","number","number","number","number","number"])}function EG(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{axis:s,exclusive:i,reverse:u}=n,l=o.shape.length;b.assert(o.dtype==="float32"||o.dtype==="int32",()=>`cumprod does not support ${o.dtype} tensors in the WASM backend`);let a=C.getAxesPermutation([s],l),c=o;a!==null&&(c=Ht({inputs:{x:o},attrs:{perm:a},backend:t}));let p=C.getInnerMostAxes(1,l)[0];C.assertAxesAreInnerMostDims("cumprod",[p],l);let m=t.makeOutput(c.shape,c.dtype),d=c.shape[p],f=t.dataIdMap.get(c.dataId).id,h=t.dataIdMap.get(m.dataId).id;xT(f,i?1:0,u?1:0,d,h,Y[o.dtype]);let g=m;if(a!==null){let x=C.getUndoAxesPermutation(a);g=Ht({inputs:{x:m},attrs:{perm:x},backend:t}),t.disposeData(c.dataId),t.disposeData(m.dataId)}return g}var bT={kernelName:ho,backendName:"wasm",setupFunc:TG,kernelFunc:EG};var yT;function NG(r){yT=r.wasm.cwrap(Gr,null,["number","number","number","number","number","number"])}function AG(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{axis:s,exclusive:i,reverse:u}=n,l=o.shape.length;b.assert(o.dtype==="float32"||o.dtype==="int32",()=>`cumsum does not support ${o.dtype} tensors in the WASM backend`);let a=C.getAxesPermutation([s],l),c=o;a!==null&&(c=Ht({inputs:{x:o},attrs:{perm:a},backend:t}));let p=C.getInnerMostAxes(1,l)[0];C.assertAxesAreInnerMostDims("cumsum",[p],l);let m=t.makeOutput(c.shape,c.dtype),d=c.shape[p],f=t.dataIdMap.get(c.dataId).id,h=t.dataIdMap.get(m.dataId).id;yT(f,i?1:0,u?1:0,d,h,Y[o.dtype]);let g=m;if(a!==null){let x=C.getUndoAxesPermutation(a);g=Ht({inputs:{x:m},attrs:{perm:x},backend:t}),t.disposeData(c.dataId),t.disposeData(m.dataId)}return g}var CT={kernelName:Gr,backendName:"wasm",setupFunc:NG,kernelFunc:AG};var wT;function RG(r){wT=r.wasm.cwrap("DenseBincount",null,["number","array","number","number","boolean","number","number","boolean","number"])}function $G(r){let{backend:e,inputs:t,attrs:n}=r,{x:o,weights:s}=t,{size:i,binaryOutput:u}=n,l=s.shape.reduce((m,d)=>m*d,1)!==0,a=o.shape.length===1?[i]:[o.shape[0],i],c=e.makeOutput(a,s.dtype);function p(m){return e.dataIdMap.get(m.dataId).id}return wT(p(o),new Uint8Array(new Int32Array(o.shape).buffer),o.shape.length,i,l,p(s),Y[s.dtype],u,p(c)),c}var vT={kernelName:gl,backendName:"wasm",setupFunc:RG,kernelFunc:$G};var IT;function FG(r){IT=r.wasm.cwrap(si,null,["number","number","number","array","number","array","array","number","number"])}function DG(r){let{backend:e,inputs:t,attrs:n}=r,{x:o}=t,{blockSize:s,dataFormat:i}=n,u=o.shape[0],l=i==="NHWC"?o.shape[1]:o.shape[2],a=i==="NHWC"?o.shape[2]:o.shape[3],c=i==="NHWC"?o.shape[3]:o.shape[1],p=l*s,m=a*s,d=c/(s*s),f=i==="NHWC"?[u,p,m,d]:[u,d,p,m],h=e.makeOutput(f,"float32"),x=e.dataIdMap.get(o.dataId).id,y=new Uint8Array(new Int32Array(b.computeStrides(o.shape)).buffer),w=new Uint8Array(new Int32Array(f).buffer),v=new Uint8Array(new Int32Array(b.computeStrides(f)).buffer),_=e.dataIdMap.get(h.dataId).id;return IT(x,s,i==="NHWC"?1:0,y,o.shape.length-1,w,v,f.length,_),h}var ST={kernelName:si,backendName:"wasm",setupFunc:FG,kernelFunc:DG};var _T;function PG(r){_T=r.wasm.cwrap(Ur,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function MG(r){let{inputs:e,attrs:t,backend:n}=r,{x:o,filter:s}=e,i=n.dataIdMap.get(o.dataId).id,u=n.dataIdMap.get(s.dataId).id,{strides:l,dilations:a,pad:c,dimRoundingMode:p}=t,m=a??[1,1],d=C.computeConv2DInfo(o.shape,s.shape,l,m,c,p,!0),f=d.filterHeight,h=d.filterWidth,g=d.padInfo.top,x=d.padInfo.right,y=d.padInfo.bottom,w=d.padInfo.left,v=d.dilationHeight,_=d.dilationWidth,A=d.strideHeight,F=d.strideWidth,P=d.inChannels,M=d.outChannels,B=d.padInfo.type==="SAME"?1:0;if(d.dataFormat!=="channelsLast")throw new Error(`wasm backend DepthwiseConv2dNative does not support dataFormat:'${d.dataFormat}'. Please use 'channelsLast'.`);let U=n.makeOutput(d.outShape,"float32"),z=n.dataIdMap.get(U.dataId).id;return _T(i,o.shape[0],o.shape[1],o.shape[2],u,f,h,g,x,y,w,B,v,_,A,F,P,M,z),U}var kT={kernelName:Ur,backendName:"wasm",setupFunc:PG,kernelFunc:MG};var TT;function OG(r){TT=r.wasm.cwrap("Diag",null,["number","number","number","number"])}function BG(r){let{inputs:e,backend:t}=r,{x:n}=e,o=b.sizeFromShape(n.shape),s=t.makeOutput([...n.shape,...n.shape],n.dtype);return TT(t.dataIdMap.get(n.dataId).id,Y[n.dtype],o,t.dataIdMap.get(s.dataId).id),s}var ET={kernelName:yl,backendName:"wasm",setupFunc:OG,kernelFunc:BG};var NT;function LG(r){NT=r.wasm.cwrap(go,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function GG(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,filter:s}=e,{strides:i,pad:u,dilations:l}=n;if(o.dtype!==s.dtype)throw new Error(`Dilation2D error: x must have the same dtype as filter. Got ${o.dtype} and ${s.dtype}`);let a=C.computeDilation2DInfo(o.shape,s.shape,i,u,"NHWC",l),c=t.makeOutput(a.outShape,o.dtype);return NT(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(s.dataId).id,t.dataIdMap.get(c.dataId).id,Y[o.dtype],a.batchSize,a.inChannels,a.inHeight,a.inWidth,a.outHeight,a.outWidth,a.strideHeight,a.strideWidth,a.dilationHeight,a.dilationWidth,a.filterHeight,a.filterWidth,a.padInfo.top,a.padInfo.left),c}var AT={kernelName:go,backendName:"wasm",setupFunc:LG,kernelFunc:GG};var RT;function UG(r){RT=r.wasm.cwrap(ii,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function WG(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,filter:s,dy:i}=e,{strides:u,pad:l,dilations:a}=n;if(o.dtype!==s.dtype||o.dtype!==i.dtype)throw new Error(`Dilation2DBackpropFilter error: x must have the same dtype as filter and dy. Got ${o.dtype}, ${s.dtype}, and ${i.dtype}`);let c=C.computeDilation2DInfo(o.shape,s.shape,u,l,"NHWC",a),p=t.makeOutput(s.shape,s.dtype);return RT(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(s.dataId).id,t.dataIdMap.get(i.dataId).id,t.dataIdMap.get(p.dataId).id,Y[o.dtype],c.batchSize,c.inChannels,c.inHeight,c.inWidth,c.outHeight,c.outWidth,c.strideHeight,c.strideWidth,c.dilationHeight,c.dilationWidth,c.filterHeight,c.filterWidth,c.padInfo.top,c.padInfo.left),p}var $T={kernelName:ii,backendName:"wasm",setupFunc:UG,kernelFunc:WG};var FT;function VG(r){FT=r.wasm.cwrap(ai,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function zG(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,filter:s,dy:i}=e,{strides:u,pad:l,dilations:a}=n;if(o.dtype!==s.dtype||o.dtype!==i.dtype)throw new Error(`Dilation2DBackpropInput error: x must have the same dtype as filter and dy. Got ${o.dtype}, ${s.dtype}, and ${i.dtype}`);let c=C.computeDilation2DInfo(o.shape,s.shape,u,l,"NHWC",a),p=t.makeOutput(o.shape,o.dtype);return FT(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(s.dataId).id,t.dataIdMap.get(i.dataId).id,t.dataIdMap.get(p.dataId).id,Y[o.dtype],c.batchSize,c.inChannels,c.inHeight,c.inWidth,c.outHeight,c.outWidth,c.strideHeight,c.strideWidth,c.dilationHeight,c.dilationWidth,c.filterHeight,c.filterWidth,c.padInfo.top,c.padInfo.left),p}var DT={kernelName:ai,backendName:"wasm",setupFunc:VG,kernelFunc:zG};var PT=q("Elu");var MT;function HG(r){MT=r.wasm.cwrap(xo,null,["number","number","number"])}function qG(r){let{inputs:e,backend:t}=r,{dy:n,y:o}=e,s=t.makeOutput(o.shape,"float32"),i=u=>t.dataIdMap.get(u.dataId).id;return MT(i(o),i(n),i(s)),s}var OT={kernelName:xo,backendName:"wasm",setupFunc:HG,kernelFunc:qG};var KG=!1,BT=he(vn,KG,"bool");var LT=q("Erf");var GT=q("Exp","float32");function gm(r){let{inputs:e,attrs:t,backend:n}=r,{input:o}=e,{dim:s}=t,i=o.shape.length,u=o.shape.slice(),l=s;return s<0&&(b.assert(-(i+1)<=s,()=>`Axis must be in the interval [${-(i+1)}, ${i}]`),l=i+s+1),u.splice(l,0,1),Ke({inputs:{x:o},backend:n,attrs:{shape:u}})}var UT={kernelName:In,backendName:"wasm",kernelFunc:gm};var WT=q(Sn,"float32");function _x(r){let{attrs:{shape:e,value:t},backend:n}=r,{attrs:{dtype:o}}=r;o=o||b.inferDtype(t);let s=n.makeOutput(e,o);return n.typedArrayFromHeap(s).fill(t),s}var VT={kernelName:$s,backendName:"wasm",kernelFunc:_x};var zT;function XG(r){zT=r.wasm.cwrap(ui,null,["number","number","number","number","number","number"])}function jG(r){let{inputs:e,backend:t}=r,{image:n}=e,o=t.makeOutput(n.shape,n.dtype),s=t.dataIdMap.get(n.dataId).id,i=t.dataIdMap.get(o.dataId).id,[u,l,a,c]=n.shape;return zT(s,u,l,a,c,i),o}var HT={kernelName:ui,backendName:"wasm",kernelFunc:jG,setupFunc:XG};var qT=q(pr);var YG=!1,KT=he(mr,YG);var XT;function ZG(r){XT=r.wasm.cwrap(bo,null,["number","number","number","number","number","number","number"])}function QG(r){let{backend:e,inputs:t,attrs:n}=r,{varianceEpsilon:o}=n,{x:s,mean:i,variance:u,offset:l,scale:a}=t,c=e.dataIdMap.get(s.dataId).id,p=e.dataIdMap.get(i.dataId).id,m=e.dataIdMap.get(u.dataId).id,d=l!=null?e.dataIdMap.get(l.dataId).id:0,f=a!=null?e.dataIdMap.get(a.dataId).id:0,h=e.makeOutput(s.shape,s.dtype);if(b.sizeFromShape(s.shape)===0)return h;let g=e.dataIdMap.get(h.dataId).id;return XT(c,p,m,d,f,o,g),h}var jT={kernelName:bo,backendName:"wasm",setupFunc:ZG,kernelFunc:QG};var YT;function JG(r){YT=r.wasm.cwrap(Vn,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function eU(r){let{inputs:e,attrs:t,backend:n}=r,{x:o,filter:s,bias:i,preluActivationWeights:u}=e,{strides:l,pad:a,dilations:c,dataFormat:p,dimRoundingMode:m,activation:d,leakyreluAlpha:f}=t,h=C.computeConv2DInfo(o.shape,s.shape,l,c,a,m),g=oo[d];if(g==null)throw new Error(`${d} activation not yet supported for FusedConv2D in the wasm backend.`);let x=n.dataIdMap.get(o.dataId).id,y=n.dataIdMap.get(s.dataId).id,w=h.outChannels,v=0;if(i!=null){let Xe=n.dataIdMap.get(i.dataId);if(Xe.shape.length!==1)throw new Error(`FusedConv2D only supports rank-1 bias but got rank ${Xe.shape.length}.`);if(Xe.shape[0]!==w)throw new Error(`FusedConv2D bias shape (${Xe.shape}) does not match the number of output channels (${w})`);v=Xe.id}let _=h.filterHeight,A=h.filterWidth,F=h.padInfo.top,P=h.padInfo.right,M=h.padInfo.bottom,B=h.padInfo.left,U=h.dilationHeight,z=h.dilationWidth,ne=h.strideHeight,ie=h.strideWidth,me=h.inChannels,Ie=h.padInfo.type==="SAME"?1:0,ae=h.batchSize,_e=h.inHeight,Ve=h.inWidth;if(p!=="NHWC")throw new Error(`wasm backend FusedConv2D does not support dataFormat:'${p}'. Please use 'NHWC'.`);let et=n.makeOutput(h.outShape,"float32"),ft=n.dataIdMap.get(et.dataId).id,qe=u==null?0:n.dataIdMap.get(u.dataId).id;return YT(x,ae,_e,Ve,y,_,A,v,F,P,M,B,Ie,U,z,ne,ie,me,w,g,qe,f||0,ft),et}var ZT={kernelName:Vn,backendName:"wasm",setupFunc:JG,kernelFunc:eU};var QT;function tU(r){QT=r.wasm.cwrap(zn,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function rU(r){let{inputs:e,attrs:t,backend:n}=r,{x:o,filter:s,bias:i,preluActivationWeights:u}=e,{strides:l,pad:a,dilations:c,dataFormat:p,dimRoundingMode:m,activation:d,leakyreluAlpha:f}=t,h=C.computeConv2DInfo(o.shape,s.shape,l,c,a,m,!0),g=oo[d];if(g==null)throw new Error(`${d} activation not yet supported for FusedDepthwiseConv2D in the wasm backend.`);let x=n.dataIdMap.get(o.dataId).id,y=n.dataIdMap.get(s.dataId).id,w=h.outChannels,v=0;if(i!=null){let Xe=n.dataIdMap.get(i.dataId);if(Xe.shape.length!==1)throw new Error(`FusedDepthwiseConv2D only supports rank-1 bias but got rank ${Xe.shape.length}.`);if(Xe.shape[0]!==w)throw new Error(`FusedDepthwiseConv2D bias shape (${Xe.shape}) does not match the number of output channels (${w})`);v=Xe.id}let _=h.filterHeight,A=h.filterWidth,F=h.padInfo.top,P=h.padInfo.right,M=h.padInfo.bottom,B=h.padInfo.left,U=h.dilationHeight,z=h.dilationWidth,ne=h.strideHeight,ie=h.strideWidth,me=h.inChannels,Ie=h.padInfo.type==="SAME"?1:0,ae=h.batchSize,_e=h.inHeight,Ve=h.inWidth;if(p!=="NHWC")throw new Error(`wasm backend FusedDepthwiseConv2D does not support dataFormat:'${p}'. Please use 'NHWC'.`);let et=n.makeOutput(h.outShape,"float32"),ft=n.dataIdMap.get(et.dataId).id,qe=u==null?0:n.dataIdMap.get(u.dataId).id;return QT(x,ae,_e,Ve,y,_,A,v,F,P,M,B,Ie,U,z,ne,ie,me,w,g,qe,f||0,ft),et}var JT={kernelName:zn,backendName:"wasm",setupFunc:tU,kernelFunc:rU};var eE;function nU(r){eE=r.wasm.cwrap(li,null,["number","number","number","number","number","number","array","number"])}function oU(r){let{backend:e,inputs:t}=r,{params:n,indices:o}=t,[s,i,u,l]=cc.prepareAndValidate(n,o),a=e.makeOutput(s,n.dtype);if(i===0)return a;let c=o.shape,p=c[c.length-1],d=e.dataIdMap.get(n.dataId).id,h=e.dataIdMap.get(o.dataId).id,g=new Uint8Array(new Int32Array(l).buffer),x=e.dataIdMap.get(a.dataId).id;return eE(d,Y[n.dtype],h,i,p,u,g,x),a}var tE={kernelName:li,backendName:"wasm",setupFunc:nU,kernelFunc:oU};var rE;function sU(r){rE=r.wasm.cwrap("Gather",null,["number","number","array","number","number","number","array","number"])}function aU(r){let{backend:e,inputs:t,attrs:n}=r,{x:o,indices:s}=t,{axis:i,batchDims:u}=n,l=b.parseAxisParam(i,o.shape)[0],a=e.readSync(s.dataId),c=o.shape[l];for(let M=0;M<a.length;++M){let B=a[M];b.assert(B<=c-1&&B>=0,()=>`GatherV2: the index value ${B} is not in [0, ${c-1}]`)}let p=C.segment_util.collectGatherOpShapeInfo(o,s,l,u),m=Ke({inputs:{x:o},attrs:{shape:[p.batchSize,p.outerSize,p.dimSize,p.sliceSize]},backend:e}),d=b.sizeFromShape(s.shape),f=Ke({inputs:{x:s},attrs:{shape:[p.batchSize,d/p.batchSize]},backend:e}),h=[p.batchSize,p.outerSize,d/p.batchSize,p.sliceSize],g=e.makeOutput(h,o.dtype);if(b.sizeFromShape(o.shape)===0)return g;let x=m.shape.length-1,w=e.dataIdMap.get(m.dataId).id,_=e.dataIdMap.get(f.dataId).id,A=e.dataIdMap.get(g.dataId).id,F=new Uint8Array(new Int32Array(b.computeStrides(m.shape)).buffer),P=new Uint8Array(new Int32Array(b.computeStrides(h)).buffer);return rE(w,Y[o.dtype],F,x,_,p.batchSize,P,A),e.disposeData(m.dataId),e.disposeData(f.dataId),g.shape=p.outputShape,g}var nE={kernelName:_n,backendName:"wasm",setupFunc:sU,kernelFunc:aU};var iU=!1,oE=he(kn,iU,"bool");var uU=!1,sE=he(dr,uU,"bool");var aE=q(Fs,"bool");var iE=q(Ds,"bool");var uE=q(Ps,"bool");var lE;function lU(r){lE=r.wasm.cwrap(Wr,null,["number","number","number","number"])}function cU(r){let{inputs:{x:e},attrs:{alpha:t},backend:n}=r,o=n.dataIdMap.get(e.dataId).id,s=n.makeOutput(e.shape,"float32");if(b.sizeFromShape(e.shape)!==0){let i=n.dataIdMap.get(s.dataId).id;lE(o,Y[e.dtype],t,i)}return s}var cE={kernelName:Wr,backendName:"wasm",setupFunc:lU,kernelFunc:cU};var pU=!1,pE=he(Tn,pU,"bool");var mU=!1,mE=he(En,mU,"bool");var dE;function dU(r){dE=r.wasm.cwrap(ci,null,["number","number","number","number"])}function fU(r){let{attrs:e,backend:t}=r,{start:n,stop:o,num:s}=e,i=Math.floor(s),u=t.makeOutput([i],"float32");return dE(t.dataIdMap.get(u.dataId).id,n,o,i),u}var fE={kernelName:ci,backendName:"wasm",setupFunc:dU,kernelFunc:fU};var hE=q("Log");var gE=q(Ms);var hU=!1,xE=he(Os,hU,"bool");var bE=q(Bs);var gU=!1,yE=he(wl,gU,"bool");var xU=!1,CE=he(rb,xU,"bool");var wE;function bU(r){wE=r.wasm.cwrap("LRN",null,["number","number","number","number","number","number","number"])}function yU(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{depthRadius:s,bias:i,alpha:u,beta:l}=n;if(o.dtype!=="float32")throw new Error("LRN error: x must have dtype float32");let a=t.makeOutput(o.shape,o.dtype);return wE(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(a.dataId).id,o.shape[3],s,i,u,l),a}var vE={kernelName:"LRN",backendName:"wasm",setupFunc:bU,kernelFunc:yU};var IE;function CU(r){IE=r.wasm.cwrap(yo,null,["number","number","number","number","number","number","number","number","number"])}function wU(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,y:s,dy:i}=e,{depthRadius:u,bias:l,alpha:a,beta:c}=n;if(o.dtype!=="float32"||s.dtype!=="float32"||i.dtype!=="float32")throw new Error("LRNGrad error: x, y, and dy must have dtype float32");let p=t.makeOutput(o.shape,o.dtype);return IE(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(s.dataId).id,t.dataIdMap.get(i.dataId).id,t.dataIdMap.get(p.dataId).id,i.shape[3],u,l,a,c),p}var SE={kernelName:yo,backendName:"wasm",setupFunc:CU,kernelFunc:wU};var _E;function vU(r){_E=r.wasm.cwrap("Max",null,["number","number","number","number"])}function IU(r){let{backend:e,inputs:t,attrs:n}=r,{reductionIndices:o,keepDims:s}=n,{x:i}=t,l=e.dataIdMap.get(i.dataId).id,a=i,{transposed:c,axes:p,originalAxes:m,inputWasTransposed:d}=yt(i,o,e);if(d){let w=e.dataIdMap.get(c.dataId).id;a=c,l=w}let f=a.shape.length;C.assertAxesAreInnerMostDims("max",p,f);let[h,g]=C.computeOutAndReduceShapes(a.shape,p),x=b.sizeFromShape(g),y=e.makeOutput(h,i.dtype);if(b.sizeFromShape(a.shape)!==0){let w=e.dataIdMap.get(y.dataId).id;_E(l,Y[i.dtype],x,w)}if(d&&e.disposeData(c.dataId),s){let w=C.expandShapeToKeepDim(y.shape,m);y.shape=w}return y}var kE={kernelName:"Max",backendName:"wasm",setupFunc:vU,kernelFunc:IU};var SU=!1,TE=he(fr,SU);var EE;function _U(r){EE=r.wasm.cwrap(Vr,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function kU(r){let{inputs:e,attrs:t,backend:n}=r,o=e.x,s=n.dataIdMap.get(o.dataId).id;b.assert(o.dtype==="float32",()=>`Error in MaxPool: only float32 input is supported. Got ${o.dtype}.`);let{filterSize:i,strides:u,pad:l,dimRoundingMode:a}=t,c=C.computePool2DInfo(o.shape,i,u,1,l,a),p=c.filterHeight,m=c.filterWidth,d=c.padInfo.top,f=c.padInfo.right,h=c.padInfo.bottom,g=c.padInfo.left,x=c.dilationHeight,y=c.dilationWidth,w=c.strideHeight,v=c.strideWidth,_=c.inChannels,A=c.outChannels;if(c.dataFormat!=="channelsLast")throw new Error(`wasm backend does not support dataFormat:'${c.dataFormat}'. Please use 'channelsLast'.`);let F=n.makeOutput(c.outShape,"float32"),P=n.dataIdMap.get(F.dataId).id;return EE(s,o.shape[0],o.shape[1],o.shape[2],p,m,d,f,h,g,x,y,w,v,_,A,P),F}var NE={kernelName:Vr,backendName:"wasm",setupFunc:_U,kernelFunc:kU};var AE;function TU(r){AE=r.wasm.cwrap("MaxPool3D",null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function EU(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{filterSize:s,strides:i,pad:u,dimRoundingMode:l,dataFormat:a}=n,c=C.computePool3DInfo(o.shape,s,i,1,u,l,a),p=t.makeOutput(c.outShape,o.dtype);return AE(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(p.dataId).id,c.batchSize,c.inChannels,c.inDepth,c.inHeight,c.inWidth,c.outDepth,c.outHeight,c.outWidth,c.strideDepth,c.strideHeight,c.strideWidth,c.dilationDepth,c.dilationHeight,c.dilationWidth,c.effectiveFilterDepth,c.effectiveFilterHeight,c.effectiveFilterWidth,c.padInfo.front,c.padInfo.top,c.padInfo.left),p}var RE={kernelName:Gs,backendName:"wasm",setupFunc:TU,kernelFunc:EU};var $E;function NU(r){$E=r.wasm.cwrap("MaxPool3DGrad",null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function AU(r){let{inputs:e,backend:t,attrs:n}=r,{dy:o,input:s}=e,{filterSize:i,strides:u,pad:l,dimRoundingMode:a}=n,c=C.computePool3DInfo(s.shape,i,u,1,l,a),p=t.makeOutput(s.shape,s.dtype);return $E(t.dataIdMap.get(s.dataId).id,t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(p.dataId).id,c.batchSize,c.inChannels,c.inDepth,c.inHeight,c.inWidth,c.outDepth,c.outHeight,c.outWidth,c.strideDepth,c.strideHeight,c.strideWidth,c.dilationDepth,c.dilationHeight,c.dilationWidth,c.effectiveFilterDepth,c.effectiveFilterHeight,c.effectiveFilterWidth,c.padInfo.front,c.padInfo.top,c.padInfo.left),p}var FE={kernelName:Us,backendName:"wasm",setupFunc:NU,kernelFunc:AU};var DE;function RU(r){DE=r.wasm.cwrap("MaxPoolGrad",null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function $U(r){let{inputs:e,backend:t,attrs:n}=r,{dy:o,input:s}=e,{filterSize:i,strides:u,pad:l,dimRoundingMode:a}=n,c=C.computePool2DInfo(s.shape,i,u,1,l,a),p=t.makeOutput(s.shape,s.dtype);return DE(t.dataIdMap.get(s.dataId).id,t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(p.dataId).id,c.batchSize,c.inChannels,c.inHeight,c.inWidth,c.outHeight,c.outWidth,c.strideHeight,c.strideWidth,c.dilationHeight,c.dilationWidth,c.effectiveFilterHeight,c.effectiveFilterWidth,c.padInfo.top,c.padInfo.left),p}var PE={kernelName:Ls,backendName:"wasm",setupFunc:RU,kernelFunc:$U};var ME;function FU(r){ME=r.wasm.cwrap("MaxPoolWithArgmax",null,["number","number","number","number","boolean","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function DU(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{filterSize:s,strides:i,pad:u,includeBatchInIndex:l}=n;b.assert(o.shape.length===4,()=>`Error in maxPool: input must be rank 4 but got rank ${o.shape.length}.`);let a=[1,1];b.assert(C.eitherStridesOrDilationsAreOne(i,a),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${i} and dilations '${a}'`);let c=C.computePool2DInfo(o.shape,s,i,[1,1],u),p=t.makeOutput(c.outShape,o.dtype),m=t.makeOutput(c.outShape,"int32");return ME(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(p.dataId).id,t.dataIdMap.get(m.dataId).id,Y[o.dtype],l,c.batchSize,c.inChannels,c.inHeight,c.inWidth,c.outHeight,c.outWidth,c.strideHeight,c.strideWidth,c.dilationHeight,c.dilationWidth,c.effectiveFilterHeight,c.effectiveFilterWidth,c.padInfo.top,c.padInfo.left),[p,m]}var OE={kernelName:vl,backendName:"wasm",setupFunc:FU,kernelFunc:DU};var BE;function PU(r){BE=r.wasm.cwrap(zr,null,["number, number, number"])}function MU(r){let{backend:e,inputs:t,attrs:n}=r,{axis:o,keepDims:s}=n,{x:i}=t,u=e.dataIdMap.get(i.dataId).id,l=u,a=i,{transposed:c,axes:p,originalAxes:m,inputWasTransposed:d}=yt(i,o,e),f=p;if(d){let v=e.dataIdMap.get(c.dataId).id;v!==u&&(a=c,l=v,f=C.getInnerMostAxes(f.length,a.shape.length))}C.assertAxesAreInnerMostDims("mean",f,a.shape.length);let[h,g]=C.computeOutAndReduceShapes(a.shape,f),x=b.sizeFromShape(g),y=a;a.dtype!=="float32"&&(y=kt({backend:e,inputs:{x:a},attrs:{dtype:"float32"}}),l=e.dataIdMap.get(y.dataId).id);let w=e.makeOutput(h,"float32");if(b.sizeFromShape(a.shape)!==0){let v=e.dataIdMap.get(w.dataId).id;BE(l,x,v)}if(d&&e.disposeData(c.dataId),s){let v=C.expandShapeToKeepDim(w.shape,m);w.shape=v}return a.dtype!=="float32"&&e.disposeData(y.dataId),w}var LE={kernelName:zr,backendName:"wasm",setupFunc:PU,kernelFunc:MU};var GE;function OU(r){GE=r.wasm.cwrap("Min",null,["number","number","number","number"])}function BU(r){let{backend:e,inputs:t,attrs:n}=r,{axis:o,keepDims:s}=n,{x:i}=t,u=e.dataIdMap.get(i.dataId).id,l=u,a=i,{transposed:c,axes:p,originalAxes:m,inputWasTransposed:d}=yt(i,o,e);if(d){let w=e.dataIdMap.get(c.dataId).id;w!==u&&(a=c,l=w)}let f=a.shape.length;C.assertAxesAreInnerMostDims("min",p,f);let[h,g]=C.computeOutAndReduceShapes(a.shape,p),x=b.sizeFromShape(g),y=e.makeOutput(h,a.dtype);if(b.sizeFromShape(a.shape)!==0){let w=e.dataIdMap.get(y.dataId).id;GE(l,Y[i.dtype],x,w)}if(d&&e.disposeData(c.dataId),s){let w=C.expandShapeToKeepDim(y.shape,m);y.shape=w}return y}var UE={kernelName:"Min",backendName:"wasm",setupFunc:OU,kernelFunc:BU};var LU=!1,WE=he(Nn,LU);var kx;(function(r){r[r.reflect=0]="reflect",r[r.symmetric=1]="symmetric"})(kx||(kx={}));var VE;function GU(r){VE=r.wasm.cwrap(Co,null,["number","array","number","number","array","array","number","number"])}function UU(r){let{inputs:{x:e},backend:t,attrs:{paddings:n,mode:o}}=r,s=n.map((f,h)=>f[0]+e.shape[h]+f[1]),i=t.dataIdMap.get(e.dataId).id,u=t.makeOutput(s,e.dtype),l=t.dataIdMap.get(u.dataId).id,a=new Uint8Array(new Int32Array(e.shape).buffer),c=n.map(f=>f[0]),p=n.map(f=>f[1]),m=new Uint8Array(new Int32Array(c).buffer),d=new Uint8Array(new Int32Array(p).buffer);return VE(i,a,e.shape.length,Y[e.dtype],m,d,kx[o],l),u}var zE={kernelName:Co,backendName:"wasm",kernelFunc:UU,setupFunc:GU};var HE;function WU(r){HE=r.wasm.cwrap(Yr,null,["number","number","number","number"])}function Tx(r){let{backend:e,inputs:{logits:t},attrs:{dim:n}}=r,o=e.dataIdMap.get(t.dataId).id,s=e.makeOutput(t.shape,t.dtype),i=e.dataIdMap.get(s.dataId).id,u=t.shape[n],l=b.sizeFromShape(t.shape)/u;return b.sizeFromShape(s.shape)===0||HE(o,i,u,l),s}var qE={kernelName:Yr,backendName:"wasm",setupFunc:WU,kernelFunc:Tx};var KE;function VU(r){KE=r.wasm.cwrap(pi,null,["number","number","number","number","number","number"])}function zU(r){let{inputs:e,backend:t,attrs:n}=r,{logits:o}=e,{numSamples:s,seed:i,normalized:u}=n;if(o.dtype!=="float32")throw new Error(`Tensor logits must have dtype float32, got ${o.dtype}`);let l=u?o:Tx({inputs:{logits:o},backend:t,attrs:{dim:o.shape.length-1}}),[a,c]=l.shape,p=t.makeOutput([a,s],"int32");return KE(t.dataIdMap.get(l.dataId).id,a,c,s,i,t.dataIdMap.get(p.dataId).id),u||t.disposeData(l.dataId),p}var XE={kernelName:pi,backendName:"wasm",setupFunc:VU,kernelFunc:zU};var jE=he("Mod",!0);var HU=!0,YE=he(hr,HU);var ZE=q("Neg");function Ha(r,e){let t=new Int32Array(r.wasm.HEAPU8.buffer,e,4),n=t[0],o=t[1],s=t[2],i=t[3];return r.wasm._free(e),{pSelectedIndices:n,selectedSize:o,pSelectedScores:s,pValidOutputs:i}}var QE;function qU(r){QE=r.wasm.cwrap(mi,"number",["number","number","number","number","number"])}function KU(r){let{backend:e,inputs:t,attrs:n}=r,{iouThreshold:o,maxOutputSize:s,scoreThreshold:i}=n,{boxes:u,scores:l}=t,a=e.dataIdMap.get(u.dataId).id,c=e.dataIdMap.get(l.dataId).id,p=QE(a,c,s,o,i),{pSelectedIndices:m,selectedSize:d,pSelectedScores:f,pValidOutputs:h}=Ha(e,p);return e.wasm._free(f),e.wasm._free(h),e.makeOutput([d],"int32",m)}var JE={kernelName:mi,backendName:"wasm",setupFunc:qU,kernelFunc:KU};var eN;function XU(r){eN=r.wasm.cwrap(di,"number",["number","number","number","number","number","bool"])}function jU(r){let{backend:e,inputs:t,attrs:n}=r,{iouThreshold:o,maxOutputSize:s,scoreThreshold:i,padToMaxOutputSize:u}=n,{boxes:l,scores:a}=t,c=e.dataIdMap.get(l.dataId).id,p=e.dataIdMap.get(a.dataId).id,m=eN(c,p,s,o,i,u),{pSelectedIndices:d,selectedSize:f,pSelectedScores:h,pValidOutputs:g}=Ha(e,m);e.wasm._free(h);let x=e.makeOutput([f],"int32",d),y=e.makeOutput([],"int32",g);return[x,y]}var tN={kernelName:di,backendName:"wasm",setupFunc:XU,kernelFunc:jU};var rN;function YU(r){rN=r.wasm.cwrap(fi,"number",["number","number","number","number","number","number"])}function ZU(r){let{backend:e,inputs:t,attrs:n}=r,{iouThreshold:o,maxOutputSize:s,scoreThreshold:i,softNmsSigma:u}=n,{boxes:l,scores:a}=t,c=e.dataIdMap.get(l.dataId).id,p=e.dataIdMap.get(a.dataId).id,m=rN(c,p,s,o,i,u),{pSelectedIndices:d,selectedSize:f,pSelectedScores:h,pValidOutputs:g}=Ha(e,m);e.wasm._free(g);let x=e.makeOutput([f],"int32",d),y=e.makeOutput([f],"float32",h);return[x,y]}var nN={kernelName:fi,backendName:"wasm",setupFunc:YU,kernelFunc:ZU};var QU=!1,oN=he(Ws,QU,"bool");var sN;function JU(r){sN=r.wasm.cwrap(Hr,null,["number","number","number","number","number"])}function eW(r){let{inputs:e,backend:t,attrs:n}=r,{indices:o}=e,{dtype:s,depth:i,onValue:u,offValue:l}=n,a=t.makeOutput([...o.shape,i],s),c=t.dataIdMap.get(a.dataId).id,m=t.dataIdMap.get(o.dataId).id;return sN(m,i,u,l,c),a}var aN={kernelName:Hr,backendName:"wasm",setupFunc:JU,kernelFunc:eW};function tW(r){let{inputs:{x:e},backend:t}=r,n=t.makeOutput(e.shape,e.dtype);return t.typedArrayFromHeap(n).fill(1),n}var iN={kernelName:Vs,backendName:"wasm",kernelFunc:tW};function rW(r){let{inputs:e,backend:t,attrs:n}=r,{axis:o}=n;if(e.length===1)return gm({inputs:{input:e[0]},backend:t,attrs:{dim:o}});let s=e[0].shape,i=e[0].dtype;e.forEach(c=>{b.assertShapesMatch(s,c.shape,"All tensors passed to stack must have matching shapes"),b.assert(i===c.dtype,()=>"All tensors passed to stack must have matching dtypes")});let u=[],l=e.map(c=>{let p=gm({inputs:{input:c},backend:t,attrs:{dim:o}});return u.push(p),p}),a=Ix({inputs:l,backend:t,attrs:{axis:o}});return u.forEach(c=>t.disposeData(c.dataId)),a}var uN={kernelName:An,backendName:"wasm",kernelFunc:rW};var lN;function nW(r){lN=r.wasm.cwrap(qr,null,["number","array","number","number","array","array","number","number"])}function oW(r){let{inputs:{x:e},backend:t,attrs:{paddings:n,constantValue:o}}=r,s=n.map((h,g)=>h[0]+e.shape[g]+h[1]);if(b.sizeFromShape(e.shape)===0)return _x({backend:t,attrs:{shape:s,value:o,dtype:e.dtype}});let i=t.dataIdMap.get(e.dataId).id,u=t.makeOutput(s,e.dtype),a=t.dataIdMap.get(u.dataId).id,c=new Uint8Array(new Int32Array(e.shape).buffer),p=n.map(h=>h[0]),m=n.map(h=>h[1]),d=new Uint8Array(new Int32Array(p).buffer),f=new Uint8Array(new Int32Array(m).buffer);return lN(i,c,e.shape.length,Y[e.dtype],d,f,o,a),u}var xm={kernelName:qr,backendName:"wasm",kernelFunc:oW,setupFunc:nW};var sW=!1,cN=he("Pow",sW);var pN;function aW(r){pN=r.wasm.cwrap(Kr,null,["number","number","number"])}function iW(r){let{inputs:e,backend:t}=r,{x:n,alpha:o}=e,s=t.dataIdMap.get(n.dataId).id,i=t.dataIdMap.get(o.dataId).id,u=s,l=n,a=l;l.dtype!=="float32"&&(a=kt({backend:t,inputs:{x:n},attrs:{dtype:"float32"}}),u=t.dataIdMap.get(a.dataId).id);let c=t.makeOutput(n.shape,"float32"),p=t.dataIdMap.get(c.dataId).id;return pN(u,i,p),l.dtype!=="float32"&&t.disposeData(a.dataId),c}var mN={kernelName:Kr,backendName:"wasm",setupFunc:aW,kernelFunc:iW};var dN;function uW(r){dN=r.wasm.cwrap(Rn,null,["number","number","number","number"])}function lW(r){let{backend:e,inputs:t,attrs:n}=r,{axis:o,keepDims:s}=n,{x:i}=t,u=e.dataIdMap.get(i.dataId).id,l=u,a=i,{transposed:c,axes:p,originalAxes:m,inputWasTransposed:d}=yt(i,o,e),f=p;if(d){let w=e.dataIdMap.get(c.dataId).id;w!==u&&(a=c,l=w,f=C.getInnerMostAxes(f.length,a.shape.length))}C.assertAxesAreInnerMostDims("prod",f,a.shape.length);let[h,g]=C.computeOutAndReduceShapes(a.shape,f),x=b.sizeFromShape(g),y=e.makeOutput(h,a.dtype);if(b.sizeFromShape(a.shape)!==0){let w=e.dataIdMap.get(y.dataId).id;dN(l,x,Y[y.dtype],w)}if(d&&e.disposeData(c.dataId),s){let w=C.expandShapeToKeepDim(y.shape,m);y.shape=w}return y}var fN={kernelName:Rn,backendName:"wasm",setupFunc:uW,kernelFunc:lW};var cW=r=>{let{backend:e,attrs:t}=r,{start:n,stop:o,step:s,dtype:i}=t,u=uu(n,o,s,i),l=e.makeOutput([u.length],i);return e.typedArrayFromHeap(l).set(u),l},hN={kernelName:Il,backendName:"wasm",kernelFunc:cW};var pW=!0,gN=he(wn,pW);var xN=q(zs);var bN=q($n);var yN=q(Dn);var CN;function mW(r){CN=r.wasm.cwrap(Io,null,["number","number","number","number","number","number","number","number","number","number"])}function dW(r){let{backend:e,inputs:t,attrs:n}=r,{images:o}=t,{alignCorners:s,halfPixelCenters:i,size:u}=n,[l,a]=u,[c,p,m,d]=o.shape,f=[c,l,a,d],h=e.dataIdMap.get(o.dataId),g;h.dtype!=="float32"&&(g=kt({backend:e,inputs:{x:o},attrs:{dtype:"float32"}}),h=e.dataIdMap.get(g.dataId));let x=h.id,y=e.makeOutput(f,"float32");if(b.sizeFromShape(o.shape)===0)return y;let w=e.dataIdMap.get(y.dataId).id;return CN(x,c,p,m,d,l,a,s?1:0,i?1:0,w),g!=null&&e.disposeData(g.dataId),y}var wN={kernelName:Io,backendName:"wasm",setupFunc:mW,kernelFunc:dW};var vN;function fW(r){vN=r.wasm.cwrap(So,null,["number","number","number","array","array","boolean"])}function hW(r){let{inputs:e,backend:t,attrs:n}=r,{images:o,dy:s}=e,{alignCorners:i}=n,u=t.makeOutput(o.shape,"float32"),l=t.dataIdMap.get(o.dataId),a;return l.dtype!=="float32"&&(a=kt({backend:t,inputs:{x:o},attrs:{dtype:"float32"}}),l=t.dataIdMap.get(a.dataId)),vN(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(s.dataId).id,t.dataIdMap.get(u.dataId).id,new Uint8Array(new Int32Array(o.shape).buffer),new Uint8Array(new Int32Array(s.shape).buffer),i),a!=null&&t.disposeData(a.dataId),u}var IN={kernelName:So,backendName:"wasm",setupFunc:fW,kernelFunc:hW};var SN;function gW(r){SN=r.wasm.cwrap(wo,null,["number","number","number","number","number","number","number","number","number","number"])}function xW(r){let{backend:e,inputs:t,attrs:n}=r,{images:o}=t,{alignCorners:s,halfPixelCenters:i,size:u}=n,[l,a]=u,[c,p,m,d]=o.shape,f=[c,l,a,d],h=e.makeOutput(f,"float32");if(b.sizeFromShape(o.shape)===0)return h;let g=e.dataIdMap.get(o.dataId),x;g.dtype!=="float32"&&(x=kt({backend:e,inputs:{x:o},attrs:{dtype:"float32"}}),g=e.dataIdMap.get(x.dataId));let y=g.id,w=e.dataIdMap.get(h.dataId).id;return SN(y,c,p,m,d,l,a,s?1:0,i?1:0,w),x!=null&&e.disposeData(x.dataId),h}var _N={kernelName:wo,backendName:"wasm",setupFunc:gW,kernelFunc:xW};var kN;function bW(r){kN=r.wasm.cwrap(vo,null,["number","number","number","array","array","boolean"])}function yW(r){let{inputs:e,backend:t,attrs:n}=r,{images:o,dy:s}=e,{alignCorners:i}=n,u=t.makeOutput(o.shape,"float32"),l=t.dataIdMap.get(o.dataId),a;return l.dtype!=="float32"&&(a=kt({backend:t,inputs:{x:o},attrs:{dtype:"float32"}}),l=t.dataIdMap.get(a.dataId)),kN(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(s.dataId).id,t.dataIdMap.get(u.dataId).id,new Uint8Array(new Int32Array(o.shape).buffer),new Uint8Array(new Int32Array(s.shape).buffer),i),a!=null&&t.disposeData(a.dataId),u}var TN={kernelName:vo,backendName:"wasm",setupFunc:bW,kernelFunc:yW};var EN;function CW(r){EN=r.wasm.cwrap(Xr,null,["number","array","number","array","number","number"])}function wW(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{dims:s}=n,i=b.parseAxisParam(s,o.shape);if(o.shape.length===0)return us({inputs:{x:o},backend:t});let u=t.makeOutput(o.shape,o.dtype),l=t.dataIdMap.get(o.dataId).id,a=t.dataIdMap.get(u.dataId).id,c=new Uint8Array(new Int32Array(i).buffer),p=new Uint8Array(new Int32Array(o.shape).buffer);EN(l,c,i.length,p,o.shape.length,a);let m=Ke({inputs:{x:u},attrs:{shape:o.shape},backend:t});return t.disposeData(u.dataId),m}var NN={kernelName:Xr,backendName:"wasm",kernelFunc:wW,setupFunc:CW};var AN;function vW(r){AN=r.wasm.cwrap(Si,null,["number","number","number","number","number","number","number","number","array","number","number"])}function IW(r){let{inputs:e,backend:t,attrs:n}=r,{image:o}=e,{radians:s,fillValue:i,center:u}=n,l=t.makeOutput(o.shape,o.dtype),a=t.dataIdMap.get(o.dataId).id,c=t.dataIdMap.get(l.dataId).id,[p,m,d,f]=o.shape,[h,g]=C.getImageCenter(u,m,d),x=i===0,y=255,w=typeof i=="number"?[i,i,i,x?0:y]:[...i,y],v=new Uint8Array(new Int32Array(w).buffer);return AN(a,p,m,d,f,s,h,g,v,w.length,c),l}var RN={kernelName:Si,backendName:"wasm",kernelFunc:IW,setupFunc:vW};var $N=q(Hs);var FN=q(gr);var DN;function SW(r){DN=r.wasm.cwrap(gi,null,["number","number","number","number","number","number","array","number","number"])}function _W(r){let{backend:e,inputs:t,attrs:n}=r,{indices:o,updates:s}=t,{shape:i}=n,u=e.makeOutput(i,s.dtype);if(b.sizeFromShape(i)===0)return u;let{sliceRank:l,numUpdates:a,sliceSize:c,strides:p,outputSize:m}=Ia.calculateShapes(s,o,i),f=e.dataIdMap.get(o.dataId).id,g=e.dataIdMap.get(s.dataId).id,x=new Uint8Array(new Int32Array(p).buffer),y=e.dataIdMap.get(u.dataId).id;return DN(f,g,Y[s.dtype],l,a,c,x,m,y),u}var PN={kernelName:gi,backendName:"wasm",setupFunc:SW,kernelFunc:_W};var MN;function kW(r){MN=r.wasm.cwrap(bi,null,["number","number","number","number","number","number","bool","number"])}function TW(r){let{inputs:e,backend:t,attrs:n}=r,{sortedSequence:o,values:s}=e,{side:i}=n;if(o.dtype!==s.dtype)throw new Error(`SearchSorted error: sorted_sequence must have the same dtype as values. Got ${o.dtype} and ${s.dtype}`);let u=t.makeOutput(s.shape,"int32");function l(a){return t.dataIdMap.get(a.dataId).id}return MN(l(o),l(s),o.shape[0],o.shape[1],s.shape[1],Y[o.dtype],i==="left",l(u)),u}var ON={kernelName:bi,backendName:"wasm",setupFunc:kW,kernelFunc:TW};var BN;function EW(r){BN=r.wasm.cwrap("SelectV2",null,["number","number","number","number","number"])}function NW(r){let{inputs:e,backend:t}=r,{condition:n,t:o,e:s}=e,i=t.dataIdMap.get(n.dataId).id,u=t.dataIdMap.get(o.dataId).id,l=t.dataIdMap.get(s.dataId).id,a=t.makeOutput(o.shape,o.dtype),c=t.dataIdMap.get(a.dataId).id,p=n.shape.length,m=o.shape.length,d=p===0||p>1||m===1?1:b.sizeFromShape(o.shape.slice(1));return BN(i,u,l,d,c),a}var LN={kernelName:Pn,backendName:"wasm",kernelFunc:NW,setupFunc:EW};var GN=q(qs);var UN;function AW(r){UN=r.wasm.cwrap(xr,null,["number","number"])}function RW(r){let{backend:e,inputs:{x:t}}=r,n=e.dataIdMap.get(t.dataId).id,o=e.makeOutput(t.shape,t.dtype),s=e.dataIdMap.get(o.dataId).id;return b.sizeFromShape(o.shape)===0||UN(n,s),o}var WN={kernelName:"Sigmoid",backendName:"wasm",setupFunc:AW,kernelFunc:RW};var VN=q(Ks);var zN=q("Sin");var HN=q(Mn);var qN=q(Xs);function $W(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{blockShape:s,paddings:i}=n,u=b.sizeFromShape(s),l=[[0,0]];l.push(...i);for(let A=1+s.length;A<o.shape.length;++A)l.push([0,0]);let a=xm.kernelFunc({inputs:{x:o},backend:t,attrs:{paddings:l,constantValue:0}}),c=C.getReshaped(a.shape,s,u,!1),p=C.getPermuted(c.length,s.length,!1),m=C.getReshapedPermuted(a.shape,s,u,!1),h=Ke({inputs:{x:a},backend:t,attrs:{shape:c}}),y=Ht({inputs:{x:h},backend:t,attrs:{perm:p}}),_=Ke({inputs:{x:y},backend:t,attrs:{shape:m}});return t.disposeData(a.dataId),t.disposeData(h.dataId),t.disposeData(y.dataId),_}var KN={kernelName:On,backendName:"wasm",kernelFunc:$W};var XN;function FW(r){XN=r.wasm.cwrap("SparseFillEmptyRows","number",["number","number","number","number","number","number","number","number","number","number","number","number"])}function DW(r){let{backend:e,inputs:t}=r,{indices:n,values:o,denseShape:s,defaultValue:i}=t,u=n.shape[0],l=n.shape[1],a=e.readSync(s.dataId)[0],c=[u+a,l],p=e.dataIdMap.get(n.dataId).id,m=e.dataIdMap.get(o.dataId).id,d=e.dataIdMap.get(i.dataId).id,f=e.makeOutput(c,n.dtype),h=e.dataIdMap.get(f.dataId).id,g=e.makeOutput(c.slice(0,1),o.dtype),x=e.dataIdMap.get(g.dataId).id,y=e.makeOutput([a],"bool"),w=e.dataIdMap.get(y.dataId).id,v=e.makeOutput([u],n.dtype),_=e.dataIdMap.get(v.dataId).id,A=e.makeOutput([4],"int32"),F=e.dataIdMap.get(A.dataId).id,P=XN(p,m,Y[o.dtype],u,a,l,d,h,x,w,_,F),M=e.readSync(A.dataId),B;switch(M[0]){case 1:{B=C.getSparseFillEmptyRowsIndicesDenseShapeMismatch(M[1]);break}case 2:{B=C.getSparseFillEmptyRowsNegativeIndexErrorMessage(M[1],M[2]);break}case 3:B=C.getSparseFillEmptyRowsOutOfRangeIndexErrorMessage(M[1],M[2],M[3]);break;default:B=""}if(e.disposeData(A.dataId),B)throw e.disposeData(f.dataId),e.disposeData(g.dataId),e.disposeData(y.dataId),e.disposeData(v.dataId),new Error(B);let U=f,z=g;return P!==c[0]&&(U=Qt({inputs:{x:f},attrs:{begin:0,size:[P,l]},backend:e}),z=Qt({inputs:{x:g},attrs:{begin:0,size:P},backend:e}),e.disposeData(f.dataId),e.disposeData(g.dataId)),[U,z,y,v]}var jN={kernelName:Sl,backendName:"wasm",setupFunc:FW,kernelFunc:DW};var YN;function PW(r){YN=r.wasm.cwrap(yi,null,["number","number","number","number","number","number","number"])}function MW(r){let{backend:e,inputs:t}=r,{inputIndices:n,inputShape:o,newShape:s}=t;if(n.shape.length!==2)throw new Error(`Input indices should be a matrix but received shape
        ${n.shape}`);if(o.shape.length!==1)throw new Error(`Input shape should be a vector but received shape
        ${o.shape}`);if(s.shape.length!==1)throw new Error(`Target shape should be a vector but received shape ${s.shape}`);let i=e.dataIdMap.get(n.dataId).id,u=e.dataIdMap.get(o.dataId).id,l=e.dataIdMap.get(s.dataId).id,a=n.shape[0],c=b.sizeFromShape(s.shape),p=e.makeOutput([a,c],n.dtype),m=e.dataIdMap.get(p.dataId).id,d=e.makeOutput([c],s.dtype),f=e.dataIdMap.get(d.dataId).id,h=e.makeOutput([3],"int32"),g=e.dataIdMap.get(h.dataId).id;YN(i,u,l,a,m,f,g);let x=e.readSync(h.dataId),y;switch(x[0]){case 0:{y=C.getSparseReshapeMultipleNegativeOneOutputDimErrorMessage(x[1],x[2]);break}case 1:{y=C.getSparseReshapeNegativeOutputDimErrorMessage(x[1],x[2]);break}case 2:y=C.getSparseReshapeEmptyTensorZeroOutputDimErrorMessage();break;case 3:{let w=Array.from(e.readSync(o.dataId)),v=Array.from(e.readSync(d.dataId));y=C.getSparseReshapeInputOutputMultipleErrorMessage(w,v);break}case 4:{let w=Array.from(e.readSync(o.dataId)),v=Array.from(e.readSync(d.dataId));y=C.getSparseReshapeInputOutputMismatchErrorMessage(w,v);break}default:y=""}if(e.disposeData(h.dataId),y)throw e.disposeData(p.dataId),e.disposeData(d.dataId),new Error(y);return[p,d]}var ZN={kernelName:yi,backendName:"wasm",setupFunc:PW,kernelFunc:MW};var QN;function bm(r){QN=r.wasm.cwrap("SparseSegmentReduction",null,["number","number","number","number","number","number","number","number","number"])}function ym(r,e){let{backend:t,inputs:n}=r,{data:o,indices:s,segmentIds:i}=n,u=s.shape[0],l=t.readSync(i.dataId,u-1,u)[0],c=u>0?l+1:0;if(c<0)throw new Error(C.getSparseSegmentReductionNegativeSegmentIdsErrorMessage());let p=o.shape.slice();p[0]=c;let m=t.dataIdMap.get(o.dataId).id,d=t.dataIdMap.get(s.dataId).id,f=t.dataIdMap.get(i.dataId).id,h=t.makeOutput(p,o.dtype),g=t.dataIdMap.get(h.dataId).id,x=t.makeOutput([4],"int32"),y=t.dataIdMap.get(x.dataId).id;QN(m,Y[o.dtype],o.shape[0],d,f,g,y,e,0);let w=t.readSync(x.dataId),v;switch(w[0]){case 0:{v=C.getSparseSegmentReductionNegativeSegmentIdsErrorMessage();break}case 1:{v=C.getSparseSegmentReductionNonIncreasingSegmentIdsErrorMessage();break}case 2:v=C.getSparseSegmentReductionSegmentIdOutOfRangeErrorMessage(w[1],w[2]);break;case 3:v=C.getSparseSegmentReductionIndicesOutOfRangeErrorMessage(w[1],w[2],w[3]);break;default:v=""}if(t.disposeData(x.dataId),v)throw t.disposeData(h.dataId),new Error(v);return h}function OW(r){return ym(r,!0)}var JN={kernelName:_l,backendName:"wasm",setupFunc:bm,kernelFunc:OW};function BW(r){return ym(r,!1)}var e2={kernelName:kl,backendName:"wasm",setupFunc:bm,kernelFunc:BW};var t2;function LW(r){t2=r.wasm.cwrap(Ci,null,["number","number","number","number","number","number","number","number","array","number","number"])}function GW(r){let{backend:e,inputs:t,attrs:n}=r,{sparseIndices:o,sparseValues:s,defaultValue:i}=t,{outputShape:u}=n,l=e.makeOutput(u,i.dtype);if(b.sizeFromShape(u)===0)return l;let{sliceRank:a,numUpdates:c,sliceSize:p,strides:m,outputSize:d}=C.calculateShapes(s,o,u),f=e.dataIdMap.get(o.dataId).id,h=e.dataIdMap.get(s.dataId).id,g=e.dataIdMap.get(i.dataId).id,x=new Uint8Array(new Int32Array(m).buffer),y=e.dataIdMap.get(l.dataId).id;return t2(f,h,s.shape.length,g,Y[i.dtype],a,c,p,x,d,y),l}var r2={kernelName:Ci,backendName:"wasm",setupFunc:LW,kernelFunc:GW};function UW(r){let{inputs:e,attrs:t,backend:n}=r,{x:o}=e,{numOrSizeSplits:s,axis:i}=t,u=b.parseAxisParam(i,o.shape)[0],l=C.prepareSplitSize(o,s,u),a=new Array(o.shape.length).fill(0),c=o.shape.slice();return l.map(p=>{let m=[...c];m[u]=p;let d=Qt({inputs:{x:o},attrs:{begin:a,size:m},backend:n});return a[u]+=p,d})}var n2={kernelName:Bn,backendName:"wasm",kernelFunc:UW};var o2=q(br);var s2=q(js);var WW=!0,a2=he(Ln,WW);var i2;function VW(r){i2=r.wasm.cwrap(Zr,null,["number","number","number","number"])}function zW(r){let{backend:e,inputs:t,attrs:n}=r,{alpha:o}=n,{x:s}=t,i=e.dataIdMap.get(s.dataId).id,u=e.makeOutput(s.shape,s.dtype),l=e.dataIdMap.get(u.dataId).id;return i2(i,o,Y[s.dtype],l),u}var u2={kernelName:Zr,backendName:"wasm",setupFunc:VW,kernelFunc:zW};var l2;function HW(r){l2=r.wasm.cwrap(wi,null,["number","array","number","array","array","array","array","array","number","number"])}function qW(r){let{backend:e,inputs:t,attrs:n}=r,{x:o}=t,{begin:s,end:i,strides:u,beginMask:l,endMask:a,ellipsisMask:c,newAxisMask:p,shrinkAxisMask:m}=n,{finalShapeSparse:d,finalShape:f,isIdentity:h,sliceDim0:g,isSimpleSlice:x,begin:y,end:w,strides:v}=Ye.sliceInfo(o.shape,s,i,u,l,a,c,p,m),_;if(h)_=Ke({inputs:{x:o},backend:e,attrs:{shape:f}});else if(g||x){b.assert(o.shape.length>=1,()=>`Input must have rank at least 1, got: ${o.shape.length}`);let A=Ye.computeOutShape(y,w,v),F=Qt({inputs:{x:o},backend:e,attrs:{begin:y,size:A}});_=Ke({inputs:{x:F},backend:e,attrs:{shape:f}}),e.disposeData(F.dataId)}else{let A=e.makeOutput(d,"float32"),F=e.dataIdMap.get(o.dataId).id,P=new Uint8Array(new Int32Array(b.computeStrides(o.shape)).buffer),M=new Uint8Array(new Int32Array(y).buffer),B=new Uint8Array(new Int32Array(w).buffer),U=new Uint8Array(new Int32Array(v).buffer),z=new Uint8Array(new Int32Array(d).buffer),ne=new Uint8Array(new Int32Array(b.computeStrides(d)).buffer),ie=e.dataIdMap.get(A.dataId).id;l2(F,P,o.shape.length,M,B,U,z,ne,d.length,ie),_=Ke({inputs:{x:A},backend:e,attrs:{shape:f}}),e.disposeData(A.dataId)}return _}var c2={kernelName:wi,backendName:"wasm",setupFunc:HW,kernelFunc:qW};function KW(r){let{backend:e,inputs:t,attrs:n}=r,{data:o,dataSplits:s}=t,{separator:i,nGramWidths:u,leftPad:l,rightPad:a,padWidth:c,preserveShortSequences:p}=n,m=e.readSync(o.dataId),d=e.readSync(s.dataId),[f,h]=lu(m,d,i,u,l,a,c,p),g=e.makeOutput([f.length],"string"),x=e.dataIdMap.get(g.dataId);x.stringBytes=f;let y=e.makeOutput(s.shape,"int32");return e.typedArrayFromHeap(y).set(h),[g,y]}var p2={kernelName:El,backendName:"wasm",kernelFunc:KW};function XW(r){let{backend:e,inputs:t,attrs:n}=r,{input:o,delimiter:s}=t,{skipEmpty:i}=n,u=e.readSync(o.dataId),l=e.readSync(s.dataId),[a,c,p]=cu(u,l[0],i),m=c.length,d=e.makeOutput([m,2],"int32");e.typedArrayFromHeap(d).set(a);let h=e.makeOutput([m],"string"),g=e.dataIdMap.get(h.dataId);g.stringBytes=c;let x=e.makeOutput([2],"int32");return e.typedArrayFromHeap(x).set(p),[d,h,x]}var m2={kernelName:Nl,backendName:"wasm",kernelFunc:XW};function jW(r){let{backend:e,inputs:t,attrs:n}=r,{input:o}=t,{numBuckets:s}=n,i=e.readSync(o.dataId),u=pu(i,s),l=e.makeOutput(o.shape,"int32");return e.typedArrayFromHeap(l).set(u),l}var d2={kernelName:Al,backendName:"wasm",kernelFunc:jW};var YW=!0,f2=he("Sub",YW);var h2;function ZW(r){h2=r.wasm.cwrap("Sum",null,["number","number","number","number"])}function QW(r){let{backend:e,inputs:t,attrs:n}=r,{axis:o,keepDims:s}=n,{x:i}=t,u=e.dataIdMap.get(i.dataId).id,l=u,a=i,{transposed:c,axes:p,originalAxes:m,inputWasTransposed:d}=yt(i,o,e),f=p;if(d){let w=e.dataIdMap.get(c.dataId).id;w!==u&&(a=c,l=w,f=C.getInnerMostAxes(f.length,a.shape.length))}C.assertAxesAreInnerMostDims("sum",f,a.shape.length);let[h,g]=C.computeOutAndReduceShapes(a.shape,f),x=b.sizeFromShape(g),y=e.makeOutput(h,a.dtype);if(b.sizeFromShape(a.shape)!==0){let w=e.dataIdMap.get(y.dataId).id;h2(l,x,Y[y.dtype],w)}if(d&&e.disposeData(c.dataId),s){let w=C.expandShapeToKeepDim(y.shape,m);y.shape=w}return y}var g2={kernelName:"Sum",backendName:"wasm",setupFunc:ZW,kernelFunc:QW};var x2=q("Tan");var b2=q(Ys);var y2;function JW(r){y2=r.wasm.cwrap(xi,null,["number","number","number","number","number","number","array","number","number","number"])}function eV(r){let{backend:e,inputs:t,attrs:n}=r,{tensor:o,indices:s,updates:i}=t,{}=n,u=e.makeOutput(o.shape,o.dtype);if(b.sizeFromShape(o.shape)===0)return u;let{sliceRank:l,numUpdates:a,sliceSize:c,strides:p,outputSize:m}=Ia.calculateShapes(i,s,o.shape),f=e.dataIdMap.get(s.dataId).id,g=e.dataIdMap.get(i.dataId).id,y=e.dataIdMap.get(o.dataId).id,w=new Uint8Array(new Int32Array(p).buffer),v=e.dataIdMap.get(u.dataId).id;return y2(f,g,Y[i.dtype],l,a,c,w,m,v,y),u}var C2={kernelName:xi,backendName:"wasm",setupFunc:JW,kernelFunc:eV};var w2;function tV(r){w2=r.wasm.cwrap(rr,null,["number","array","number","array","number","number"])}function rV(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,s=t.dataIdMap.get(o.dataId).id,{reps:i}=n,u=new Array(o.shape.length);for(let m=0;m<u.length;m++)u[m]=o.shape[m]*i[m];let l=new Uint8Array(new Int32Array(o.shape).buffer),a=new Uint8Array(new Int32Array(u).buffer),c=t.makeOutput(u,o.dtype),p=t.dataIdMap.get(c.dataId).id;return w2(s,l,o.shape.length,a,u.length,Y[c.dtype],p),c}var v2={kernelName:rr,backendName:"wasm",setupFunc:tV,kernelFunc:rV};var I2;function nV(r){I2=r.wasm.cwrap(vi,null,["number","array","number","number","number","bool","number","number"])}var oV=({inputs:r,backend:e,attrs:t})=>{let{x:n}=r,{k:o,sorted:s}=t,i=e.dataIdMap.get(n.dataId).id,u=new Uint8Array(new Int32Array(n.shape).buffer),l=n.shape.slice();l[l.length-1]=o;let a=e.makeOutput(l,n.dtype),c=e.dataIdMap.get(a.dataId).id,p=e.makeOutput(l,"int32"),m=e.dataIdMap.get(p.dataId).id;return I2(i,u,n.shape.length,Y[n.dtype],o,s,c,m),[a,p]},S2={kernelName:vi,backendName:"wasm",setupFunc:nV,kernelFunc:oV};var _2;function sV(r){_2=r.wasm.cwrap(Ii,null,["number","number","bool","number","number","number","number","number","number","array","number","array","number","number","number","number","number"])}function aV(r){let{backend:e,inputs:t,attrs:n}=r,{image:o,transforms:s}=t,{interpolation:i,fillMode:u,fillValue:l,outputShape:a}=n,[c,p,m,d]=o.shape,[f,h]=a??[p,m],g=[c,f,h,d],x=new Uint8Array(new Int32Array(b.computeStrides(o.shape)).buffer),y=new Uint8Array(new Int32Array(b.computeStrides(g)).buffer),w=e.makeOutput(g,o.dtype),v=e.dataIdMap.get(w.dataId).id,A=e.dataIdMap.get(o.dataId).id,P=e.dataIdMap.get(s.dataId).id,M=i==="nearest"?1:2,B;switch(u){case"constant":B=1;break;case"reflect":B=2;break;case"wrap":B=3;break;case"nearest":B=4;break;default:B=1;break}return _2(A,P,s.shape[0]>1,c,f,h,d,m,p,x,o.shape.length-1,y,g.length-1,M,B,l,v),w}var k2={kernelName:Ii,backendName:"wasm",setupFunc:sV,kernelFunc:aV};function iV(r){let{inputs:e,attrs:t,backend:n}=r,{axis:o}=t,{x:s}=e,{outputValues:i,outputShape:u,indices:l}=du(n.readSync(s.dataId),o,s.shape,s.dtype);return[n.makeOutput(u,s.dtype,void 0,i),n.makeOutput([l.length],"int32",void 0,l)]}var T2={kernelName:Rl,backendName:"wasm",kernelFunc:iV};function uV(r){let{inputs:e,backend:t,attrs:n}=r,{value:o}=e,{axis:s}=n;s<0&&(s+=o.shape.length);let i=o.shape[s],u=o.shape.length,l=new Array(u-1),a=0;for(let d=0;d<u;d++)d!==s&&(l[a++]=o.shape[d]);let c=new Array(i),p=new Array(u).fill(0),m=o.shape.slice();m[s]=1;for(let d=0;d<c.length;d++)p[s]=d,c[d]=Qt({inputs:{x:o},attrs:{begin:p,size:m},backend:t});return c.map(({dataId:d,dtype:f})=>({dataId:d,dtype:f,shape:l}))}var E2={kernelName:Gn,backendName:"wasm",kernelFunc:uV};function lV(r){let{inputs:{x:e},backend:t}=r,n=t.makeOutput(e.shape,e.dtype);return t.typedArrayFromHeap(n).fill(0),n}var N2={kernelName:Un,backendName:"wasm",kernelFunc:lV};var cV=[f1,h1,g1,x1,b1,C1,_1,T1,E1,N1,A1,R1,$1,F1,D1,M1,W1,B1,G1,H1,K1,j1,Y1,Z1,Q1,J1,tT,rT,oT,aT,uT,cT,mT,dT,fT,gT,bT,CT,vT,ST,kT,ET,AT,$T,DT,PT,OT,BT,LT,GT,UT,WT,VT,HT,qT,KT,jT,ZT,JT,tE,nE,oE,sE,w1,aE,iE,uE,cE,pE,mE,fE,gE,hE,xE,bE,yE,CE,vE,SE,kE,TE,NE,RE,FE,PE,OE,LE,UE,WE,zE,XE,jE,YE,ZE,JE,tN,nN,oN,aN,iN,uN,xm,cN,mN,fN,hN,gN,xN,bN,yN,V1,wN,IN,_N,TN,NN,RN,$N,FN,PN,ON,LN,GN,WN,VN,zN,HN,q1,qE,qN,KN,jN,ZN,JN,e2,r2,n2,o2,s2,a2,u2,c2,p2,m2,d2,f2,g2,x2,b2,C2,v2,S2,k2,I1,T2,E2,N2];for(let r of cV)Pl(r);var Ex=k();Ex.registerFlag("WASM_HAS_SIMD_SUPPORT",async()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,9,1,7,0,65,0,253,15,26,11]))}catch{return!1}});Ex.registerFlag("WASM_HAS_MULTITHREAD_SUPPORT",async()=>{if(Ex.get("IS_NODE"))return!1;try{return new MessageChannel().port1.postMessage(new SharedArrayBuffer(1)),WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,5,4,1,3,1,1,10,11,1,9,0,65,0,254,16,2,0,26,11]))}catch{return!1}});var Dx=dl(A2()),M2=dl($2()),Px=dl(F2());var D2=Dx.default||Dx,pV=Px.default||Px,Iu=class extends Qr{constructor(e){super(),this.wasm=e,this.dataIdNextNumber=1,this.wasm.tfjs.initWithThreadsCount(hV),gV=this.wasm.tfjs.getThreadsCount(),this.dataIdMap=new _o(this,ir())}write(e,t,n){let o={id:this.dataIdNextNumber++};return this.move(o,e,t,n,1),o}numDataIds(){return this.dataIdMap.numDataIds()}async time(e){let t=b.now();return e(),{kernelMs:b.now()-t}}move(e,t,n,o,s){let i=this.dataIdNextNumber++;if(o==="string"){let c=t;this.dataIdMap.set(e,{id:i,stringBytes:c,shape:n,dtype:o,memoryOffset:null,refCount:s});return}let u=b.sizeFromShape(n),l=u*b.bytesPerElement(o),a=this.wasm._malloc(l)>>>0;this.dataIdMap.set(e,{id:i,memoryOffset:a,shape:n,dtype:o,refCount:s}),this.wasm.tfjs.registerTensor(i,u,a),t!=null&&this.wasm.HEAPU8.set(new Uint8Array(t.buffer,t.byteOffset,l),a)}async read(e){return this.readSync(e)}readSync(e,t,n){let{memoryOffset:o,dtype:s,shape:i,stringBytes:u}=this.dataIdMap.get(e);if(s==="string")return(t==null||t===0)&&(n==null||n>=u.length)?u:u.slice(t,n);t=t||0,n=n||b.sizeFromShape(i);let l=b.bytesPerElement(s),a=this.wasm.HEAPU8.slice(o+t*l,o+n*l);return dV(a.buffer,s)}disposeData(e,t=!1){if(this.dataIdMap.has(e)){let n=this.dataIdMap.get(e);if(n.refCount--,!t&&n.refCount>0)return!1;this.wasm._free(n.memoryOffset),this.wasm.tfjs.disposeData(n.id),this.dataIdMap.delete(e)}return!0}refCount(e){return this.dataIdMap.has(e)?this.dataIdMap.get(e).refCount:0}incRef(e){let t=this.dataIdMap.get(e);t!=null&&t.refCount++}floatPrecision(){return 32}getMemoryOffset(e){return this.dataIdMap.get(e).memoryOffset}dispose(){this.wasm.tfjs.dispose(),"PThread"in this.wasm&&this.wasm.PThread.terminateAllThreads(),this.wasm=null}memory(){return{unreliable:!1}}makeOutput(e,t,n,o){let s;if(n==null)s=this.write(o??null,e,t);else{let i=this.dataIdNextNumber++;s={id:i},this.dataIdMap.set(s,{id:i,memoryOffset:n,shape:e,dtype:t,refCount:1});let u=b.sizeFromShape(e);this.wasm.tfjs.registerTensor(i,u,n)}return{dataId:s,shape:e,dtype:t}}typedArrayFromHeap({shape:e,dtype:t,dataId:n}){let o=this.wasm.HEAPU8.buffer,{memoryOffset:s}=this.dataIdMap.get(n),i=b.sizeFromShape(e);switch(t){case"float32":return new Float32Array(o,s,i);case"int32":return new Int32Array(o,s,i);case"bool":return new Uint8Array(o,s,i);default:throw new Error(`Unknown dtype ${t}`)}}};function mV(r){return(e,t)=>(b.fetch(r,{credentials:"same-origin"}).then(n=>{n.ok||e.env.a(`failed to load wasm binary file at '${r}'`),n.arrayBuffer().then(o=>{WebAssembly.instantiate(o,e).then(s=>{t(s.instance,s.module)})})}),{})}function P2(r,e,t){if(Fx!=null)return Fx;let n="tfjs-backend-wasm.wasm";return r&&e?n="tfjs-backend-wasm-threaded-simd.wasm":r&&(n="tfjs-backend-wasm-simd.wasm"),vu!=null&&vu[n]!=null?vu[n]:t+n}async function O2(){let[r,e]=await Promise.all([k().getAsync("WASM_HAS_SIMD_SUPPORT"),k().getAsync("WASM_HAS_MULTITHREAD_SUPPORT")]);return new Promise((t,n)=>{let o={};o.locateFile=(u,l)=>{if(u.endsWith(".worker.js")){let a=M2.wasmWorkerContents.replace(/\n/g,"\\n"),c=new Blob([a],{type:"application/javascript"});return URL.createObjectURL(c)}return u.endsWith(".wasm")?P2(r,e,wu??l):l+u},B2&&(o.instantiateWasm=mV(P2(r,e,wu??"")));let s=!1;o.onAbort=()=>{if(s||vm)return;vm=!0,n({message:"Make sure the server can serve the `.wasm` file relative to the bundled js file. For more details see https://github.com/tensorflow/tfjs/blob/master/tfjs-backend-wasm/README.md#using-bundlers"})};let i;e&&r&&Fx==null?(o.mainScriptUrlOrBlob=new Blob(["var WasmBackendModuleThreadedSimd = "+D2.toString()],{type:"text/javascript"}),i=D2(o)):i=pV(o),i.then(u=>{s=!0,vm=!1;let l=null;u.tfjs={init:u.cwrap("init",null,[]),initWithThreadsCount:u.cwrap("init_with_threads_count",null,["number"]),getThreadsCount:u.cwrap("get_threads_count","number",[]),registerTensor:u.cwrap("register_tensor",null,["number","number","number"]),disposeData:u.cwrap("dispose_data",l,["number"]),dispose:u.cwrap("dispose",l,[])},t({wasm:u})}).catch(n)})}function dV(r,e){switch(e){case"float32":return new Float32Array(r);case"int32":return new Int32Array(r);case"bool":return new Uint8Array(r);default:throw new Error(`Unknown dtype ${e}`)}}var fV=["tfjs-backend-wasm.wasm","tfjs-backend-wasm-simd.wasm","tfjs-backend-wasm-threaded-simd.wasm"],Fx=null,wu=null,vu={},vm=!1,B2=!1;function Mx(r,e=!1){if(vm)throw new Error("The WASM backend was already initialized. Make sure you call `setWasmPaths()` before you call `tf.setBackend()` or `tf.ready()`");if(typeof r=="string")wu=r;else{vu=r;let t=fV.filter(n=>vu[n]==null);if(t.length>0)throw new Error(`There were no entries found for the following binaries: ${t.join(",")}. Please either call setWasmPaths with a map providing a path for each binary, or with a string indicating the directory where all the binaries can be found.`)}B2=e}var hV=-1,gV=-1;var xV=2;Ql("wasm",async()=>{let{wasm:r}=await O2();return new Iu(r)},xV);function L2(r,e){let t=CV(e),n=new Map;return r.nodes.forEach((o,s)=>{o.w&&n.set(s,o.w.map(([i,u])=>Ho(t.subarray(i,i+u.reduce((l,a)=>l*a,1)),u)))}),{graph:r,W:n,dispose(){for(let o of n.values())o.forEach(s=>s.dispose())}}}function Ox({graph:r,W:e},t){let n=[],o=r.nodes.map(()=>0);return r.nodes.forEach(s=>s.i.forEach(i=>o[i]++)),r.nodes.forEach((s,i)=>{let u=s.i.map(a=>n[a]),l=e.get(i);n[i]=bV(s,u,l,t)}),n[n.length-1]}function bV(r,[e,t],n,o){switch(r.op){case"input":return o;case"conv":return Zi.conv2d({x:e,filter:n[0],strides:r.s,pad:r.p,bias:n[1]});case"dw":return Zi.depthwiseConv2d({x:e,filter:n[0],strides:r.s,pad:r.p,bias:n[1]});case"affine":return Q($(e,n[0]),n[1]);case"act":return yV[r.f](e);case"pad":return Ki(e,[[0,0],...r.p,[0,0]]);case"max":return ng(e,r.k,r.s,r.p);case"avg":return mc(e,r.k,r.s,r.p);case"gap":return hc(e,[1,2]);case"reshape":return O(e,[-1,...r.s]);case"add":return Q(e,t);case"mul":return $(e,t);case"con":return qi(arguments[1],3);case"dense":return Q(je(e,n[0]),n[1])}throw new Error("Unknown step "+r.op)}var yV={relu:r=>Xi(r),relu6:r=>ji(r),sigmoid:r=>sn(r),silu:r=>$(r,sn(r)),swish:r=>$(r,sn(r))};function G2(r,e,t){return ye(()=>{let n=tg(s=>fe($(Yi(Ox(r,s)),Xh([t],8))))(e),o=mc(hc(Hi(n),3,!0),15,1,"same");return O(te(o,eg(o)),[-1])})}function CV(r){let e=new Float32Array(r.length);for(let t=0;t<r.length;t++){let n=r[t],o=n&32768?-1:1,s=n>>10&31,i=n&1023;e[t]=o*(s?2**(s-15)*(1+i/1024):i*2**-24)}return e}var wV={centred:{close:5,dilate:3,region:NV},triangle:{close:2,dilate:1,region:RV}},U2=.12;function q2(r,e,t){let n=W2(e),o=W2(t),s=new Float32Array(224*t*3);for(let u=0;u<t;u++)for(let l=0;l<224;l++){let{from:a,k:c}=n[l];for(let p=0;p<3;p++){let m=0;for(let d=0;d<c.length;d++)m+=c[d]*r[(u*e+a+d)*4+p];s[(u*224+l)*3+p]=Lx(Math.round(m))}}let i=new Uint8ClampedArray(50176*3);for(let u=0;u<224;u++){let{from:l,k:a}=o[u];for(let c=0;c<672;c++){let p=0;for(let m=0;m<a.length;m++)p+=a[m]*s[(l+m)*224*3+c];i[u*224*3+c]=Lx(Math.round(p))}}return i}function W2(r){let e=r/224,t=Math.max(e,1),n=2*t,o=-.5;return Array.from({length:224},(s,i)=>{let u=(i+.5)*e,l=Math.max(0,Math.trunc(u-n+.5)),a=Math.min(r,Math.trunc(u+n+.5)),c=[];for(let m=l;m<a;m++){let d=Math.abs((m+.5-u)/t);c.push(d<1?((o+2)*d-(o+3))*d*d+1:d<2?(((d-5)*d+8)*d-4)*o:0)}let p=c.reduce((m,d)=>m+d,0);return{from:l,k:c.map(m=>m/p)}})}var Lx=r=>r<0?0:r>255?255:r;function Gx(r,e="centred"){let t=wV[e],n=SV(vV(r)),o=z2(n,IV(n));Bx(o)>.72&&(o=z2(n,K2(n,58))),o=t.region(TV(o)),o=EV(o,t.close),o=kV(o,t.dilate*2+1),o=t.region(o),Bx(o)<.03&&o.fill(1);let s=_V(o),i=new Uint8ClampedArray(50176*3);for(let u=0;u<50176;u++){let l=U2+(1-U2)*s[u];for(let a=0;a<3;a++)i[u*3+a]=Math.floor(r[u*3+a]*l)}return{score:n,mask:o,dimmed:i,kept:Bx(o)}}function vV(r){let e=new Float32Array(50176),t=new Float32Array(50176),n=i=>i>.008856?Math.cbrt(i):7.787*i+16/116,o=i=>(i/=255)<=.04045?i/12.92:((i+.055)/1.055)**2.4;for(let i=0;i<50176;i++){let u=o(r[i*3]),l=o(r[i*3+1]),a=o(r[i*3+2]),c=.212671*u+.71516*l+.072169*a,p=(.019334*u+.119193*l+.950227*a)/1.088754;e[i]=Math.round((c>.008856?116*Math.cbrt(c)-16:903.3*c)*2.55),t[i]=Math.round(200*(n(c)-n(p))+128)}let s=K2(t,50);for(let i=0;i<50176;i++)t[i]=Math.abs(t[i]-s);return V2(e),V2(t),Uint8Array.from(e,(i,u)=>Lx(.65*i+.35*t[u]))}function V2(r){let e=1/0,t=-1/0;for(let o of r)o<e&&(e=o),o>t&&(t=o);let n=t>e?255/(t-e):0;for(let o=0;o<r.length;o++)r[o]=(r[o]-e)*n}function K2(r,e){let t=Float32Array.from(r).sort(),n=(t.length-1)*e/100,o=Math.floor(n);return t[o]+(t[Math.min(o+1,t.length-1)]-t[o])*(n-o)}function IV(r){let e=new Float64Array(256),t=0;for(let u of r)e[u]+=1/50176,t+=u/50176;let n=0,o=0,s=-1,i=0;for(let u=0;u<256;u++){if(n+=e[u],o+=u*e[u],n<1e-7||n>1-1e-7)continue;let l=n*(1-n)*(o/n-(t-o)/(1-n))**2;l>s&&(s=l,i=u)}return i}var z2=(r,e)=>Uint8Array.from(r,t=>t>e?1:0),Bx=r=>r.reduce((e,t)=>e+t,0)/50176,H2=r=>r<0?-r:r>=224?446-r:r;function X2(r,e){let t=e.length>>1,n=new Float32Array(50176),o=new Float32Array(50176);for(let s=0;s<224;s++)for(let i=0;i<224;i++)for(let u=-t;u<=t;u++)n[s*224+i]+=e[u+t]*r[s*224+H2(i+u)];for(let s=0;s<224;s++)for(let i=0;i<224;i++)for(let u=-t;u<=t;u++)o[s*224+i]+=e[u+t]*n[H2(s+u)*224+i];return o}var SV=r=>Uint8Array.from(X2(r,[.25,.5,.25]),e=>Math.round(e)),_V=r=>X2(r,[.03125,.109375,.21875,.28125,.21875,.109375,.03125]);function Su(r){let e=r>>1,t=[];for(let n=0;n<r;n++){let o=n-e,s=Math.round(e*Math.sqrt(1-o*o/(e*e)));for(let i=Math.max(e-s,0);i<Math.min(e+s+1,r);i++)t.push([i-e,o])}return t}function _u(r,e,t){let n=new Uint8Array(50176);for(let o=0;o<224;o++)for(let s=0;s<224;s++){let i=t?0:1;for(let[u,l]of e){let a=s+u,c=o+l;if(a>=0&&c>=0&&a<224&&c<224&&r[c*224+a]===(t?1:0)){i=t?1:0;break}}n[o*224+s]=i}return n}var kV=(r,e)=>_u(r,Su(e),!0),TV=r=>_u(_u(r,Su(3),!1),Su(3),!0),EV=(r,e)=>_u(_u(r,Su(e),!0),Su(e),!1);function NV(r){let e=new Uint8Array(50176),t=new Uint8Array(50176),n=[];for(let o=0;o<50176;o++){if(!r[o]||e[o])continue;let s=[];n.push(o),e[o]=1;let i=224,u=0,l=224,a=0,c=0,p=0;for(;n.length;){let g=n.pop(),x=g%224,y=(g-x)/224;s.push(g),c+=x,p+=y,x<i&&(i=x),x>u&&(u=x),y<l&&(l=y),y>a&&(a=y);for(let w=Math.max(0,y-1);w<=Math.min(223,y+1);w++)for(let v=Math.max(0,x-1);v<=Math.min(223,x+1);v++){let _=w*224+v;r[_]&&!e[_]&&(e[_]=1,n.push(_))}}let m=s.length,d=224/2,f=Math.hypot((c/m-d)/d,(p/m-d)/d);if(!((i<=2||l<=2||u+1>=222||a+1>=222)&&f>.88&&m<.15*50176||m<6))for(let g of s)t[g]=1}return t}var AV=[[.36,0],[.56,0],[.96,.9],[.96,1],[.04,1],[.04,.86]];function RV(r){let e=AV.map(([n,o])=>[Math.trunc(n*224),Math.trunc(o*224)]),t=new Uint8Array(50176);for(let n=0;n<224;n++){let o=[];for(let s=0;s<e.length;s++){let[i,u]=e[s],[l,a]=e[(s+1)%e.length];u!==a&&n>=Math.min(u,a)&&n<=Math.max(u,a)&&o.push(i+(n-u)*(l-i)/(a-u))}for(let s=Math.round(Math.min(...o));s<=Math.round(Math.max(...o));s++)t[n*224+s]=r[n*224+s]}return t}Mx(new URL("./",self.location).href);var Im=new Map,Y2=xa("wasm").then(()=>Ry()),ku=null,Z2=Promise.resolve();self.onmessage=({data:r})=>{Z2=Z2.then(()=>$V[r.job](r)).then(e=>self.postMessage({id:r.id,ok:!0,...e}),e=>self.postMessage({id:r.id,ok:!1,error:String(e&&e.message||e)}))};var $V={photo({pixels:r,w:e,h:t}){return ku=q2(r,e,t),{}},prepare({shape:r}){let{score:e,mask:t,dimmed:n,kept:o}=Gx(ku,r);return{photo:ku,score:e,mask:t,dimmed:n,kept:o}},async load({id:r,name:e,bytes:t}){if(await Y2,Im.has(e))return{};let[n,o]=await Promise.all([fetch(new URL(`../models/${e}.json`,self.location)).then(J2).then(l=>l.json()),fetch(new URL(`../models/${e}.bin`,self.location)).then(J2)]),s=new Uint8Array(t),i=o.body.getReader(),u=0;for(;;){let{done:l,value:a}=await i.read();if(l)break;if(u+a.length>t)throw new Error("The model file has the wrong size");s.set(a,u),u+=a.length,self.postMessage({id:r,progress:u/t})}if(u!==t)throw new Error("The download stopped early");return await xa("wasm"),Im.set(e,L2(n,new Uint16Array(s.buffer))),{}},async predict({name:r,shape:e}){await Y2,await xa("wasm");let t=performance.now(),n=ye(()=>Yi(Ox(Im.get(r),Q2(e)))),o=Array.from(await n.data());return n.dispose(),{scores:o,ms:performance.now()-t}},async saliency({name:r,shape:e,winner:t,photo:n}){if(ku=n,!await xa("webgl"))throw new Error("No graphics acceleration");try{let o=Q2(e),s=G2(Im.get(r),o,t),i=await s.data();if(o.dispose(),s.dispose(),!i.every(Number.isFinite))throw new Error("The graphics card is not precise enough");return{map:i}}finally{await xa("wasm")}}},Q2=r=>Ho(Float32Array.from(Gx(ku,r).dimmed),[1,224,224,3]),J2=r=>{if(!r.ok)throw new Error(`Download failed (${r.status})`);return r};})();
/*! Bundled license information:

@tensorflow/tfjs-core/dist/backends/backend.js:
@tensorflow/tfjs-core/dist/util_base.js:
@tensorflow/tfjs-core/dist/global_util.js:
@tensorflow/tfjs-core/dist/ops/mul.js:
@tensorflow/tfjs-core/dist/gradients/Abs_grad.js:
@tensorflow/tfjs-core/dist/ops/floorDiv.js:
@tensorflow/tfjs-core/dist/ops/div.js:
@tensorflow/tfjs-core/dist/ops/sub.js:
@tensorflow/tfjs-core/dist/gradients/Acos_grad.js:
@tensorflow/tfjs-core/dist/gradients/Acosh_grad.js:
@tensorflow/tfjs-core/dist/ops/reshape.js:
@tensorflow/tfjs-core/dist/gradients/Add_grad.js:
@tensorflow/tfjs-core/dist/gradients/AddN_grad.js:
@tensorflow/tfjs-core/dist/gradients/Asin_grad.js:
@tensorflow/tfjs-core/dist/ops/add.js:
@tensorflow/tfjs-core/dist/gradients/Asinh_grad.js:
@tensorflow/tfjs-core/dist/gradients/Atan2_grad.js:
@tensorflow/tfjs-core/dist/gradients/Atan_grad.js:
@tensorflow/tfjs-core/dist/gradients/Atanh_grad.js:
@tensorflow/tfjs-core/dist/ops/conv_util.js:
@tensorflow/tfjs-core/dist/ops/avg_pool_3d_grad.js:
@tensorflow/tfjs-core/dist/gradients/AvgPool3D_grad.js:
@tensorflow/tfjs-core/dist/ops/avg_pool_grad.js:
@tensorflow/tfjs-core/dist/gradients/AvgPool_grad.js:
@tensorflow/tfjs-core/dist/ops/mat_mul.js:
@tensorflow/tfjs-core/dist/gradients/BatchMatMul_grad.js:
@tensorflow/tfjs-core/dist/ops/space_to_batch_nd.js:
@tensorflow/tfjs-core/dist/gradients/BatchToSpaceND_grad.js:
@tensorflow/tfjs-core/dist/gradients/BroadcastTo_grad.js:
@tensorflow/tfjs-core/dist/gradients/Cast_grad.js:
@tensorflow/tfjs-core/dist/gradients/Ceil_grad.js:
@tensorflow/tfjs-core/dist/ops/greater_equal.js:
@tensorflow/tfjs-core/dist/ops/less_equal.js:
@tensorflow/tfjs-core/dist/ops/logical_and.js:
@tensorflow/tfjs-core/dist/ops/clone.js:
@tensorflow/tfjs-core/dist/ops/broadcast_to.js:
@tensorflow/tfjs-core/dist/ops/where.js:
@tensorflow/tfjs-core/dist/gradients/ClipByValue_grad.js:
@tensorflow/tfjs-core/dist/gradients/ComplexAbs_grad.js:
@tensorflow/tfjs-core/dist/ops/split.js:
@tensorflow/tfjs-core/dist/gradients/Concat_grad.js:
@tensorflow/tfjs-core/dist/ops/conv2d_backprop_filter.js:
@tensorflow/tfjs-core/dist/ops/conv2d_backprop_input.js:
@tensorflow/tfjs-core/dist/gradients/Conv2D_grad.js:
@tensorflow/tfjs-core/dist/ops/conv2d.js:
@tensorflow/tfjs-core/dist/gradients/Conv2DBackpropInput_grad.js:
@tensorflow/tfjs-core/dist/ops/conv3d_backprop_filter.js:
@tensorflow/tfjs-core/dist/ops/conv3d_backprop_input.js:
@tensorflow/tfjs-core/dist/gradients/Conv3D_grad.js:
@tensorflow/tfjs-core/dist/gradients/Cos_grad.js:
@tensorflow/tfjs-core/dist/gradients/Cosh_grad.js:
@tensorflow/tfjs-core/dist/ops/complex.js:
@tensorflow/tfjs-core/dist/ops/imag.js:
@tensorflow/tfjs-core/dist/ops/real.js:
@tensorflow/tfjs-core/dist/gradients/Cumsum_grad.js:
@tensorflow/tfjs-core/dist/ops/depthwise_conv2d_native_backprop_filter.js:
@tensorflow/tfjs-core/dist/ops/depthwise_conv2d_native_backprop_input.js:
@tensorflow/tfjs-core/dist/gradients/DepthwiseConv2dNative_grad.js:
@tensorflow/tfjs-core/dist/gradients/Dilation2D_grad.js:
@tensorflow/tfjs-core/dist/gradients/Elu_grad.js:
@tensorflow/tfjs-core/dist/gradients/Erf_grad.js:
@tensorflow/tfjs-core/dist/gradients/Exp_grad.js:
@tensorflow/tfjs-core/dist/gradients/ExpandDims_grad.js:
@tensorflow/tfjs-core/dist/gradients/Expm1_grad.js:
@tensorflow/tfjs-core/dist/gradients/Floor_grad.js:
@tensorflow/tfjs-core/dist/gradients/FloorDiv_grad.js:
@tensorflow/tfjs-core/dist/ops/tile.js:
@tensorflow/tfjs-core/dist/gradients/FusedBatchNorm_grad.js:
@tensorflow/tfjs-core/dist/ops/stack.js:
@tensorflow/tfjs-core/dist/ops/unsorted_segment_sum.js:
@tensorflow/tfjs-core/dist/gradients/GatherV2_grad.js:
@tensorflow/tfjs-core/dist/gradients/GreaterEqual_grad.js:
@tensorflow/tfjs-core/dist/gradients/Identity_grad.js:
@tensorflow/tfjs-core/dist/gradients/IsFinite_grad.js:
@tensorflow/tfjs-core/dist/gradients/IsInf_grad.js:
@tensorflow/tfjs-core/dist/gradients/IsNan_grad.js:
@tensorflow/tfjs-core/dist/ops/greater.js:
@tensorflow/tfjs-core/dist/gradients/LeakyRelu_grad.js:
@tensorflow/tfjs-core/dist/gradients/Log1p_grad.js:
@tensorflow/tfjs-core/dist/gradients/Log_grad.js:
@tensorflow/tfjs-core/dist/gradients/LogSoftmax_grad.js:
@tensorflow/tfjs-core/dist/ops/local_response_normalization_backprop.js:
@tensorflow/tfjs-core/dist/gradients/LRN_grad.js:
@tensorflow/tfjs-core/dist/ops/equal.js:
@tensorflow/tfjs-core/dist/gradients/min_max_grad_util.js:
@tensorflow/tfjs-core/dist/gradients/Max_grad.js:
@tensorflow/tfjs-core/dist/ops/less.js:
@tensorflow/tfjs-core/dist/gradients/Maximum_grad.js:
@tensorflow/tfjs-core/dist/ops/max_pool_3d_grad.js:
@tensorflow/tfjs-core/dist/gradients/MaxPool3D_grad.js:
@tensorflow/tfjs-core/dist/ops/max_pool_grad.js:
@tensorflow/tfjs-core/dist/gradients/MaxPool_grad.js:
@tensorflow/tfjs-core/dist/gradients/Mean_grad.js:
@tensorflow/tfjs-core/dist/gradients/Min_grad.js:
@tensorflow/tfjs-core/dist/gradients/Minimum_grad.js:
@tensorflow/tfjs-core/dist/gradients/MirrorPad_grad.js:
@tensorflow/tfjs-core/dist/gradients/Mod_grad.js:
@tensorflow/tfjs-core/dist/gradients/Multiply_grad.js:
@tensorflow/tfjs-core/dist/gradients/Neg_grad.js:
@tensorflow/tfjs-core/dist/gradients/OneHot_grad.js:
@tensorflow/tfjs-core/dist/gradients/OnesLike_grad.js:
@tensorflow/tfjs-core/dist/ops/unstack.js:
@tensorflow/tfjs-core/dist/gradients/Pack_grad.js:
@tensorflow/tfjs-core/dist/gradients/PadV2_grad.js:
@tensorflow/tfjs-core/dist/ops/pow.js:
@tensorflow/tfjs-core/dist/gradients/Pow_grad.js:
@tensorflow/tfjs-core/dist/gradients/Prelu_grad.js:
@tensorflow/tfjs-core/dist/ops/one_hot.js:
@tensorflow/tfjs-core/dist/ops/avg_pool.js:
@tensorflow/tfjs-core/dist/ops/concat.js:
@tensorflow/tfjs-core/dist/ops/batch_to_space_nd.js:
@tensorflow/tfjs-core/dist/ops/fill.js:
@tensorflow/tfjs-core/dist/ops/depthwise_conv2d.js:
@tensorflow/tfjs-core/dist/ops/elu.js:
@tensorflow/tfjs-core/dist/ops/max.js:
@tensorflow/tfjs-core/dist/ops/expand_dims.js:
@tensorflow/tfjs-core/dist/ops/leaky_relu.js:
@tensorflow/tfjs-core/dist/ops/logical_not.js:
@tensorflow/tfjs-core/dist/ops/max_pool.js:
@tensorflow/tfjs-core/dist/ops/maximum.js:
@tensorflow/tfjs-core/dist/ops/pad.js:
@tensorflow/tfjs-core/dist/ops/prelu.js:
@tensorflow/tfjs-core/dist/ops/relu.js:
@tensorflow/tfjs-core/dist/ops/relu6.js:
@tensorflow/tfjs-core/dist/backends/non_max_suppression_impl.js:
@tensorflow/tfjs-core/dist/ops/ops.js:
@tensorflow/tfjs-core/dist/ops/rotate_util.js:
@tensorflow/tfjs-core/dist/backends/kernel_impls.js:
@tensorflow/tfjs-core/dist/gradients/RealDiv_grad.js:
@tensorflow/tfjs-core/dist/gradients/Reciprocal_grad.js:
@tensorflow/tfjs-core/dist/gradients/Relu6_grad.js:
@tensorflow/tfjs-core/dist/gradients/Relu_grad.js:
@tensorflow/tfjs-core/dist/gradients/ResizeBilinear_grad.js:
@tensorflow/tfjs-core/dist/gradients/ResizeNearestNeighbor_grad.js:
@tensorflow/tfjs-core/dist/gradients/Reverse_grad.js:
@tensorflow/tfjs-core/dist/gradients/Round_grad.js:
@tensorflow/tfjs-core/dist/gradients/Rsqrt_grad.js:
@tensorflow/tfjs-core/dist/gradients/Select_grad.js:
@tensorflow/tfjs-core/dist/gradients/Selu_grad.js:
@tensorflow/tfjs-core/dist/gradients/Sigmoid_grad.js:
@tensorflow/tfjs-core/dist/gradients/Sign_grad.js:
@tensorflow/tfjs-core/dist/gradients/Sin_grad.js:
@tensorflow/tfjs-core/dist/gradients/Sinh_grad.js:
@tensorflow/tfjs-core/dist/gradients/Slice_grad.js:
@tensorflow/tfjs-core/dist/gradients/Softmax_grad.js:
@tensorflow/tfjs-core/dist/gradients/Softplus_grad.js:
@tensorflow/tfjs-core/dist/gradients/SpaceToBatchND_grad.js:
@tensorflow/tfjs-core/dist/gradients/SplitV_grad.js:
@tensorflow/tfjs-core/dist/gradients/Sqrt_grad.js:
@tensorflow/tfjs-core/dist/gradients/SquaredDifference_grad.js:
@tensorflow/tfjs-core/dist/gradients/Step_grad.js:
@tensorflow/tfjs-core/dist/gradients/Sub_grad.js:
@tensorflow/tfjs-core/dist/gradients/Tan_grad.js:
@tensorflow/tfjs-core/dist/gradients/Tanh_grad.js:
@tensorflow/tfjs-core/dist/gradients/Tile_grad.js:
@tensorflow/tfjs-core/dist/gradients/Transpose_grad.js:
@tensorflow/tfjs-core/dist/gradients/UnsortedSegmentSum_grad.js:
@tensorflow/tfjs-core/dist/gradients/ZerosLike_grad.js:
@tensorflow/tfjs-core/dist/register_all_gradients.js:
@tensorflow/tfjs-backend-cpu/dist/utils/binary_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Complex.js:
@tensorflow/tfjs-backend-cpu/dist/utils/zeros_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Identity.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Real.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Cast.js:
@tensorflow/tfjs-backend-cpu/dist/utils/binary_utils.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Add.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Bincount_impl.js:
@tensorflow/tfjs-backend-cpu/dist/utils/unary_impl.js:
@tensorflow/tfjs-backend-cpu/dist/utils/unary_utils.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Concat_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Equal.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/FloorDiv.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/GatherV2_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Greater.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/GreaterEqual.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Less.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/LessEqual.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/LinSpace_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Max_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Maximum.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Minimum.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Multiply.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Neg.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/NotEqual.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Transpose_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Prod.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Range_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Scatter_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Slice.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SquaredDifference.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/StridedSlice_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Sub.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/TopK_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Unique_impl.js:
@tensorflow/tfjs-backend-cpu/dist/shared.js:
@tensorflow/tfjs-backend-webgl/dist/kernel_utils/shared.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Identity.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Complex.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LeakyRelu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Prelu.js:
@tensorflow/tfjs-backend-webgl/dist/kernel_utils/kernel_funcs_utils.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Multiply.js:
@tensorflow/tfjs-backend-webgl/dist/kernel_utils/reshape.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Reshape.js:
@tensorflow/tfjs-backend-webgl/dist/mean_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernel_utils/reduce.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Transpose_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sum_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sum.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Transpose.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/BatchMatMul_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Abs.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Acos.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Acosh.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Add.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/AddN.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/All.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Any.js:
@tensorflow/tfjs-backend-webgl/dist/kernel_utils/arg_min_max.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ArgMax.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ArgMin.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Asin.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Asinh.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Atan.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Atan2.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Atanh.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/AvgPool.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/AvgPool3D.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/AvgPool3DGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/AvgPoolGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/BatchMatMul.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/BatchNorm.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Slice.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/BatchToSpaceND.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Bincount.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/NotEqual.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Real.js:
@tensorflow/tfjs-backend-webgl/dist/kernel_utils/int.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Cast.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Ceil.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ClipByValue.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ComplexAbs.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Imag.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Concat_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Concat.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Conv2D_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Conv2D.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Conv2DBackpropFilter.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Conv2DBackpropInput.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Conv3D.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Conv3DBackpropFilterV2.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Conv3DBackpropInputV2.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Cos.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Cosh.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/CropAndResize.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/DenseBincount.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/DepthToSpace.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/DepthwiseConv2dNative.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/DepthwiseConv2dNativeBackpropFilter.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/DepthwiseConv2dNativeBackpropInput.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Diag.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Dilation2D.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Elu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/EluGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Equal.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Erf.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Exp.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Expm1.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FFT_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FFT.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Fill.js:
@tensorflow/tfjs-backend-webgl/dist/flip_left_right_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FlipLeftRight.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Floor.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FloorDiv.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FusedConv2D.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FusedDepthwiseConv2D.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/GatherNd.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/GatherV2.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Greater.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/GreaterEqual.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/IFFT.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/IsFinite.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/IsInf.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/IsNaN.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Less.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LessEqual.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LinSpace.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Log.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Log1p.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LogicalAnd.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LogicalNot.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LogicalOr.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LRN.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LRNGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Max_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Max.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Maximum.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/MaxPool.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/MaxPool3D.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/MaxPool3DGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/MaxPoolGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/MaxPoolWithArgmax_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/MaxPoolWithArgmax.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Mean_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Mean.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Min.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Minimum.js:
@tensorflow/tfjs-backend-webgl/dist/mirror_pad_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/mirror_pad_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/MirrorPad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Mod.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/RealDiv.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sub.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Softmax.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Multinomial.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Neg.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/NonMaxSuppressionV3.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/NonMaxSuppressionV4.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/NonMaxSuppressionV5.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/OneHot.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ZerosLike.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/OnesLike.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Pack.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/PadV2.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Pow.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Prod.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Range.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Reciprocal.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Relu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Relu6.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ResizeBilinear.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ResizeBilinearGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ResizeNearestNeighbor.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ResizeNearestNeighborGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Reverse.js:
@tensorflow/tfjs-backend-webgl/dist/rotate_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/RotateWithOffset.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Round.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Rsqrt.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ScatterNd.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Select.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Selu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sigmoid.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sign.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sin.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sinh.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Softplus.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SpaceToBatchND.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SparseToDense.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SplitV.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sqrt.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SquaredDifference.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Step.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/StridedSlice.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Tan.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Tanh.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Tile.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/TopK.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Unpack.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/UnsortedSegmentSum.js:
@tensorflow/tfjs-backend-webgl/dist/register_all_kernels.js:
@tensorflow/tfjs-backend-webgl/dist/index.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Identity.js:
@tensorflow/tfjs-backend-wasm/dist/kernel_utils/shared.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Conv2DBackpropInput.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Cumsum.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Equal.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Fill.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Floor.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Mean.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Softmax.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Neg.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/NonMaxSuppressionV4.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/NotEqual.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/OneHot.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/OnesLike.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Pack.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Prod.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Range.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Reverse.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Select.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/SplitV.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Sqrt.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Step.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/TopK.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/ZerosLike.js:
@tensorflow/tfjs-backend-wasm/dist/register_all_kernels.js:
@tensorflow/tfjs-backend-wasm/dist/flags_wasm.js:
@tensorflow/tfjs-backend-wasm/dist/base.js:
  (**
   * @license
   * Copyright 2020 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/environment.js:
@tensorflow/tfjs-core/dist/util.js:
@tensorflow/tfjs-core/dist/tape.js:
@tensorflow/tfjs-core/dist/tensor.js:
@tensorflow/tfjs-core/dist/types.js:
@tensorflow/tfjs-core/dist/ops/broadcast_util.js:
@tensorflow/tfjs-core/dist/ops/axis_util.js:
@tensorflow/tfjs-core/dist/device_util.js:
@tensorflow/tfjs-core/dist/browser_util.js:
@tensorflow/tfjs-core/dist/ops/concat_util.js:
@tensorflow/tfjs-core/dist/ops/reduce_util.js:
@tensorflow/tfjs-core/dist/index.js:
@tensorflow/tfjs-backend-webgl/dist/tex_util.js:
@tensorflow/tfjs-backend-webgl/dist/webgl_util.js:
@tensorflow/tfjs-backend-webgl/dist/shader_compiler.js:
@tensorflow/tfjs-backend-webgl/dist/gpgpu_math.js:
@tensorflow/tfjs-backend-webgl/dist/gpgpu_util.js:
@tensorflow/tfjs-backend-webgl/dist/gpgpu_context.js:
@tensorflow/tfjs-backend-webgl/dist/texture_manager.js:
@tensorflow/tfjs-backend-webgl/dist/unaryop_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/backend_webgl.js:
@tensorflow/tfjs-backend-webgl/dist/binaryop_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/reduce_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/transpose_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/argminmax_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/pool_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/avg_pool_backprop_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/batchnorm_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/slice_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/clip_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/concat_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/conv_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/conv_backprop_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/crop_and_resize_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/conv_gpu_depthwise.js:
@tensorflow/tfjs-backend-webgl/dist/dilation_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/gather_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/lrn_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/max_pool_backprop_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/multinomial_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/onehot_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/pad_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/resize_bilinear_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/reverse_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/select_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/strided_slice_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/tile_gpu.js:
  (**
   * @license
   * Copyright 2017 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/log.js:
@tensorflow/tfjs-core/dist/profiler.js:
@tensorflow/tfjs-core/dist/tensor_format.js:
@tensorflow/tfjs-core/dist/tensor_util.js:
@tensorflow/tfjs-core/dist/engine.js:
@tensorflow/tfjs-core/dist/tensor_util_env.js:
@tensorflow/tfjs-core/dist/ops/operation.js:
@tensorflow/tfjs-core/dist/ops/step.js:
@tensorflow/tfjs-core/dist/ops/neg.js:
@tensorflow/tfjs-core/dist/ops/tensor_ops_util.js:
@tensorflow/tfjs-core/dist/ops/scalar.js:
@tensorflow/tfjs-core/dist/ops/sqrt.js:
@tensorflow/tfjs-core/dist/ops/sum.js:
@tensorflow/tfjs-core/dist/ops/zeros_like.js:
@tensorflow/tfjs-core/dist/ops/sin.js:
@tensorflow/tfjs-core/dist/ops/sinh.js:
@tensorflow/tfjs-core/dist/ops/cumsum.js:
@tensorflow/tfjs-core/dist/globals.js:
@tensorflow/tfjs-core/dist/ops/transpose.js:
@tensorflow/tfjs-core/dist/ops/exp.js:
@tensorflow/tfjs-core/dist/ops/rsqrt.js:
@tensorflow/tfjs-core/dist/ops/zeros.js:
@tensorflow/tfjs-core/dist/ops/ones.js:
@tensorflow/tfjs-core/dist/ops/slice.js:
@tensorflow/tfjs-core/dist/ops/floor.js:
@tensorflow/tfjs-core/dist/ops/log.js:
@tensorflow/tfjs-core/dist/ops/tensor.js:
@tensorflow/tfjs-core/dist/io/types.js:
@tensorflow/tfjs-core/dist/io/io_utils.js:
@tensorflow/tfjs-core/dist/io/router_registry.js:
@tensorflow/tfjs-core/dist/io/indexed_db.js:
@tensorflow/tfjs-core/dist/io/local_storage.js:
@tensorflow/tfjs-core/dist/io/browser_files.js:
@tensorflow/tfjs-core/dist/io/weights_loader.js:
@tensorflow/tfjs-core/dist/io/http.js:
@tensorflow/tfjs-core/dist/io/passthrough.js:
@tensorflow/tfjs-core/dist/io/model_management.js:
@tensorflow/tfjs-core/dist/io/io.js:
@tensorflow/tfjs-core/dist/serialization.js:
@tensorflow/tfjs-core/dist/ops/abs.js:
@tensorflow/tfjs-core/dist/ops/sigmoid.js:
@tensorflow/tfjs-core/dist/ops/cos.js:
@tensorflow/tfjs-core/dist/ops/cosh.js:
@tensorflow/tfjs-core/dist/ops/gather.js:
@tensorflow/tfjs-core/dist/gradients.js:
@tensorflow/tfjs-core/dist/ops/reverse.js:
@tensorflow/tfjs-core/dist/ops/softmax.js:
@tensorflow/tfjs-core/dist/backends/where_impl.js:
@tensorflow/tfjs-core/dist/optimizers/optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/adadelta_optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/adagrad_optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/adam_optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/adamax_optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/sgd_optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/momentum_optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/rmsprop_optimizer.js:
@tensorflow/tfjs-core/dist/ops/array_ops_util.js:
@tensorflow/tfjs-core/dist/ops/selu_util.js:
@tensorflow/tfjs-core/dist/ops/erf_util.js:
@tensorflow/tfjs-core/dist/backends/complex_util.js:
@tensorflow/tfjs-core/dist/ops/segment_util.js:
@tensorflow/tfjs-core/dist/backends/backend_util.js:
@tensorflow/tfjs-backend-webgl/dist/canvas_util.js:
@tensorflow/tfjs-backend-webgl/dist/glsl_version.js:
@tensorflow/tfjs-backend-webgl/dist/shader_compiler_util.js:
@tensorflow/tfjs-backend-webgl/dist/encode_float_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/encode_float_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/encode_matrix_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/encode_matrix_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/packing_util.js:
@tensorflow/tfjs-backend-webgl/dist/pack_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/reshape_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/unaryop_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/unpack_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/binaryop_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/mulmat_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/binaryop_complex_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/batchnorm_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/clip_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/complex_abs_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/depth_to_space_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/conv_packed_gpu_depthwise.js:
@tensorflow/tfjs-backend-webgl/dist/conv_backprop_gpu_depthwise.js:
@tensorflow/tfjs-backend-webgl/dist/fft_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FromPixels_utils/from_pixels_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FromPixels_utils/from_pixels_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/lrn_grad_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/resize_bilinear_backprop_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/resize_nearest_neighbor_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/resize_nearest_neighbor_backprop_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/scatter_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/segment_gpu.js:
  (**
   * @license
   * Copyright 2018 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/kernel_registry.js:
@tensorflow/tfjs-core/dist/ops/square.js:
@tensorflow/tfjs-core/dist/flags.js:
@tensorflow/tfjs-core/dist/io/progress.js:
@tensorflow/tfjs-core/dist/ops/fused_util.js:
@tensorflow/tfjs-core/dist/ops/fused/conv2d.js:
@tensorflow/tfjs-core/dist/ops/fused/depthwise_conv2d.js:
@tensorflow/tfjs-core/dist/ops/fused/mat_mul.js:
@tensorflow/tfjs-core/dist/ops/fused_ops.js:
@tensorflow/tfjs-core/dist/backends/non_max_suppression_util.js:
@tensorflow/tfjs-core/dist/gradients/Square_grad.js:
@tensorflow/tfjs-core/dist/platforms/platform_browser.js:
@tensorflow/tfjs-core/dist/platforms/platform_node.js:
@tensorflow/tfjs-backend-webgl/dist/flags_webgl.js:
@tensorflow/tfjs-backend-webgl/dist/decode_matrix_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/decode_matrix_packed_gpu.js:
@tensorflow/tfjs-backend-cpu/dist/cpu_util.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Tile_impl.js:
@tensorflow/tfjs-backend-webgl/dist/transpose_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/addn_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/addn_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/argminmax_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/slice_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/concat_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/im2col_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/diag_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/fill_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FromPixels.js:
@tensorflow/tfjs-backend-webgl/dist/lrn_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/pad_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/resize_bilinear_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/resize_nearest_neighbor_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/reverse_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Square.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/types.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/_FusedMatMul.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/unary_kernel.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Abs.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/binary_kernel.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Add.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/AddN.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Transpose.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/ArgMax.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/AvgPool.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Reshape.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/BatchMatMul.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Slice.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Cast.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/ClipByValue.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Concat.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Conv2D.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Cos.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/CropAndResize.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/DepthToSpace.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/DepthwiseConv2dNative.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Exp.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/ExpandDims.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/FlipLeftRight.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/FloorDiv.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/FusedBatchNorm.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/FusedConv2D.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/FusedDepthwiseConv2D.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/GatherNd.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/GatherV2.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Greater.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/GreaterEqual.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/LeakyRelu.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Less.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/LessEqual.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Log.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/LogicalAnd.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/LogicalNot.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/LogicalOr.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/LogicalXor.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Max.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Maximum.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/MaxPool.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Min.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Minimum.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Multiply.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/NonMaxSuppression_util.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/NonMaxSuppressionV3.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/NonMaxSuppressionV5.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/PadV2.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Pow.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Prelu.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/RealDiv.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Relu.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Relu6.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/ResizeBilinear.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/RotateWithOffset.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Rsqrt.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/ScatterNd.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Sigmoid.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Sin.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Square.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/SquaredDifference.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Sub.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Sum.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Tanh.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Tile.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Unpack.js:
@tensorflow/tfjs-backend-wasm/dist/backend_wasm.js:
@tensorflow/tfjs-backend-wasm/dist/index.js:
  (**
   * @license
   * Copyright 2019 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/platforms/is_typed_array_browser.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/BitwiseAnd.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/StaticRegexReplace.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/BitwiseAnd.js:
@tensorflow/tfjs-backend-webgl/dist/conv_backprop_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/scatter_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/StaticRegexReplace.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Acos.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Acosh.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/argminmax_kernel.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/ArgMin.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Asin.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Asinh.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Atan.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Atan2.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Atanh.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/AvgPool3D.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/AvgPool3DGrad.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/AvgPoolGrad.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Bincount.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/BitwiseAnd.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/BroadcastArgs.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Conv3D.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Conv3DBackpropFilterV2.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Conv3DBackpropInputV2.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/DenseBincount.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Diag.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Dilation2D.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Dilation2DBackpropFilter.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Dilation2DBackpropInput.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/EluGrad.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Erf.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Expm1.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/IsFinite.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/IsInf.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Log1p.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/LRN.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/LRNGrad.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/MaxPool3D.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/MaxPool3DGrad.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/MaxPoolGrad.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/MaxPoolWithArgmax.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Multinomial.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Mod.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/ResizeBilinearGrad.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/ResizeNearestNeighborGrad.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/SearchSorted.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Selu.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Sign.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Sinh.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Softplus.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Unique.js:
  (**
   * @license
   * Copyright 2023 Google LLC.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/hash_util.js:
@tensorflow/tfjs-core/dist/ops/slice_util.js:
@tensorflow/tfjs-core/dist/backends/einsum_util.js:
@tensorflow/tfjs-core/dist/ops/sparse/sparse_fill_empty_rows_util.js:
@tensorflow/tfjs-core/dist/ops/sparse/sparse_reshape_util.js:
@tensorflow/tfjs-core/dist/ops/sparse/sparse_segment_reduction_util.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/GatherNd_Impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SparseFillEmptyRows_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SparseReshape_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SparseSegmentReduction_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/StringNGrams_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/StringSplit_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/StringToHashBucketFast_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/BroadcastArgs.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Einsum.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SparseFillEmptyRows.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SparseReshape.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SparseSegmentMean.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SparseSegmentSum.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/StringNGrams.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/StringSplit.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/StringToHashBucketFast.js:
@tensorflow/tfjs-backend-webgl/dist/transform_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Transform.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/All.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Any.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/BatchToSpaceND.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Ceil.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Cosh.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Elu.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/MirrorPad.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Round.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/SpaceToBatchND.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/SparseFillEmptyRows.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/SparseReshape.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/SparseSegmentReduction.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/SparseSegmentMean.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/SparseSegmentSum.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/SparseToDense.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/StridedSlice.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/StringNGrams.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/StringSplit.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/StringToHashBucketFast.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Tan.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Transform.js:
  (**
   * @license
   * Copyright 2021 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/ops/cast.js:
@tensorflow/tfjs-core/dist/gradients/ArgMax_grad.js:
@tensorflow/tfjs-core/dist/gradients/ArgMin_grad.js:
@tensorflow/tfjs-core/dist/ops/buffer.js:
@tensorflow/tfjs-core/dist/ops/mean.js:
@tensorflow/tfjs-core/dist/ops/print.js:
@tensorflow/tfjs-core/dist/base.js:
@tensorflow/tfjs-core/dist/gradients/Reshape_grad.js:
@tensorflow/tfjs-core/dist/gradients/Sum_grad.js:
@tensorflow/tfjs-core/dist/gradients/Unpack_grad.js:
@tensorflow/tfjs-core/dist/base_side_effects.js:
@tensorflow/tfjs-backend-webgl/dist/base.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/kernel_utils.js:
  (**
   * @license
   * Copyright 2020 Google Inc. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/ops/cumprod.js:
  (**
   * @license
   * Copyright 2022 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the 'License');
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an 'AS IS' BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/ops/ragged_to_dense_util.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/RaggedGather_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/RaggedTensorToTensor_impl.js:
@tensorflow/tfjs-backend-webgl/dist/conv_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Cum_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Cumprod.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Cumsum.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/RaggedGather.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/RaggedTensorToTensor.js:
@tensorflow/tfjs-backend-webgl/dist/search_sorted_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SearchSorted.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/TensorScatterUpdate.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Cumprod.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/TensorScatterUpdate.js:
  (**
   * @license
   * Copyright 2022 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/gradients/Prod_grad.js:
  (**
   * @license
   * Copyright 2022 Google Inc. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/optimizers/register_optimizers.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/RaggedRange_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/RaggedRange.js:
  (**
   * @license
   * Copyright 2022 Google LLC.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-backend-cpu/dist/kernels/Abs.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Ceil.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Exp.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Expm1.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Floor.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Log.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Rsqrt.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Sigmoid.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Sqrt.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/_FusedMatMul.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ExpandDims.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Unique.js:
  (**
   * @license
   * Copyright 2020 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the License);
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an AS IS BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-backend-wasm/dist/kernels/IsNan.js:
  (**
   * @license
   * Copyright 2022 The TensorFlow Authors. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the License);
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an AS IS BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-backend-wasm/dist/kernels/LinSpace.js:
  (**
   * @license
   * Copyright 2023 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-backend-wasm/dist/kernels/Reciprocal.js:
  (**
   * @license
   * Copyright 2022 The TensorFlow Authors. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-backend-wasm/dist/kernels/ResizeNearestNeighbor.js:
  (**
   * @license
   * Copyright 2019 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the 'License');
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an 'AS IS' BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-backend-wasm/dist/version.js:
  (** @license See the LICENSE file. *)
*/
