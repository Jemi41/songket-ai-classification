"""Run before publishing: python3 tools/stamp.py

GitHub Pages lets browsers keep files for ten minutes. This adds a version to every script and
style address, so a visitor who reloads the page always gets files that belong together.
"""
import hashlib, pathlib, re
root = pathlib.Path(__file__).parent.parent
files = {n: re.sub(r"\?v=\w+", "", (root / n).read_text()) for n in ["index.html", "site.js", "weave.js", "loom.js", "motifs.js", "results.js", "mask.js", "style.css"]}
v = hashlib.sha256("".join(files.values()).encode() + (root / "engine/worker.js").read_bytes()).hexdigest()[:8]
files["index.html"] = re.sub(r'((?:src|href)="(?:site\.js|style\.css))"', rf'\1?v={v}"', files["index.html"])
for n in ["site.js", "weave.js", "loom.js"]:
    files[n] = re.sub(r"(from '\./\w+\.js)'", rf"\1?v={v}'", files[n]).replace("'engine/worker.js'", f"'engine/worker.js?v={v}'")
for n, text in files.items(): (root / n).write_text(text)
print(v)
