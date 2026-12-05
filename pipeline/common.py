"""Shared helpers: load proposals, embed them, group them."""
import json
import re
from collections import Counter
from pathlib import Path

import numpy as np
from fastembed import TextEmbedding
from sklearn.cluster import AgglomerativeClustering
from sklearn.metrics import silhouette_score

ROOT = Path(__file__).resolve().parent.parent
CACHE = ROOT / ".cache"
LANGS = {"id": "Indonesian", "jv": "Javanese", "su": "Sundanese", "min": "Minangkabau"}

# Small models that run on a CPU, so a community can host them on its own server.
MODELS = {
    "minilm": "sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2",
    "mpnet": "sentence-transformers/paraphrase-multilingual-mpnet-base-v2",
    "potion": "minishlab/potion-multilingual-128M",
}
DEFAULT_MODEL = "mpnet"

# Very common words in the four languages. They are skipped when showing the words a group shares.
STOP = set("""
yang dan di ke dari untuk dengan karena kami kita kita saya ini itu ada tidak bisa harus setiap tiap
para atau juga sudah lebih sangat agar oleh pada dalam jadi lalu bagi sama sekali hanya bukan punya
lan ing ora sing aku saka kanggo amarga iso dadi wis saben bareng uga kudu nganggo karo menyang
jeung di ka ti anu teu sabab kami unggal pikeun geus bisa kudu boga ku sok nu ayeuna
jo nan di ka dek indak ado untuak musti tiok alah kami basamo dari punyo
usul usulkan mengusulkan ngusulake ngusulkeun mausulkan minta meminta kami
""".split())


def load_proposals():
    lines = (ROOT / "data" / "proposals.jsonl").read_text(encoding="utf-8").splitlines()
    return [json.loads(line) for line in lines if line.strip()]


def embed(texts, model_key=DEFAULT_MODEL):
    model = TextEmbedding(MODELS[model_key], cache_dir=str(CACHE))
    vectors = np.array(list(model.embed(texts)))
    return vectors / np.linalg.norm(vectors, axis=1, keepdims=True)


def group(vectors, k_range=range(3, 13)):
    """Pick the number of groups with the silhouette score, so no labels are needed."""
    best = None
    for k in k_range:
        labels = AgglomerativeClustering(n_clusters=k, metric="cosine", linkage="average").fit_predict(vectors)
        score = silhouette_score(vectors, labels, metric="cosine")
        if best is None or score > best[0]:
            best = (score, k, labels)
    return best


def words(text):
    return [w for w in re.findall(r"[a-zA-Zéè]+", text.lower()) if len(w) > 3 and w not in STOP]


def shared_words(texts, top=6):
    """Words that appear in at least two proposals of a group."""
    counts = Counter()
    for text in texts:
        counts.update(set(words(text)))
    return [w for w, n in counts.most_common(top * 3) if n >= 2][:top]


def write_data(name, obj):
    """Write docs/data/<name>.json, plus a .js copy so the demo page also works from a file:// URL."""
    out = ROOT / "docs" / "data"
    out.mkdir(parents=True, exist_ok=True)
    text = json.dumps(obj, ensure_ascii=False, indent=2)
    (out / f"{name}.json").write_text(text, encoding="utf-8")
    (out / f"{name}.js").write_text(f"window.BM = window.BM || {{}}; window.BM[{name!r}] = {text};\n", encoding="utf-8")
    return out / f"{name}.json"
