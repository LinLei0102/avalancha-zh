import re, json
P = "upstream/assets/index-hVNWqcCa.js"
s = open(P, encoding="utf-8").read()
n = len(s)
BT = chr(96)
instr = bytearray(n)
i = 0
while i < n:
    c = s[i]
    if c in ("'", '"', BT):
        q = c
        j = i + 1
        while j < n:
            ch = s[j]
            if ch == "\\":
                j += 2
                continue
            if ch == q:
                j += 1
                break
            j += 1
        for k in range(i, min(j, n)): instr[k] = 1
        i = j
        continue
    if c == "/" and i + 1 < n and s[i+1] == "*":
        j = s.find("*/", i + 2)
        j = n if j < 0 else j + 2
        for k in range(i, min(j, n)): instr[k] = 1
        i = j
        continue
    if c == "/" and i + 1 < n and s[i+1] == "/":
        j = s.find(chr(10), i)
        j = n if j < 0 else j
        for k in range(i, min(j, n)): instr[k] = 1
        i = j
        continue
    i += 1
def open_of(pos):
    d = 0; j = pos
    while j >= 0:
        if not instr[j]:
            if s[j] == "}": d += 1
            elif s[j] == "{":
                if d == 0: return j
                d -= 1
        j -= 1
    return -1
def close_of(pos):
    d = 0; j = pos
    while j < n:
        if not instr[j]:
            if s[j] == "{": d += 1
            elif s[j] == "}":
                if d == 0: return j
                d -= 1
        j += 1
    return -1
def top_keys(a, b):
    parts = []; d = 0; start = a + 1; j = a + 1
    while j < b:
        if not instr[j]:
            ch = s[j]
            if ch == "{": d += 1
            elif ch == "}": d -= 1
            elif ch == "," and d == 0:
                parts.append(s[start:j]); start = j + 1
        j += 1
    parts.append(s[start:b])
    out = []
    for raw in parts:
        m = re.match(r"\s*(?:([A-Za-z_$][\w$]*)|(['\"])(.*?)\2)\s*:", raw)
        if m: out.append(m.group(1) or m.group(3))
    return out
for pos in [195481, 297803]:
    o = open_of(pos); c = close_of(o)
    print("DICT", pos, "open", o, "close", c, "size", c - o)
    print("PREFIX:", repr(s[max(0,o-200):o]))
    print("SUFFIX:", repr(s[c:c+120]))
    k = top_keys(o, c)
    print("KEYCOUNT", len(k))
    print("KEYS", json.dumps(k[:80], ensure_ascii=False))
    print("----")
