"""Build Vendorwise v1.1 from the original prototype.

original.html      the team's prototype, never edited
overrides.css      our CSS, injected just before </head>
text-patches.json  exact find/replace pairs on the app code:
                   [{"menu": "Overview", "find": "...", "replace": "...", "count": 1}]
                   "count" = how many times "find" must appear (build stops if it doesn't).
Output: dist/vendorwise-v1.1.html
"""
import json, sys, pathlib
here = pathlib.Path(__file__).parent
src = (here / "original.html").read_text(encoding="utf-8")
patches = json.loads((here / "text-patches.json").read_text(encoding="utf-8"))
errors = []
for p in patches:
    n = src.count(p["find"])
    want = p.get("count", 1)
    if n != want:
        errors.append(f'[{p.get("menu","?")}] expected {want} match(es), found {n}: {p["find"][:80]!r}')
        continue
    src = src.replace(p["find"], p["replace"])
if errors:
    print("Build stopped:\n  " + "\n  ".join(errors)); sys.exit(1)
css = (here / "overrides.css").read_text(encoding="utf-8")
assert src.count("</head>") == 1
src = src.replace("</head>", f'<style id="vw-v11-overrides">\n{css}\n</style>\n</head>')
out = here / "dist" / "vendorwise-v1.1.html"
out.write_text(src, encoding="utf-8")
print(f"Built {out} · {len(patches)} text patches · {len(css.splitlines())} CSS lines")
