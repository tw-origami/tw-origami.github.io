#!/usr/bin/env python3
"""Search the Acorn AI image library: python3 find.py lobster boat [-n 10]
Ranks tiles by how many query words match their tags/description."""
import json, os, sys
here = os.path.dirname(os.path.abspath(__file__))
args = sys.argv[1:]; n = 8
if "-n" in args: i = args.index("-n"); n = int(args[i + 1]); del args[i:i + 2]
words = [w.lower() for w in args]
idx = json.load(open(os.path.join(here, "index.json")))
def score(x):
    hay = " ".join(x["tags"]) + " " + x["desc"].lower()
    return sum((3 if w in x["tags"] else 1) for w in words if w in hay)
for x in sorted((x for x in idx if score(x)), key=lambda x: (-score(x), -x["w"]))[:n]:
    print(f'{os.path.join(here, x["file"])}  {x["w"]}x{x["h"]}  {x["desc"]}  [{", ".join(x["tags"])}]')
