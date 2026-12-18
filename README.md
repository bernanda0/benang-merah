# Benang Merah

*Benang merah* is Indonesian for "the common thread".

Young Indonesians write policy proposals in their own languages: Javanese, Sundanese and many more. That's good for taking part, but hard for readers. Staff, juries and other writers can't read every language, so nobody sees when young people in five provinces are asking for the same thing.

Benang Merah groups proposals by what they ask for, across languages, and shows each reader similar proposals written in other languages. It doesn't translate them and it doesn't rank them. People name the groups, and each writer can say "this is not what I meant" and move their proposal.

**Demo page:** `docs/index.html` (publish with GitHub Pages from the `docs` folder).

> The 26 proposals in `data/proposals.jsonl` (Indonesian, Javanese and Sundanese) are **made-up samples written for testing**, not real submissions. The Javanese and Sundanese texts still need checking by native speakers.

## What's here

| Folder | What it does |
| --- | --- |
| `data/` | Sample proposals in Indonesian, Javanese and Sundanese. Each has a known topic, used only for testing. |
| `pipeline/evaluate.py` | Tests three small multilingual models, language by language, before any of them is trusted. |
| `pipeline/group.py` | Groups the proposals with the chosen model and writes `docs/data/groups.json`. |
| `extension/BenangMerah/` | MediaWiki extension (PHP). It adds a box to each proposal page listing similar proposals in other languages. It only reads `groups.json`, so proposal text never leaves the wiki's server. |
| `mediawiki-demo/run.sh` | Starts a throwaway local MediaWiki in Docker with the extension and the sample proposals. |
| `docs/` | The static demo page. |

## Results on the sample set

Two questions are asked about every proposal:
- Did it land in the right group?
- Is its closest proposal in another language about the same topic?

| Model (runs on CPU) | Indonesian | Javanese | Sundanese |
| --- | --- | --- | --- |
| paraphrase-multilingual-mpnet-base-v2 | 11/11 · 11/11 | 7/7 · 7/7 | 5/6 · 5/6 |
| paraphrase-multilingual-MiniLM-L12-v2 | 10/11 · 10/11 | 6/7 · 5/7 | 5/6 · 4/6 |
| potion-multilingual-128M | 6/11 · 10/11 | 4/7 · 7/7 | 3/6 · 6/6 |

Each cell gives right group · match in another language. The 2 proposals with no shared topic are left out.

The best model still put the Sundanese bridge proposal (about getting to school) in the waste and floods group, probably because both talk about rivers in the rainy season. The one mistake is in the less-resourced language. This is why every language gets its own test, and why the demo page marks wrong groups instead of hiding them.

These numbers are optimistic. The samples are short and many are close paraphrases of each other. Real proposals will be harder, so the next step is a test set of real, consented proposals checked by native speakers.

## Run it

```sh
python3 -m venv .venv && .venv/bin/pip install fastembed scikit-learn
.venv/bin/python pipeline/evaluate.py   # downloads three small models (about 1.7 GB) on first run
.venv/bin/python pipeline/group.py      # writes docs/data/groups.json
sh mediawiki-demo/run.sh                # optional: local MediaWiki at http://localhost:8080
```

Then open `docs/index.html`.

## Why small models

Communities shouldn't have to rent this from a paid cloud API. The models here run on a normal CPU and can sit on the same server as the wiki.

## License

GPL-2.0-or-later, the same as MediaWiki.
