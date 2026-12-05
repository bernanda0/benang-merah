"""Test each embedding model before trusting it, one language at a time.

For every proposal we ask two questions:
1. Grouping: did it land in a group whose most common theme is its own theme?
2. Cross-language match: is its closest proposal written in another language about the same theme?

Theme labels in data/proposals.jsonl are used only here, never by the grouping itself.
Run: .venv/bin/python pipeline/evaluate.py
"""
import time
from collections import Counter, defaultdict

import numpy as np
from sklearn.metrics import adjusted_rand_score

from common import LANGS, MODELS, embed, group, load_proposals, write_data


def evaluate(model_key, proposals):
    texts = [f"{p['title']}. {p['text']}" for p in proposals]
    start = time.perf_counter()
    vectors = embed(texts, model_key)
    seconds = time.perf_counter() - start
    score, k, labels = group(vectors)

    themes = [p["theme"] for p in proposals]
    majority = {}
    for label in set(labels):
        members = [themes[i] for i in range(len(themes)) if labels[i] == label]
        majority[label] = Counter(members).most_common(1)[0][0]

    sims = vectors @ vectors.T
    per_lang = defaultdict(lambda: {"grouped": 0, "matched": 0, "total": 0})
    for i, p in enumerate(proposals):
        if p["theme"] == "other":
            continue
        row = per_lang[p["lang"]]
        row["total"] += 1
        row["grouped"] += majority[labels[i]] == p["theme"]
        others = [j for j, q in enumerate(proposals) if q["lang"] != p["lang"]]
        nearest = max(others, key=lambda j: sims[i, j])
        row["matched"] += themes[nearest] == p["theme"]

    return {
        "model": MODELS[model_key],
        "key": model_key,
        "groups_found": int(k),
        "silhouette": round(float(score), 3),
        "ari": round(float(adjusted_rand_score(themes, labels)), 3),
        "embed_seconds": round(seconds, 2),
        "languages": {
            LANGS[lang]: {
                "grouped": f"{v['grouped']}/{v['total']}",
                "cross_language_match": f"{v['matched']}/{v['total']}",
            }
            for lang, v in sorted(per_lang.items(), key=lambda kv: list(LANGS).index(kv[0]))
        },
    }


def main():
    proposals = load_proposals()
    results = [evaluate(key, proposals) for key in MODELS]
    out = write_data("eval", {"proposals": len(proposals), "results": results})
    for r in results:
        print(f"\n{r['model']}  groups={r['groups_found']}  ARI={r['ari']}  embed={r['embed_seconds']}s")
        for lang, v in r["languages"].items():
            print(f"  {lang:12} grouped {v['grouped']:>5}   cross-language match {v['cross_language_match']:>5}")
    print(f"\nWrote {out}")


if __name__ == "__main__":
    np.random.seed(0)
    main()
