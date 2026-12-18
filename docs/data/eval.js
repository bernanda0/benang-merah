window.BM = window.BM || {}; window.BM['eval'] = {
  "proposals": 26,
  "results": [
    {
      "model": "sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2",
      "key": "minilm",
      "groups_found": 7,
      "silhouette": 0.276,
      "ari": 0.698,
      "embed_seconds": 0.82,
      "languages": {
        "Indonesian": {
          "grouped": "10/11",
          "cross_language_match": "10/11"
        },
        "Javanese": {
          "grouped": "6/7",
          "cross_language_match": "5/7"
        },
        "Sundanese": {
          "grouped": "5/6",
          "cross_language_match": "4/6"
        }
      }
    },
    {
      "model": "sentence-transformers/paraphrase-multilingual-mpnet-base-v2",
      "key": "mpnet",
      "groups_found": 7,
      "silhouette": 0.317,
      "ari": 0.813,
      "embed_seconds": 2.49,
      "languages": {
        "Indonesian": {
          "grouped": "11/11",
          "cross_language_match": "11/11"
        },
        "Javanese": {
          "grouped": "7/7",
          "cross_language_match": "7/7"
        },
        "Sundanese": {
          "grouped": "5/6",
          "cross_language_match": "5/6"
        }
      }
    },
    {
      "model": "minishlab/potion-multilingual-128M",
      "key": "potion",
      "groups_found": 5,
      "silhouette": 0.245,
      "ari": 0.243,
      "embed_seconds": 1.08,
      "languages": {
        "Indonesian": {
          "grouped": "6/11",
          "cross_language_match": "10/11"
        },
        "Javanese": {
          "grouped": "4/7",
          "cross_language_match": "7/7"
        },
        "Sundanese": {
          "grouped": "3/6",
          "cross_language_match": "6/6"
        }
      }
    }
  ]
};
