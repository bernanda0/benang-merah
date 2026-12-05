"""Group proposals by what they ask for, across languages, and write the result for the demo page
and the MediaWiki extension.

The model only groups. People name the groups, and each writer can say whether their proposal
was placed in the right one.
Run: .venv/bin/python pipeline/group.py [model]
"""
import sys
from collections import Counter

from common import DEFAULT_MODEL, LANGS, MODELS, embed, group, load_proposals, shared_words, write_data


def main(model_key=DEFAULT_MODEL):
    proposals = load_proposals()
    texts = [f"{p['title']}. {p['text']}" for p in proposals]
    vectors = embed(texts, model_key)
    score, k, labels = group(vectors)
    sims = vectors @ vectors.T

    groups = []
    for label in sorted(set(labels), key=lambda l: -list(labels).count(l)):
        idx = [i for i in range(len(proposals)) if labels[i] == label]
        centre = vectors[idx].mean(axis=0)
        idx.sort(key=lambda i: -float(vectors[i] @ centre))
        groups.append({
            "id": f"g{len(groups) + 1}",
            "size": len(idx),
            "languages": dict(Counter(LANGS[proposals[i]["lang"]] for i in idx)),
            "shared_words": shared_words([texts[i] for i in idx]),
            "proposals": [proposals[i]["id"] for i in idx],
        })
    group_of = {pid: g["id"] for g in groups for pid in g["proposals"]}

    items = []
    for i, p in enumerate(proposals):
        others = sorted((j for j in range(len(proposals)) if proposals[j]["lang"] != p["lang"]),
                        key=lambda j: -sims[i, j])[:3]
        items.append({
            "id": p["id"], "lang": p["lang"], "language": LANGS[p["lang"]],
            "title": p["title"], "text": p["text"], "group": group_of[p["id"]],
            "test_label": p["theme"],  # known answer, shown on the demo page to mark mistakes
            "similar_in_other_languages": [
                {"id": proposals[j]["id"], "title": proposals[j]["title"],
                 "language": LANGS[proposals[j]["lang"]], "similarity": round(float(sims[i, j]), 2)}
                for j in others
            ],
        })

    out = write_data("groups", {
        "model": MODELS[model_key], "groups_found": int(k), "silhouette": round(float(score), 3),
        "groups": groups, "proposals": items,
    })
    print(f"{len(proposals)} proposals -> {k} groups with {MODELS[model_key]}")
    for g in groups:
        print(f"  {g['id']} ({g['size']}) {g['languages']} words: {', '.join(g['shared_words'])}")
    print(f"Wrote {out}")


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else DEFAULT_MODEL)
