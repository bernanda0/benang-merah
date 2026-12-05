window.BM = window.BM || {}; window.BM['groups'] = {
  "model": "sentence-transformers/paraphrase-multilingual-mpnet-base-v2",
  "groups_found": 7,
  "silhouette": 0.343,
  "groups": [
    {
      "id": "g1",
      "size": 7,
      "languages": {
        "Sundanese": 2,
        "Javanese": 2,
        "Minangkabau": 2,
        "Indonesian": 1
      },
      "shared_words": [
        "jarang",
        "lokal",
        "muatan",
        "asli",
        "adat",
        "anak"
      ],
      "proposals": [
        "p29",
        "p27",
        "p05",
        "p30",
        "p28",
        "p04",
        "p26"
      ]
    },
    {
      "id": "g2",
      "size": 5,
      "languages": {
        "Minangkabau": 1,
        "Javanese": 1,
        "Sundanese": 1,
        "Indonesian": 2
      },
      "shared_words": [
        "diajak",
        "stres",
        "konseling",
        "konselor",
        "guru",
        "murid"
      ],
      "proposals": [
        "p10",
        "p08",
        "p09",
        "p06",
        "p07"
      ]
    },
    {
      "id": "g3",
      "size": 5,
      "languages": {
        "Indonesian": 2,
        "Javanese": 1,
        "Minangkabau": 1,
        "Sundanese": 1
      },
      "shared_words": [
        "bank",
        "sampah",
        "plastik",
        "taruna",
        "kerja",
        "bakti"
      ],
      "proposals": [
        "p11",
        "p13",
        "p15",
        "p14",
        "p12"
      ]
    },
    {
      "id": "g4",
      "size": 5,
      "languages": {
        "Indonesian": 2,
        "Sundanese": 1,
        "Minangkabau": 1,
        "Javanese": 1
      },
      "shared_words": [
        "lokal",
        "program",
        "bengkel",
        "lulusan",
        "umkm",
        "magang"
      ],
      "proposals": [
        "p21",
        "p24",
        "p25",
        "p23",
        "p22"
      ]
    },
    {
      "id": "g5",
      "size": 5,
      "languages": {
        "Indonesian": 2,
        "Minangkabau": 1,
        "Javanese": 1,
        "Sundanese": 1
      },
      "shared_words": [
        "sinyal",
        "wifi",
        "tugas",
        "gratis",
        "desa",
        "internet"
      ],
      "proposals": [
        "p16",
        "p20",
        "p18",
        "p19",
        "p17"
      ]
    },
    {
      "id": "g6",
      "size": 3,
      "languages": {
        "Javanese": 1,
        "Indonesian": 2
      },
      "shared_words": [
        "sekolah",
        "desa",
        "angkot",
        "dana",
        "dibiayai",
        "gratis"
      ],
      "proposals": [
        "p03",
        "p01",
        "p02"
      ]
    },
    {
      "id": "g7",
      "size": 2,
      "languages": {
        "Indonesian": 1,
        "Sundanese": 1
      },
      "shared_words": [],
      "proposals": [
        "p31",
        "p32"
      ]
    }
  ],
  "proposals": [
    {
      "id": "p01",
      "lang": "id",
      "language": "Indonesian",
      "title": "Bus sekolah gratis dari desa",
      "text": "Banyak siswa di kecamatan kami berjalan lebih dari lima kilometer ke sekolah karena angkot jarang lewat dan ongkosnya mahal. Kami mengusulkan bus sekolah gratis dari desa ke SMA terdekat, dibiayai dana desa dan pemerintah kabupaten.",
      "group": "g6",
      "test_label": "transport",
      "similar_in_other_languages": [
        {
          "id": "p03",
          "title": "Bis sekolah kanggo bocah desa",
          "language": "Javanese",
          "similarity": 0.82
        },
        {
          "id": "p05",
          "title": "Oto sakolah untuak anak nagari",
          "language": "Minangkabau",
          "similarity": 0.51
        },
        {
          "id": "p19",
          "title": "Internét gratis di balé désa",
          "language": "Sundanese",
          "similarity": 0.49
        }
      ]
    },
    {
      "id": "p02",
      "lang": "id",
      "language": "Indonesian",
      "title": "Jalur aman untuk pesepeda pelajar",
      "text": "Teman-teman kami yang bersepeda ke sekolah sering hampir tertabrak truk di jalan provinsi. Kami minta jalur sepeda yang dipisah, lampu jalan, dan zebra cross di depan setiap sekolah.",
      "group": "g6",
      "test_label": "transport",
      "similar_in_other_languages": [
        {
          "id": "p03",
          "title": "Bis sekolah kanggo bocah desa",
          "language": "Javanese",
          "similarity": 0.57
        },
        {
          "id": "p05",
          "title": "Oto sakolah untuak anak nagari",
          "language": "Minangkabau",
          "similarity": 0.41
        },
        {
          "id": "p32",
          "title": "Lapang maén bal pikeun nonoman",
          "language": "Sundanese",
          "similarity": 0.38
        }
      ]
    },
    {
      "id": "p03",
      "lang": "jv",
      "language": "Javanese",
      "title": "Bis sekolah kanggo bocah desa",
      "text": "Bocah-bocah ing desaku kudu mlaku adoh tekan sekolah amarga angkot arang liwat lan regane larang. Aku ngusulake bis sekolah gratis saka desa menyang SMA sing paling cedhak, dibiayai dana desa.",
      "group": "g6",
      "test_label": "transport",
      "similar_in_other_languages": [
        {
          "id": "p01",
          "title": "Bus sekolah gratis dari desa",
          "language": "Indonesian",
          "similarity": 0.82
        },
        {
          "id": "p05",
          "title": "Oto sakolah untuak anak nagari",
          "language": "Minangkabau",
          "similarity": 0.63
        },
        {
          "id": "p02",
          "title": "Jalur aman untuk pesepeda pelajar",
          "language": "Indonesian",
          "similarity": 0.57
        }
      ]
    },
    {
      "id": "p04",
      "lang": "su",
      "language": "Sundanese",
      "title": "Sasak keur barudak sakola",
      "text": "Unggal usum hujan barudak di lembur kami teu bisa meuntas walungan pikeun indit ka sakola sabab sasakna geus ruksak. Kami ngusulkeun sasak anyar anu kuat jeung angkutan sakola ti désa.",
      "group": "g1",
      "test_label": "transport",
      "similar_in_other_languages": [
        {
          "id": "p05",
          "title": "Oto sakolah untuak anak nagari",
          "language": "Minangkabau",
          "similarity": 0.68
        },
        {
          "id": "p13",
          "title": "Kali resik, ora banjir",
          "language": "Javanese",
          "similarity": 0.65
        },
        {
          "id": "p15",
          "title": "Batang aia nan barasiah",
          "language": "Minangkabau",
          "similarity": 0.6
        }
      ]
    },
    {
      "id": "p05",
      "lang": "min",
      "language": "Minangkabau",
      "title": "Oto sakolah untuak anak nagari",
      "text": "Anak-anak di nagari kami musti bajalan jauah ka sakolah dek oto jarang lalu dan ongkosnyo maha. Kami mausulkan oto sakolah gratis dari nagari ka SMA nan paliang dakek.",
      "group": "g1",
      "test_label": "transport",
      "similar_in_other_languages": [
        {
          "id": "p04",
          "title": "Sasak keur barudak sakola",
          "language": "Sundanese",
          "similarity": 0.68
        },
        {
          "id": "p19",
          "title": "Internét gratis di balé désa",
          "language": "Sundanese",
          "similarity": 0.66
        },
        {
          "id": "p29",
          "title": "Basa Sunda di sakola",
          "language": "Sundanese",
          "similarity": 0.64
        }
      ]
    },
    {
      "id": "p06",
      "lang": "id",
      "language": "Indonesian",
      "title": "Konselor di setiap sekolah",
      "text": "Di sekolah kami tidak ada guru BK yang bisa diajak bicara soal stres dan perundungan. Kami usul setiap SMP dan SMA punya konselor terlatih dan ruang konseling yang menjaga kerahasiaan siswa.",
      "group": "g2",
      "test_label": "mental_health",
      "similar_in_other_languages": [
        {
          "id": "p10",
          "title": "Tampek bacarito untuak murid",
          "language": "Minangkabau",
          "similarity": 0.59
        },
        {
          "id": "p09",
          "title": "Konselor pikeun murid",
          "language": "Sundanese",
          "similarity": 0.57
        },
        {
          "id": "p08",
          "title": "Papan crita kanggo murid sing stres",
          "language": "Javanese",
          "similarity": 0.55
        }
      ]
    },
    {
      "id": "p07",
      "lang": "id",
      "language": "Indonesian",
      "title": "Layanan curhat remaja di puskesmas",
      "text": "Remaja yang merasa cemas atau depresi malu datang ke puskesmas karena takut dicap gila. Kami mengusulkan layanan konseling remaja yang ramah, gratis, dan bisa dihubungi lewat chat.",
      "group": "g2",
      "test_label": "mental_health",
      "similar_in_other_languages": [
        {
          "id": "p10",
          "title": "Tampek bacarito untuak murid",
          "language": "Minangkabau",
          "similarity": 0.5
        },
        {
          "id": "p08",
          "title": "Papan crita kanggo murid sing stres",
          "language": "Javanese",
          "similarity": 0.46
        },
        {
          "id": "p05",
          "title": "Oto sakolah untuak anak nagari",
          "language": "Minangkabau",
          "similarity": 0.42
        }
      ]
    },
    {
      "id": "p08",
      "lang": "jv",
      "language": "Javanese",
      "title": "Papan crita kanggo murid sing stres",
      "text": "Ing sekolahku ora ana guru BK sing iso diajak ngobrol babagan stres lan dirundung kanca. Aku ngusulake saben sekolah duwe konselor sing wis dilatih lan papan konsultasi sing rahasia.",
      "group": "g2",
      "test_label": "mental_health",
      "similar_in_other_languages": [
        {
          "id": "p10",
          "title": "Tampek bacarito untuak murid",
          "language": "Minangkabau",
          "similarity": 0.63
        },
        {
          "id": "p09",
          "title": "Konselor pikeun murid",
          "language": "Sundanese",
          "similarity": 0.6
        },
        {
          "id": "p06",
          "title": "Konselor di setiap sekolah",
          "language": "Indonesian",
          "similarity": 0.55
        }
      ]
    },
    {
      "id": "p09",
      "lang": "su",
      "language": "Sundanese",
      "title": "Konselor pikeun murid",
      "text": "Loba babaturan kami anu stres ku tugas jeung sok dibully, tapi teu aya nu bisa diajak ngobrol di sakola. Kami ngusulkeun unggal sakola boga konselor anu geus dilatih jeung rohangan konseling anu rusiah.",
      "group": "g2",
      "test_label": "mental_health",
      "similar_in_other_languages": [
        {
          "id": "p10",
          "title": "Tampek bacarito untuak murid",
          "language": "Minangkabau",
          "similarity": 0.65
        },
        {
          "id": "p08",
          "title": "Papan crita kanggo murid sing stres",
          "language": "Javanese",
          "similarity": 0.6
        },
        {
          "id": "p06",
          "title": "Konselor di setiap sekolah",
          "language": "Indonesian",
          "similarity": 0.57
        }
      ]
    },
    {
      "id": "p10",
      "lang": "min",
      "language": "Minangkabau",
      "title": "Tampek bacarito untuak murid",
      "text": "Di sakolah kami indak ado guru BK nan bisa diajak bacarito soal stres jo dibuli kawan. Kami mausulkan tiok sakolah punyo konselor nan alah dilatiah jo ruang konseling nan rahasia.",
      "group": "g2",
      "test_label": "mental_health",
      "similar_in_other_languages": [
        {
          "id": "p09",
          "title": "Konselor pikeun murid",
          "language": "Sundanese",
          "similarity": 0.65
        },
        {
          "id": "p08",
          "title": "Papan crita kanggo murid sing stres",
          "language": "Javanese",
          "similarity": 0.63
        },
        {
          "id": "p06",
          "title": "Konselor di setiap sekolah",
          "language": "Indonesian",
          "similarity": 0.59
        }
      ]
    },
    {
      "id": "p11",
      "lang": "id",
      "language": "Indonesian",
      "title": "Bank sampah di tiap RW",
      "text": "Setiap musim hujan sungai di kampung kami meluap karena penuh sampah plastik. Kami mengusulkan bank sampah di tiap RW dan kerja bakti bulanan bersama karang taruna.",
      "group": "g3",
      "test_label": "waste_flood",
      "similar_in_other_languages": [
        {
          "id": "p13",
          "title": "Kali resik, ora banjir",
          "language": "Javanese",
          "similarity": 0.79
        },
        {
          "id": "p15",
          "title": "Batang aia nan barasiah",
          "language": "Minangkabau",
          "similarity": 0.77
        },
        {
          "id": "p14",
          "title": "Bank runtah di unggal RW",
          "language": "Sundanese",
          "similarity": 0.71
        }
      ]
    },
    {
      "id": "p12",
      "lang": "id",
      "language": "Indonesian",
      "title": "Larangan buang sampah ke sungai",
      "text": "Pasar di dekat rumah kami membuang sampahnya langsung ke sungai sehingga saluran tersumbat dan banjir. Kami minta tempat pembuangan sementara di pasar dan denda bagi yang membuang sampah ke sungai.",
      "group": "g3",
      "test_label": "waste_flood",
      "similar_in_other_languages": [
        {
          "id": "p15",
          "title": "Batang aia nan barasiah",
          "language": "Minangkabau",
          "similarity": 0.69
        },
        {
          "id": "p13",
          "title": "Kali resik, ora banjir",
          "language": "Javanese",
          "similarity": 0.64
        },
        {
          "id": "p14",
          "title": "Bank runtah di unggal RW",
          "language": "Sundanese",
          "similarity": 0.57
        }
      ]
    },
    {
      "id": "p13",
      "lang": "jv",
      "language": "Javanese",
      "title": "Kali resik, ora banjir",
      "text": "Saben mangsa rendheng kali ing kampungku banjir amarga kebak sampah plastik. Aku ngusulake bank sampah ing saben RW lan kerja bakti saben sasi bareng karang taruna.",
      "group": "g3",
      "test_label": "waste_flood",
      "similar_in_other_languages": [
        {
          "id": "p11",
          "title": "Bank sampah di tiap RW",
          "language": "Indonesian",
          "similarity": 0.79
        },
        {
          "id": "p14",
          "title": "Bank runtah di unggal RW",
          "language": "Sundanese",
          "similarity": 0.77
        },
        {
          "id": "p15",
          "title": "Batang aia nan barasiah",
          "language": "Minangkabau",
          "similarity": 0.71
        }
      ]
    },
    {
      "id": "p14",
      "lang": "su",
      "language": "Sundanese",
      "title": "Bank runtah di unggal RW",
      "text": "Unggal usum hujan walungan di lembur kami caah sabab pinuh ku runtah plastik. Kami ngusulkeun bank runtah di unggal RW jeung kerja bakti unggal bulan bareng karang taruna.",
      "group": "g3",
      "test_label": "waste_flood",
      "similar_in_other_languages": [
        {
          "id": "p13",
          "title": "Kali resik, ora banjir",
          "language": "Javanese",
          "similarity": 0.77
        },
        {
          "id": "p11",
          "title": "Bank sampah di tiap RW",
          "language": "Indonesian",
          "similarity": 0.71
        },
        {
          "id": "p15",
          "title": "Batang aia nan barasiah",
          "language": "Minangkabau",
          "similarity": 0.63
        }
      ]
    },
    {
      "id": "p15",
      "lang": "min",
      "language": "Minangkabau",
      "title": "Batang aia nan barasiah",
      "text": "Tiok musim hujan batang aia di kampuang kami gadang dek panuah jo sampah plastik. Kami mausulkan bank sampah di tiok jorong jo goro tiok bulan basamo pamuda.",
      "group": "g3",
      "test_label": "waste_flood",
      "similar_in_other_languages": [
        {
          "id": "p11",
          "title": "Bank sampah di tiap RW",
          "language": "Indonesian",
          "similarity": 0.77
        },
        {
          "id": "p13",
          "title": "Kali resik, ora banjir",
          "language": "Javanese",
          "similarity": 0.71
        },
        {
          "id": "p12",
          "title": "Larangan buang sampah ke sungai",
          "language": "Indonesian",
          "similarity": 0.69
        }
      ]
    },
    {
      "id": "p16",
      "lang": "id",
      "language": "Indonesian",
      "title": "Wifi gratis di balai desa",
      "text": "Sinyal internet di desa kami sangat lemah sehingga siswa harus naik ke bukit untuk mengirim tugas. Kami mengusulkan titik wifi gratis di balai desa dan sekolah yang buka sampai malam.",
      "group": "g5",
      "test_label": "internet",
      "similar_in_other_languages": [
        {
          "id": "p20",
          "title": "Wifi untuak nagari",
          "language": "Minangkabau",
          "similarity": 0.85
        },
        {
          "id": "p18",
          "title": "Wifi gratis kanggo sinau",
          "language": "Javanese",
          "similarity": 0.84
        },
        {
          "id": "p19",
          "title": "Internét gratis di balé désa",
          "language": "Sundanese",
          "similarity": 0.74
        }
      ]
    },
    {
      "id": "p17",
      "lang": "id",
      "language": "Indonesian",
      "title": "Menara sinyal untuk desa terpencil",
      "text": "Desa kami belum terjangkau sinyal sama sekali, jadi pelajar tidak bisa ikut ujian daring dan petani tidak tahu harga pasar. Kami meminta pemerintah membangun menara sinyal bersama operator.",
      "group": "g5",
      "test_label": "internet",
      "similar_in_other_languages": [
        {
          "id": "p20",
          "title": "Wifi untuak nagari",
          "language": "Minangkabau",
          "similarity": 0.58
        },
        {
          "id": "p18",
          "title": "Wifi gratis kanggo sinau",
          "language": "Javanese",
          "similarity": 0.53
        },
        {
          "id": "p19",
          "title": "Internét gratis di balé désa",
          "language": "Sundanese",
          "similarity": 0.45
        }
      ]
    },
    {
      "id": "p18",
      "lang": "jv",
      "language": "Javanese",
      "title": "Wifi gratis kanggo sinau",
      "text": "Sinyal internet ing desaku ringkih banget, dadi murid kudu munggah gunung kanggo ngirim tugas. Aku ngusulake wifi gratis ing balai desa lan sekolah sing bukak nganti bengi.",
      "group": "g5",
      "test_label": "internet",
      "similar_in_other_languages": [
        {
          "id": "p16",
          "title": "Wifi gratis di balai desa",
          "language": "Indonesian",
          "similarity": 0.84
        },
        {
          "id": "p20",
          "title": "Wifi untuak nagari",
          "language": "Minangkabau",
          "similarity": 0.82
        },
        {
          "id": "p19",
          "title": "Internét gratis di balé désa",
          "language": "Sundanese",
          "similarity": 0.7
        }
      ]
    },
    {
      "id": "p19",
      "lang": "su",
      "language": "Sundanese",
      "title": "Internét gratis di balé désa",
      "text": "Sinyal internét di désa kami lemah pisan, murid kudu naék ka pasir pikeun ngirim tugas. Kami ngusulkeun wifi gratis di balé désa jeung sakola anu buka nepi ka peuting.",
      "group": "g5",
      "test_label": "internet",
      "similar_in_other_languages": [
        {
          "id": "p20",
          "title": "Wifi untuak nagari",
          "language": "Minangkabau",
          "similarity": 0.8
        },
        {
          "id": "p16",
          "title": "Wifi gratis di balai desa",
          "language": "Indonesian",
          "similarity": 0.74
        },
        {
          "id": "p18",
          "title": "Wifi gratis kanggo sinau",
          "language": "Javanese",
          "similarity": 0.7
        }
      ]
    },
    {
      "id": "p20",
      "lang": "min",
      "language": "Minangkabau",
      "title": "Wifi untuak nagari",
      "text": "Sinyal internet di nagari kami lamah bana, murid musti naiak ka bukik untuak mangirim tugas. Kami mausulkan wifi gratis di kantua wali nagari jo sakolah nan bukak sampai malam.",
      "group": "g5",
      "test_label": "internet",
      "similar_in_other_languages": [
        {
          "id": "p16",
          "title": "Wifi gratis di balai desa",
          "language": "Indonesian",
          "similarity": 0.85
        },
        {
          "id": "p18",
          "title": "Wifi gratis kanggo sinau",
          "language": "Javanese",
          "similarity": 0.82
        },
        {
          "id": "p19",
          "title": "Internét gratis di balé désa",
          "language": "Sundanese",
          "similarity": 0.8
        }
      ]
    },
    {
      "id": "p21",
      "lang": "id",
      "language": "Indonesian",
      "title": "Magang berbayar untuk lulusan SMK",
      "text": "Banyak lulusan SMK di daerah kami menganggur karena tidak punya pengalaman kerja. Kami usul program magang berbayar dengan UMKM dan bengkel lokal, dengan sertifikat yang diakui pemerintah daerah.",
      "group": "g4",
      "test_label": "jobs",
      "similar_in_other_languages": [
        {
          "id": "p24",
          "title": "Magang dibayar pikeun nonoman",
          "language": "Sundanese",
          "similarity": 0.88
        },
        {
          "id": "p23",
          "title": "Magang kanggo lulusan SMK",
          "language": "Javanese",
          "similarity": 0.75
        },
        {
          "id": "p25",
          "title": "Karajo untuak pamuda nagari",
          "language": "Minangkabau",
          "similarity": 0.72
        }
      ]
    },
    {
      "id": "p22",
      "lang": "id",
      "language": "Indonesian",
      "title": "Pelatihan kerja digital untuk pemuda desa",
      "text": "Pemuda di desa kami pindah ke kota karena tidak ada pekerjaan. Kami mengusulkan pelatihan pemasaran online dan desain untuk pemuda, lalu menghubungkan mereka dengan usaha lokal yang butuh tenaga.",
      "group": "g4",
      "test_label": "jobs",
      "similar_in_other_languages": [
        {
          "id": "p24",
          "title": "Magang dibayar pikeun nonoman",
          "language": "Sundanese",
          "similarity": 0.58
        },
        {
          "id": "p25",
          "title": "Karajo untuak pamuda nagari",
          "language": "Minangkabau",
          "similarity": 0.57
        },
        {
          "id": "p19",
          "title": "Internét gratis di balé désa",
          "language": "Sundanese",
          "similarity": 0.48
        }
      ]
    },
    {
      "id": "p23",
      "lang": "jv",
      "language": "Javanese",
      "title": "Magang kanggo lulusan SMK",
      "text": "Akeh lulusan SMK ing daerahku nganggur amarga durung duwe pengalaman kerja. Aku ngusulake program magang sing dibayar bareng UMKM lan bengkel lokal.",
      "group": "g4",
      "test_label": "jobs",
      "similar_in_other_languages": [
        {
          "id": "p24",
          "title": "Magang dibayar pikeun nonoman",
          "language": "Sundanese",
          "similarity": 0.78
        },
        {
          "id": "p21",
          "title": "Magang berbayar untuk lulusan SMK",
          "language": "Indonesian",
          "similarity": 0.75
        },
        {
          "id": "p25",
          "title": "Karajo untuak pamuda nagari",
          "language": "Minangkabau",
          "similarity": 0.62
        }
      ]
    },
    {
      "id": "p24",
      "lang": "su",
      "language": "Sundanese",
      "title": "Magang dibayar pikeun nonoman",
      "text": "Loba lulusan SMK di daérah kami nganggur sabab can boga pangalaman digawé. Kami ngusulkeun program magang anu dibayar babarengan jeung UMKM jeung bengkel lokal.",
      "group": "g4",
      "test_label": "jobs",
      "similar_in_other_languages": [
        {
          "id": "p21",
          "title": "Magang berbayar untuk lulusan SMK",
          "language": "Indonesian",
          "similarity": 0.88
        },
        {
          "id": "p23",
          "title": "Magang kanggo lulusan SMK",
          "language": "Javanese",
          "similarity": 0.78
        },
        {
          "id": "p25",
          "title": "Karajo untuak pamuda nagari",
          "language": "Minangkabau",
          "similarity": 0.74
        }
      ]
    },
    {
      "id": "p25",
      "lang": "min",
      "language": "Minangkabau",
      "title": "Karajo untuak pamuda nagari",
      "text": "Banyak lulusan SMK di daerah kami indak bakarajo dek alun ado pangalaman karajo. Kami mausulkan program magang nan dibayia basamo UMKM jo bengkel lokal.",
      "group": "g4",
      "test_label": "jobs",
      "similar_in_other_languages": [
        {
          "id": "p24",
          "title": "Magang dibayar pikeun nonoman",
          "language": "Sundanese",
          "similarity": 0.74
        },
        {
          "id": "p21",
          "title": "Magang berbayar untuk lulusan SMK",
          "language": "Indonesian",
          "similarity": 0.72
        },
        {
          "id": "p23",
          "title": "Magang kanggo lulusan SMK",
          "language": "Javanese",
          "similarity": 0.62
        }
      ]
    },
    {
      "id": "p26",
      "lang": "id",
      "language": "Indonesian",
      "title": "Muatan lokal diajar penutur asli",
      "text": "Anak-anak sekarang jarang memakai bahasa daerah dan tidak tahu cerita rakyat kami. Kami mengusulkan pelajaran muatan lokal yang diajar oleh penutur asli dan tokoh adat, bukan hanya dari buku.",
      "group": "g1",
      "test_label": "local_language",
      "similar_in_other_languages": [
        {
          "id": "p27",
          "title": "Basa Jawa ing sekolah",
          "language": "Javanese",
          "similarity": 0.69
        },
        {
          "id": "p09",
          "title": "Konselor pikeun murid",
          "language": "Sundanese",
          "similarity": 0.49
        },
        {
          "id": "p30",
          "title": "Baso Minang di sakolah",
          "language": "Minangkabau",
          "similarity": 0.48
        }
      ]
    },
    {
      "id": "p27",
      "lang": "jv",
      "language": "Javanese",
      "title": "Basa Jawa ing sekolah",
      "text": "Saiki bocah-bocah arang nganggo basa Jawa lan ora ngerti crita rakyat. Aku ngusulake pelajaran muatan lokal sing diwulang dening penutur asli lan sesepuh adat.",
      "group": "g1",
      "test_label": "local_language",
      "similar_in_other_languages": [
        {
          "id": "p29",
          "title": "Basa Sunda di sakola",
          "language": "Sundanese",
          "similarity": 0.69
        },
        {
          "id": "p26",
          "title": "Muatan lokal diajar penutur asli",
          "language": "Indonesian",
          "similarity": 0.69
        },
        {
          "id": "p05",
          "title": "Oto sakolah untuak anak nagari",
          "language": "Minangkabau",
          "similarity": 0.59
        }
      ]
    },
    {
      "id": "p28",
      "lang": "jv",
      "language": "Javanese",
      "title": "Aksara Jawa ing papan umum",
      "text": "Aksara Jawa meh ilang amarga ora tau katon ing urip saben dina. Aku ngusulake jeneng dalan lan kantor desa ditulis nganggo aksara Jawa uga, lan lomba nulis aksara kanggo bocah.",
      "group": "g1",
      "test_label": "local_language",
      "similar_in_other_languages": [
        {
          "id": "p29",
          "title": "Basa Sunda di sakola",
          "language": "Sundanese",
          "similarity": 0.65
        },
        {
          "id": "p05",
          "title": "Oto sakolah untuak anak nagari",
          "language": "Minangkabau",
          "similarity": 0.62
        },
        {
          "id": "p30",
          "title": "Baso Minang di sakolah",
          "language": "Minangkabau",
          "similarity": 0.54
        }
      ]
    },
    {
      "id": "p29",
      "lang": "su",
      "language": "Sundanese",
      "title": "Basa Sunda di sakola",
      "text": "Ayeuna barudak jarang maké basa Sunda jeung teu apal dongéng sasakala. Kami ngusulkeun pangajaran muatan lokal anu diajarkeun ku panyatur asli jeung kokolot adat.",
      "group": "g1",
      "test_label": "local_language",
      "similar_in_other_languages": [
        {
          "id": "p30",
          "title": "Baso Minang di sakolah",
          "language": "Minangkabau",
          "similarity": 0.74
        },
        {
          "id": "p27",
          "title": "Basa Jawa ing sekolah",
          "language": "Javanese",
          "similarity": 0.69
        },
        {
          "id": "p28",
          "title": "Aksara Jawa ing papan umum",
          "language": "Javanese",
          "similarity": 0.65
        }
      ]
    },
    {
      "id": "p30",
      "lang": "min",
      "language": "Minangkabau",
      "title": "Baso Minang di sakolah",
      "text": "Kini anak-anak jarang mamakai baso Minang jo indak tau kaba urang tuo. Kami mausulkan palajaran muatan lokal nan diaja dek panutua asli jo niniak mamak.",
      "group": "g1",
      "test_label": "local_language",
      "similar_in_other_languages": [
        {
          "id": "p29",
          "title": "Basa Sunda di sakola",
          "language": "Sundanese",
          "similarity": 0.74
        },
        {
          "id": "p27",
          "title": "Basa Jawa ing sekolah",
          "language": "Javanese",
          "similarity": 0.58
        },
        {
          "id": "p28",
          "title": "Aksara Jawa ing papan umum",
          "language": "Javanese",
          "similarity": 0.54
        }
      ]
    },
    {
      "id": "p31",
      "lang": "id",
      "language": "Indonesian",
      "title": "Jalur kursi roda di puskesmas",
      "text": "Kakak saya memakai kursi roda dan tidak bisa masuk puskesmas karena hanya ada tangga. Kami mengusulkan semua puskesmas dan kantor kelurahan wajib punya jalur landai dan toilet yang bisa dipakai penyandang disabilitas.",
      "group": "g7",
      "test_label": "other",
      "similar_in_other_languages": [
        {
          "id": "p32",
          "title": "Lapang maén bal pikeun nonoman",
          "language": "Sundanese",
          "similarity": 0.48
        },
        {
          "id": "p03",
          "title": "Bis sekolah kanggo bocah desa",
          "language": "Javanese",
          "similarity": 0.35
        },
        {
          "id": "p05",
          "title": "Oto sakolah untuak anak nagari",
          "language": "Minangkabau",
          "similarity": 0.35
        }
      ]
    },
    {
      "id": "p32",
      "lang": "su",
      "language": "Sundanese",
      "title": "Lapang maén bal pikeun nonoman",
      "text": "Lapang di lembur kami geus dijadikeun parkir, ayeuna nonoman teu boga tempat olahraga. Kami ngusulkeun désa nyadiakeun lapang umum anu bisa dipaké gratis soré-soré.",
      "group": "g7",
      "test_label": "other",
      "similar_in_other_languages": [
        {
          "id": "p05",
          "title": "Oto sakolah untuak anak nagari",
          "language": "Minangkabau",
          "similarity": 0.62
        },
        {
          "id": "p10",
          "title": "Tampek bacarito untuak murid",
          "language": "Minangkabau",
          "similarity": 0.53
        },
        {
          "id": "p20",
          "title": "Wifi untuak nagari",
          "language": "Minangkabau",
          "similarity": 0.52
        }
      ]
    }
  ]
};
