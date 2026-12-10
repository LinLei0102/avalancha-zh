import re, json
p = r"upstream/assets/index-hVNWqcCa.js"
s = open(p, encoding="utf-8").read()
print("len", len(s))
idxs = [m.start() for m in re.finditer(r"idiomaDesc:", s)]
print("idiomaDesc hits", idxs)
for k in idxs:
    print("CTX:", s[max(0,k-700):k+1100].replace("\n"," "))
    print("=====")
