// Data lengkap 47 Resep Buku Resep Pastry & Bakery — SMKN 9 Padang (SMK Go Global • BP3MI Sumatera Barat)
// Sumber: "resep cook pastry , revisi.pdf" (Halaman 4–50)

window.RECIPE_CATEGORIES = [
  "Semua",
  "Bread",
  "Pastry",
  "Cake & Chiffon",
  "Torte & Decor",
  "Dessert"
];

window.RECIPES_DATA = [
  {
    id: 1,
    slug: "sweet-bread",
    title: "Sweet Bread",
    aliases: ["Roti Manis"],
    category: "Bread",
    subtitle: "Roti manis lembut, empuk, dan menggugah selera dengan aneka isian klasik.",
    pdfPage: 4,
    yieldCount: 10,
    yieldUnit: "pcs",
    yieldNote: "@ 60 g",
    prepInfo: "Proofing 60 mnt • Panggang 180°C (15 mnt)",
    tools: ["Mixer", "Bowl", "Scraper", "Timbangan", "Loyang", "Oven", "Kuas", "Piring saji"],
    ingredientGroups: [
      {
        group: "Bahan Utama",
        items: [
          { name: "Tepung Cakra (protein tinggi)", amount: 335, unit: "g" },
          { name: "Gula pasir", amount: 75, unit: "g" },
          { name: "Ragi instan", amount: 6, unit: "g" },
          { name: "Susu bubuk", amount: 20, unit: "g" },
          { name: "Bread improver", amount: 2.5, unit: "g" },
          { name: "Telur utuh", amount: 1, unit: "butir" },
          { name: "Kuning telur", amount: 1, unit: "butir" },
          { name: "Air es", amount: 90, unit: "ml" },
          { name: "Susu cair", amount: 60, unit: "ml" },
          { name: "Margarin / butter", amount: 27, unit: "g" },
          { name: "Garam", amount: 3, unit: "g" },
          { name: "Paper cup roti", amount: 10, unit: "buah" }
        ]
      },
      {
        group: "Isian / Topping",
        items: [
          { name: "Mises cokelat", amount: 10, unit: "g" },
          { name: "Selai blueberry", amount: 15, unit: "g" },
          { name: "Coklat batang", amount: 15, unit: "g" },
          { name: "Keju parut", amount: 15, unit: "g" },
          { name: "Coklat filling", amount: 15, unit: "g" }
        ]
      },
      {
        group: "Olesan",
        items: [
          { name: "Susu evaporasi (sebelum dibakar)", amount: null, unit: "secukupnya" },
          { name: "Margarin / butter (setelah dibakar)", amount: 30, unit: "g" }
        ]
      }
    ],
    steps: [
      "Masukkan semua bahan kering kecuali garam ke dalam bowl mixer, aduk hingga rata.",
      "Tambahkan telur utuh dan kuning telur, aduk rata.",
      "Masukkan susu cair dan air es sedikit demi sedikit sambil terus diaduk sampai habis.",
      "Uleni sampai setengah kalis, lalu tambahkan margarin/butter dan garam.",
      "Aduk dan uleni terus sampai adonan benar-benar kalis elastis.",
      "Istirahatkan (diamkan) adonan selama 10 menit.",
      "Timbang adonan masing-masing @ 60 g, bulatkan (rounding), lalu istirahatkan (intermediate proofing) selama 15 menit.",
      "Kempiskan adonan, bentuk sesuai kreasi dan beri isian (filling), lalu letakkan pada paper cup di atas loyang.",
      "Lakukan final proofing selama 45–60 menit atau sampai adonan mengembang dua kali lipat.",
      "Olesi permukaan roti dengan susu evaporasi, lalu panggang di oven suhu 180°C selama ±15 menit hingga kuning keemasan.",
      "Segera setelah matang, olesi permukaan roti panas dengan margarin atau butter agar mengkilap dan lembut."
    ],
    checkpoints: [
      { aspect: "Adonan kalis", indicator: "Halus, elastis (windowpane), dan tidak lengket" },
      { aspect: "Hasil mengembang", indicator: "Ukuran adonan bertambah 2x lipat saat proofing" },
      { aspect: "Matang merata", indicator: "Warna kuning keemasan merata, tidak gosong" },
      { aspect: "Tekstur lembut", indicator: "Empuk dan kembali membal saat ditekan" },
      { aspect: "Topping / filling rapi", indicator: "Bentuk rapi, isian tidak bocor/tumpah, tampilan menarik" }
    ]
  },
  {
    id: 2,
    slug: "cookie-crust",
    title: "Cookie Crust",
    aliases: ["Coffee Topping", "Topping Roti Kopi", "Mexican Bun Topping"],
    category: "Bread",
    subtitle: "Topping krim kopi renyah untuk permukaan roti manis ala coffee bun.",
    pdfPage: 5,
    yieldCount: 1,
    yieldUnit: "porsi topping",
    yieldNote: "untuk ±8–10 roti",
    prepInfo: "Persiapan 10 mnt • Siap semprot",
    tools: ["Mangkuk", "Timbangan", "Whisk / Spatula", "Piping bag", "Sendok"],
    ingredientGroups: [
      {
        group: "Bahan Cookie Crust",
        items: [
          { name: "Kopi instan", amount: 3, unit: "g" },
          { name: "Air panas", amount: 1, unit: "sdt" },
          { name: "Mentega (suhu ruang)", amount: 30, unit: "g" },
          { name: "Gula halus", amount: 20, unit: "g" },
          { name: "Telur kocok lepas", amount: 0.5, unit: "butir", altAmount: 25, altUnit: "g" },
          { name: "Tepung terigu protein rendah/sedang", amount: 35, unit: "g" }
        ]
      }
    ],
    steps: [
      "Larutkan kopi instan dengan air panas, aduk hingga larut sempurna dan biarkan agak dingin.",
      "Campurkan mentega lunak dengan gula halus di dalam mangkuk, kocok dengan whisk/spatula sampai pucat dan lembut.",
      "Tambahkan telur, aduk kembali sampai tercampur rata dan tidak pecah.",
      "Masukkan larutan kopi dan tepung terigu, aduk perlahan sampai menyatu menjadi pasta lembut.",
      "Masukkan adonan topping ke dalam piping bag, lalu semprotkan melingkar seperti obat nyamuk di atas roti yang sudah selesai proofing (cukup menutup ½ bagian atas roti saja karena topping akan meleleh menutup permukaan saat dipanggang)."
    ],
    checkpoints: [
      { aspect: "Tekstur", indicator: "Renyah tipis di bagian luar roti dan lembut di dalam" },
      { aspect: "Aroma", indicator: "Aroma kopi panggang yang khas dan harum" },
      { aspect: "Rasa", indicator: "Manis seimbang dengan sentuhan rasa kopi" },
      { aspect: "Warna", indicator: "Cokelat keemasan merata menutup permukaan roti" }
    ]
  },
  {
    id: 3,
    slug: "garlic-cheese-bread",
    title: "Garlic Cheese Bread",
    aliases: ["Korean Garlic Cheese Bread"],
    category: "Bread",
    subtitle: "Roti bun lembut berpadu isian cream cheese manis dan celupan saus mentega bawang putih gurih.",
    pdfPage: 6,
    yieldCount: 8,
    yieldUnit: "pcs",
    yieldNote: "@ 60–70 g",
    prepInfo: "Panggang 2 tahap • 175–180°C",
    tools: ["Mixer", "Loyang", "Oven", "Bowl", "Spatula", "Timbangan", "Kuas", "Panci"],
    ingredientGroups: [
      {
        group: "Bahan Roti",
        items: [
          { name: "Tepung Cakra (protein tinggi)", amount: 300, unit: "g" },
          { name: "Ragi instan", amount: 3, unit: "g" },
          { name: "Garam", amount: 5, unit: "g" },
          { name: "Gula pasir", amount: 50, unit: "g" },
          { name: "Kuning telur", amount: 1, unit: "butir" },
          { name: "Susu cair dingin", amount: 200, unit: "ml" },
          { name: "Unsalted butter / mentega tawar", amount: 50, unit: "g" }
        ]
      },
      {
        group: "Pelengkap & Taburan",
        items: [
          { name: "Garlic Butter Sauce (lihat Resep #4)", amount: 210, unit: "g" },
          { name: "Cream Cheese Filling (lihat Resep #5)", amount: 280, unit: "g" },
          { name: "Keju parmesan tabur (opsional)", amount: 20, unit: "g" }
        ]
      }
    ],
    steps: [
      "Masukkan semua bahan kering roti kecuali garam ke dalam mixer, aduk sampai rata.",
      "Masukkan susu cair dingin yang sudah dicampur kuning telur sedikit demi sedikit sampai habis.",
      "Uleni terus sampai adonan setengah kalis, lalu tambahkan unsalted butter dan garam.",
      "Aduk terus sampai adonan benar-benar kalis elastis.",
      "Setelah kalis, bulatkan dan proofing adonan selama 30 menit.",
      "Timbang adonan @ 60–70 g lalu bulatkan (rounding) dengan mulus, tata di loyang dan proofing kembali 25–30 menit.",
      "Panggang roti dalam oven suhu 175–180°C selama ±15 menit hingga matang. Angkat dan dinginkan.",
      "Iris bagian atas roti menjadi 6 juring menyilang tanpa putus di bagian dasar. Celupkan atau olesi seluruh permukaan hingga sela dalam roti dengan Garlic Butter Sauce.",
      "Buka tiap belahan roti, semprotkan isian Cream Cheese di sela-selanya, lalu taburi keju parmesan di atasnya.",
      "Panggang kembali ke dalam oven selama kurang lebih 10 menit.",
      "Apabila permukaan sudah matang keemasan dan harum, angkat lalu sajikan hangat."
    ],
    checkpoints: [
      { aspect: "Adonan kalis", indicator: "Halus, elastis, dan tidak lengket" },
      { aspect: "Hasil mengembang", indicator: "Ukuran roti bulat seragam dan bertambah 2x lipat" },
      { aspect: "Matang merata", indicator: "Warna kuning keemasan, tidak gosong" },
      { aspect: "Tekstur lembut", indicator: "Empuk di bagian dalam dengan pinggiran renyah gurih" },
      { aspect: "Topping / Filling rapi", indicator: "Belahan 6 juring rapi, cream cheese tidak tumpah, menarik" }
    ]
  },
  {
    id: 4,
    slug: "garlic-butter-sauce",
    title: "Garlic Butter Sauce",
    aliases: ["Garlic Butter Sausage", "Saus Bawang Putih Mentega"],
    category: "Bread",
    subtitle: "Saus celupan mentega bawang putih aromatik dengan rempah parsley & oregano (Daftar Isi #4).",
    pdfPage: 7,
    yieldCount: 1,
    yieldUnit: "resep saus",
    yieldNote: "± 230 g",
    prepInfo: "Teknik Au Bain Marie • 10 mnt",
    tools: ["Panci au bain marie", "Bowl", "Whisk / Spatula", "Timbangan"],
    ingredientGroups: [
      {
        group: "Bahan Saus",
        items: [
          { name: "Unsalted butter / mentega tawar", amount: 130, unit: "g" },
          { name: "Telur ukuran kecil", amount: 1, unit: "butir" },
          { name: "Bawang putih, cincang halus", amount: 50, unit: "g" },
          { name: "Susu kental manis", amount: 30, unit: "g" },
          { name: "Madu", amount: 20, unit: "g" },
          { name: "Parsley kering", amount: 3, unit: "g" },
          { name: "Oregano kering", amount: 1, unit: "g" },
          { name: "Garam", amount: 0.25, unit: "sdt" }
        ]
      }
    ],
    steps: [
      "Lelehkan unsalted butter dengan teknik au bain marie (ditim di atas air hangat) sampai meleleh sempurna, lalu angkat dari api.",
      "Masukkan seluruh bahan lainnya kecuali telur (bawang putih cincang halus, susu kental manis, madu, parsley kering, oregano, dan garam), aduk hingga rata.",
      "Setelah suhu campuran turun menjadi hangat (agar telur tidak matang menggumpal), masukkan telur lalu aduk rata dengan whisk hingga homogen."
    ],
    checkpoints: [
      { aspect: "Tekstur", indicator: "Lembut, emulsi homogen, dan tidak ada gumpalan telur" },
      { aspect: "Aroma", indicator: "Harum bawang putih segar, mentega, dan rempah Italia" },
      { aspect: "Rasa", indicator: "Gurih manis seimbang dan tidak terlalu asin" },
      { aspect: "Warna", indicator: "Kuning keemasan dengan bintik hijau parsley dan oregano" }
    ]
  },
  {
    id: 5,
    slug: "cream-cheese",
    title: "Cream Cheese",
    aliases: ["Cream Cheese Filling", "Isian Keju Krim"],
    category: "Bread",
    subtitle: "Olesan dan isian cream cheese lembut, creamy, dan manis seimbang.",
    pdfPage: 8,
    yieldCount: 1,
    yieldUnit: "resep isian",
    yieldNote: "± 280 g",
    prepInfo: "Tanpa masak • 5 mnt",
    tools: ["Bowl", "Balloon whisk", "Spatula", "Piping bag"],
    ingredientGroups: [
      {
        group: "Bahan Isian",
        items: [
          { name: "Cream cheese (suhu ruang)", amount: 200, unit: "g" },
          { name: "Gula halus (ayak)", amount: 30, unit: "g" },
          { name: "Whipping cream cair", amount: 50, unit: "ml" }
        ]
      }
    ],
    steps: [
      "Pastikan cream cheese sudah lunak di suhu ruang, lalu masukkan bersama gula halus dan whipping cream cair ke dalam bowl.",
      "Aduk dan kocok menggunakan balloon whisk atau spatula sampai benar-benar lembut, halus, dan tercampur rata, lalu pindahkan ke piping bag."
    ],
    checkpoints: [
      { aspect: "Tekstur", indicator: "Tekstur lembut, licin, dan creamy" },
      { aspect: "Rasa", indicator: "Rasa manis dan gurih keju seimbang" },
      { aspect: "Kehalusan", indicator: "Tidak ada gumpalan cream cheese atau gula" }
    ]
  },
  {
    id: 6,
    slug: "salt-bread",
    title: "Salt Bread",
    aliases: ["Shio Pan", "Roti Garam Laut"],
    category: "Bread",
    subtitle: "Roti gulung bulan sabit yang lembut di dalam, renyah bermentega di dasar, dengan taburan flakey sea salt.",
    pdfPage: 9,
    yieldCount: 10,
    yieldUnit: "pcs",
    yieldNote: "@ 65 g",
    prepInfo: "Panggang Uap 200–210°C (12–15 mnt)",
    tools: ["Mixer", "Loyang", "Oven", "Bowl", "Spatula", "Timbangan", "Gelas ukur", "Rolling pin", "Pisau / cutter"],
    ingredientGroups: [
      {
        group: "Bahan Roti",
        items: [
          { name: "Tepung Cakra (protein tinggi)", amount: 325, unit: "g" },
          { name: "Tepung Segitiga (protein sedang)", amount: 50, unit: "g" },
          { name: "Gula pasir", amount: 25, unit: "g" },
          { name: "Ragi instan", amount: 4, unit: "g" },
          { name: "Garam", amount: 8, unit: "g" },
          { name: "Susu bubuk", amount: 20, unit: "g" },
          { name: "Air es", amount: 240, unit: "g" },
          { name: "Mentega tawar (unsalted butter)", amount: 20, unit: "g" }
        ]
      },
      {
        group: "Isian & Taburan",
        items: [
          { name: "Potongan butter dingin (@ 15–20 g/pcs)", amount: 150, amountMax: 200, unit: "g" },
          { name: "Maldon sea salt / flakey salt (taburan)", amount: null, unit: "secukupnya" },
          { name: "Butter / margarin (polesan akhir)", amount: null, unit: "secukupnya" }
        ]
      }
    ],
    steps: [
      "Masukkan semua bahan kering kecuali garam ke dalam mixer, aduk sampai rata.",
      "Masukkan air es sedikit demi sedikit sambil dimixer sampai habis.",
      "Uleni sampai adonan setengah kalis, lalu tambahkan garam dan mentega tawar (unsalted butter).",
      "Aduk terus sampai adonan benar-benar kalis elastis.",
      "Setelah kalis, istirahatkan (resting) adonan selama 30 menit.",
      "Timbang adonan @ 65 g lalu bulatkan (rounding), resting kembali selama 15 menit.",
      "Bentuk tiap adonan menjadi lonjong meruncing di salah satu ujungnya (bentuk tetesan air/cone), resting 10 menit.",
      "Gilas adonan memanjang membentuk segitiga tipis, letakkan potongan dingin butter (15–20 g) di pangkal lebar, lalu lipat kunci dan gulung rapi hingga ke ujung lancip.",
      "Letakkan di atas loyang dengan ujung gulungan di bawah, resting/proofing selama 45–50 menit.",
      "Semprot (spray) permukaan roti dengan air sampai lembap, lalu taburi sedikit flakey sea salt di puncaknya.",
      "Panggang selama 12–15 menit pada suhu 200–210°C (beri sekitar 3 buah es batu di sudut loyang/dasar oven untuk menghasilkan uap renyah), lalu angkat.",
      "Poles tipis permukaan roti panas dengan butter atau margarin."
    ],
    checkpoints: [
      { aspect: "Aroma", indicator: "Harum roti panggang yang gurih dengan aroma butter kuat" },
      { aspect: "Rasa", indicator: "Gurih mentega seimbang, lembut, dan tidak pahit/keasinan" },
      { aspect: "Tekstur", indicator: "Bagian bawah garing bermentega, bagian dalam lembut berongga" },
      { aspect: "Warna", indicator: "Kuning kecokelatan keemasan merata" },
      { aspect: "Tampilan", indicator: "Gulungan rapi berjenjang dan kristal garam terlihat jelas" }
    ]
  },
  {
    id: 7,
    slug: "croissant",
    title: "Croissant",
    aliases: ["Kroisan"],
    category: "Pastry",
    subtitle: "Viennoiserie klasik Prancis yang renyah berlapis di luar dan lembut berongga di dalam.",
    pdfPage: 10,
    yieldCount: 8,
    yieldUnit: "pcs",
    yieldNote: "ukuran 10 x 30 cm",
    prepInfo: "Laminasi 2 Single + 1 Double • Panggang ±15 mnt",
    tools: ["Mixer", "Rolling pin", "Penggaris & Cutter", "Plastik wrap", "Freezer", "Loyang", "Oven", "Kuas"],
    ingredientGroups: [
      {
        group: "Bahan Adonan & Lemak Lipat",
        items: [
          { name: "Tepung protein tinggi", amount: 250, unit: "g" },
          { name: "Tepung terigu Segitiga", amount: 84, unit: "g" },
          { name: "Gula pasir", amount: 28, unit: "g" },
          { name: "Ragi instan", amount: 5, unit: "g" },
          { name: "Bread improver", amount: 0.7, unit: "g" },
          { name: "Telur", amount: 0.66, unit: "butir", altAmount: 33, altUnit: "g" },
          { name: "Garam", amount: 5, unit: "g" },
          { name: "Air es", amount: 160, unit: "g" },
          { name: "Susu UHT dingin", amount: 16.6, unit: "g" },
          { name: "Margarine (untuk adonan)", amount: 16.6, unit: "g" },
          { name: "Shortening pastry / Korsvet (lemak lipat)", amount: 166, unit: "g" }
        ]
      },
      {
        group: "Bahan Polesan & Isian",
        items: [
          { name: "Kuning telur", amount: 1, unit: "butir" },
          { name: "Susu cair", amount: 40, unit: "g" },
          { name: "Coklat batang (isian opsional)", amount: null, unit: "secukupnya" },
          { name: "Simple syrup (olesan akhir)", amount: null, unit: "secukupnya" }
        ]
      }
    ],
    steps: [
      "Campurkan semua bahan kering (kecuali garam), aduk rata. Masukkan telur, susu UHT dingin, dan air es, aduk dengan speed 1–2 sebentar.",
      "Matikan mixer, masukkan margarine dan garam, lalu aduk kembali ±7 menit (cukup sampai menyatu rata, tidak terlalu kalis).",
      "Istirahatkan adonan ±20 menit tertutup plastik di pendingin. Gilas melebar, kempiskan, dan kunci lemak lipat (shortening pastry).",
      "Lakukan lipatan tunggal (single fold) pertama, bungkus plastik, lalu istirahatkan ±10 menit di freezer.",
      "Gilas kembali persegi panjang sampai ketebalan 10 mm, lipat dengan teknik lipatan ganda (double fold), dan istirahatkan kembali ±10 menit di freezer.",
      "Lakukan lipatan single fold sekali lagi, kemudian istirahatkan kembali ±10 menit di pendingin.",
      "Tipiskan adonan hingga ketebalan 4 mm dengan lebar 30 cm.",
      "Potong segitiga sama kaki (alas 10 cm, panjang 30 cm), beri coklat batang bila menggunakan isian, lalu gulung rapi dari alas menuju puncak segitiga.",
      "Tata di atas loyang dan proofing selama 30–45 menit pada suhu ruang sejuk agar lemak tidak bocor.",
      "Olesi permukaan croissant dengan campuran kuning telur dan susu cair (hindari mengenai sisi irisan lapisan).",
      "Panggang dalam oven suhu 190–200°C selama ±15 menit atau sampai berwarna kuning keemasan.",
      "Keluarkan dari oven, langsung oles tipis dengan simple syrup bila suka, lalu hidangkan."
    ],
    checkpoints: [
      { aspect: "Lapisan (Layering)", indicator: "Lapisan tampak tegas, tidak menyatu bantat, lemak tidak meleleh keluar" },
      { aspect: "Tekstur", indicator: "Renyah (flaky) di luar, lembut dan berongga sarang lebah di dalam" },
      { aspect: "Bentuk", indicator: "Gulungan croissant simetris dan seragam" },
      { aspect: "Warna", indicator: "Kuning kecokelatan keemasan merata" },
      { aspect: "Aroma & Rasa", indicator: "Harum pastry panggang dan gurih manis seimbang" }
    ]
  },
  {
    id: 8,
    slug: "danish-pastry",
    title: "Danish Pastry",
    aliases: ["Fruit Danish"],
    category: "Pastry",
    subtitle: "Pastry berlapis lembut dan renyah dengan topping vla vanilla lembut serta buah cocktail segar.",
    pdfPage: 11,
    yieldCount: 8,
    yieldUnit: "pcs",
    yieldNote: "potongan 10 x 10 cm",
    prepInfo: "Laminasi Metode Inggris • Panggang ±15 mnt",
    tools: ["Mixer", "Bowl", "Scraper", "Timbangan", "Rolling pin", "Freezer", "Loyang", "Oven", "Kuas"],
    ingredientGroups: [
      {
        group: "Bahan Utama",
        items: [
          { name: "Tepung protein tinggi", amount: 150, unit: "g" },
          { name: "Tepung terigu Segitiga", amount: 100, unit: "g" },
          { name: "Susu bubuk", amount: 12.5, unit: "g" },
          { name: "Gula pasir", amount: 30, unit: "g" },
          { name: "Ragi instan", amount: 3.75, unit: "g" },
          { name: "Bread improver", amount: 0.75, unit: "g" },
          { name: "Telur", amount: 0.5, unit: "butir" },
          { name: "Garam", amount: 3.75, unit: "g" },
          { name: "Air es", amount: 125, unit: "g" },
          { name: "Margarine", amount: 37.5, unit: "g" },
          { name: "Shortening pastry / Korsvet", amount: 125, unit: "g" }
        ]
      },
      {
        group: "Bahan Polesan",
        items: [
          { name: "Kuning telur", amount: 0.25, unit: "butir" },
          { name: "Susu cair", amount: 25, unit: "g" },
          { name: "Simple syrup (olesan setelah matang)", amount: null, unit: "secukupnya" }
        ]
      },
      {
        group: "Bahan Isian",
        items: [
          { name: "Vla Vanilla (lihat Resep #9)", amount: 50, unit: "g" },
          { name: "Buah cocktail kaleng (tiriskan)", amount: 34, unit: "g" }
        ]
      }
    ],
    steps: [
      "Campurkan semua bahan kering (kecuali garam), aduk rata. Masukkan telur kemudian air es, aduk dengan speed 1 selama ±2 menit.",
      "Matikan mixer, masukkan margarine dan garam, pindahkan ke speed 2 dan aduk lagi selama ±7 menit (tidak sampai kalis penuh).",
      "Istirahatkan adonan selama ±20 menit, tutup rapat dengan plastik.",
      "Gilas adonan melebar dan masukkan shortening pastry dengan metode Inggris.",
      "Lipat dengan lipatan single, lalu istirahatkan selama ±10 menit di dalam freezer.",
      "Gilas kembali melebar persegi panjang sampai ketebalan 10 mm, lipat dengan teknik double fold, lalu istirahatkan ±10 menit di freezer.",
      "Lipat lagi dengan teknik single fold sebanyak 1 kali lagi, kemudian istirahatkan 10 menit di freezer.",
      "Tipiskan adonan hingga ketebalan 4 mm.",
      "Potong adonan ukuran panjang 10 cm dan lebar 10 cm per buah, lalu bentuk lipatan/bingkai Danish. Proofing 30–45 menit, kemudian beri vla dan buah cocktail di tengahnya.",
      "Olesi tepian adonan dengan campuran kuning telur dan susu cair.",
      "Panggang ke dalam oven suhu 190–200°C selama ±15 menit sampai warna kuning keemasan. Keluarkan dari oven, langsung oles dengan simple syrup dan hidangkan."
    ],
    checkpoints: [
      { aspect: "Adonan Kalis", indicator: "Halus, elastis, dan tidak lengket saat digilas" },
      { aspect: "Hasil mengembang", indicator: "Ukuran adonan bertambah 2x lipat dengan lapisan rapi" },
      { aspect: "Matang merata", indicator: "Warna kuning keemasan merata, tidak gosong" },
      { aspect: "Tekstur lembut", indicator: "Renyah berlapis di tepi dan empuk lembut di bagian tengah" },
      { aspect: "Topping / filling rapi", indicator: "Vla dan buah cocktail tertata rapi, tidak tumpah, menarik" }
    ]
  },
  {
    id: 9,
    slug: "vla-vanilla",
    title: "Vla Vanilla",
    aliases: ["Vla Vanili", "Pastry Cream"],
    category: "Pastry",
    subtitle: "Krim isian pastry klasik yang lembut, creamy, mengkilap, dan harum vanilla.",
    pdfPage: 12,
    yieldCount: 1,
    yieldUnit: "resep vla",
    yieldNote: "± 600 g",
    prepInfo: "Masak api kecil • 15 mnt",
    tools: ["Saucepan / Panci", "Whisk", "Mangkuk", "Timbangan", "Plastik wrap"],
    ingredientGroups: [
      {
        group: "Bahan Vla",
        items: [
          { name: "Susu cair", amount: 480, unit: "g" },
          { name: "Kuning telur", amount: 4, unit: "butir" },
          { name: "Gula pasir", amount: 90, unit: "g" },
          { name: "Tepung maizena", amount: 48, unit: "g" },
          { name: "Blue Band / margarin", amount: 20, unit: "g" },
          { name: "Garam", amount: 2, unit: "cubit" },
          { name: "Vanilla extract", amount: 0.5, unit: "sdt" }
        ]
      }
    ],
    steps: [
      "Masukkan kuning telur, gula pasir, maizena, garam, dan vanilla extract ke dalam mangkuk. Aduk hingga rata, lalu tuangkan susu cair bertahap sambil diaduk hingga licin.",
      "Tuang campuran ke dalam panci dan nyalakan kompor dengan api kecil.",
      "Masak vla dengan api kecil sambil terus diaduk menggunakan whisk hingga mengental, lalu tambahkan margarin dan aduk sampai leleh menyatu.",
      "Apabila vla sudah mengental licin dan meletup-letup, matikan api. Pindahkan vla ke wadah bersih dan segera tutup menempel ke permukaan vla dengan plastic wrap agar tidak terbentuk lapisan kulit kering."
    ],
    checkpoints: [
      { aspect: "Tekstur", indicator: "Lembut, kental pas, halus tanpa gumpalan tepung" },
      { aspect: "Aroma", indicator: "Harum susu dan vanilla segar, tidak berbau amis telur" },
      { aspect: "Rasa", indicator: "Manis dan gurih creamy seimbang" },
      { aspect: "Warna", indicator: "Kuning gading cerah dan mengkilap" }
    ]
  },
  {
    id: 10,
    slug: "cinnamon-roll",
    title: "Cinnamon Roll",
    aliases: ["Danish Cinnamon Roll", "Roti Gulung Kayu Manis"],
    category: "Pastry",
    subtitle: "Gulungan pastry berlapis dengan aroma kayu manis hangat, kismis, dan sukade.",
    pdfPage: 13,
    yieldCount: 10,
    yieldUnit: "pcs",
    yieldNote: "gulungan padat",
    prepInfo: "Laminasi Pastry • Oven 170°C (20–25 mnt)",
    tools: ["Mixer", "Bowl", "Scraper", "Timbangan", "Rolling pin", "Freezer", "Loyang", "Oven", "Kuas"],
    ingredientGroups: [
      {
        group: "Bahan Utama",
        items: [
          { name: "Tepung protein tinggi", amount: 112.5, unit: "g" },
          { name: "Tepung terigu Segitiga", amount: 75, unit: "g" },
          { name: "Susu bubuk", amount: 9.375, unit: "g" },
          { name: "Gula pasir", amount: 22.5, unit: "g" },
          { name: "Ragi instan", amount: 2.8125, unit: "g" },
          { name: "Bread improver", amount: 0.5625, unit: "g" },
          { name: "Telur", amount: 0.375, unit: "butir", altAmount: 19, altUnit: "g" },
          { name: "Garam", amount: 2.8125, unit: "g" },
          { name: "Air es", amount: 93.75, unit: "g" },
          { name: "Margarin", amount: 28.125, unit: "g" },
          { name: "Shortening pastry / Korsvet", amount: 93.75, unit: "g" }
        ]
      },
      {
        group: "Bahan Isian",
        items: [
          { name: "Bubuk kayu manis", amount: null, unit: "secukupnya" },
          { name: "Gula pasir", amount: 22.5, unit: "g" },
          { name: "Kismis", amount: 22.5, unit: "g" },
          { name: "Sukade", amount: 22.5, unit: "g" }
        ]
      },
      {
        group: "Bahan Polesan",
        items: [
          { name: "Kuning telur", amount: 1.5, unit: "butir" },
          { name: "Susu cair", amount: 18.75, unit: "g" },
          { name: "Simple syrup (olesan akhir)", amount: null, unit: "secukupnya" }
        ]
      }
    ],
    steps: [
      "Campurkan semua bahan kering (kecuali garam), aduk rata. Masukkan telur lalu air es, aduk dengan speed 1 selama ±2 menit.",
      "Matikan mixer sebentar, masukkan margarin dan garam, lalu aduk dengan speed 2 selama ±7 menit (tidak sampai kalis penuh).",
      "Istirahatkan adonan ±20 menit tertutup plastik. Gilas melebar dan masukkan shortening pastry dengan metode Inggris.",
      "Lipat single, bungkus plastik, dan istirahatkan ±10 menit di dalam freezer.",
      "Gilas persegi panjang ketebalan 10 mm, lakukan lipatan double, lalu istirahatkan kembali ±10 menit di freezer.",
      "Tipiskan adonan membentuk lembaran persegi panjang, lalu taburi merata dengan gula pasir, bubuk kayu manis, kismis, dan sukade.",
      "Gulung adonan memanjang secara padat dan rapi, lalu potong menjadi 10 bagian sama tebal dan tata di atas loyang.",
      "Proofing selama 30–45 menit hingga mengembang, lalu olesi permukaannya dengan campuran kuning telur dan susu cair.",
      "Panggang dalam oven bersuhu 170°C selama 20–25 menit hingga matang kuning keemasan.",
      "Keluarkan dari oven, langsung oles tipis dengan simple syrup agar mengkilap, lalu hidangkan."
    ],
    checkpoints: [
      { aspect: "Adonan / lipatan rapi", indicator: "Lapisan adonan dan lipatan terlihat rapi" },
      { aspect: "Proofing berkembang", indicator: "Adonan mengembang dengan baik sebelum dipanggang" },
      { aspect: "Bentuk gulungan padat", indicator: "Spiral gulungan padat, rata, dan tidak lepas" },
      { aspect: "Warna kuning keemasan", indicator: "Warna matang merata dan kuning keemasan" },
      { aspect: "Topping / isian rapi", indicator: "Isian kayu manis, kismis, dan sukade menyebar rapi" },
      { aspect: "Tekstur matang baik", indicator: "Lembut berlapis dan tidak bantat" }
    ]
  },
  {
    id: 11,
    slug: "waffle",
    title: "Waffle",
    aliases: ["Belgian Waffle"],
    category: "Dessert",
    subtitle: "Waffle fermentasi ragi yang harum vanilla, garing ringan di luar, dan lembut berpori di dalam.",
    pdfPage: 14,
    yieldCount: 10,
    yieldUnit: "pcs",
    yieldNote: "cetakan waffle",
    prepInfo: "Fermentasi 1 jam • Masak ±5 mnt/sisi",
    tools: ["Wadah", "Whisk / Pengocok", "Saringan", "Sendok takar", "Pan waffle", "Kuas oles", "Spatula", "Kompor"],
    ingredientGroups: [
      {
        group: "Bahan Waffle",
        items: [
          { name: "Tepung terigu protein tinggi", amount: 250, unit: "g" },
          { name: "Tepung maizena", amount: 60, unit: "g" },
          { name: "Gula halus", amount: 125, unit: "g" },
          { name: "Ragi instan", amount: 1.5, unit: "sdt" },
          { name: "Baking soda", amount: 0.5, unit: "sdt" },
          { name: "Garam", amount: 1, unit: "cubit" },
          { name: "Susu UHT", amount: 360, unit: "ml" },
          { name: "Telur (kocok lepas)", amount: 2, unit: "butir" },
          { name: "Margarin cair", amount: 120, unit: "ml" },
          { name: "Pasta vanilla", amount: 1, unit: "sdt" }
        ]
      },
      {
        group: "Pelengkap Saji",
        items: [
          { name: "Saus karamel / cokelat (opsional)", amount: null, unit: "secukupnya" }
        ]
      }
    ],
    steps: [
      "Campurkan susu UHT, margarin cair, sejumput garam, baking soda, ragi instan, dan telur yang sudah dikocok lepas; aduk rata.",
      "Tambahkan tepung maizena dan tepung terigu yang sudah diayak; aduk dengan whisk hingga licin dan tidak menggumpal.",
      "Tambahkan gula halus dan pasta vanilla; aduk kembali hingga rata.",
      "Tutup wadah dengan kain bersih dan diamkan selama 1 jam hingga adonan mengembang.",
      "Panaskan pan waffle dengan api kecil, olesi permukaannya dengan margarin tipis merata.",
      "Tuang adonan hingga bagian bawah cetakan pan penuh, tutup pan, dan masak dengan api sedang-kecil.",
      "Balik pan waffle agar matang merata, masak hingga kedua sisi berwarna kecokelatan keemasan (sekitar 3–5 menit per sisi).",
      "Angkat waffle secara perlahan menggunakan spatula/pencapit.",
      "Ulangi sampai seluruh adonan habis, selalu olesi cetakan dengan margarin tipis sebelum setiap tuangan.",
      "Sajikan hangat dengan saus karamel atau cokelat sesuai selera."
    ],
    checkpoints: [
      { aspect: "Adonan tercampur rata", indicator: "Adonan dan bahan menyatu licin dengan baik" },
      { aspect: "Adonan mengembang", indicator: "Mengembang sempurna setelah didiamkan 1 jam" },
      { aspect: "Waffle matang merata", indicator: "Tidak ada bagian tengah yang masih mentah" },
      { aspect: "Warna kecokelatan", indicator: "Warna keemasan merata dan menarik" },
      { aspect: "Tekstur lembut", indicator: "Lembut, tidak bantat, dan tidak keras" },
      { aspect: "Penyajian rapi", indicator: "Tata saji bersih dan menarik" }
    ]
  },
  {
    id: 12,
    slug: "pan-cake",
    title: "Pan Cake",
    aliases: ["Pancake Original", "Pancake Madu"],
    category: "Dessert",
    subtitle: "Pancake klasik yang empuk, lembut berpori halus, disajikan dengan sirup maple atau madu.",
    pdfPage: 15,
    yieldCount: 10,
    yieldUnit: "pcs",
    yieldNote: "ukuran teflon kecil",
    prepInfo: "Resting 30 mnt • Masak 1–2 mnt/sisi",
    tools: ["Wadah", "Balloon whisk", "Ayakan", "Mixer", "Teflon anti lengket", "Spatula", "Piring saji"],
    ingredientGroups: [
      {
        group: "Bahan Adonan",
        items: [
          { name: "Tepung terigu", amount: 150, unit: "g" },
          { name: "Gula pasir", amount: 50, unit: "g" },
          { name: "Baking powder", amount: 0.5, unit: "sdt" },
          { name: "Baking soda", amount: 0.5, unit: "sdt" },
          { name: "Garam", amount: null, unit: "secukupnya" },
          { name: "Telur", amount: 1, unit: "butir" },
          { name: "Margarin (cairkan)", amount: 1.5, unit: "sdm" },
          { name: "Susu cair", amount: 250, unit: "ml" }
        ]
      },
      {
        group: "Topping",
        items: [
          { name: "Syrup maple / madu", amount: null, unit: "secukupnya" }
        ]
      }
    ],
    steps: [
      "Kocok telur dan gula pasir hingga mengental, berbusa, dan lembut. Tambahkan sedikit garam.",
      "Lelehkan margarin dan biarkan hangat. Ayak tepung terigu bersama baking powder dan baking soda hingga rata.",
      "Masukkan susu cair ke dalam kocokan telur sambil diaduk menggunakan balloon whisk, lalu masukkan campuran tepung dan margarin cair.",
      "Aduk sebentar dengan whisk atau mixer kecepatan rendah-sedang hingga tercampur rata.",
      "Diamkan adonan sekitar 30 menit dan tutup wadah dengan kain lembap.",
      "Panaskan wajan teflon dengan api kecil, lalu tuang ±1 sendok sayur (¼ cup) adonan.",
      "Masak 1–2 menit hingga permukaan berpori-pori, kemudian balik dan masak sebentar hingga matang kedua sisi.",
      "Sajikan hangat dengan siraman syrup maple atau madu sesuai selera."
    ],
    checkpoints: [
      { aspect: "Adonan tercampur rata", indicator: "Bahan tercampur baik tanpa gumpalan" },
      { aspect: "Adonan mengembang", indicator: "Adonan teristirahat optimal selama 30 menit" },
      { aspect: "Matang merata", indicator: "Kedua sisi matang kecokelatan merata" },
      { aspect: "Tekstur lembut", indicator: "Empuk berpori dan tidak keras/liat" },
      { aspect: "Penyajian rapi", indicator: "Tumpukan pan cake dan topping ditata menarik" }
    ]
  },
  {
    id: 13,
    slug: "pan-cake-coklat",
    title: "Pan Cake Coklat",
    aliases: ["Chocolate Pancake"],
    category: "Dessert",
    subtitle: "Pancake cokelat lembut dan manis dengan siraman cokelat batang leleh.",
    pdfPage: 16,
    yieldCount: 10,
    yieldUnit: "pcs",
    yieldNote: "ukuran teflon kecil",
    prepInfo: "Resting 30 mnt • Masak 1–2 mnt/sisi",
    tools: ["Wadah", "Balloon whisk", "Ayakan", "Teflon anti lengket", "Spatula", "Piring saji"],
    ingredientGroups: [
      {
        group: "Bahan Adonan",
        items: [
          { name: "Tepung terigu", amount: 150, unit: "g" },
          { name: "Gula pasir", amount: 50, unit: "g" },
          { name: "Coklat bubuk", amount: 2, unit: "sdm" },
          { name: "Baking powder", amount: 0.5, unit: "sdt" },
          { name: "Baking soda", amount: 0.5, unit: "sdt" },
          { name: "Garam", amount: null, unit: "secukupnya" },
          { name: "Telur", amount: 1, unit: "butir" },
          { name: "Margarin (cairkan)", amount: 60, unit: "g" },
          { name: "Susu cair", amount: 240, unit: "ml" },
          { name: "Vanilla", amount: 0.5, unit: "sdt" }
        ]
      },
      {
        group: "Topping",
        items: [
          { name: "Coklat batang (lelehkan)", amount: 100, unit: "g" }
        ]
      }
    ],
    steps: [
      "Kocok telur bersama gula pasir hingga mengental, berbusa, dan lembut, lalu tambahkan sedikit garam dan vanilla.",
      "Lelehkan margarin dan biarkan hangat. Ayak tepung terigu, coklat bubuk, baking powder, dan baking soda agar tercampur rata tanpa gumpalan.",
      "Masukkan susu cair dan campuran tepung cokelat secara bertahap ke dalam kocokan telur sambil diaduk perlahan, lalu tuang margarin cair dan aduk rata.",
      "Diamkan adonan kurang lebih 30 menit dalam wadah tertutup kain lembap.",
      "Panaskan teflon anti lengket dengan api kecil, tuang ±1 sendok sayur adonan.",
      "Masak 1–2 menit hingga muncul gelembung pori di permukaan, balikkan dan masak sebentar hingga matang.",
      "Susun di piring saji dan hidangkan dengan siraman topping coklat batang leleh sesuai selera."
    ],
    checkpoints: [
      { aspect: "Adonan homogen", indicator: "Coklat bubuk tercampur rata tanpa gumpalan kering" },
      { aspect: "Kematangan", indicator: "Matang sempurna tanpa rasa pahit gosong pada cokelat" },
      { aspect: "Tekstur lembut", indicator: "Lembut, empuk, dan berpori halus" },
      { aspect: "Rasa & Aroma", indicator: "Manis pas dengan cita rasa cokelat pekat" },
      { aspect: "Penyajian rapi", indicator: "Susunan pancake rapi dengan hiasan cokelat leleh menarik" }
    ]
  },
  {
    id: 14,
    slug: "puff-pastry",
    title: "Puff Pastry",
    aliases: ["Zuppa / Ragout Puff", "Kulit Puff Pastry"],
    category: "Pastry",
    subtitle: "Pastry tanpa ragi dengan ratusan lapisan tipis renyah berpadu isian gurih atau manis.",
    pdfPage: 17,
    yieldCount: 8,
    yieldUnit: "pcs",
    yieldNote: "ketebalan akhir 4 mm",
    prepInfo: "Panggang 220°C → 200°C (18–20 mnt)",
    tools: ["Mixer", "Rolling pin", "Plastik wrap", "Meja kerja", "Lemari es", "Loyang", "Oven", "Scraper / pisau pastry"],
    ingredientGroups: [
      {
        group: "Bahan Adonan & Lipatan",
        items: [
          { name: "Tepung protein tinggi (Cakra)", amount: 150, unit: "g" },
          { name: "Telur kocok", amount: 1.5, unit: "sdm", altAmount: 22, altUnit: "g" },
          { name: "Gula pasir", amount: 5, unit: "g" },
          { name: "Air es / es batu cair", amount: 80, unit: "ml" },
          { name: "Garam", amount: 1.8, unit: "g" },
          { name: "Margarin (untuk adonan)", amount: 9, unit: "g" },
          { name: "Korsvet / lemak lipat pastry", amount: 75, unit: "g" }
        ]
      },
      {
        group: "Bahan Isian Pilihan",
        items: [
          { name: "Filling / Cream Pastry", amount: 100, unit: "g" },
          { name: "Chicken Ragout (lihat Resep #15)", amount: 75, unit: "g" }
        ]
      }
    ],
    steps: [
      "Campurkan semua bahan kering, aduk rata. Masukkan telur dan air es, aduk dengan speed 1 selama ±2 menit.",
      "Matikan mixer, masukkan margarin, pindahkan ke speed 2 dan aduk lagi selama ±7 menit (tidak sampai kalis penuh).",
      "Istirahatkan adonan di lemari es selama ±20 menit tertutup plastik. Gilas adonan melebar dan letakkan korsvet.",
      "Lipat dengan English method menggunakan teknik lipatan single, lalu istirahatkan di lemari es selama ±5–10 menit.",
      "Gilas kembali adonan melebar persegi panjang sampai ketebalan 10 mm, lalu lipat dengan teknik double fold dan istirahatkan di pendingin.",
      "Lakukan lipatan single sekali lagi setelah istirahat, kemudian tipiskan adonan setebal 4 mm.",
      "Potong menggunakan pisau tajam dan bentuk adonan sesuai selera, beri isian Chicken Ragout atau Cream Pastry.",
      "Panggang di oven selama ±18–20 menit dengan suhu awal 220°C hingga naik berlapis, lalu turunkan ke suhu 200°C hingga kering renyah dan kuning kecokelatan."
    ],
    checkpoints: [
      { aspect: "Tekstur", indicator: "Renyah garing dan lapisan mekar jelas" },
      { aspect: "Bentuk", indicator: "Seragam, simetris, dan menarik" },
      { aspect: "Warna", indicator: "Kuning kecokelatan merata" },
      { aspect: "Rasa", indicator: "Gurih khas pastry" },
      { aspect: "Kebersihan", indicator: "Alat dan area kerja bersih bebas sisa tepung/lemak" }
    ]
  },
  {
    id: 15,
    slug: "chicken-ragout",
    title: "Chicken Ragout",
    aliases: ["Chiken Ragout", "Isian Ragout Ayam"],
    category: "Pastry",
    subtitle: "Isian klasik ayam, wortel, dan saus susu berempah pala yang gurih serta lembut creamy.",
    pdfPage: 18,
    yieldCount: 1,
    yieldUnit: "resep isian",
    yieldNote: "± 600 g",
    prepInfo: "Masak tumis & roux • 20 mnt",
    tools: ["Panci", "Wajan", "Spatula kayu", "Whisk", "Talenan", "Pisau", "Mangkuk"],
    ingredientGroups: [
      {
        group: "Bahan Chicken Ragout",
        items: [
          { name: "Wortel (rebus lunak, potong dadu kecil)", amount: 300, unit: "g" },
          { name: "Bawang bombay (cincang halus)", amount: 1, unit: "butir" },
          { name: "Dada ayam (rebus, suwir/potong dadu)", amount: 100, unit: "g" },
          { name: "Seledri (iris halus)", amount: 70, unit: "g" },
          { name: "Tepung terigu", amount: 100, unit: "g" },
          { name: "Margarin", amount: 2, unit: "sdm" },
          { name: "Kaldu ayam (air rebusan dada ayam)", amount: 300, unit: "ml" },
          { name: "Susu UHT", amount: 150, unit: "ml" },
          { name: "Gula pasir", amount: 40, unit: "g" },
          { name: "Garam", amount: 0.5, unit: "sdt" },
          { name: "Lada bubuk", amount: 0.5, unit: "sdt" },
          { name: "Pala bubuk", amount: 0.5, unit: "sdt" }
        ]
      }
    ],
    steps: [
      "Panaskan wajan, cairkan margarin lalu tumis bawang bombay cincang hingga layu dan harum.",
      "Masukkan tepung terigu, aduk cepat hingga matang berbulir, lalu tuangkan kaldu ayam dan susu UHT bertahap sambil diaduk rata. Masukkan daging ayam, wortel dadu, dan daun seledri.",
      "Setelah tercampur rata, bumbui dengan pala bubuk, garam, gula pasir, dan lada bubuk.",
      "Masak sambil terus diaduk hingga meletup matang, kental creamy, dan koreksi rasa sebelum diangkat."
    ],
    checkpoints: [
      { aspect: "Tekstur", indicator: "Lembut, kental mengikat, dan creamy" },
      { aspect: "Rasa", indicator: "Gurih manis seimbang" },
      { aspect: "Warna", indicator: "Krem kekuningan cerah dengan warna wortel & seledri segar" },
      { aspect: "Aroma", indicator: "Harum tumisan bawang bombay, kaldu ayam, dan rempah pala" },
      { aspect: "Kebersihan", indicator: "Alat dan area kerja bersih" }
    ]
  },
  {
    id: 16,
    slug: "diplomat-cream",
    title: "Diplomat Cream",
    aliases: ["Crème Diplomate", "Krim Diplomat"],
    category: "Pastry",
    subtitle: "Perpaduan lembutnya pastry cream vanilla dengan ringannya kocokan whipped cream.",
    pdfPage: 19,
    yieldCount: 1,
    yieldUnit: "resep krim",
    yieldNote: "± 450 g",
    prepInfo: "Masak & Dinginkan • Lipat Krim",
    tools: ["Saucepan", "Whisk", "Spatula", "Saringan", "Mangkok", "Mixer", "Gelas ukur", "Timbangan"],
    ingredientGroups: [
      {
        group: "Bahan Diplomat Cream",
        items: [
          { name: "Susu cair", amount: 240, unit: "ml" },
          { name: "Kuning telur", amount: 2, unit: "butir" },
          { name: "Gula pasir", amount: 60, unit: "g" },
          { name: "Tepung maizena", amount: 24, unit: "g" },
          { name: "Vanilla essens", amount: 0.5, unit: "sdt" },
          { name: "Whipping cream cair dingin", amount: 180, unit: "ml" }
        ]
      }
    ],
    steps: [
      "Campurkan ½ bagian susu cair (120 ml) dengan kuning telur, maizena, dan vanilla essens di dalam mangkuk; aduk rata hingga licin, sisihkan.",
      "Masukkan gula pasir dan sisa ½ bagian susu cair ke dalam saucepan, masak hingga mulai mendidih di pinggiran, lalu tuang campuran telur sambil disaring dan diaduk cepat.",
      "Masak kembali dengan api kecil sambil terus diaduk hingga mengental dan mengkilap (pastry cream). Angkat, tutup plastic wrap menempel permukaan, dan dinginkan sepenuhnya.",
      "Kocok whipping cream cair dingin menggunakan mixer sampai kaku (stiff peak), sisihkan.",
      "Setelah pastry cream benar-benar dingin, kocok sebentar hingga kembali lembut dan licin, lalu masukkan ½ bagian whipped cream dan aduk balik perlahan dengan spatula.",
      "Masukkan sisa whipped cream, aduk lipat secukupnya hingga rata (jangan mengaduk terlalu lama agar krim tidak mencair).",
      "Diplomat cream siap digunakan sebagai isian choux, éclair, atau fruit pie."
    ],
    checkpoints: [
      { aspect: "Tekstur", indicator: "Lembut, ringan, halus, dan tidak encer" },
      { aspect: "Rasa", indicator: "Manis lembut dan gurih susu creamy" },
      { aspect: "Warna", indicator: "Kuning pucat gading merata" },
      { aspect: "Aroma", indicator: "Vanilla terasa seimbang dan tidak amis" },
      { aspect: "Kebersihan", indicator: "Alat dan area kerja bersih" }
    ]
  },
  {
    id: 17,
    slug: "choux-paste",
    title: "Choux Paste",
    aliases: ["Kue Sus", "Cream Puff"],
    category: "Pastry",
    subtitle: "Kue sus klasik yang kokoh mengembang, berongga sempurna di dalam, diisi vla vanili.",
    pdfPage: 20,
    yieldCount: 12,
    yieldUnit: "pcs",
    yieldNote: "ukuran kue sus standar",
    prepInfo: "Oven 180°C (25–30 mnt)",
    tools: ["Panci", "Bowl", "Whisk", "Spatula", "Piping bag & spuit", "Loyang", "Oven", "Timbangan"],
    ingredientGroups: [
      {
        group: "Bahan Adonan Choux",
        items: [
          { name: "Tepung terigu protein sedang", amount: 125, unit: "g" },
          { name: "Air", amount: 250, unit: "ml" },
          { name: "Mentega / margarin", amount: 100, unit: "g" },
          { name: "Gula pasir", amount: 10, unit: "g" },
          { name: "Garam", amount: 2, unit: "g" },
          { name: "Telur", amount: 4, unit: "butir" }
        ]
      },
      {
        group: "Bahan Filling & Topping",
        items: [
          { name: "Vla Vanili (lihat Resep #9)", amount: 100, unit: "g" },
          { name: "Gula halus (taburan)", amount: null, unit: "secukupnya" },
          { name: "Coklat leleh (hiasan)", amount: null, unit: "secukupnya" }
        ]
      }
    ],
    steps: [
      "Siapkan panci, masukkan air, mentega/margarin, gula pasir, dan garam. Masak hingga mendidih sempurna.",
      "Setelah mendidih, kecilkan api lalu masukkan tepung terigu, aduk cepat dengan spatula kayu hingga kalis menyatu dan tidak lengket di dasar panci.",
      "Pindahkan adonan ke dalam wadah bowl, sebarkan dan biarkan hingga uap panas hilang (hangat kuku).",
      "Masukkan telur satu per satu sambil terus diaduk hingga rata membentuk pasta mengkilap yang jatuh membentuk huruf V dari spatula.",
      "Masukkan adonan ke dalam piping bag berspuit, semprotkan melingkar seragam di atas loyang yang sudah dialasi baking paper.",
      "Panggang dalam oven suhu 180°C selama 25–30 menit hingga mengembang kokoh, tidak ada buih di permukaan, dan berwarna kuning keemasan (jangan buka pintu oven sebelum kulit kokoh).",
      "Setelah matang, keluarkan dan dinginkan. Belah bagian samping/tengah, lalu semprotkan isian vla vanili.",
      "Taburi gula halus dan beri coretan coklat leleh di atasnya, lalu hidangkan."
    ],
    checkpoints: [
      { aspect: "Tekstur adonan", indicator: "Adonan halus mengkilap; hasil panggang kokoh berongga dan tidak kempes" },
      { aspect: "Bentuk", indicator: "Bulat berjenjang rapi dan ukuran sama besar" },
      { aspect: "Warna", indicator: "Kuning keemasan merata" },
      { aspect: "Rasa", indicator: "Kulit gurih lembut berpadu vla manis, tidak amis telur" },
      { aspect: "Kebersihan", indicator: "Alat dan area kerja bersih" }
    ]
  },
  {
    id: 18,
    slug: "eclair",
    title: "Eclair",
    aliases: ["Éclair", "Sus Panjang Cokelat"],
    category: "Pastry",
    subtitle: "Choux memanjang ala Prancis dengan isian pastry cream lembut dan lapisan chocolate topping.",
    pdfPage: 21,
    yieldCount: 8,
    yieldUnit: "pcs",
    yieldNote: "bentuk memanjang",
    prepInfo: "Oven 180°C (30–35 mnt)",
    tools: ["Saucepan", "Whisk", "Spatula", "Piping bag", "Spuit bintang besar", "Loyang", "Oven"],
    ingredientGroups: [
      {
        group: "Bahan Adonan Éclair",
        items: [
          { name: "Tepung Cakra / Segitiga", amount: 75, unit: "g" },
          { name: "Air", amount: 125, unit: "ml" },
          { name: "Mentega / margarin", amount: 50, unit: "g" },
          { name: "Gula pasir", amount: 10, unit: "g" },
          { name: "Garam", amount: null, unit: "secukupnya" },
          { name: "Telur", amount: 2, unit: "butir" }
        ]
      },
      {
        group: "Filling & Topping",
        items: [
          { name: "Pastry Cream / Vla", amount: 150, unit: "g" },
          { name: "Chocolate Topping / Ganache", amount: 75, unit: "g" }
        ]
      }
    ],
    steps: [
      "Siapkan saucepan, masukkan air, mentega/margarin, gula pasir, dan garam. Masak hingga mendidih.",
      "Matikan/kecilkan kompor, masukkan tepung terigu lalu aduk cepat hingga rata dan kalis. Pindahkan ke wadah dan aduk hingga tidak panas lagi (hangat kuku).",
      "Kocok telur dan masukkan secara bertahap sedikit demi sedikit ke dalam adonan sambil diaduk hingga seluruh telur (sesuai takaran) menyatu dan konsistensi adonan halus mengkilap.",
      "Masukkan adonan ke dalam piping bag yang telah dipasangi spuit bintang.",
      "Semprotkan memanjang lurus (±8–10 cm) dengan ukuran seragam di atas loyang.",
      "Panggang éclair pada suhu 180°C selama 30–35 menit hingga mengembang kokoh, kering ringan, dan kuning keemasan.",
      "Setelah dingin, beri isian pastry cream di bagian dalamnya dan hias permukaan atasnya dengan chocolate topping."
    ],
    checkpoints: [
      { aspect: "Tekstur", indicator: "Kokoh berongga, lembut, dan tidak bantat/kempes" },
      { aspect: "Warna", indicator: "Kuning keemasan merata dengan topping cokelat mengkilap" },
      { aspect: "Aroma", indicator: "Harum khas choux pastry dan cokelat" },
      { aspect: "Rasa", indicator: "Manis krim dan gurih kulit choux seimbang" },
      { aspect: "Tampilan", indicator: "Bentuk memanjang lurus, rapi, dan menarik" }
    ]
  },
  {
    id: 19,
    slug: "mini-fruit-pie",
    title: "Mini Fruit Pie",
    aliases: ["Pie Buah Mini", "Fruit Tartlet"],
    category: "Pastry",
    subtitle: "Tartlet kulit pie renyah dengan isian vla lembut serta tata buah kiwi, stroberi, dan anggur berkilau.",
    pdfPage: 22,
    yieldCount: 15,
    yieldUnit: "pcs",
    yieldNote: "@ 30 g kulit pie",
    prepInfo: "Chill 20–30 mnt • Panggang 20–22 mnt",
    tools: ["Mangkuk", "Spatula", "Timbangan", "Cetakan pie mini", "Garpu", "Kulkas", "Oven", "Piping bag", "Kuas"],
    ingredientGroups: [
      {
        group: "Bahan Kulit Pie",
        items: [
          { name: "Margarin / Blue Band", amount: 100, unit: "g" },
          { name: "Gula halus", amount: 70, unit: "g" },
          { name: "Kuning telur", amount: 2, unit: "butir", altAmount: 40, altUnit: "g" },
          { name: "Tepung terigu protein rendah/sedang", amount: 250, unit: "g" },
          { name: "Garam", amount: 2, unit: "cubit" },
          { name: "Vanilla", amount: 0.5, unit: "sdt" }
        ]
      },
      {
        group: "Bahan Vla & Glaze",
        items: [
          { name: "Vla Vanilla siap pakai (lihat Resep #9)", amount: 150, unit: "g" },
          { name: "Clear glaze / agar bening olesan buah", amount: null, unit: "secukupnya" }
        ]
      },
      {
        group: "Bahan Topping Buah",
        items: [
          { name: "Buah kiwi", amount: 1, unit: "buah" },
          { name: "Buah strawberry", amount: 2, unit: "buah" },
          { name: "Buah anggur", amount: 3, unit: "buah" }
        ]
      }
    ],
    steps: [
      "Siapkan dan timbang tepat seluruh bahan kulit pie: margarin, gula halus, kuning telur, tepung terigu, garam, dan vanilla.",
      "Campurkan margarin, gula halus, dan garam di dalam mangkuk, aduk hingga lembut tercampur rata.",
      "Masukkan kuning telur dan vanilla, aduk rata.",
      "Masukkan tepung terigu secara bertahap (step by step), aduk perlahan dengan spatula hanya sampai menyatu tanpa sisa tepung kering (jangan menguleni terlalu lama agar kulit tetap renyah).",
      "Timbang adonan kulit masing-masing @ 30 g.",
      "Cetak dan tekan rapi adonan ke dalam cetakan pie mini, lalu tusuk-tusuk bagian dasar adonan menggunakan garpu.",
      "Simpan cetakan berisi adonan di dalam kulkas selama 20–30 menit agar rileks dan tidak menyusut saat dipanggang.",
      "Panggang kulit pie dalam oven suhu 170–180°C sekitar 20–22 menit hingga matang keemasan.",
      "Setelah matang dan tidak terlalu panas, lepaskan kulit pie dari cetakan dengan hati-hati.",
      "Aduk vla vanilla yang sudah dingin hingga teksturnya kembali licin dan lembut, lalu masukkan ke plastik segitiga (piping bag).",
      "Semprotkan vla ke dalam mangkuk kulit pie secara merata.",
      "Potong tipis buah kiwi, strawberry, dan anggur, lalu susun harmonis di atas vla.",
      "Larutkan clear gel/glaze dengan sedikit air hangat, oleskan tipis di permukaan buah agar tampak berkilau segar, dan Mini Fruit Pie siap disajikan."
    ],
    checkpoints: [
      { aspect: "Kulit Pie", indicator: "Matang keemasan, renyah (crumbly), tidak keras dan tidak mudah hancur" },
      { aspect: "Bentuk", indicator: "Ketebalan mangkuk pie seragam dan gerigi tepi rapi" },
      { aspect: "Isian Vla", indicator: "Vla lembut creamy dan tidak berair" },
      { aspect: "Topping Buah", indicator: "Kombinasi warna buah kontras, segar, dan mengkilap dilapisi glaze" },
      { aspect: "Rasa", indicator: "Perpaduan gurih kulit, manis vla, dan segar buah seimbang" }
    ]
  },
  {
    id: 20,
    slug: "apple-pie",
    title: "Apple Pie",
    aliases: ["Pie Apel Kayu Manis"],
    category: "Pastry",
    subtitle: "Pie klasik dengan kulit renyah bermentega dan isian apel karamel kayu manis yang harum.",
    pdfPage: 23,
    yieldCount: 10,
    yieldUnit: "pcs",
    yieldNote: "@ 30 g kulit pie",
    prepInfo: "Chill 20–30 mnt • Oven 180°C (20–22 mnt)",
    tools: ["Mangkuk", "Spatula", "Garpu", "Timbangan", "Cetakan pie", "Loyang", "Pisau", "Talenan", "Panci / Wajan", "Oven", "Kulkas"],
    ingredientGroups: [
      {
        group: "Bahan Kulit Pie",
        items: [
          { name: "Margarine / Blue Band", amount: 100, unit: "g" },
          { name: "Gula halus", amount: 70, unit: "g" },
          { name: "Kuning telur", amount: 2, unit: "butir", altAmount: 40, altUnit: "g" },
          { name: "Tepung terigu", amount: 250, unit: "g" },
          { name: "Garam", amount: 2, unit: "cubit" },
          { name: "Vanilla", amount: 0.5, unit: "sdt" }
        ]
      },
      {
        group: "Bahan Apple Pie Filling",
        items: [
          { name: "Apel hijau / merah", amount: 3, unit: "buah" },
          { name: "Gula pasir", amount: 60, unit: "g" },
          { name: "Kayu manis bubuk", amount: 1, unit: "sdt" },
          { name: "Air perasan lemon", amount: 1, unit: "sdm" },
          { name: "Tepung maizena (larutkan sedikit air)", amount: 1, unit: "sdm" },
          { name: "Butter", amount: 20, unit: "g" }
        ]
      }
    ],
    steps: [
      "[Apple Filling] Kupas apel, buang biji dan bagian tengahnya, lalu iris/potong dadu setebal ¼ inci.",
      "[Apple Filling] Rendam irisan apel sebentar dalam air sedikit garam atau air lemon agar tidak kecokelatan (teroksidasi), lalu tiriskan.",
      "[Apple Filling] Masak apel bersama gula pasir dan butter di wajan hingga apel melunak dan sari buahnya keluar.",
      "[Apple Filling] Tambahkan kayu manis bubuk dan air lemon, aduk rata.",
      "[Apple Filling] Tuangkan larutan maizena, aduk perlahan hingga mengental mengkilap; angkat dan dinginkan sebelum dipakai.",
      "[Kulit Pie] Campurkan margarin, gula halus, garam, kuning telur, dan vanilla di mangkuk, aduk hingga rata.",
      "[Kulit Pie] Masukkan tepung terigu secara bertahap, aduk secukupnya dengan spatula (jangan diuleni terlalu lama).",
      "[Kulit Pie] Timbang adonan masing-masing @ 30 g, cetak rata ke dalam cetakan pie dan tusuk bagian dasar dengan garpu.",
      "[Kulit Pie] Dinginkan kulit pie di dalam kulkas selama 20–30 menit.",
      "[Penyelesaian] Beri isian apple filling ke dalam kulit pie, lalu panggang selama 20–22 menit pada suhu 180°C hingga kuning keemasan. Dinginkan sebentar lalu lepaskan dari cetakan."
    ],
    checkpoints: [
      { aspect: "Kulit", indicator: "Matang merata dan bertekstur renyah" },
      { aspect: "Bentuk", indicator: "Rapi dan ukuran seragam" },
      { aspect: "Isian", indicator: "Potongan apel empuk, harum kayu manis, dan saus kental pas" },
      { aspect: "Warna", indicator: "Kuning keemasan menggugah selera" },
      { aspect: "Kebersihan", indicator: "Alat dan area kerja bersih" }
    ]
  },
  {
    id: 21,
    slug: "chocolate-sponge",
    title: "Chocolate Sponge",
    aliases: ["Sponge Cake Cokelat", "Bolu Dasar Cokelat"],
    category: "Cake & Chiffon",
    subtitle: "Sponge cake cokelat yang lembut, ringan mengembang, dan menjadi basis utama berbagai torte.",
    pdfPage: 24,
    yieldCount: 1,
    yieldUnit: "loyang",
    yieldNote: "sponge cake dasar",
    prepInfo: "Panggang 180°C (25 mnt)",
    tools: ["Mixer", "Baskom", "Whisk", "Spatula", "Ayakan", "Loyang", "Oven"],
    ingredientGroups: [
      {
        group: "Bahan Chocolate Sponge",
        items: [
          { name: "Telur utuh", amount: 5, unit: "butir" },
          { name: "Gula pasir", amount: 160, unit: "g" },
          { name: "Tepung terigu protein sedang/rendah", amount: 160, unit: "g" },
          { name: "Susu bubuk", amount: 10, unit: "g" },
          { name: "Tepung maizena", amount: 8, unit: "g" },
          { name: "Coklat bubuk", amount: 10, unit: "g" },
          { name: "Margarin (lelehkan)", amount: 108, unit: "g" },
          { name: "Emulsifier SP", amount: 1, unit: "sdm" },
          { name: "Vanili", amount: null, unit: "secukupnya" },
          { name: "Dark coklat pasta", amount: null, unit: "secukupnya" }
        ]
      }
    ],
    steps: [
      "Campur tepung terigu, coklat bubuk, susu bubuk, dan maizena, lalu ayak agar tidak bergerindil.",
      "Kocok telur, gula pasir, SP, dan vanili menggunakan mixer kecepatan tinggi sampai mengembang putih, kental, dan kaku berjejak.",
      "Tambahkan dark coklat pasta, aduk rata sebentar.",
      "Masukkan campuran bahan kering sedikit demi sedikit, aduk balik perlahan dengan spatula sampai rata.",
      "Tuangkan margarin yang telah dilelehkan (suhu ruang/hangat kuku), aduk balik hingga benar-benar menyatu tanpa endapan di dasar baskom.",
      "Tuang adonan ke dalam loyang yang sudah dialasi kertas roti dan dioles tipis margarin, hentakkan perlahan lalu panggang suhu 180°C selama ±25 menit.",
      "Keluarkan dari oven dan segera lepaskan sponge dari cetakan untuk didinginkan."
    ],
    checkpoints: [
      { aspect: "Tekstur", indicator: "Lembut, pori halus, dan mengembang stabil" },
      { aspect: "Bentuk", indicator: "Permukaan rata, rapi, dan tidak menyusut" },
      { aspect: "Warna", indicator: "Cokelat merata tanpa bercak tepung/margarin" },
      { aspect: "Rasa", indicator: "Manis seimbang dan cokelat terasa khas" },
      { aspect: "Kebersihan", indicator: "Alat dan area kerja bersih" }
    ]
  },
  {
    id: 22,
    slug: "sponge",
    title: "Sponge (Pandan & Strawberry)",
    aliases: ["Sponge Cake Dua Warna", "Sponge Pandan Strawberry"],
    category: "Cake & Chiffon",
    subtitle: "Sponge cake lembut dan ringan dengan kombinasi warna hijau pandan serta merah muda stroberi.",
    pdfPage: 25,
    yieldCount: 1,
    yieldUnit: "loyang",
    yieldNote: "sponge 2 warna",
    prepInfo: "Panggang 180°C (25 mnt)",
    tools: ["Mixer", "Baskom", "Ayakan", "Spatula", "Loyang", "Oven"],
    ingredientGroups: [
      {
        group: "Bahan Sponge",
        items: [
          { name: "Telur utuh", amount: 5, unit: "butir" },
          { name: "Gula pasir", amount: 167, unit: "g" },
          { name: "Tepung terigu", amount: 160, unit: "g" },
          { name: "Susu bubuk", amount: 10, unit: "g" },
          { name: "Tepung maizena", amount: 8, unit: "g" },
          { name: "Margarin (lelehkan)", amount: 108, unit: "g" },
          { name: "Emulsifier SP", amount: 1, unit: "sdm" },
          { name: "Vanili", amount: null, unit: "secukupnya" },
          { name: "Pasta pandan & pasta strawberry", amount: null, unit: "secukupnya" }
        ]
      }
    ],
    steps: [
      "Campur tepung terigu, susu bubuk, dan maizena, lalu ayak merata.",
      "Kocok telur, gula pasir, SP, dan vanili dengan mixer kecepatan tinggi sampai mengembang kental dan berjejak.",
      "Masukkan bahan kering sedikit demi sedikit sambil diaduk balik perlahan hingga rata.",
      "Masukkan margarin leleh hangat kuku, aduk balik hingga menyatu sempurna tanpa endapan lemak.",
      "Bagi adonan menjadi dua bagian, beri masing-masing pasta pandan dan pasta strawberry, aduk rata.",
      "Tuang adonan ke dalam loyang yang sudah dialasi kertas roti dan diolesi mentega. Hentakkan loyang perlahan, lalu panggang suhu 180°C selama ±25 menit.",
      "Keluarkan dari oven, lepaskan kue dari cetakan, dan dinginkan sebelum diiris."
    ],
    checkpoints: [
      { aspect: "Tekstur", indicator: "Lembut, ringan, dan mengembang baik" },
      { aspect: "Bentuk", indicator: "Potongan rapi dan menarik" },
      { aspect: "Warna", indicator: "Hijau pandan dan merah muda strawberry cerah kontras" },
      { aspect: "Kematangan", indicator: "Matang merata tanpa lapisan bantat di dasar" },
      { aspect: "Kebersihan", indicator: "Alat dan area kerja bersih" }
    ]
  },
  {
    id: 23,
    slug: "butter-marble-butter-cake",
    title: "Butter Marble Butter Cake",
    aliases: ["Marmer Cake", "Marble Cake Pandan Cokelat"],
    category: "Cake & Chiffon",
    subtitle: "Butter cake klasik nan lembut dan harum dengan motif marmer tiga warna (vanilla, pandan, cokelat).",
    pdfPage: 26,
    yieldCount: 1,
    yieldUnit: "loyang",
    yieldNote: "diameter 24 cm",
    prepInfo: "Creaming Method • Oven 160°C (±45–50 mnt)",
    tools: ["Mixer", "Baskom", "Ayakan", "Spatula", "Loyang bulat 24 cm", "Oven"],
    ingredientGroups: [
      {
        group: "Bahan-Bahan",
        items: [
          { name: "Butter atau margarin", amount: 300, unit: "g" },
          { name: "Gula halus", amount: 250, unit: "g" },
          { name: "Telur utuh", amount: 6, unit: "butir" },
          { name: "Pasta vanili", amount: 1, unit: "sdt" },
          { name: "Susu kental manis", amount: 1, unit: "sachet", altAmount: 40, altUnit: "g" },
          { name: "Tepung terigu Segitiga", amount: 220, unit: "g" },
          { name: "Tepung maizena", amount: 30, unit: "g" },
          { name: "Susu bubuk", amount: 25, unit: "g" },
          { name: "Pasta pandan", amount: 10, unit: "g" },
          { name: "Pasta cokelat", amount: 1, unit: "sdt" }
        ]
      }
    ],
    steps: [
      "Kocok butter/margarin, gula halus, dan pasta vanili hingga mengembang pucat dan creamy. Masukkan telur satu per satu secara perlahan sambil terus dikocok hingga menyatu.",
      "Tambahkan susu kental manis ke dalam adonan, kocok sebentar hingga rata.",
      "Masukkan tepung terigu, maizena, dan susu bubuk yang sudah diayak bersamaan secara bertahap.",
      "Aduk rata adonan. Sisihkan dua bagian adonan ke wadah terpisah untuk dicampur masing-masing dengan pasta pandan dan pasta cokelat.",
      "Tuang ketiga warna adonan ke dalam loyang ukuran 24 cm secara selang-seling untuk membentuk motif marmer yang cantik.",
      "Panggang kue pada suhu 160°C hingga matang (±45–50 menit; dapat diberi alas loyang di bawahnya agar permukaan dasar kue tidak cepat berkerak dan warnanya tetap cantik)."
    ],
    checkpoints: [
      { aspect: "Tekstur", indicator: "Padat lembut (velvety crumb), moist, dan tidak seret" },
      { aspect: "Motif Marmer", indicator: "Alur marmer vanilla, pandan, dan cokelat tampak jelas" },
      { aspect: "Kematangan", indicator: "Matang merata sampai ke tengah tanpa kerak gosong" },
      { aspect: "Aroma & Rasa", indicator: "Harum butter berpadu pandan dan cokelat dengan manis pas" },
      { aspect: "Bentuk", indicator: "Mengembang rata dan proporsional di loyang 24 cm" }
    ]
  },
  {
    id: 24,
    slug: "banana-cake",
    title: "Banana Cake",
    aliases: ["Bolu Pisang", "Cake Pisang"],
    category: "Cake & Chiffon",
    subtitle: "Butter cake pisang yang moist, harum alami, dengan hiasan irisan pisang di atasnya.",
    pdfPage: 27,
    yieldCount: 1,
    yieldUnit: "loyang",
    yieldNote: "ukuran 24 cm",
    prepInfo: "Panggang 160°C (±50 mnt)",
    tools: ["Mixer", "Baskom", "Ayakan", "Spatula", "Loyang 24 cm", "Oven"],
    ingredientGroups: [
      {
        group: "Bahan Utama",
        items: [
          { name: "Margarin / butter", amount: 300, unit: "g" },
          { name: "Gula halus", amount: 250, unit: "g" },
          { name: "Telur utuh", amount: 6, unit: "butir" },
          { name: "Vanili", amount: 0.5, unit: "sdt" },
          { name: "Tepung terigu", amount: 300, unit: "g" },
          { name: "Tepung maizena", amount: 25, unit: "g" },
          { name: "Susu bubuk", amount: 25, unit: "g" },
          { name: "Daging buah pisang matang (haluskan)", amount: 250, unit: "g" }
        ]
      },
      {
        group: "Topping",
        items: [
          { name: "Irisan pisang segar", amount: null, unit: "secukupnya" }
        ]
      }
    ],
    steps: [
      "Kocok margarin, gula halus, dan vanili sampai mengembang pucat. Masukkan telur satu per satu secara perlahan sambil terus dikocok rata.",
      "Tambahkan pisang halus, aduk rata. Kurangi kecepatan mixer ke paling rendah, lalu masukkan tepung terigu, maizena, dan susu bubuk yang sudah diayak bersama hingga menyatu.",
      "Tuang adonan ke dalam loyang ukuran 24 cm beralas kertas roti, beri topping irisan pisang di atasnya, lalu panggang pada suhu 160°C selama kurang lebih 50 menit hingga matang."
    ],
    checkpoints: [
      { aspect: "Tekstur", indicator: "Lembut, lembap (moist), dan matang merata" },
      { aspect: "Bentuk", indicator: "Rapi dan menarik" },
      { aspect: "Warna", indicator: "Kuning kecokelatan alami khas banana cake" },
      { aspect: "Rasa", indicator: "Manis seimbang dan kaya rasa pisang asli" },
      { aspect: "Kebersihan", indicator: "Alat dan area kerja bersih" }
    ]
  },
  {
    id: 25,
    slug: "brown-sugar-butter-cake",
    title: "Brown Sugar Butter Cake",
    aliases: ["Butter Cake Gula Palem", "Cinnamon Brown Sugar Cake"],
    category: "Cake & Chiffon",
    subtitle: "Butter cake tulban yang moist dengan kehangatan kayu manis, brown sugar, choco chips, dan almond.",
    pdfPage: 28,
    yieldCount: 1,
    yieldUnit: "loyang tulban",
    yieldNote: "diameter 24 cm",
    prepInfo: "Panggang 160°C (±45–50 mnt)",
    tools: ["Loyang tulban 24 cm", "Baskom", "Mixer", "Whisk / Spatula", "Ayakan", "Oven", "Cooling rack"],
    ingredientGroups: [
      {
        group: "Bahan-Bahan",
        items: [
          { name: "Butter atau margarin", amount: 300, unit: "g" },
          { name: "Brown sugar (haluskan dengan blender)", amount: 250, unit: "g" },
          { name: "Telur utuh", amount: 6, unit: "butir" },
          { name: "Pasta vanili", amount: 1, unit: "sdt" },
          { name: "Susu kental manis", amount: 1, unit: "sachet", altAmount: 40, altUnit: "g" },
          { name: "Tepung terigu protein sedang", amount: 220, unit: "g" },
          { name: "Tepung maizena", amount: 30, unit: "g" },
          { name: "Susu bubuk", amount: 25, unit: "g" },
          { name: "Bubuk kayu manis", amount: 1, unit: "sdt" }
        ]
      },
      {
        group: "Topping",
        items: [
          { name: "Chocolate chips", amount: null, unit: "secukupnya" },
          { name: "Almond slice", amount: null, unit: "secukupnya" }
        ]
      }
    ],
    steps: [
      "Kocok butter/margarin, brown sugar halus, dan pasta vanili hingga mengembang lembut. Masukkan telur satu per satu secara perlahan sambil dikocok rata.",
      "Tambahkan susu kental manis ke dalam adonan, aduk rata.",
      "Masukkan tepung terigu, maizena, susu bubuk, dan bubuk kayu manis yang sudah diayak bersamaan. Aduk rata adonan menggunakan spatula.",
      "Tuang adonan ke dalam loyang tulban ukuran 24 cm yang sudah dioles tipis, hentakkan perlahan, lalu taburi topping chocolate chips dan almond slice secukupnya.",
      "Panggang kue di dalam oven pada suhu 160°C selama ±45–50 menit hingga matang sempurna.",
      "Setelah matang, angkat dan keluarkan dari loyang, lalu dinginkan di atas cooling rack.",
      "Potong-potong Brown Sugar Butter Cake dan siap dihidangkan."
    ],
    checkpoints: [
      { aspect: "Tekstur", indicator: "Lembut dan moist" },
      { aspect: "Bentuk", indicator: "Bentuk tulban utuh, rapi, dan menarik" },
      { aspect: "Warna", indicator: "Cokelat karamel keemasan merata" },
      { aspect: "Rasa", indicator: "Manis karamel seimbang dan aroma kayu manis terasa" },
      { aspect: "Kebersihan", indicator: "Alat dan area kerja bersih" }
    ]
  },
  {
    id: 26,
    slug: "pandan-chiffon",
    title: "Pandan Chiffon",
    aliases: ["Chiffon Cake Pandan", "Bolu Sifon Pandan"],
    category: "Cake & Chiffon",
    subtitle: "Chiffon cake santan pandan yang super ringan, selembut kapas, dan beraroma pandan wangi.",
    pdfPage: 29,
    yieldCount: 1,
    yieldUnit: "loyang chiffon",
    yieldNote: "loyang bongkar pasang",
    prepInfo: "Oven 170°C (15–17 mnt) → 150°C (45 mnt)",
    tools: ["Loyang chiffon (tanpa oles)", "Mixer", "Whisk", "Spatula", "2 Baskom bersih bebas lemak", "Oven", "Botol penyangga"],
    ingredientGroups: [
      {
        group: "A. Bahan Pasta (Kuning Telur)",
        items: [
          { name: "Kuning telur", amount: 7, unit: "butir" },
          { name: "Santan kental", amount: 120, unit: "ml" },
          { name: "Minyak sayur", amount: 80, unit: "ml" },
          { name: "Tepung terigu protein rendah", amount: 120, unit: "g" },
          { name: "Coklat bubuk / tepung pendamping modul", amount: 10, unit: "g" },
          { name: "Pasta pandan", amount: 0.5, unit: "sdt" },
          { name: "Garam halus", amount: 0.25, unit: "sdt" }
        ]
      },
      {
        group: "B. Bahan Meringue (Putih Telur)",
        items: [
          { name: "Putih telur (bebas kuning telur/lemak)", amount: 7, unit: "butir" },
          { name: "Gula halus", amount: 140, unit: "g" },
          { name: "Air jeruk lemon (atau ½ sdt Cream of Tartar)", amount: 1, unit: "sdm" }
        ]
      }
    ],
    steps: [
      "Panaskan (preheat) oven pada suhu 170°C api atas bawah. Siapkan loyang chiffon bersih tanpa dioles margarin/minyak.",
      "Campur rata seluruh Bahan A menggunakan whisk cukup sampai tercampur rata, adonan halus mengkilap, dan tidak bergerindil.",
      "Kocok Bahan B (putih telur, air jeruk lemon/COTT, dan gula halus bertahap) menggunakan mixer hingga mencapai medium/firm peak.",
      "Masukkan kocokan putih telur ke dalam adonan A sedikit demi sedikit (3 tahap) sambil diaduk lipat (metode folding) menggunakan spatula sampai rata homogen.",
      "Tuang adonan ke dalam loyang chiffon, lalu hentakkan loyang 2 kali untuk mengeluarkan gelembung udara besar.",
      "Panggang api atas bawah suhu 170°C selama 15–17 menit, keluarkan sebentar untuk menyayat permukaan (slit), lalu masukkan kembali ke oven pada suhu 150°C selama ±45 menit (sesuaikan oven masing-masing).",
      "Keluarkan dari oven, hentakkan 1 kali lalu segera balikkan loyang disangga leher botol; biarkan benar-benar dingin baru keluarkan dari loyang."
    ],
    checkpoints: [
      { aspect: "Tekstur", indicator: "Selembut kapas, ringan, membal elastis, dan pori halus" },
      { aspect: "Volume", indicator: "Mengembang tinggi maksimal dan tidak menyusut saat dingin" },
      { aspect: "Warna & Aroma", indicator: "Hijau pandan cerah merata dengan harum santan-pandan" },
      { aspect: "Tampilan", indicator: "Rekahan slit rapi dan dinding kue mulus saat dilepas dari loyang" }
    ]
  },
  {
    id: 27,
    slug: "strawberry-chiffon",
    title: "Strawberry Chiffon",
    aliases: ["Chiffon Cake Stroberi"],
    category: "Cake & Chiffon",
    subtitle: "Chiffon cake lembut dan ringan dengan warna merah muda cantik serta aroma stroberi segar.",
    pdfPage: 30,
    yieldCount: 1,
    yieldUnit: "loyang chiffon",
    yieldNote: "loyang bongkar pasang",
    prepInfo: "Oven 170°C (15–17 mnt) → 150°C (45 mnt)",
    tools: ["Loyang chiffon (tanpa oles)", "Mixer", "Whisk", "Spatula", "2 Baskom bebas lemak", "Oven", "Botol penyangga"],
    ingredientGroups: [
      {
        group: "A. Bahan Pasta (Kuning Telur)",
        items: [
          { name: "Kuning telur", amount: 7, unit: "butir" },
          { name: "Santan kental", amount: 120, unit: "ml" },
          { name: "Minyak sayur", amount: 80, unit: "ml" },
          { name: "Tepung terigu protein rendah", amount: 120, unit: "g" },
          { name: "Coklat bubuk / tepung pendamping modul", amount: 10, unit: "g" },
          { name: "Pasta strawberry", amount: 0.5, unit: "sdt" },
          { name: "Garam halus", amount: 0.25, unit: "sdt" }
        ]
      },
      {
        group: "B. Bahan Meringue (Putih Telur)",
        items: [
          { name: "Putih telur", amount: 7, unit: "butir" },
          { name: "Gula halus", amount: 140, unit: "g" },
          { name: "Air jeruk lemon (atau ½ sdt COTT)", amount: 1, unit: "sdm" }
        ]
      },
      {
        group: "Topping (Opsional)",
        items: [
          { name: "Whipped cream kocok & buah stroberi segar", amount: null, unit: "secukupnya" }
        ]
      }
    ],
    steps: [
      "Panaskan oven 170°C api atas bawah. Pastikan loyang chiffon bersih dan tidak dioles lemak.",
      "Campur rata seluruh Bahan A menggunakan whisk hanya sampai tercampur rata, halus mengkilap, dan tidak bergerindil.",
      "Kocok Bahan B dengan mixer hingga mencapai tahap medium/firm peak.",
      "Masukkan kocokan putih telur ke dalam adonan A sedikit demi sedikit sambil diaduk lipat (metode folding) sampai rata.",
      "Masukkan adonan ke dalam loyang chiffon, hentakkan 2 kali.",
      "Panggang api atas bawah suhu 170°C selama 15–17 menit, keluarkan untuk membuat sayatan (slit), lalu panggang lagi pada suhu 150°C selama ±45 menit (sesuaikan oven masing-masing).",
      "Keluarkan dari oven, hentakkan 1 kali lalu balikkan loyang menggunakan botol hingga dingin sempurna. Lepaskan dari loyang dan hias dengan whipped cream serta stroberi bila suka."
    ],
    checkpoints: [
      { aspect: "Tekstur", indicator: "Sangat lembut, ringan, elastis, dan tidak bantat di bagian bawah" },
      { aspect: "Volume", indicator: "Mengembang tinggi dan tetap kokoh setelah didinginkan terbalik" },
      { aspect: "Warna & Aroma", indicator: "Merah muda merata dengan wangi stroberi segar" },
      { aspect: "Penyajian", indicator: "Potongan rapi dengan dekorasi krim dan buah stroberi menarik" }
    ]
  },
  {
    id: 28,
    slug: "chocolate-chiffon",
    title: "Chocolate Chiffon",
    aliases: ["Chiffon Cake Cokelat"],
    category: "Cake & Chiffon",
    subtitle: "Chiffon cake cokelat ringan nan lembut dengan taburan choco chips di puncaknya.",
    pdfPage: 31,
    yieldCount: 1,
    yieldUnit: "loyang chiffon",
    yieldNote: "loyang bongkar pasang",
    prepInfo: "Oven 170°C (15–17 mnt) → 150°C (45 mnt)",
    tools: ["Loyang chiffon (tanpa oles)", "Mixer", "Whisk", "Spatula", "2 Baskom bebas lemak", "Oven", "Botol penyangga"],
    ingredientGroups: [
      {
        group: "A. Bahan Pasta (Kuning Telur)",
        items: [
          { name: "Kuning telur", amount: 7, unit: "butir" },
          { name: "Santan kental", amount: 120, unit: "ml" },
          { name: "Minyak sayur", amount: 80, unit: "ml" },
          { name: "Tepung terigu protein rendah", amount: 130, unit: "g" },
          { name: "Cokelat bubuk", amount: 10, unit: "g" },
          { name: "Pasta dark cokelat", amount: 0.5, unit: "sdt" },
          { name: "Garam halus", amount: 0.25, unit: "sdt" }
        ]
      },
      {
        group: "B. Bahan Meringue (Putih Telur)",
        items: [
          { name: "Putih telur", amount: 7, unit: "butir" },
          { name: "Gula halus", amount: 140, unit: "g" },
          { name: "Air jeruk lemon (atau ½ sdt COTT)", amount: 1, unit: "sdm" }
        ]
      },
      {
        group: "Topping",
        items: [
          { name: "Cokelat chip (choco chips)", amount: null, unit: "secukupnya" }
        ]
      }
    ],
    steps: [
      "Panaskan oven pada suhu 170°C api atas bawah.",
      "Campur rata seluruh Bahan A menggunakan whisk hanya sampai tercampur rata; pastikan adonan halus, mengkilap, dan tidak bergerindil.",
      "Kocok Bahan B hingga mencapai medium/firm peak.",
      "Masukkan kocokan putih telur ke dalam adonan A sedikit demi sedikit sambil diaduk dengan metode folding hingga warna cokelat menyatu rata.",
      "Tuang ke dalam loyang chiffon, hentakkan 2 kali, lalu taburi bagian atasnya dengan cokelat chip.",
      "Panggang api atas bawah pada suhu 170°C selama 15–17 menit, keluarkan sebentar untuk membuat slit, lalu panggang kembali pada suhu 150°C selama ±45 menit sesuai oven masing-masing.",
      "Keluarkan dari oven, hentakkan 1 kali lalu segera balik menggunakan botol penyangga; biarkan dingin sepenuhnya sebelum dikeluarkan dari loyang."
    ],
    checkpoints: [
      { aspect: "Tekstur", indicator: "Lembut berpori halus, ringan, dan lembap (tidak seret)" },
      { aspect: "Volume", indicator: "Tinggi mengembang optimal dan tidak kempes" },
      { aspect: "Warna & Rasa", indicator: "Cokelat pekat merata dengan rasa manis-cokelat seimbang" },
      { aspect: "Topping", indicator: "Taburan choco chips tersebar merata di permukaan atas" }
    ]
  },
  {
    id: 29,
    slug: "roll-tart",
    title: "Roll Tart",
    aliases: ["Bolu Gulung", "Swiss Roll"],
    category: "Cake & Chiffon",
    subtitle: "Bolu gulung lembut, lentur, dan kaya rasa dengan aneka pilihan selai buah atau krim keju.",
    pdfPage: 32,
    yieldCount: 1,
    yieldUnit: "gulung",
    yieldNote: "loyang persegi pendek",
    prepInfo: "Oven 150–160°C (18–25 mnt) • Chill 15 mnt",
    tools: ["Mixer", "Baskom", "Spatula", "Loyang persegi", "Oven", "Kertas roti", "Pisau"],
    ingredientGroups: [
      {
        group: "Bahan Bolu",
        items: [
          { name: "Telur utuh", amount: 6, unit: "butir" },
          { name: "Tepung terigu", amount: 70, unit: "g" },
          { name: "Gula halus", amount: 80, unit: "g" },
          { name: "Tepung maizena", amount: 10, unit: "g" },
          { name: "Susu bubuk", amount: 10, unit: "g" },
          { name: "Emulsifier SP", amount: 1, unit: "sdt" },
          { name: "Margarin (lelehkan / kocok)", amount: 125, unit: "g" },
          { name: "Essen vanilla", amount: 0.5, unit: "sdt" }
        ]
      },
      {
        group: "Filling Pilihan (Opsional)",
        items: [
          { name: "Selai nenas", amount: 30, unit: "g" },
          { name: "Selai coklat", amount: 30, unit: "g" },
          { name: "Selai blueberry", amount: 30, unit: "g" },
          { name: "Butter cream", amount: 30, unit: "g" },
          { name: "Keju parut", amount: 30, unit: "g" }
        ]
      },
      {
        group: "Topping (Sesuai Selera)",
        items: [
          { name: "Keju parut / coklat parut / buah segar / gula halus", amount: null, unit: "secukupnya" }
        ]
      }
    ],
    steps: [
      "Lelehkan margarin hingga cair (biarkan hangat kuku) atau kocok tersendiri hingga lembut.",
      "Masukkan telur, gula halus, SP, dan seluruh bahan kering yang telah diayak; kocok mulai kecepatan rendah lalu naik ke tinggi sampai mengembang kental berjejak.",
      "Tambahkan essen vanilla dan margarin cair, aduk balik perlahan hingga rata. Tuang ke loyang persegi beralas kertas roti dan panggang suhu 150–160°C (sesuai kondisi oven) selama 18–25 menit hingga matang.",
      "Angkat kue, olesi selai atau butter cream pilihan, lalu gulung padat dengan bantuan kertas roti. Simpan di kulkas ±15 menit agar gulungan set sebelum dihias dan dipotong."
    ],
    checkpoints: [
      { aspect: "Tekstur", indicator: "Lembut, lentur, dan tidak bantat" },
      { aspect: "Warna", indicator: "Permukaan kuning keemasan merata" },
      { aspect: "Aroma", indicator: "Harum khas bolu gulung" },
      { aspect: "Rasa", indicator: "Manis dan gurih seimbang" },
      { aspect: "Tampilan", indicator: "Gulungan bulat padat, kulit tidak pecah/retak, potongan rapi" }
    ]
  },
  {
    id: 30,
    slug: "fudgy-brownies",
    title: "Fudgy Brownies",
    aliases: ["Shiny Crust Brownies", "Brownies Panggang"],
    category: "Cake & Chiffon",
    subtitle: "Brownies cokelat panggang yang padat lembap (fudgy) dengan lapisan shiny crust berkilau di atasnya.",
    pdfPage: 33,
    yieldCount: 1,
    yieldUnit: "loyang",
    yieldNote: "20x10 cm atau 20x20 cm",
    prepInfo: "Oven 180°C (35–40 mnt)",
    tools: ["Kompor / panci tim", "Mangkuk tahan panas", "Balloon whisk", "Spatula", "Ayakan", "Loyang", "Baking paper", "Oven"],
    ingredientGroups: [
      {
        group: "Bahan Brownies",
        items: [
          { name: "Dark Cooking Chocolate (DCC), potong kecil", amount: 150, unit: "g" },
          { name: "Mentega / margarin", amount: 50, unit: "g" },
          { name: "Minyak sayur", amount: 40, unit: "ml" },
          { name: "Telur ukuran besar", amount: 2, unit: "butir" },
          { name: "Gula pasir (blender halus agar cepat larut)", amount: 130, unit: "g" },
          { name: "Tepung terigu protein sedang", amount: 100, unit: "g" },
          { name: "Cokelat bubuk", amount: 35, unit: "g" },
          { name: "Garam", amount: 1, unit: "cubit" }
        ]
      },
      {
        group: "Topping Pilihan",
        items: [
          { name: "Keju parut / chocochips / irisan almond / Oreo", amount: null, unit: "secukupnya" }
        ]
      }
    ],
    steps: [
      "Lelehkan DCC, mentega/margarin, dan minyak sayur dengan teknik tim hingga cair dan licin; angkat dan biarkan hangat kuku.",
      "Kocok telur dan gula pasir halus menggunakan balloon whisk hingga gula benar-benar larut dan tidak berpasir (kunci keluarnya shiny crust).",
      "Tuang lelehan cokelat hangat ke dalam adonan telur, aduk perlahan hingga rata dan mengental.",
      "Ayak tepung terigu, cokelat bubuk, dan sejumput garam ke dalam adonan; aduk lipat dengan spatula secukupnya saja (jangan overmix).",
      "Tuang adonan ke loyang ukuran 20x10 cm atau 20x20 cm yang sudah dialasi baking paper, ratakan permukaan dan beri topping sesuai selera.",
      "Panggang dalam oven yang sudah dipanaskan terlebih dahulu pada suhu 180°C selama 35–40 menit api atas-bawah.",
      "Dinginkan sepenuhnya pada suhu ruang sebelum diangkat dari loyang dan dipotong."
    ],
    checkpoints: [
      { aspect: "Tekstur", indicator: "Fudgy, padat lembut, dan lembap di dalam" },
      { aspect: "Warna", indicator: "Cokelat pekat" },
      { aspect: "Aroma", indicator: "Harum cokelat panggang yang kaya" },
      { aspect: "Rasa", indicator: "Manis dan pahit-gurih cokelat seimbang" },
      { aspect: "Tampilan", indicator: "Permukaan shiny crust keluar tipis merata dan potongan rapi" }
    ]
  },
  {
    id: 31,
    slug: "dekorasi-dasar",
    title: "Dekorasi Dasar",
    aliases: ["Basic Cake Decoration", "Latihan Spuit Butter Cream"],
    category: "Torte & Decor",
    subtitle: "Teknik dasar menyepuit border, bintang, daun, dan bunga butter cream untuk mempercantik kue.",
    pdfPage: 34,
    yieldCount: 1,
    yieldUnit: "buah",
    yieldNote: "cake latihan ± 16 cm",
    prepInfo: "Teknik Piping & Pewarnaan",
    tools: ["Piping bag", "Spuit bintang", "Spuit bunga", "Gunting", "Mangkuk pewarna", "Spatula", "Alas kue"],
    ingredientGroups: [
      {
        group: "Bahan & Perlengkapan",
        items: [
          { name: "Butter cream siap pakai (lihat Resep #35)", amount: 500, unit: "g" },
          { name: "Spuit bintang", amount: 1, unit: "buah" },
          { name: "Spuit bunga / kelopak", amount: 1, unit: "buah" },
          { name: "Pewarna makanan merah, hijau, kuning", amount: null, unit: "secukupnya" },
          { name: "Alas kue (cake board ± 16 cm)", amount: 1, unit: "buah" }
        ]
      }
    ],
    steps: [
      "Bagi butter cream ke beberapa wadah dan beri pewarna makanan (merah/ungu, hijau, kuning) secukupnya, aduk hingga warna halus merata. Gunting ujung piping bag dan pasangkan spuit bintang serta spuit bunga.",
      "Masukkan butter cream ke dalam piping bag (atau lapisi dengan piping bag luar yang sudah dipasangi spuit), tekan perlahan agar bebas rongga udara.",
      "Buat berbagai bentuk hiasan dekorasi dasar secara konsisten: kerang (shell border), roset, bintang, sulur, daun, dan kelopak bunga mawar di atas kue."
    ],
    checkpoints: [
      { aspect: "Rasa", indicator: "Butter cream manis, gurih, dan lembut di mulut" },
      { aspect: "Tekstur", indicator: "Lembut, creamy, namun kokoh menahan bentuk kelopak" },
      { aspect: "Tampilan", indicator: "Kombinasi warna cerah harmonis dan bentuk spuit rapi seragam" },
      { aspect: "Aroma", indicator: "Harum butter cream vanilla segar" }
    ]
  },
  {
    id: 32,
    slug: "ornamen-coklat",
    title: "Ornamen Coklat",
    aliases: ["Ornamanen Coklat", "Chocolate Garnish"],
    category: "Torte & Decor",
    subtitle: "Pembuatan garnish cokelat cetak dan filigri (kipas, daun, hati, spiral) untuk hiasan torte profesional.",
    pdfPage: 35,
    yieldCount: 1,
    yieldUnit: "set hiasan",
    yieldNote: "untuk cake ± 16 cm",
    prepInfo: "Teknik Au Bain Marie & Piping",
    tools: ["Panci au bain marie", "Mangkuk tahan panas", "Spatula", "Piping bag", "Gunting", "Kertas roti / Mika", "Alas kue"],
    ingredientGroups: [
      {
        group: "Bahan Ornamen Cokelat",
        items: [
          { name: "Coklat batang (dark compound)", amount: 200, unit: "g" },
          { name: "Coklat putih batang (white compound)", amount: 50, unit: "g" },
          { name: "Pewarna khusus cokelat (merah, hijau, kuning)", amount: null, unit: "secukupnya" },
          { name: "Alas kue / plastik mika", amount: 1, unit: "buah" }
        ]
      }
    ],
    steps: [
      "Potong kecil-kecil coklat batang dan coklat putih di wadah terpisah, lalu lelehkan secara au bain marie (pastikan tidak ada tetesan/uap air masuk) sampai benar-benar meleleh merata dan mengkilap. Beri pewarna oil-based pada coklat putih bila diinginkan.",
      "Masukkan masing-masing cokelat leleh ke dalam piping bag, ikat ujung atasnya, lalu gunting sedikit ujung lancipnya.",
      "Semprotkan berbagai bentuk hiasan di atas plastik mika atau baking paper (seperti mawar, kisi-kisi garis, daun, hati, spiral, dan keping ornamen), biarkan mengeras sempurna sebelum dilepas untuk menghias torte."
    ],
    checkpoints: [
      { aspect: "Rasa", indicator: "Rasa cokelat manis pas dan tidak pahit karena overheat" },
      { aspect: "Tekstur", indicator: "Hiasan padat, kokoh (tidak mudah meleleh di tangan), dan rapi" },
      { aspect: "Tampilan", indicator: "Permukaan mengkilap, warna menarik, dan bentuk beragam artistik" },
      { aspect: "Aroma", indicator: "Aroma cokelat yang khas" }
    ]
  },
  {
    id: 33,
    slug: "cake-ulang-tahun",
    title: "Cake Ulang Tahun",
    aliases: ["Birthday Cake", "Tart Ulang Tahun"],
    category: "Torte & Decor",
    subtitle: "Perakitan dan dekorasi kue ulang tahun berlapis sponge cokelat, selai buah, dan butter cream.",
    pdfPage: 36,
    yieldCount: 1,
    yieldUnit: "buah",
    yieldNote: "diameter ± 16 cm",
    prepInfo: "Layering • Chill 10 mnt • Dekorasi",
    tools: ["Pisau roti bergerigi", "Spatula palet", "Meja putar", "Piping bag & spuit", "Kuas syrup", "Chiller"],
    ingredientGroups: [
      {
        group: "Bahan Cake Ulang Tahun",
        items: [
          { name: "Sponge coklat ± 16 cm (lihat Resep #21)", amount: 1, unit: "buah" },
          { name: "Butter cream (lihat Resep #35)", amount: 250, unit: "g" },
          { name: "Selai blueberry / strawberry", amount: 30, unit: "g" },
          { name: "Simple syrup (pelembap sponge)", amount: null, unit: "secukupnya" },
          { name: "Pernak-pernik hiasan, buah & lilin", amount: null, unit: "secukupnya" },
          { name: "Pewarna makanan merah, kuning, biru, hijau", amount: null, unit: "secukupnya" }
        ]
      }
    ],
    steps: [
      "Rapikan/buang lapisan tipis bagian atas sponge coklat dengan pisau bergerigi dan belah menjadi 2 lapisan horizontal yang rata.",
      "Olesi permukaan sponge lapisan pertama dengan simple syrup secara merata agar kue tetap moist.",
      "Oleskan selai blueberry atau strawberry di atas lapisan pertama sampai rata.",
      "Tumpukkan lapisan sponge kedua tepat di atasnya.",
      "Olesi permukaan atasnya dengan simple syrup, lalu tutup (cover) seluruh permukaan atas dan dinding samping sponge menggunakan butter cream sampai halus dan rata. Simpan di chiller selama 10 menit.",
      "Hias kue dengan spuit butter cream warna-warni, buah segar, pernak-pernik, dan ucapan Happy Birthday."
    ],
    checkpoints: [
      { aspect: "Rasa", indicator: "Manis krim, sponge cokelat, dan selai buah terasa seimbang" },
      { aspect: "Tekstur", indicator: "Sponge lembut dan moist" },
      { aspect: "Tampilan", indicator: "Polesan dasar rata dan hiasan ulang tahun rapi menarik" },
      { aspect: "Aroma", indicator: "Harum cokelat dan butter cream yang khas" }
    ]
  },
  {
    id: 34,
    slug: "cake-pernikahan",
    title: "Cake Pernikahan",
    aliases: ["Wedding Cake", "Kue Pengantin"],
    category: "Torte & Decor",
    subtitle: "Kreasi dekorasi kue pernikahan elegan dengan polesan butter cream halus dan rangkaian bunga.",
    pdfPage: 37,
    yieldCount: 1,
    yieldUnit: "set cake",
    yieldNote: "1 atau 2 tingkat (± 16 cm)",
    prepInfo: "Tiering • Chill 10 mnt • Floral Piping",
    tools: ["Pisau roti", "Spatula palet", "Scraper perata", "Meja putar", "Piping bag & spuit bunga", "Kuas", "Chiller"],
    ingredientGroups: [
      {
        group: "Bahan Cake Pernikahan",
        items: [
          { name: "Sponge coklat ± 16 cm (1–2 buah)", amount: 2, unit: "buah" },
          { name: "Butter cream putih & warna pastel", amount: 400, unit: "g" },
          { name: "Selai blueberry / strawberry", amount: 50, unit: "g" },
          { name: "Simple syrup", amount: null, unit: "secukupnya" },
          { name: "Pernak-pernik hiasan & topper pengantin", amount: null, unit: "secukupnya" },
          { name: "Pewarna makanan merah, kuning, biru, hijau", amount: null, unit: "secukupnya" }
        ]
      }
    ],
    steps: [
      "Rapikan permukaan atas sponge coklat hingga rata dan belah masing-masing menjadi lapisan horizontal yang presisi.",
      "Lembapkan permukaan sponge dengan simple syrup sampai rata.",
      "Oleskan selai blueberry atau strawberry di atas lapisan pertama sampai rata.",
      "Tumpukkan lapisan sponge kedua secara simetris di atasnya.",
      "Olesi kembali dengan simple syrup, kemudian poles seluruh permukaan dan pinggiran sponge dengan butter cream putih sampai mulus dan tegak lurus. Simpan di chiller selama 10 menit.",
      "Susun tingkat kue (bila 2 tier) lalu hias anggun dengan rangkaian mawar butter cream, daun, mutiara border, dan figur pengantin."
    ],
    checkpoints: [
      { aspect: "Rasa", indicator: "Manis, cokelat, dan isian selai terasa seimbang" },
      { aspect: "Tekstur", indicator: "Lembut dan moist" },
      { aspect: "Tampilan", indicator: "Struktur tegak simetris, polesan putih bersih, hiasan bunga elegan" },
      { aspect: "Aroma", indicator: "Harum cokelat dan vanilla yang khas" }
    ]
  },
  {
    id: 35,
    slug: "butter-cream",
    title: "Butter Cream",
    aliases: ["Vanilla Buttercream", "Krim Menghias Kue"],
    category: "Torte & Decor",
    subtitle: "Krim dekorasi putih bersih yang sangat halus, lembut tidak mengendal, dan tampak mengkilap.",
    pdfPage: 38,
    yieldCount: 1,
    yieldUnit: "resep krim",
    yieldNote: "± 630 g",
    prepInfo: "Ayak 3x • Kocok Mixer",
    tools: ["Mixer", "Baskom", "Ayakan halus", "Spatula"],
    ingredientGroups: [
      {
        group: "Bahan Butter Cream",
        items: [
          { name: "Merry Whip", amount: 200, unit: "g" },
          { name: "Mentega putih (shortening putih)", amount: 200, unit: "g" },
          { name: "Susu kental manis (SKM)", amount: 0.5, unit: "kaleng", altAmount: 185, altUnit: "g" },
          { name: "Gula halus", amount: 50, unit: "g" },
          { name: "Esens vanilla", amount: null, unit: "secukupnya" }
        ]
      }
    ],
    steps: [
      "Ayak terlebih dahulu gula halus sebanyak 3 kali agar benar-benar halus tanpa butiran kasar.",
      "Kocok Merry Whip, mentega putih, dan susu kental manis menggunakan mixer dengan kecepatan rendah terlebih dahulu hingga menyatu.",
      "Masukkan esens vanilla dan tambahkan gula halus sedikit demi sedikit sambil terus dikocok.",
      "Naikkan kecepatan ke sedang dan kocok hingga adonan berubah menjadi ringan, lembut tidak menempel di langit-langit mulut, dan mengkilap; matikan mixer."
    ],
    checkpoints: [
      { aspect: "Tekstur", indicator: "Lembut, ringan di mulut, dan mengkilap" },
      { aspect: "Warna", indicator: "Putih bersih merata" },
      { aspect: "Tampilan", indicator: "Halus mulus bebas pori udara besar dan kokoh dispuit" }
    ]
  },
  {
    id: 36,
    slug: "mazashino-cake",
    title: "Mazashino Cake",
    aliases: ["Mandarin Kiwi Fruit Cake", "Maraschino / Mazashino Torte"],
    category: "Torte & Decor",
    subtitle: "Torte sponge rasa buah segar dua warna dengan dekorasi butter cream, irisan kiwi, dan jeruk mandarin.",
    pdfPage: 39,
    yieldCount: 1,
    yieldUnit: "buah torte",
    yieldNote: "2 lapis warna",
    prepInfo: "Oven 175–180°C (25–30 mnt) • Dekorasi Buah",
    tools: ["Mixer", "Baskom", "Spatula", "2 Loyang bulat/persegi", "Oven", "Kertas roti", "Spatula kue", "Piping bag & spuit bintang"],
    ingredientGroups: [
      {
        group: "A. Bahan Sponge",
        items: [
          { name: "Kuning telur", amount: 15, unit: "butir" },
          { name: "Putih telur", amount: 6, unit: "butir" },
          { name: "Gula halus", amount: 150, unit: "g" },
          { name: "Fruit powder (bubuk perisa jeruk/buah)", amount: 25, unit: "g" },
          { name: "Mentega cair", amount: 150, unit: "g" },
          { name: "Tepung terigu", amount: 100, unit: "g" },
          { name: "Susu bubuk", amount: 20, unit: "g" },
          { name: "Emulsifier SP", amount: 0.5, unit: "sdm" },
          { name: "Vanili", amount: 0.5, unit: "sdm" },
          { name: "Pewarna makanan oranye", amount: null, unit: "secukupnya" }
        ]
      },
      {
        group: "B. Bahan Hiasan & Pelapis",
        items: [
          { name: "Jeruk mandarin kaleng (tiriskan)", amount: 6, unit: "iris" },
          { name: "Buah kiwi segar (iris)", amount: 6, unit: "iris" },
          { name: "Butter cream (lihat Resep #35)", amount: 250, unit: "g" },
          { name: "Simple syrup & selai lapisan tengah", amount: null, unit: "secukupnya" },
          { name: "Jelly glaze bening (olesan buah)", amount: null, unit: "secukupnya" }
        ]
      }
    ],
    steps: [
      "[Sponge] Kocok kuning telur, putih telur, gula halus, SP, dan vanili dengan mixer sampai setengah mengental.",
      "[Sponge] Masukkan tepung terigu, susu bubuk, dan fruit powder (semua bahan kering kecuali mentega cair), kocok kembali sampai mengembang kental dan naik.",
      "[Sponge] Masukkan mentega cair hangat kuku, aduk balik perlahan hingga menyatu sempurna.",
      "[Sponge] Bagi adonan menjadi 2 bagian: satu bagian beri pewarna oranye dan satu bagian tetap kuning; tuang ke dalam 2 loyang beralas kertas roti.",
      "[Sponge] Panggang dalam oven suhu 175–180°C selama 25–30 menit hingga matang, lalu angkat dan dinginkan.",
      "[Menghias] Buang lapisan kulit tipis atas sponge dengan rapi, olesi permukaan lapisan pertama dengan simple syrup lalu beri lapisan selai sampai rata.",
      "[Menghias] Tumpukkan sponge lapisan kedua di atasnya.",
      "[Menghias] Olesi permukaannya dengan simple syrup, lalu poles seluruh permukaan atas dan pinggiran sponge dengan butter cream hingga mulus. Simpan di chiller selama 10 menit.",
      "[Menghias] Semprotkan border hiasan di sekeliling tepi kue menggunakan spuit bintang dengan rapi.",
      "[Menghias] Susun irisan buah kiwi dan jeruk mandarin di bagian tengah atas cake, lalu olesi buah dengan jelly glaze agar mengkilap segar."
    ],
    checkpoints: [
      { aspect: "Tekstur", indicator: "Sponge lembut kaya kuning telur dan tidak bantat" },
      { aspect: "Bentuk", indicator: "Simetris, rapi, dan menarik" },
      { aspect: "Warna", indicator: "Warna sponge serta buah tampak cerah dan merata" },
      { aspect: "Rasa", indicator: "Manis lembut dan segar buah alami" },
      { aspect: "Kebersihan", indicator: "Alat dan area kerja bersih" }
    ]
  },
  {
    id: 37,
    slug: "mocca-cheese-nut-cake",
    title: "Mocca Cheese Nut Cake",
    aliases: ["Mocca Chase Nut Cake", "Mocca Cashew Nut Torte", "Nougat / Mete Mocca Cake"],
    category: "Torte & Decor",
    subtitle: "Torte sponge mocca berbalut mocha butter cream gurih, taburan kacang mete panggang cincang, dan cokelat bulat.",
    pdfPage: 40,
    yieldCount: 1,
    yieldUnit: "buah torte",
    yieldNote: "diameter 24 cm",
    prepInfo: "2 Loyang 24 cm • Dekorasi Kacang Mete",
    tools: ["Mixer", "Baskom", "Spatula", "2 Loyang bulat 24 cm", "Kertas roti", "Oven", "Spatula kue", "Piping bag & spuit bintang"],
    ingredientGroups: [
      {
        group: "A. Bahan Sponge",
        items: [
          { name: "Kuning telur", amount: 4, unit: "butir" },
          { name: "Telur utuh", amount: 8, unit: "butir" },
          { name: "Gula pasir", amount: 200, unit: "g" },
          { name: "Emulsifier TBM", amount: 12, unit: "g" },
          { name: "Tepung terigu", amount: 180, unit: "g" },
          { name: "Susu bubuk", amount: 20, unit: "g" },
          { name: "Mentega cair", amount: 190, unit: "g" },
          { name: "Mocca pasta", amount: 0.5, unit: "sdm" }
        ]
      },
      {
        group: "B. Bahan Hiasan & Pelapis",
        items: [
          { name: "Kacang mete panggang cincang", amount: 100, unit: "g" },
          { name: "Mocha butter cream (lihat Resep #38)", amount: 150, unit: "g" },
          { name: "Coklat bulat (garnish atas)", amount: 10, unit: "buah" },
          { name: "Simple syrup & selai strawberry lapisan tengah", amount: null, unit: "secukupnya" }
        ]
      }
    ],
    steps: [
      "Kocok telur utuh, kuning telur, gula pasir, dan TBM selama ±5 menit hingga mengembang kental. Masukkan tepung terigu yang telah dicampur dan diayak bersama susu bubuk.",
      "Kocok sebentar dengan kecepatan lambat ke sedang, lalu tuangkan mocca pasta dan mentega cair sambil diaduk balik perlahan hingga homogen.",
      "Bagi adonan menjadi 2 loyang bulat berdiameter 24 cm beralas kertas roti, panggang suhu 180°C selama ±25 menit hingga matang, lalu dinginkan.",
      "Buang lapisan kulit atas sponge dengan rapi, olesi lapisan pertama dengan simple syrup lalu beri selai tipis/mocha butter cream sampai rata.",
      "Tumpukkan sponge kedua di atasnya dan lembapkan kembali dengan simple syrup.",
      "Poles seluruh permukaan atas dan dinding samping sponge dengan mocha butter cream sampai rata.",
      "Taburi dan tempelkan kacang mete cincang pada seluruh dinding samping serta keliling tepi atas dan bawah cake.",
      "Buat pola lingkaran kecil di bagian tengah atas, lalu semprotkan roset/border mocha butter cream menggunakan spuit bintang mengikuti pola tersebut.",
      "Taburi sisa kacang mete cincang di area tengah lingkaran hiasan.",
      "Letakkan cokelat bulat di atas setiap roset krim sebagai pemanis akhir."
    ],
    checkpoints: [
      { aspect: "Tekstur", indicator: "Sponge lembut tidak bantat dengan renyahnya kacang mete" },
      { aspect: "Bentuk", indicator: "Bulat rapi dan dekorasi melingkar presisi" },
      { aspect: "Warna", indicator: "Cokelat mocca keemasan merata" },
      { aspect: "Rasa", indicator: "Manis, gurih kacang mete, dan aroma mocca terasa harmonis" },
      { aspect: "Kebersihan", indicator: "Alat dan area kerja bersih" }
    ]
  },
  {
    id: 38,
    slug: "mocha-butter-cream",
    title: "Mocha Butter Cream",
    aliases: ["Krim Mentega Moka", "Mocca Buttercream"],
    category: "Torte & Decor",
    subtitle: "Butter cream lembut mengkilap dengan cita rasa dan aroma kopi-cokelat mocca yang khas.",
    pdfPage: 41,
    yieldCount: 1,
    yieldUnit: "resep krim",
    yieldNote: "± 640 g",
    prepInfo: "Ayak 3x • Kocok Mixer",
    tools: ["Mixer", "Baskom", "Ayakan", "Spatula"],
    ingredientGroups: [
      {
        group: "Bahan Mocha Butter Cream",
        items: [
          { name: "Merry Whip", amount: 200, unit: "g" },
          { name: "Mentega putih", amount: 200, unit: "g" },
          { name: "Susu kental manis (SKM)", amount: 0.5, unit: "kaleng", altAmount: 185, altUnit: "g" },
          { name: "Gula halus", amount: 50, unit: "g" },
          { name: "Esens vanilla", amount: null, unit: "secukupnya" },
          { name: "Pasta mocca", amount: null, unit: "secukupnya" }
        ]
      }
    ],
    steps: [
      "Ayak terlebih dahulu gula halus sebanyak 3 kali agar benar-benar halus.",
      "Kocok Merry Whip, mentega putih, dan susu kental manis menggunakan mixer dengan kecepatan rendah hingga menyatu.",
      "Masukkan esens vanilla, pasta mocca, dan gula halus sedikit demi sedikit sambil terus dimixer.",
      "Jika krim sudah berubah menjadi mengembang lembut, berwarna mocca merata, dan mengkilap, matikan mixer dan krim siap digunakan."
    ],
    checkpoints: [
      { aspect: "Tekstur", indicator: "Lembut, ringan, dan mengkilap" },
      { aspect: "Warna", indicator: "Cokelat mocha merata" },
      { aspect: "Tampilan", indicator: "Halus mulus dan tidak bergerindil" }
    ]
  },
  {
    id: 39,
    slug: "black-forest-torte",
    title: "Black Forest (Torte)",
    aliases: ["Black Forest Cake", "Schwarzwälder Kirschtorte"],
    category: "Torte & Decor",
    subtitle: "Torte cokelat tiga lapis klasik dengan isian dark sweet cherry, balutan krim putih, serutan cokelat, dan cherry merah.",
    pdfPage: 42,
    yieldCount: 1,
    yieldUnit: "buah torte",
    yieldNote: "diameter 20 cm (3 lapis)",
    prepInfo: "3 Loyang 20 cm • Oven 25 mnt • Chill 10 mnt",
    tools: ["Mixer", "Baskom", "3 Loyang bulat 20 cm", "Kertas roti", "Oven", "Pisau roti", "Spatula palet", "Meja putar", "Chiller"],
    ingredientGroups: [
      {
        group: "Bahan Sponge Cokelat",
        items: [
          { name: "Kuning telur", amount: 5, unit: "butir" },
          { name: "Telur utuh", amount: 8, unit: "butir" },
          { name: "Gula pasir", amount: 230, unit: "g" },
          { name: "Emulsifier TBM", amount: 15, unit: "g" },
          { name: "Tepung terigu", amount: 180, unit: "g" },
          { name: "Susu bubuk", amount: 20, unit: "g" },
          { name: "Coklat bubuk", amount: 25, unit: "g" },
          { name: "Coklat pasta", amount: 2, unit: "sdm" },
          { name: "Mentega cair", amount: 180, unit: "g" }
        ]
      },
      {
        group: "Lapisan & Hiasan",
        items: [
          { name: "Dark sweet cherry filling (lihat Resep #40)", amount: 200, unit: "g" },
          { name: "Buah cherry merah bertangkai", amount: 10, unit: "buah" },
          { name: "Butter cream / whipped cream", amount: 200, unit: "g" },
          { name: "Coklat batang (serut kasar)", amount: 200, unit: "g" },
          { name: "Simple syrup / air sari cherry", amount: null, unit: "secukupnya" }
        ]
      }
    ],
    steps: [
      "Kocok telur utuh, kuning telur, gula pasir, dan TBM selama ±5 menit hingga mengembang kental. Masukkan tepung terigu yang telah dicampur dan diayak bersama susu bubuk serta coklat bubuk.",
      "Kocok dengan kecepatan lambat terlebih dahulu, lalu kecepatan sedang sebentar hingga rata.",
      "Masukkan coklat pasta dan mentega cair bertahap, aduk balik dengan spatula sampai homogen.",
      "Bagi adonan menjadi 3 loyang bulat diameter 20 cm beralas kertas roti, panggang selama ±25 menit suhu 180°C hingga matang, lalu dinginkan.",
      "Rapikan lapisan kulit atas sponge dengan pisau roti.",
      "Lembapkan permukaan sponge lapisan pertama dengan simple syrup sampai rata.",
      "Olesi krim tipis dan ratakan dark sweet cherry filling di atasnya.",
      "Tumpukkan sponge kedua, ulangi pemberian simple syrup serta dark cherry filling, lalu tutup dengan sponge ketiga.",
      "Lembapkan permukaan teratas dengan simple syrup, poles seluruh permukaan dan dinding samping sponge dengan butter cream sampai rata. Simpan di chiller selama 10 menit.",
      "Keluarkan dari chiller, selimuti dinding dan permukaan kue dengan serutan coklat batang, lalu hias atasnya dengan 10 roset krim dan buah cherry merah."
    ],
    checkpoints: [
      { aspect: "Tekstur", indicator: "Sponge cokelat lembut dan moist berpadu krim lembut" },
      { aspect: "Lapisan Torte", indicator: "Tiga lapisan sponge sejajar rapi dengan distribusi cherry merata" },
      { aspect: "Rasa", indicator: "Harmoni pahit-manis cokelat, krim, dan segar asam dark cherry" },
      { aspect: "Tampilan", indicator: "Serutan cokelat rapi menutup kue dengan mahkota 10 cherry merah" }
    ]
  },
  {
    id: 40,
    slug: "dark-cherry-filling",
    title: "Dark Cherry Filling",
    aliases: ["Selai Isian Black Forest", "Saus Dark Cherry"],
    category: "Torte & Decor",
    subtitle: "Isian buah dark sweet cherry bertekstur kental mengkilap dengan cita rasa asam-manis segar.",
    pdfPage: 43,
    yieldCount: 1,
    yieldUnit: "porsi filling",
    yieldNote: "± 220 g",
    prepInfo: "Masak mengental • 10 mnt",
    tools: ["Mixing bowl", "Whisk / Spatula", "Saucepan", "Kompor"],
    ingredientGroups: [
      {
        group: "Bahan Dark Cherry Filling",
        items: [
          { name: "Buah dark sweet cherry (belah dua)", amount: 100, unit: "g" },
          { name: "Air / sari buah cherry kaleng", amount: 100, unit: "ml" },
          { name: "Tepung maizena", amount: 1, unit: "sdm" },
          { name: "Gula pasir", amount: 25, unit: "g" }
        ]
      }
    ],
    steps: [
      "Masukkan air/sari cherry, maizena, gula pasir, dan buah dark sweet cherry ke dalam mixing bowl; aduk rata terlebih dahulu hingga maizena larut tanpa gumpalan.",
      "Tuang ke dalam saucepan dan masak di atas api kecil-sedang sambil terus diaduk sampai mendidih, bening mengkilap, dan mengental. Dinginkan sebelum dipakai."
    ],
    checkpoints: [
      { aspect: "Tekstur", indicator: "Saus kental mengkilap (glossy), licin, dan tidak menggumpal" },
      { aspect: "Buah Cherry", indicator: "Potongan cherry tetap utuh empuk dan tersebar merata" },
      { aspect: "Rasa & Warna", indicator: "Merah gelap keunguan alami dengan rasa asam-manis segar" }
    ]
  },
  {
    id: 41,
    slug: "sacher-cake-torte",
    title: "Sacher Cake (Torte)",
    aliases: ["Sachertorte", "Viennese Chocolate Apricot Torte"],
    category: "Torte & Decor",
    subtitle: "Torte cokelat klasik elegan khas Wina dengan olesan selai aprikot asam-manis dan glasir cokelat ganache mengkilap.",
    pdfPage: 44,
    yieldCount: 1,
    yieldUnit: "buah torte",
    yieldNote: "diameter 22 cm",
    prepInfo: "Oven 180°C (±40 mnt) • Glasir Ganache",
    tools: ["Mixer", "Mangkuk", "Spatula", "Whisk", "Ayakan", "Cetakan kue bulat 22 cm", "Oven", "Rak pendingin", "Kuas pastry"],
    ingredientGroups: [
      {
        group: "A. Bahan Sponge Sacher",
        items: [
          { name: "Margarin / butter", amount: 175, unit: "g" },
          { name: "Gula halus", amount: 150, unit: "g" },
          { name: "Kuning telur", amount: 7, unit: "butir" },
          { name: "Putih telur", amount: 7, unit: "butir" },
          { name: "Dark cokelat (lelehkan)", amount: 175, unit: "g" },
          { name: "Tepung terigu", amount: 175, unit: "g" },
          { name: "Cokelat bubuk", amount: 30, unit: "g" },
          { name: "Gula pasir (untuk mengocok putih telur)", amount: 10, unit: "g" }
        ]
      },
      {
        group: "B. Filling",
        items: [
          { name: "Selai aprikot", amount: 75, unit: "g" },
          { name: "Simple syrup", amount: null, unit: "secukupnya" }
        ]
      },
      {
        group: "C. Bahan Olesan, Penutup & Hiasan",
        items: [
          { name: "Cokelat butter cream", amount: 200, unit: "g" },
          { name: "Cokelat ganache (lihat Resep #42)", amount: 250, unit: "g" },
          { name: "Ornamen cokelat & tulisan 'Sacher'", amount: null, unit: "secukupnya" }
        ]
      }
    ],
    steps: [
      "[Sponge] Siapkan loyang bulat ukuran 22 cm, olesi mentega, alasi kertas roti, dan taburi tipis tepung.",
      "[Sponge] Kocok putih telur bersama 10 g gula pasir sampai kaku (meringue), sisihkan.",
      "[Sponge] Kocok margarin/butter dan gula halus hingga pucat lembut, lalu masukkan kuning telur sedikit demi sedikit sambil terus dikocok rata.",
      "[Sponge] Masukkan dark cokelat leleh (suhu ruang) serta ayakan tepung terigu dan cokelat bubuk secara bergantian, aduk dengan kecepatan rendah.",
      "[Sponge] Campurkan meringue putih telur secara bertahap dengan spatula perlahan sampai rata.",
      "[Sponge] Tuang ke cetakan, panggang suhu 180°C sekitar 40 menit hingga matang, lalu keluarkan dan dinginkan di rak pendingin.",
      "[Menghias] Rapikan bagian atas sponge dan bagi menjadi 3 lapisan horizontal.",
      "[Menghias] Olesi lapisan pertama dengan simple syrup lalu lapisi dengan selai aprikot.",
      "[Menghias] Tumpuk sponge kedua, olesi kembali dengan simple syrup dan selai aprikot, kemudian tumpuk sponge ketiga.",
      "[Menghias] Olesi simple syrup, lalu lapisi tipis dan mulus seluruh permukaan serta sisi kue dengan cokelat butter cream; dinginkan di chiller 10 menit.",
      "[Menghias] Siram cokelat ganache hangat hingga menutup seluruh permukaan dan dinding samping secara licin mengkilap, dinginkan kembali 10 menit.",
      "[Menghias] Hias dengan ornamen cokelat dan tulis 'Sacher' secara klasik di atas kue."
    ],
    checkpoints: [
      { aspect: "Tekstur", indicator: "Sponge cokelat padat lembut dan matang merata" },
      { aspect: "Warna", indicator: "Cokelat pekat mengkilap" },
      { aspect: "Aroma", indicator: "Harum khas dark cokelat" },
      { aspect: "Rasa", indicator: "Kaya rasa cokelat dan selai aprikot asam-manis seimbang" },
      { aspect: "Tampilan", indicator: "Lapisan rapi, siraman ganache mulus mengkilap, tulisan elegan" }
    ]
  },
  {
    id: 42,
    slug: "chocolate-ganache",
    title: "Chocolate Ganache",
    aliases: ["Coklat Ganache", "Chocolate Glaze"],
    category: "Torte & Decor",
    subtitle: "Saus glasir dan pelapis cokelat yang lembut, kental pas, dan berkilau mewah.",
    pdfPage: 45,
    yieldCount: 1,
    yieldUnit: "resep ganache",
    yieldNote: "± 250 g",
    prepInfo: "Teknik Au Bain Marie • 10 mnt",
    tools: ["Pisau & Talenan", "Panci kecil", "Mangkuk tahan panas (au bain marie)", "Whisk / Spatula"],
    ingredientGroups: [
      {
        group: "Bahan Chocolate Ganache",
        items: [
          { name: "Coklat batang (Dark Compound Colatta)", amount: 200, unit: "g" },
          { name: "Susu UHT", amount: 58, unit: "ml" }
        ]
      }
    ],
    steps: [
      "Potong atau cincang kecil-kecil coklat batang agar mudah meleleh merata.",
      "Panaskan susu UHT di panci hingga suam-suam kuku / hangat panas (jangan sampai mendidih kuat).",
      "Masukkan potongan cokelat ke dalam mangkuk tim (au bain marie), lalu tuangkan susu UHT yang sudah dipanaskan.",
      "Aduk perlahan dari bagian tengah menggunakan whisk/spatula hingga seluruh cokelat meleleh menyatu, mengkilap, dan mengental halus."
    ],
    checkpoints: [
      { aspect: "Warna", indicator: "Warna cokelat pekat dan mengkilap (glossy)" },
      { aspect: "Tekstur", indicator: "Tekstur lembut, halus tanpa butiran, dan kental merata" },
      { aspect: "Rasa", indicator: "Rasa cokelat kaya, pas, dan tidak pahit/gosong" }
    ]
  },
  {
    id: 43,
    slug: "cake-chocolate-torte",
    title: "Cake Chocolate Torte",
    aliases: ["Chocolate Drip Torte", "Torte Cokelat Ganache"],
    category: "Torte & Decor",
    subtitle: "Torte sponge cokelat lembut berlapis butter cream, siraman ganache mengkilap, ornamen cokelat, dan stroberi.",
    pdfPage: 46,
    yieldCount: 1,
    yieldUnit: "buah",
    yieldNote: "diameter ± 16 cm",
    prepInfo: "Chill 2x 10 mnt • Siram Ganache",
    tools: ["Pisau roti", "Spatula palet", "Meja putar", "Chiller", "Piping bag & spuit"],
    ingredientGroups: [
      {
        group: "Bahan Cake Chocolate Torte",
        items: [
          { name: "Sponge coklat ± 16 cm (lihat Resep #21)", amount: 1, unit: "buah" },
          { name: "Butter cream (lihat Resep #35)", amount: 250, unit: "g" },
          { name: "Coklat ganache (lihat Resep #42)", amount: 250, unit: "g" },
          { name: "Selai blueberry / strawberry", amount: 30, unit: "g" },
          { name: "Simple syrup", amount: null, unit: "secukupnya" },
          { name: "Ornamen coklat (lihat Resep #32)", amount: null, unit: "secukupnya" },
          { name: "Pernak-pernik hiasan & strawberry segar (opsional)", amount: null, unit: "secukupnya" }
        ]
      }
    ],
    steps: [
      "Buang lapisan kulit tipis atas sponge coklat dengan rapi dan belah menjadi 2 lapisan horizontal.",
      "Olesi permukaan lapisan pertama dengan simple syrup sampai rata.",
      "Olesi permukaan lapisan pertama dengan selai blueberry atau strawberry sampai rata.",
      "Tumpukkan sponge lapisan kedua tepat di atasnya.",
      "Lembapkan permukaannya dengan simple syrup, lalu olesi seluruh bagian permukaan atas dan dinding samping sponge dengan butter cream sampai mulus. Simpan di chiller selama 10 menit.",
      "Siram permukaan kue dengan coklat ganache sambil digoyang perlahan sampai rata menutup permukaan dan membentuk lelehan cantik di tepian. Simpan kembali di chiller selama 10 menit.",
      "Hias bagian atas torte dengan spuit krim, ornamen coklat, pernak-pernik, dan buah strawberry segar."
    ],
    checkpoints: [
      { aspect: "Rasa", indicator: "Manis ganache, sponge cokelat, dan selai buah terasa seimbang" },
      { aspect: "Tekstur", indicator: "Sponge lembut dan moist dengan lapisan ganache lumer" },
      { aspect: "Tampilan", indicator: "Siraman ganache rapi mengkilap dan tata ornamen menarik" },
      { aspect: "Aroma", indicator: "Harum cokelat yang khas" }
    ]
  },
  {
    id: 44,
    slug: "creme-brulee",
    title: "Creme Brulee",
    aliases: ["Crème Brûlée", " Baked Caramel Custard"],
    category: "Dessert",
    subtitle: "Hidangan penutup klasik Prancis berupa custard krim vanilla lembut dengan atap gula karamel renyah.",
    pdfPage: 47,
    yieldCount: 4,
    yieldUnit: "cup",
    yieldNote: "cetakan ramekin / aluminium cup",
    prepInfo: "Au Bain Marie 150°C (40–50 mnt) • Torch Karamel",
    tools: ["Saucepan", "Mixing bowl", "Whisk", "Spatula", "Saringan halus", "Loyang", "Aluminium cup / Ramekin", "Oven", "Kulkas", "Kitchen torch"],
    ingredientGroups: [
      {
        group: "Bahan Custard",
        items: [
          { name: "Whipping cream cair", amount: 130, unit: "g" },
          { name: "Susu UHT", amount: 130, unit: "g" },
          { name: "Gula pasir", amount: 40, unit: "g" },
          { name: "Kuning telur", amount: 42, unit: "g", altAmount: 2.5, altUnit: "butir" },
          { name: "Corn starch / Pati jagung (Maizena)", amount: 4, unit: "g" },
          { name: "Vanilla extract", amount: 0.5, unit: "sdt" },
          { name: "Garam", amount: 1, unit: "cubit" }
        ]
      },
      {
        group: "Topping",
        items: [
          { name: "Gula pasir (untuk karamel torch)", amount: null, unit: "secukupnya" },
          { name: "Buah stroberi segar", amount: null, unit: "secukupnya" }
        ]
      }
    ],
    steps: [
      "Tuangkan whipping cream cair, susu UHT, ½ bagian gula pasir, dan vanilla extract ke dalam saucepan; panaskan sambil diaduk hingga gula larut namun jangan sampai mendidih, lalu angkat.",
      "Dalam mixing bowl, campurkan kuning telur, sisa gula pasir, maizena, dan sejumput garam; aduk dengan whisk sampai tercampur rata tanpa berbusa.",
      "Tuangkan campuran krim-susu hangat ke dalam adonan kuning telur secara bertahap sedikit demi sedikit sambil terus diaduk rata.",
      "Saring adonan menggunakan saringan halus supaya tidak ada gumpalan.",
      "Sendok dan buang gelembung-gelembung udara kecil yang ada di permukaan adonan.",
      "Tuangkan adonan ke dalam ramekin atau aluminium cup secara perlahan menggunakan bantuan sendok agar bebas gelembung udara.",
      "Susun cetakan di dalam loyang dalam, lalu tuangkan air ke dasar loyang sampai mencapai ½ tinggi cetakan (teknik au bain marie).",
      "Panggang dalam oven suhu 150°C selama 40–50 menit hingga set lembut.",
      "Setelah matang, angkat dan dinginkan di suhu ruang, lalu simpan di dalam kulkas minimal 30 menit supaya custard lebih set.",
      "Keluarkan dari kulkas, taburi gula pasir tipis merata di atasnya (jangan terlalu tebal), lalu bakar dengan kitchen torch sampai gula meleleh menjadi lapisan karamel keemasan.",
      "Beri garnish potongan buah stroberi segar di atasnya, lalu segera sajikan."
    ],
    checkpoints: [
      { aspect: "Tekstur", indicator: "Custard sangat lembut dan creamy tanpa pori lubang, karamel atas renyah" },
      { aspect: "Rasa", indicator: "Manis seimbang dengan aroma vanilla dan karamel tidak gosong pahit" },
      { aspect: "Warna", indicator: "Kuning lembut dengan lapisan karamel keemasan merata" },
      { aspect: "Tampilan", indicator: "Rapi, menarik, dan tidak ada gelembung besar di permukaan" }
    ]
  },
  {
    id: 45,
    slug: "bread-pudding",
    title: "Bread Pudding",
    aliases: ["Puding Roti Panggang", "Baked Cinnamon Bread Pudding"],
    category: "Dessert",
    subtitle: "Dessert hangat potongan roti tawar berendam custard krim-susu lembut dengan kismis, gula palem, dan kayu manis.",
    pdfPage: 48,
    yieldCount: 10,
    yieldUnit: "pcs",
    yieldNote: "aluminium foil cup",
    prepInfo: "Rendam 30 mnt • Au Bain Marie 180°C (45 mnt)",
    tools: ["Pisau", "Talenan", "Bowl", "Whisk", "Spatula", "Gelas ukur", "Aluminium foil cup", "Loyang", "Oven"],
    ingredientGroups: [
      {
        group: "Bahan Bread Pudding",
        items: [
          { name: "Roti tawar (potong dadu)", amount: 4, unit: "lembar" },
          { name: "Kuning telur", amount: 1, unit: "butir" },
          { name: "Telur utuh", amount: 1, unit: "butir" },
          { name: "Gula pasir", amount: 25, unit: "g" },
          { name: "Fresh cream / whipping cream cair", amount: 250, unit: "ml" },
          { name: "Susu cair", amount: 50, unit: "ml" },
          { name: "Vanilla essens", amount: 0.5, unit: "sdt" },
          { name: "Butter (olesan cup)", amount: null, unit: "secukupnya" }
        ]
      },
      {
        group: "Topping",
        items: [
          { name: "Kismis", amount: null, unit: "secukupnya" },
          { name: "Gula palem / brown sugar", amount: null, unit: "secukupnya" },
          { name: "Bubuk kayu manis", amount: null, unit: "secukupnya" }
        ]
      }
    ],
    steps: [
      "Siapkan roti tawar lalu potong-potong berbentuk dadu rapi, sisihkan.",
      "Siapkan aluminium foil cup, olesi bagian dalamnya dengan butter tipis.",
      "Tata potongan roti di dalam aluminium foil cup, lalu taburi kismis secukupnya.",
      "Kocok telur utuh, kuning telur, dan gula pasir dengan whisk hingga gula larut.",
      "Masukkan fresh cream, susu cair, dan vanilla essens; aduk sebentar hingga tercampur rata.",
      "Tuang adonan custard secara perlahan ke atas roti di dalam cup, tekan-tekan lembut agar seluruh roti terendam, lalu diamkan selama 30 menit.",
      "Panaskan oven suhu 180°C dan siapkan loyang berisi air panas.",
      "Taburi permukaan bread pudding dengan gula palem (brown sugar) dan sedikit bubuk kayu manis sebelum dipanggang.",
      "Panggang dengan teknik au bain marie (cup diletakkan di atas loyang berisi air panas) selama kurang lebih 45 menit pada suhu 180°C hingga matang keemasan.",
      "Setelah matang, angkat dan dapat disajikan hangat atau disimpan di kulkas bila ingin tekstur lebih padat dingin."
    ],
    checkpoints: [
      { aspect: "Tekstur", indicator: "Lembut dan creamy meresap sempurna ke dalam roti" },
      { aspect: "Bentuk", indicator: "Rapi di dalam cup dan matang merata" },
      { aspect: "Warna", indicator: "Kuning keemasan menggugah selera" },
      { aspect: "Rasa", indicator: "Manis creamy dengan aroma kayu manis dan gula palem hangat" },
      { aspect: "Kebersihan", indicator: "Alat dan area kerja bersih" }
    ]
  },
  {
    id: 46,
    slug: "bavarois",
    title: "Bavarois",
    aliases: ["Bavarois Strawberry Pudding", "Puding Busa Stroberi Saus Vla"],
    category: "Dessert",
    subtitle: "Puding busa stroberi ringan dan segar yang disajikan dingin bersama siraman saus vanilla lembut.",
    pdfPage: 49,
    yieldCount: 8,
    yieldUnit: "buah",
    yieldNote: "cetakan puding",
    prepInfo: "Masak & Lipat Putih Telur • Dinginkan Kulkas",
    tools: ["Blender", "Saringan", "Panci", "Whisk / Pengaduk", "Mixer", "Spatula", "Gelas ukur", "Cetakan puding", "Kulkas"],
    ingredientGroups: [
      {
        group: "Bahan Bavarois Strawberry",
        items: [
          { name: "Agar-agar powder putih", amount: 3.5, unit: "g" },
          { name: "Susu cair", amount: 375, unit: "ml" },
          { name: "Buah strawberry segar", amount: 50, unit: "g" },
          { name: "Gula pasir", amount: 100, unit: "g" },
          { name: "Garam", amount: 1, unit: "cubit" },
          { name: "Putih telur", amount: 1.5, unit: "butir", altAmount: 50, altUnit: "g" },
          { name: "Pewarna makanan merah muda", amount: null, unit: "secukupnya" }
        ]
      },
      {
        group: "Bahan Saus Vanilla",
        items: [
          { name: "Susu cair", amount: 225, unit: "ml" },
          { name: "Gula pasir", amount: 23, unit: "g" },
          { name: "Tepung maizena", amount: 7.5, unit: "g" },
          { name: "Vanilla essens", amount: 0.5, unit: "sdt" }
        ]
      },
      {
        group: "Topping",
        items: [
          { name: "Potongan strawberry segar", amount: null, unit: "secukupnya" },
          { name: "Daun mint segar", amount: null, unit: "secukupnya" }
        ]
      }
    ],
    steps: [
      "[Bavarois] Blender buah strawberry hingga halus, saring bijinya, lalu sisihkan sari buahnya.",
      "[Bavarois] Campurkan gula pasir, garam, susu cair, dan agar-agar powder di dalam panci; masak sambil terus diaduk hingga mendidih matang.",
      "[Bavarois] Angkat dari api, tambahkan jus strawberry (bila warna kurang cerah tambahkan sedikit pewarna merah muda), aduk rata lalu biarkan uap panas turun hingga hangat.",
      "[Bavarois] Kocok putih telur dengan mixer di wadah bebas minyak hingga kaku (stiff peak), sisihkan.",
      "[Bavarois] Saat adonan puding strawberry hangat (separuh dingin namun belum mengeras), tuangkan sedikit demi sedikit ke dalam kocokan putih telur sambil diaduk rata hingga menjadi busa lembut homogen, lalu tuang ke cetakan.",
      "[Bavarois] Dinginkan dan simpan di dalam kulkas hingga set dan padat.",
      "[Saus Vanilla] Campurkan susu cair, gula pasir, maizena, dan vanilla essens di panci; aduk hingga maizena larut lalu masak dengan api sedang-kecil sambil diaduk hingga mengental halus. Angkat dan dinginkan.",
      "[Penyajian] Tuangkan saus vanilla dingin di atas bavarois strawberry yang sudah set, lalu hias dengan irisan strawberry segar dan daun mint."
    ],
    checkpoints: [
      { aspect: "Tekstur", indicator: "Lembut berbusa halus, ringan, dan tidak terpisah antara agar dan busa" },
      { aspect: "Bentuk", indicator: "Rapi dan set kokoh saat disajikan" },
      { aspect: "Warna", indicator: "Merah muda lembut merata berpadu saus vanilla putih gading" },
      { aspect: "Rasa", indicator: "Manis segar dengan aroma strawberry dan vanilla seimbang" },
      { aspect: "Kebersihan", indicator: "Alat dan area kerja bersih" }
    ]
  },
  {
    id: 47,
    slug: "white-chocolate-mango-panna-cotta",
    title: "White Chocolate & Mango Panna Cotta",
    aliases: ["Panna Cotta Mangga Cokelat Putih", "Italian Mango Panna Cotta"],
    category: "Dessert",
    subtitle: "Dessert Italia lembut silky berbahan krim & cokelat putih dengan lapisan saus mango coulis segar.",
    pdfPage: 50,
    yieldCount: 8,
    yieldUnit: "pcs",
    yieldNote: "cup / gelas saji",
    prepInfo: "Chill ±3 jam • Saus Mango Coulis",
    tools: ["Saucepan", "Spatula", "Whisk", "Gelas ukur", "Blender", "Saringan", "Sendok", "Cetakan panna cotta", "Kulkas"],
    ingredientGroups: [
      {
        group: "Bahan Panna Cotta",
        items: [
          { name: "Susu cair", amount: 250, unit: "g" },
          { name: "Fresh cream / whipping cream cair", amount: 125, unit: "g" },
          { name: "Gula pasir", amount: 1, unit: "sdm", altAmount: 15, altUnit: "g" },
          { name: "Gelatin bubuk", amount: 5, unit: "g" },
          { name: "Air dingin (untuk merendam gelatin)", amount: 25, unit: "g" },
          { name: "White chocolate (cincang halus)", amount: 75, unit: "g" },
          { name: "Garam", amount: 2, unit: "cubit" },
          { name: "Vanilla essens", amount: 0.5, unit: "sdt" }
        ]
      },
      {
        group: "Bahan Mango Coulis & Topping",
        items: [
          { name: "Daging buah mangga matang (haluskan)", amount: 150, unit: "g" },
          { name: "Air", amount: 50, unit: "ml" },
          { name: "Gula pasir", amount: 35, unit: "g" },
          { name: "Air perasan lemon", amount: 1, unit: "sdt" },
          { name: "Mangga potong dadu kecil (topping)", amount: 100, unit: "g" }
        ]
      }
    ],
    steps: [
      "[Panna Cotta] Taburkan dan rendam gelatin dengan 25 g air dingin selama sekitar 10 menit hingga mengembang (blooming).",
      "[Panna Cotta] Campurkan susu cair, fresh cream, gula pasir, garam, dan vanilla essens di dalam saucepan; masak dengan api sedang hingga hangat hampir mendidih di tepian, lalu matikan api.",
      "[Panna Cotta] Masukkan gelatin yang telah mengembang serta cincangan white chocolate, aduk terus hingga keduanya larut sempurna; biarkan hingga hangat.",
      "[Panna Cotta] Tuang perlahan ke dalam cetakan/cup menggunakan bantuan sendok agar tidak berbuih, lalu dinginkan di dalam kulkas sekitar 3 jam hingga set.",
      "[Mango Coulis] Blender 150 g mangga hingga halus, lalu masak bersama air, gula pasir, dan air lemon di atas api kecil sambil diaduk sampai gula larut dan sedikit mengental; dinginkan.",
      "[Penyajian] Setelah saus mango coulis dingin, campur sebagian atau tuangkan langsung di atas panna cotta putih yang sudah set, beri topping potongan mangga dadu segar, dan sajikan dingin."
    ],
    checkpoints: [
      { aspect: "Tekstur", indicator: "Lembut lumer (silky) dan set pas, tidak terlalu kenyal keras" },
      { aspect: "Bentuk", indicator: "Batas lapisan putih panna cotta dan kuning mango coulis rapi" },
      { aspect: "Warna", indicator: "Putih creamy bersih dengan lapisan coulis kuning mangga cerah" },
      { aspect: "Rasa", indicator: "Manis creamy cokelat putih seimbang dengan segarnya mangga" },
      { aspect: "Kebersihan", indicator: "Alat dan area kerja bersih" }
    ]
  }
];
