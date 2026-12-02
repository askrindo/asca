/* ============================================================================
 * ASCA COMPREHENSIVE GLOSSARY & SMART HOVER TOOLTIP ENGINE
 * PT Asuransi Kredit Indonesia (Persero)
 * Menambahkan 115+ istilah asing, keuangan, forensik, aktuaria, legal & makro
 * + Mesin auto-highlight case-aware & MutationObserver real-time di seluruh tab
 * ============================================================================ */

(function initASCAGlossaryExtension() {
  if (typeof ASCA_GLOSSARY === 'undefined') return;

  // 1. TAMBAHAN 115+ ISTILAH ASING & TEKNIS LENGKAP (BAHASA INDONESIA PRAKTIS)
  const EXTRA_GLOSSARY_TERMS = {
    // --- KATEGORI: FORENSIK & AKTUARIA AI ---
    AltmanZScore: {
      abbr: "Altman Z''-Score",
      fullName: "Altman Z''-Score (Emerging Market Model)",
      idName: 'Skor Prediksi Kebangkrutan Korporasi (Pasar Berkembang)',
      category: 'Forensik & Aktuaria AI',
      definition: 'Model statistik multivariat karya Prof. Edward Altman khusus korporasi non-manufaktur & pasar berkembang (Indonesia) yang memprediksi probabilitas kebangkrutan dari 4 rasio: NWC/Total Aset (X1), Saldo Laba/Total Aset (X2), EBIT/Total Aset (X3), dan Ekuitas/Total Utang (X4).',
      formula: "Z'' = 3,25 + 6,56(X1) + 3,26(X2) + 6,72(X3) + 1,05(X4)",
      laymanTip: 'Zona Aman (Safe Zone) bila Z\'\' > 5,85; Zona Waspada (Grey Zone) 4,15–5,85; Zona Distress (Distress Zone) < 4,15 yang menandakan risiko gagal bayar tinggi.'
    },
    EmergingMarket: {
      abbr: 'Emerging Market',
      fullName: 'Emerging Market Corporate Credit Model',
      idName: 'Pasar Berkembang (Negara Berkembang seperti Indonesia)',
      category: 'Forensik & Aktuaria AI',
      definition: 'Kategori perekonomian negara berkembang (termasuk Indonesia) yang memiliki karakteristik volatilitas kurs, suku bunga, dan struktur modal berbeda dari negara maju, sehingga memakai konstanta penyesuaian khusus (+3,25) pada Altman Z\'\'-Score.',
      formula: 'Konstanta +3,25 pada model Altman Emerging Market',
      laymanTip: 'Memastikan skor kebangkrutan dikalibrasi adil sesuai standar perusahaan di Indonesia, bukan standar korporasi AS/Eropa.'
    },
    BondRatingEq: {
      abbr: 'Bond Eq',
      fullName: 'Bond Rating Equivalent',
      idName: 'Kesetaraan Peringkat Obligasi Korporasi',
      category: 'Forensik & Aktuaria AI',
      definition: 'Pemetaan skor Altman Z\'\'-Score ke skala peringkat kredit obligasi internasional (AAA, AA, A, BBB, BB, B, CCC, D) agar analis cepat membaca kualitas kredit debitur.',
      formula: 'Pemetaan Z\'\' >= 5,85 (BBB- s/d AAA = Investment Grade); < 4,15 (CCC s/d D = Speculative/Distress)',
      laymanTip: 'Rating BBB- ke atas setara kelas investasi (layak); B ke bawah menandakan profil risiko spekulatif yang butuh mitigasi ketat.'
    },
    ForensicAccounting: {
      abbr: 'Forensic Accounting',
      fullName: 'Forensic Financial Statement Analysis',
      idName: 'Analisa Akuntansi Forensik (Deteksi Anomali Lapkeu)',
      category: 'Forensik & Aktuaria AI',
      definition: 'Teknik bedah laporan keuangan untuk mendeteksi indikasi rekayasa angka, penggelembungan laba/piutang, penumpukan stok fiktif, atau ketidaksinkronan antara laba akuntansi dengan arus kas riil.',
      formula: 'Gabungan indeks Beneish (DSRI, GMI, LVGI, ISI) & Rasio Akrual',
      laymanTip: 'Berfungsi sebagai radar "detektor kebohongan" laporan keuangan sebelum penjaminan disetujui.'
    },
    WindowDressing: {
      abbr: 'Window-Dressing',
      fullName: 'Financial Statement Window-Dressing',
      idName: 'Polesan / Kosmetik Laporan Keuangan',
      category: 'Forensik & Aktuaria AI',
      definition: 'Praktik mempercantik tampilan laporan keuangan menjelang akhir tahun buku (misal mencatat penjualan kredit agresif di Desember atau menunda pengakuan beban) agar rasio terlihat sehat sementara untuk keperluan pengajuan kredit.',
      formula: 'Dideteksi lewat lonjakan DSRI > 1,25x, Accrual tinggi, dan selisih kas vs laba',
      laymanTip: 'Jika terindikasi window-dressing, wajib verifikasi Rekening Koran 6–12 bulan terakhir dan Faktur Pajak PPN.'
    },
    Beneish: {
      abbr: 'Beneish',
      fullName: 'Beneish M-Score Forensic Framework',
      idName: 'Model Deteksi Manipulasi Laba Beneish',
      category: 'Forensik & Aktuaria AI',
      definition: 'Kerangka kerja forensik akuntansi karya Prof. Messod Beneish yang membandingkan perubahan rasio keuangan antar dua tahun (DSRI, GMI, LVGI, ISI, Accrual) untuk mengidentifikasi potensi manipulasi laba.',
      formula: 'Komposit indeks perbandingan Tahun 2 vs Tahun 1 (DSRI, GMI, LVGI, Accrual)',
      laymanTip: 'Dipakai auditor dan bankir korporasi untuk memeriksa apakah pertumbuhan laba didukung uang tunai nyata atau sekadar pencatatan kertas.'
    },
    DSRI: {
      abbr: 'DSRI',
      fullName: 'Days Sales in Receivables Index',
      idName: 'Indeks Lonjakan Piutang terhadap Penjualan',
      category: 'Forensik & Aktuaria AI',
      definition: 'Perbandingan rasio Piutang/Penjualan tahun terakhir terhadap tahun sebelumnya. Nilai jauh di atas 1,00x menunjukkan piutang tumbuh jauh lebih cepat daripada penjualan.',
      formula: '(Piutang Th2 ÷ Penjualan Th2) ÷ (Piutang Th1 ÷ Penjualan Th1)',
      laymanTip: 'Jika DSRI > 1,25x, waspadai perlambatan bayar pembeli atau pengakuan penjualan kredit yang terlalu agresif.'
    },
    GMI: {
      abbr: 'GMI',
      fullName: 'Gross Margin Index',
      idName: 'Indeks Penurunan Margin Laba Kotor',
      category: 'Forensik & Aktuaria AI',
      definition: 'Perbandingan Gross Profit Margin tahun sebelumnya terhadap tahun terakhir. Nilai > 1,00x menandakan margin kotor mengalami penyusutan/tekanan.',
      formula: 'GPM Tahun 1 ÷ GPM Tahun 2',
      laymanTip: 'Jika GMI > 1,15x, daya saing harga atau efisiensi biaya pokok sedang tertekan sehingga perusahaan rawan mengambil risiko lebih tinggi.'
    },
    LVGI: {
      abbr: 'LVGI',
      fullName: 'Leverage Index',
      idName: 'Indeks Kenaikan Rasio Utang',
      category: 'Forensik & Aktuaria AI',
      definition: 'Perbandingan rasio Total Utang/Total Aset tahun terakhir terhadap tahun sebelumnya untuk mengukur seberapa cepat ketergantungan debitur pada utang meningkat.',
      formula: '(Total Utang Th2 ÷ Total Aset Th2) ÷ (Total Utang Th1 ÷ Total Aset Th1)',
      laymanTip: 'Jika LVGI > 1,15x, beban utang meningkat signifikan dalam setahun sehingga risiko pelanggaran covenant meningkat.'
    },
    ISI: {
      abbr: 'ISI',
      fullName: 'Inventory to Sales Index',
      idName: 'Indeks Penumpukan Persediaan terhadap Penjualan',
      category: 'Forensik & Aktuaria AI',
      definition: 'Perbandingan rasio Persediaan/Penjualan tahun terakhir terhadap tahun sebelumnya untuk mendeteksi barang tidak laku (dead stock) atau penumpukan gudang.',
      formula: '(Persediaan Th2 ÷ Penjualan Th2) ÷ (Persediaan Th1 ÷ Penjualan Th1)',
      laymanTip: 'Jika ISI > 1,30x, stok menumpuk jauh lebih cepat dari penjualan sehingga mengunci uang kas.'
    },
    Accrual: {
      abbr: 'Accrual',
      fullName: 'Accrual Ratio (Kualitas Laba vs Kas)',
      idName: 'Rasio Akrual (Selisih Laba Kertas vs Arus Kas)',
      category: 'Forensik & Aktuaria AI',
      definition: 'Ukuran selisih antara laba bersih yang dicatat secara akuntansi dengan arus kas operasional tunai yang benar-benar diterima, dibagi total aset.',
      formula: '(Laba Bersih - Arus Kas Operasional) ÷ Total Aset',
      laymanTip: 'Akrual tinggi berarti laba hanya ada di atas kertas (terjebak di piutang/stok) bukan uang tunai; akrual rendah menandakan kualitas laba sangat sehat.'
    },
    DuPont: {
      abbr: 'DuPont',
      fullName: 'DuPont 3-Factor ROE Decomposition',
      idName: 'Analisis Dekomposisi ROE 3-Faktor DuPont',
      category: 'Forensik & Aktuaria AI',
      definition: 'Metode memecah Return on Equity (ROE) menjadi tiga mesin penggerak: Profitabilitas (NPM), Efisiensi Aset (Asset Turnover), dan Ungkitan Utang (Equity Multiplier/Leverage).',
      formula: 'ROE = Net Profit Margin (NPM) × Asset Turnover × Equity Multiplier',
      laymanTip: 'Membedakan apakah ROE tinggi berasal dari bisnis yang memang untung & efisien, atau sekadar efek utang yang terlalu besar (berisiko tinggi).'
    },
    AssetTurnover: {
      abbr: 'Asset Turnover',
      fullName: 'Total Asset Turnover Ratio (AT)',
      idName: 'Rasio Perputaran Total Aset',
      category: 'Forensik & Aktuaria AI',
      definition: 'Rasio efisiensi yang mengukur berapa kali seluruh aset perusahaan mampu menghasilkan pendapatan penjualan dalam satu tahun.',
      formula: 'Total Penjualan Bersih ÷ Total Aset',
      laymanTip: 'Semakin tinggi angkanya (misal > 1,0x), semakin produktif aset perusahaan dalam mencetak omzet.'
    },
    Leverage: {
      abbr: 'Leverage',
      fullName: 'Financial Leverage / Equity Multiplier',
      idName: 'Ungkitan Utang (Penggunaan Utang terhadap Modal)',
      category: 'Forensik & Aktuaria AI',
      definition: 'Tingkat penggunaan pembiayaan utang dibandingkan modal sendiri untuk mendanai aset dan ekspansi operasional perusahaan.',
      formula: 'Total Aset ÷ Total Ekuitas (Equity Multiplier) atau Total Utang ÷ Ekuitas (DER)',
      laymanTip: 'Leverage terlalu tinggi (> 3,5x–4,0x) memperbesar beban bunga dan membuat perusahaan rapuh saat penjualan turun.'
    },
    ExpectedLoss: {
      abbr: 'Expected Loss',
      fullName: 'Actuarial Expected Loss (EL)',
      idName: 'Estimasi Kerugian Klaim yang Diharapkan (Aktuaria)',
      category: 'Forensik & Aktuaria AI',
      definition: 'Perhitungan aktuaria standar Basel yang memproyeksikan rata-rata nilai kerugian klaim yang berpotensi ditanggung PT Askrindo dalam 12 bulan ke depan berdasarkan PD, LGD, dan EAD.',
      formula: 'EL = PD (Probabilitas Gagal Bayar) × LGD (Tingkat Kerugian) × EAD (Eksposur Dijamin)',
      laymanTip: 'Nilai Expected Loss idealnya harus jauh lebih kecil daripada pendapatan premi IJP yang diterima Askrindo agar penjaminan menguntungkan secara teknis.'
    },
    PD: {
      abbr: 'PD',
      fullName: 'Probability of Default (12-Month)',
      idName: 'Probabilitas Gagal Bayar dalam 12 Bulan',
      category: 'Forensik & Aktuaria AI',
      definition: 'Persentase kemungkinan (peluang statistik) bahwa debitur akan mengalami gagal bayar/macet (kolektibilitas >= 3) dalam jangka waktu 12 bulan ke depan berdasarkan skor risiko dan Altman Z\'\'.',
      formula: 'Kalibrasi rating risiko ASCA (0,3% untuk AAA hingga 35%+ untuk Grade D/Distress)',
      laymanTip: 'Semakin kecil PD (misal < 2%), semakin kecil kemungkinan klaim. PD > 15% menandakan risiko gagal bayar sangat tinggi.'
    },
    LGD: {
      abbr: 'LGD',
      fullName: 'Loss Given Default',
      idName: 'Persentase Kerugian Bersih Jika Terjadi Gagal Bayar',
      category: 'Forensik & Aktuaria AI',
      definition: 'Persentase porsi eksposur penjaminan yang tidak dapat diselamatkan/dipulihkan kembali (setelah memperhitungkan hasil eksekusi agunan & subrogasi) apabila debitur benar-benar gagal bayar.',
      formula: 'LGD = (1 - Recovery Rate) × 100%',
      laymanTip: 'Agunan kuat (HT Peringkat I / Cash Collateral) akan menurunkan LGD secara drastis sehingga kerugian akhir Askrindo jauh lebih kecil.'
    },
    EAD: {
      abbr: 'EAD',
      fullName: 'Exposure at Default',
      idName: 'Total Nilai Eksposur Risiko saat Gagal Bayar',
      category: 'Forensik & Aktuaria AI',
      definition: 'Besarnya nilai nominal rupiah risiko penjaminan yang ditanggung oleh PT Askrindo pada saat debitur mengalami gagal bayar.',
      formula: 'EAD = Plafond Kredit × Persentase Porsi Coverage Penjaminan Askrindo',
      laymanTip: 'Menurunkan porsi coverage (misal dari 75% ke 50%) langsung menekan EAD dan membatasi kerugian maksimal Askrindo.'
    },
    LossRatio: {
      abbr: 'Loss Ratio',
      fullName: 'Projected Technical Loss Ratio (LR)',
      idName: 'Rasio Klaim terhadap Pendapatan Premi IJP',
      category: 'Forensik & Aktuaria AI',
      definition: 'Perbandingan antara proyeksi kerugian klaim (Expected Loss) terhadap total pendapatan premi Imbal Jasa Penjaminan (IJP) yang diterima penjamin.',
      formula: '(Expected Loss ÷ Estimasi Pendapatan IJP) × 100%',
      laymanTip: 'Standar sehat asuransi kredit adalah Loss Ratio <= 55%–60%. Jika > 100%, estimasi klaim melebihi premi yang diterima (rugi teknis).'
    },
    RecoveryRate: {
      abbr: 'Recovery Rate',
      fullName: 'Subrogation & Collateral Recovery Rate',
      idName: 'Tingkat Pemulihan / Penyelamatan Klaim',
      category: 'Forensik & Aktuaria AI',
      definition: 'Persentase dana klaim yang diperkirakan dapat kembali ke kas Askrindo melalui penjualan/lelang agunan, penagihan subrogasi, atau pencairan cash collateral jika debitur default.',
      formula: '(Estimasi Nilai Likuidasi Agunan Pro-Rata ÷ EAD) × 100%',
      laymanTip: 'Semakin tinggi Recovery Rate (misal > 50%), semakin kecil kerugian bersih (LGD) yang ditanggung perusahaan penjamin.'
    },
    Breakeven: {
      abbr: 'Breakeven',
      fullName: 'Break-Even Point / Break-Even IJP (BEP)',
      idName: 'Titik Impas Tarif Premi / Operasional',
      category: 'Forensik & Aktuaria AI',
      definition: 'Tingkat tarif premi IJP minimum atau volume penjualan minimum di mana pendapatan tepat menutup seluruh proyeksi risiko kerugian (Expected Loss) dan biaya operasional tanpa untung maupun rugi.',
      formula: 'BEP IJP = PD × LGD × Faktor Biaya Operasional (1,35)',
      laymanTip: 'Jika tarif IJP yang ditawarkan di bawah BEP IJP, secara aktuaria penjaminan tersebut kurang memadai (underpriced).'
    },
    Basel: {
      abbr: 'Basel',
      fullName: 'Basel II / III Internal Ratings-Based (IRB)',
      idName: 'Standar Manajemen Risiko Perbankan Internasional Basel',
      category: 'Forensik & Aktuaria AI',
      definition: 'Kerangka standar internasional Komite Basel untuk mengukur kecukupan modal dan risiko kredit berbasis parameter kuantitatif PD, LGD, EAD, dan Expected Loss.',
      formula: 'EL = PD × LGD × EAD',
      laymanTip: 'Menjadikan metodologi perhitungan risiko ASCA setara standar perbankan dan lembaga penjaminan kelas internasional.'
    },
    Aktuaria: {
      abbr: 'Aktuaria',
      fullName: 'Actuarial Credit Risk Modeling',
      idName: 'Ilmu Matematika Risiko & Penentuan Premi Asuransi',
      category: 'Forensik & Aktuaria AI',
      definition: 'Disiplin ilmu matematika dan statistika yang menghitung probabilitas risiko klaim, cadangan teknis, dan kecukupan tarif premi (IJP) agar portofolio asuransi tetap sehat jangka panjang.',
      formula: 'Analisis PD, LGD, Expected Loss, Loss Ratio & Technical Margin',
      laymanTip: 'Memastikan setiap keputusan penjaminan tidak hanya berdasarkan intuisi, tetapi terukur secara matematis antara risiko dan imbal hasil premi.'
    },
    DistressZone: {
      abbr: 'Distress',
      fullName: 'Financial Distress / Distress Zone',
      idName: 'Zona Tekanan Keuangan / Rentan Gagal Bayar',
      category: 'Forensik & Aktuaria AI',
      definition: 'Kondisi perusahaan yang mengalami tekanan likuiditas, kerugian operasional, atau beban utang berat (Altman Z\'\' < 4,15) sehingga berisiko tinggi mengalami kesulitan melunasi kewajiban.',
      formula: "Altman Z''-Score < 4,15 atau defisit arus kas berkepanjangan",
      laymanTip: 'Perlu dibedakan apakah distress bersifat sementara akibat faktor eksternal (misal COVID-19) atau kerusakan struktural permanen.'
    },
    GreyZone: {
      abbr: 'Grey Zone',
      fullName: 'Altman Grey / Watch Zone',
      idName: 'Zona Abu-Abu / Waspada',
      category: 'Forensik & Aktuaria AI',
      definition: 'Area transisi pada Altman Z\'\'-Score (4,15 hingga 5,85) di mana perusahaan belum tergolong distress berat namun belum sepenuhnya aman, sehingga memerlukan kehati-hatian dan covenants pengaman.',
      formula: "4,15 <= Altman Z''-Score <= 5,85",
      laymanTip: 'Debitur di Grey Zone umumnya diarahkan ke Persetujuan Bersyarat dengan pengikatan agunan dan monitoring berkala.'
    },
    SafeZone: {
      abbr: 'Safe Zone',
      fullName: 'Altman Safe Zone',
      idName: 'Zona Aman Solvabilitas',
      category: 'Forensik & Aktuaria AI',
      definition: 'Kategori terkuat pada Altman Z\'\'-Score (> 5,85) yang menandakan struktur modal kerja, profitabilitas, dan ekuitas perusahaan sangat sehat dengan risiko kebangkrutan rendah.',
      formula: "Altman Z''-Score > 5,85",
      laymanTip: 'Indikator kuat bahwa fundamental neraca debitur kokoh dan sangat layak dipertimbangkan untuk penjaminan.'
    },

    // --- KATEGORI: PROFITABILITAS & LAPORAN KEUANGAN ---
    NPM: {
      abbr: 'NPM',
      fullName: 'Net Profit Margin',
      idName: 'Margin Laba Bersih',
      category: 'Profitabilitas',
      definition: 'Persentase keuntungan bersih akhir (EAT) yang berhasil disimpan perusahaan dari setiap rupiah penjualan setelah dikurangi HPP, biaya operasional, bunga bank, dan pajak.',
      formula: '(Laba Bersih / EAT ÷ Penjualan Bersih) × 100%',
      laymanTip: 'Menunjukkan berapa persen uang hasil penjualan yang benar-benar menjadi laba bersih perusahaan. Standar sehat umumnya > 3%–5% tergantung sektor.'
    },
    EAT: {
      abbr: 'EAT',
      fullName: 'Earnings After Tax',
      idName: 'Laba Bersih Setelah Pajak',
      category: 'Profitabilitas',
      definition: 'Keuntungan bersih final (bottom-line profit) perusahaan dalam satu periode akuntansi setelah seluruh biaya usaha, bunga pinjaman, dan pajak penghasilan dipotong.',
      formula: 'Laba Sebelum Pajak (EBT) - Pajak Penghasilan',
      laymanTip: 'Angka penentu apakah bisnis benar-benar untung atau rugi. EAT positif memperkuat ekuitas (modal sendiri) setiap tahun.'
    },
    GrossProfit: {
      abbr: 'Gross Profit',
      fullName: 'Gross Profit (GP)',
      idName: 'Laba Kotor Usaha',
      category: 'Profitabilitas',
      definition: 'Selisih antara total pendapatan penjualan bersih dengan Harga Pokok Penjualan (COGS/HPP) sebelum dikurangi beban kantor dan bunga.',
      formula: 'Penjualan Bersih - Harga Pokok Penjualan (HPP)',
      laymanTip: 'Sumber dana utama untuk membayar gaji kantor, sewa, listrik, dan bunga kredit bank.'
    },
    SalesRevenue: {
      abbr: 'Sales / Revenue',
      fullName: 'Net Sales / Operating Revenue',
      idName: 'Pendapatan / Omzet Penjualan Bersih',
      category: 'Profitabilitas',
      definition: 'Total nilai transaksi penjualan barang atau jasa inti perusahaan selama satu periode akuntansi setelah dikurangi retur dan potongan penjualan.',
      formula: 'Penjualan Bruto - Retur - Diskon Penjualan',
      laymanTip: 'Ukuran skala aktivitas bisnis debitur dan sumber utama arus kas masuk untuk melunasi pinjaman.'
    },
    IncomeStatement: {
      abbr: 'Income Statement',
      fullName: 'Income Statement / Profit & Loss (R/L)',
      idName: 'Laporan Laba Rugi',
      category: 'Profitabilitas',
      definition: 'Laporan keuangan yang meringkas seluruh pendapatan, biaya pokok (HPP), beban usaha (OPEX), bunga, pajak, dan hasil akhir laba/rugi perusahaan selama satu periode.',
      formula: 'Pendapatan - HPP - OPEX - Bunga - Pajak = Laba Bersih (EAT)',
      laymanTip: 'Menunjukkan performa operasional bisnis dari waktu ke waktu (apakah usaha menghasilkan keuntungan atau merugi).'
    },
    CommonSize: {
      abbr: 'Common-Size',
      fullName: 'Common-Size Financial Analysis',
      idName: 'Analisis Proporsi Persentase Laporan Keuangan',
      category: 'Profitabilitas',
      definition: 'Teknik membaca laporan keuangan dengan mengubah setiap pos Neraca menjadi persentase terhadap Total Aset (100%) dan setiap pos Laba Rugi menjadi persentase terhadap Total Penjualan (100%).',
      formula: '(Nilai Pos ÷ Total Aset atau Total Penjualan) × 100%',
      laymanTip: 'Memudahkan analis melihat struktur biaya atau konsentrasi aset secara cepat (misal: apakah 65% aset hanya menumpuk di persediaan?).'
    },
    YoY: {
      abbr: 'YoY',
      fullName: 'Year-over-Year',
      idName: 'Pertumbuhan Tahunan (Banding Tahun Sebelumnya)',
      category: 'Profitabilitas',
      definition: 'Perbandingan persentase kenaikan atau penurunan suatu angka keuangan pada tahun terbaru terhadap periode yang sama di tahun sebelumnya.',
      formula: '((Nilai Tahun 2 - Nilai Tahun 1) ÷ |Nilai Tahun 1|) × 100%',
      laymanTip: 'Membaca tren arah bisnis: apakah penjualan bertumbuh positif atau justru menyusut dibanding tahun lalu.'
    },
    CAPEX: {
      abbr: 'CAPEX',
      fullName: 'Capital Expenditure',
      idName: 'Belanja Modal Aset Tetap (Investasi Jangka Panjang)',
      category: 'Profitabilitas',
      definition: 'Pengeluaran dana perusahaan untuk membeli, membangun, atau meningkatkan aset tetap jangka panjang seperti tanah, pabrik, mesin produksi, atau armada truk.',
      formula: 'Penambahan Aktiva Tetap Bruto dalam 1 periode',
      laymanTip: 'Penggunaan kas operasional untuk CAPEX besar tanpa pembiayaan jangka panjang dapat menguras likuiditas modal kerja.'
    },

    // --- KATEGORI: AKTIVITAS MODAL KERJA & NERACA ---
    AR: {
      abbr: 'AR',
      fullName: 'Accounts Receivable',
      idName: 'Piutang Usaha (Tagihan ke Pembeli)',
      category: 'Aktivitas Modal Kerja',
      definition: 'Hak tagih perusahaan kepada pelanggan/pembeli atas barang atau jasa yang sudah dikirimkan secara kredit (tempo) dan belum dibayar tunai.',
      formula: 'Tercatat di pos Aset Lancar Neraca',
      laymanTip: 'Piutang yang sehat harus cepat cair menjadi uang tunai. Cek aging schedule untuk memastikan tidak ada piutang macet > 90 hari.'
    },
    AP: {
      abbr: 'AP',
      fullName: 'Accounts Payable (A/P)',
      idName: 'Utang Dagang / Utang Usaha ke Pemasok',
      category: 'Aktivitas Modal Kerja',
      definition: 'Kewajiban pembayaran perusahaan kepada pemasok (supplier) atas pembelian bahan baku atau barang dagangan secara tempo.',
      formula: 'Tercatat di pos Liabilitas Jangka Pendek Neraca',
      laymanTip: 'Merupakan sumber pembiayaan operasional dari supplier. Dalam fasilitas SCF A/P, bank membayarkan tagihan supplier terlebih dahulu.'
    },
    ARTO: {
      abbr: 'ARTO',
      fullName: 'Accounts Receivable Turnover',
      idName: 'Frekuensi Perputaran Piutang per Tahun',
      category: 'Aktivitas Modal Kerja',
      definition: 'Berapa kali dalam setahun perusahaan berhasil menagih seluruh saldo piutang usahanya menjadi uang kas.',
      formula: 'Penjualan Bersih ÷ Piutang Usaha (atau 365 ÷ DOR)',
      laymanTip: 'Semakin tinggi ARTO (misal 6x–12x setahun), semakin lancar penagihan ke pembeli.'
    },
    APTO: {
      abbr: 'APTO',
      fullName: 'Accounts Payable Turnover',
      idName: 'Frekuensi Perputaran Utang Dagang per Tahun',
      category: 'Aktivitas Modal Kerja',
      definition: 'Berapa kali dalam setahun perusahaan melunasi seluruh saldo utang dagangnya kepada pemasok.',
      formula: 'HPP / Pembelian ÷ Utang Usaha (atau 365 ÷ DOP)',
      laymanTip: 'Menggambarkan disiplin pembayaran debitur kepada supplier.'
    },
    DSO: {
      abbr: 'DSO',
      fullName: 'Days Sales Outstanding (Sinonim DOR)',
      idName: 'Rata-Rata Hari Penagihan Piutang',
      category: 'Aktivitas Modal Kerja',
      definition: 'Istilah internasional yang sama dengan DOR (Days of Receivables), mengukur jumlah hari rata-rata pencairan tagihan dari pembeli.',
      formula: '(Piutang Usaha ÷ Penjualan) × 365 Hari',
      laymanTip: 'Semakin pendek DSO/DOR, semakin cepat uang hasil penjualan masuk ke rekening bank debitur.'
    },
    DIO: {
      abbr: 'DIO',
      fullName: 'Days Inventory Outstanding (Sinonim DOI)',
      idName: 'Rata-Rata Hari Penyimpanan Persediaan',
      category: 'Aktivitas Modal Kerja',
      definition: 'Istilah internasional yang sama dengan DOI (Days of Inventory), mengukur lama barang tersimpan di gudang sebelum laku terjual.',
      formula: '(Persediaan ÷ HPP) × 365 Hari',
      laymanTip: 'DIO/DOI yang membengkak menandakan perputaran barang melambat dan modal kerja terkunci di gudang.'
    },
    DPO: {
      abbr: 'DPO',
      fullName: 'Days Payable Outstanding (Sinonim DOP)',
      idName: 'Rata-Rata Hari Pembayaran ke Pemasok',
      category: 'Aktivitas Modal Kerja',
      definition: 'Istilah internasional yang sama dengan DOP (Days of Payables), mengukur tempo kredit yang diberikan supplier kepada perusahaan.',
      formula: '(Utang Dagang ÷ HPP) × 365 Hari',
      laymanTip: 'DPO/DOP yang panjang membantu meringankan kebutuhan modal kerja selama tetap dalam batas perjanjian pemasok.'
    },
    WorkingCapital: {
      abbr: 'Working Capital',
      fullName: 'Working Capital (Modal Kerja)',
      idName: 'Modal Kerja Operasional Perusahaan',
      category: 'Aktivitas Modal Kerja',
      definition: 'Dana yang dibutuhkan perusahaan untuk menjalankan siklus operasional harian: membeli bahan baku, menyimpan persediaan, membiayai piutang pelanggan, dan membayar beban rutin.',
      formula: 'Net Working Capital = Aset Lancar - Liabilitas Jangka Pendek',
      laymanTip: 'Jantung perputaran usaha sehari-hari; kekurangan modal kerja adalah penyebab tersering gagal bayar kredit komersial.'
    },
    Velocity: {
      abbr: 'Velocity',
      fullName: 'Working Capital / Cash Velocity',
      idName: 'Kecepatan Perputaran Kas & Modal Kerja',
      category: 'Aktivitas Modal Kerja',
      definition: 'Seberapa cepat modal kerja berputar dalam satu tahun kalender untuk menghasilkan pendapatan penjualan dan kas kembali.',
      formula: '365 Hari ÷ Gross Operating Cycle (kali perputaran per tahun)',
      laymanTip: 'Velocity tinggi berarti uang berputar cepat sehingga plafond kredit yang sama dapat menghasilkan volume usaha lebih besar.'
    },
    FixedAssets: {
      abbr: 'Fixed Assets',
      fullName: 'Fixed Assets / Non-Current Assets (FA)',
      idName: 'Aktiva Tetap / Aset Tidak Lancar',
      category: 'Aktivitas Modal Kerja',
      definition: 'Kekayaan fisik berumur panjang yang digunakan untuk operasional perusahaan dan tidak dimaksudkan untuk dijual rutin, seperti tanah, bangunan pabrik/gudang, mesin, dan kendaraan.',
      formula: 'Nilai Perolehan Aktiva Tetap - Akumulasi Penyusutan',
      laymanTip: 'Aktiva tetap (khususnya tanah & bangunan bersertifikat) menjadi sumber utama jaminan tambahan (Hak Tanggungan).'
    },
    Equity: {
      abbr: 'Equity',
      fullName: 'Shareholders Equity / Net Worth',
      idName: 'Ekuitas / Modal Sendiri Bersih Pemilik',
      category: 'Solvabilitas & Arus Kas',
      definition: 'Kekayaan bersih pemilik perusahaan setelah seluruh aset dikurangi seluruh kewajiban utang (terdiri dari modal disetor dan akumulasi saldo laba ditahan).',
      formula: 'Total Aset - Total Liabilitas (Utang)',
      laymanTip: 'Bantalan penyangga utama perusahaan terhadap kerugian. Erosi ekuitas tajam menandakan akumulasi rugi sudah menggerus modal pemilik.'
    },
    RetainedEarnings: {
      abbr: 'Retained Earnings',
      fullName: 'Retained Earnings / Saldo Laba Ditahan',
      idName: 'Akumulasi Laba (Rugi) Ditahan',
      category: 'Solvabilitas & Arus Kas',
      definition: 'Akumulasi keuntungan bersih dari tahun-tahun sebelumnya yang tidak dibagikan sebagai dividen melainkan diinvestasikan kembali ke dalam perusahaan.',
      formula: 'Saldo Laba Awal + Laba Bersih Tahun Berjalan - Dividen',
      laymanTip: 'Jika saldo laba negatif (defisit akumulasi), berarti kerugian historis lebih besar daripada total laba yang pernah dihasilkan.'
    },
    YMH: {
      abbr: 'YMH',
      fullName: 'Biaya Yang Masih Harus Dibayar (Accrued Expenses)',
      idName: 'Beban Akrual / Kewajiban Jatuh Tempo Dekat',
      category: 'Likuiditas & Kas',
      definition: 'Kewajiban biaya yang manfaatnya sudah diterima perusahaan (seperti gaji, listrik, pajak, atau bunga berjalan) namun pembayarannya baru akan dilakukan pada periode berikutnya.',
      formula: 'Tercatat sebagai komponen Liabilitas Jangka Pendek (CL)',
      laymanTip: 'Lonjakan beban YMH bisa menjadi tanda awal perusahaan mulai menunda pembayaran tagihan rutin akibat keterbatasan kas.'
    },
    AgingSchedule: {
      abbr: 'Aging Schedule',
      fullName: 'Accounts Receivable / Inventory Aging Schedule',
      idName: 'Daftar Umur Piutang / Persediaan',
      category: 'Aktivitas Modal Kerja',
      definition: 'Rincian pengelompokan piutang usaha atau persediaan berdasarkan lamanya umur (misal 0–30 hari, 31–60 hari, 61–90 hari, > 90 hari) untuk menilai kualitas penagihan dan risiko macet.',
      formula: 'Klasifikasi nominal per rentang umur hari',
      laymanTip: 'Dokumen wajib dalam due diligence untuk membedakan piutang lancar yang bisa dijadikan agunan vs piutang macet (> 90 hari).'
    },

    // --- KATEGORI: LIKUIDITAS & ARUS KAS ---
    OCF: {
      abbr: 'OCF',
      fullName: 'Operating Cash Flow',
      idName: 'Arus Kas dari Aktivitas Operasional',
      category: 'Solvabilitas & Arus Kas',
      definition: 'Jumlah uang tunai bersih yang benar-benar masuk atau keluar dari kegiatan bisnis inti perusahaan dalam satu periode.',
      formula: 'Penerimaan Kas dari Pelanggan - Pembayaran Kas ke Pemasok, Karyawan & Operasional',
      laymanTip: 'Sumber pembayaran utang yang paling sehat. Perusahaan yang sehat harus mencetak OCF positif secara konsisten.'
    },
    FCF: {
      abbr: 'FCF',
      fullName: 'Free Cash Flow',
      idName: 'Arus Kas Bebas',
      category: 'Solvabilitas & Arus Kas',
      definition: 'Sisa uang tunai operasional yang benar-benar tersedia bebas setelah dikurangi pengeluaran investasi aset tetap (CAPEX) untuk melunasi pokok utang, bunga, atau cadangan kas.',
      formula: 'Operating Cash Flow (OCF) - Capital Expenditure (CAPEX)',
      laymanTip: 'FCF positif menandakan perusahaan mampu tumbuh sekaligus melunasi pinjaman tanpa bergantung pada utang baru.'
    },
    ICR: {
      abbr: 'ICR',
      fullName: 'Interest Coverage Ratio (ICC)',
      idName: 'Rasio Kemampuan Membayar Beban Bunga',
      category: 'Solvabilitas & Arus Kas',
      definition: 'Perbandingan antara laba operasional (EBIT/EBITDA) dengan total beban bunga pinjaman dalam satu tahun untuk menguji kecukupan laba menutup bunga bank.',
      formula: 'EBIT ÷ Beban Bunga Pinjaman',
      laymanTip: 'Standar aman perbankan umumnya ICR >= 2,0x. Jika ICR < 1,0x, laba operasional tidak cukup bahkan hanya untuk membayar bunganya saja.'
    },
    CashFlow: {
      abbr: 'Cash Flow',
      fullName: 'Cash Flow Projection & Statement',
      idName: 'Arus Kas Masuk & Keluar',
      category: 'Solvabilitas & Arus Kas',
      definition: 'Pergerakan nyata uang tunai yang masuk ke rekening perusahaan (cash inflow) dan uang tunai yang keluar (cash outflow) untuk operasional, investasi, dan pembayaran pinjaman.',
      formula: 'Saldo Kas Akhir = Saldo Awal + Total Kas Masuk - Total Kas Keluar',
      laymanTip: 'Prinsip utama kredit: utang dibayar dengan uang tunai (Cash Flow), bukan sekadar laba di atas kertas.'
    },
    CashTrap: {
      abbr: 'Cash Trap',
      fullName: 'Working Capital Cash Trap',
      idName: 'Perangkap Kas (Uang Terkunci di Siklus Usaha)',
      category: 'Likuiditas & Kas',
      definition: 'Kondisi ketika uang tunai perusahaan terjebak terlalu lama di dalam tumpukan persediaan gudang dan piutang yang lambat tertagih, sehingga kas di rekening menipis meski omzet terlihat besar.',
      formula: 'Siklus Kas Bruto (DOI + DOR) jauh melampaui Tenor Kredit',
      laymanTip: 'Debitur dalam cash trap tetap bisa gagal bayar walaupun punya banyak barang dan tagihan, karena tidak punya uang tunai saat kredit jatuh tempo.'
    },
    Runway: {
      abbr: 'Runway',
      fullName: 'Cash Runway / Liquidity Runway',
      idName: 'Masa Napas / Daya Tahan Cadangan Kas',
      category: 'Likuiditas & Kas',
      definition: 'Estimasi berapa hari atau bulan cadangan kas perusahaan mampu membiayai pengeluaran operasional rutin sebelum kas habis total apabila arus pemasukan terganggu.',
      formula: 'Saldo Kas Tersedia ÷ Rata-Rata Pengeluaran Kas (Burn Rate)',
      laymanTip: 'Semakin panjang runway (minimal >= 45–60 hari), semakin tahan banting debitur menghadapi keterlambatan bayar pembeli.'
    },
    Buffer: {
      abbr: 'Buffer',
      fullName: 'Liquidity / Capital Buffer',
      idName: 'Bantalan / Penyangga Pengaman Kas & Modal',
      category: 'Likuiditas & Kas',
      definition: 'Cadangan keamanan tambahan (berupa saldo kas, margin keuntungan, atau nilai agunan berlebih) yang disiapkan untuk meredam guncangan bisnis mendadak.',
      formula: 'Cadangan Kas/Modal di atas kebutuhan minimum operasional',
      laymanTip: 'Semakin tebal buffer, semakin rendah risiko debitur langsung macet ketika terjadi gangguan sementara.'
    },
    Default: {
      abbr: 'Default',
      fullName: 'Credit Default (Gagal Bayar)',
      idName: 'Wanprestasi / Gagal Bayar Kewajiban Kredit',
      category: 'Solvabilitas & Arus Kas',
      definition: 'Kondisi ketika debitur tidak mampu melunasi pokok maupun bunga pinjaman sesuai jadwal jatuh tempo perjanjian kredit (umumnya tunggakan > 90 hari atau kolektibilitas macet).',
      formula: 'Pemicu klaim penjaminan asuransi kredit oleh Bank Mitra ke Askrindo',
      laymanTip: 'Seluruh proses analisa ASCA bertujuan mencegah potensi default sejak sebelum polis penjaminan diterbitkan.'
    },
    Insolvency: {
      abbr: 'Insolvency',
      fullName: 'Insolvency / Insolvensi',
      idName: 'Ketidakmampuan Membayar Utang Jatuh Tempo',
      category: 'Solvabilitas & Arus Kas',
      definition: 'Kondisi keuangan berat ketika perusahaan tidak sanggup lagi melunasi utang-utang yang jatuh tempo (cash-flow insolvency) atau total utang melampaui total nilai asetnya (balance-sheet insolvency).',
      formula: 'Total Liabilitas > Total Aset atau Kas Habis Permanen',
      laymanTip: 'Tahap paling kritis yang berisiko berujung pada gugatan PKPU atau kepailitan di pengadilan niaga.'
    },

    // --- KATEGORI: SIMULASI SWCM & MAKRO ---
    ThroughTheCycle: {
      abbr: 'Through-the-Cycle',
      fullName: 'Through-the-Cycle (TTC) Credit Rating',
      idName: 'Analisa Lintas Siklus Ekonomi (Memisahkan Faktor Temporer)',
      category: 'Simulasi SWCM & Makro',
      definition: 'Metodologi penilaian kredit standar lembaga pemeringkat global yang melihat kemampuan bayar normal perusahaan melampaui gejolak jangka pendek (seperti pandemi COVID-19/PPKM atau shock komoditas sementara), bukan hanya menghakimi 1 titik tahun terburuk.',
      formula: 'Pemisahan dampak Gangguan Eksternal Temporer vs Fundamental Bisnis Normal',
      laymanTip: 'Mencegah penolakan salah sasaran terhadap perusahaan bagus yang sempat merugi akibat lockdown namun sudah pulih dan kembali mencetak laba.'
    },
    EventDriven: {
      abbr: 'Event-Driven',
      fullName: 'Event-Driven / External Shock Distress',
      idName: 'Tekanan Akibat Kejadian Eksternal Luar Biasa',
      category: 'Simulasi SWCM & Makro',
      definition: 'Penurunan kinerja keuangan yang dipicu kejadian eksternal spesifik di luar kendali manajemen (seperti lockdown pandemi, krisis kontainer, bencana, atau perubahan regulasi), bukan karena rusaknya model bisnis.',
      formula: 'Identifikasi korelasi penurunan kinerja dengan periode kejadian makro',
      laymanTip: 'Jika sudah ada bukti pemulihan pasca-kejadian (misal laba interim terbaru positif), kredit dapat dipertimbangkan secara bersyarat.'
    },
    Cyclical: {
      abbr: 'Cyclical',
      fullName: 'Cyclical Business / Economic Fluctuation',
      idName: 'Sifat Siklus (Naik-Turun Mengikuti Ekonomi/Musim)',
      category: 'Simulasi SWCM & Makro',
      definition: 'Karakteristik bisnis atau tekanan keuangan yang bergerak naik-turun mengikuti siklus ekonomi makro, musim panen/komoditas, atau siklus proyek.',
      formula: 'Evaluasi kinerja rata-rata lintas siklus ekonomi',
      laymanTip: 'Untuk bisnis siklikal, pastikan tenor kredit dan cadangan kas mampu melewati fase lesu (low season).'
    },
    ForceMajeure: {
      abbr: 'Force Majeure',
      fullName: 'Force Majeure (Keadaan Kahar)',
      idName: 'Kejadian Luar Biasa di Luar Kendali Manajemen',
      category: 'Simulasi SWCM & Makro',
      definition: 'Peristiwa tak terduga di luar kemampuan kendali perusahaan seperti pandemi nasional, bencana alam, perang, blokade pelabuhan, atau kebijakan penutupan darurat pemerintah.',
      formula: 'Faktor pengecualian / konteks eksternal dalam evaluasi risiko historis',
      laymanTip: 'Penting dicatat di Bagian E Input Data agar AI memahami akar penyebab kerugian historis secara adil.'
    },
    PPKM: {
      abbr: 'PPKM',
      fullName: 'Pemberlakuan Pembatasan Kegiatan Masyarakat (PSBB/Lockdown)',
      idName: 'Kebijakan Pembatasan Mobilitas Era Pandemi COVID-19',
      category: 'Simulasi SWCM & Makro',
      definition: 'Kebijakan pembatasan operasional usaha, jam buka, dan distribusi logistik oleh pemerintah Indonesia selama pandemi COVID-19 (2020–2022) yang berdampak luas pada omzet dan rantai pasok korporasi.',
      formula: 'Konteks makro historis laporan keuangan periode 2020–2022/2023',
      laymanTip: 'Jika kerugian debitur terjadi di periode ini, wajib verifikasi data pemulihan terbaru (2024/YTD) untuk menilai kondisi riil saat ini.'
    },
    PostAudit: {
      abbr: 'Post-Audit',
      fullName: 'Post-Audit / Subsequent Event Performance',
      idName: 'Perkembangan Kinerja Pasca Laporan Audited',
      category: 'Simulasi SWCM & Makro',
      definition: 'Data keuangan dan operasional terkini setelah tanggal neraca laporan keuangan audited terakhir (misalnya kinerja FY 2024/2025 saat lapkeu audited masih tahun 2023).',
      formula: 'Verifikasi Lapkeu Interim Terbaru + Rekening Koran 6 Bulan Terakhir',
      laymanTip: 'Sangat krusial untuk membuktikan apakah perusahaan sudah bangkit (turnaround) atau justru semakin memburuk sejak audit terakhir.'
    },
    Interim: {
      abbr: 'Interim',
      fullName: 'Interim Financial Statement (In-House / YTD)',
      idName: 'Laporan Keuangan Sementara / Tahun Berjalan',
      category: 'Simulasi SWCM & Makro',
      definition: 'Laporan keuangan yang diterbitkan sebelum akhir tahun buku penuh (misal per triwulan/semester atau posisi YTD berjalan) yang disusun manajemen untuk memantau kinerja terkini.',
      formula: 'Neraca & Laba Rugi posisi bulan berjalan (misal YTD Q3 / Semester I)',
      laymanTip: 'Wajib dikonfirmasi silang (cross-check) dengan mutasi Rekening Koran bank dan SPT Masa PPN agar keakuratannya terjamin.'
    },
    InHouse: {
      abbr: 'In-House',
      fullName: 'In-House / Unaudited Management Accounts',
      idName: 'Laporan Keuangan Internal (Belum Diaudit KAP)',
      category: 'Simulasi SWCM & Makro',
      definition: 'Laporan keuangan yang disusun secara internal oleh bagian akuntansi perusahaan dan belum melalui pemeriksaan independen dari Kantor Akuntan Publik (KAP).',
      formula: 'Status Audit = Unaudited / In-House',
      laymanTip: 'Dapat diterima untuk pemantauan cepat atau plafon tertentu, namun wajib diverifikasi mutasi rekening koran & pajak untuk validasi kebenaran angka.'
    },
    Audited: {
      abbr: 'Audited',
      fullName: 'Audited Financial Statement (KAP)',
      idName: 'Laporan Keuangan Telah Diaudit Akuntan Publik Independen',
      category: 'Simulasi SWCM & Makro',
      definition: 'Laporan keuangan tahunan yang telah diperiksa secara independen oleh Kantor Akuntan Publik (KAP) resmi dan dilengkapi opini audit (seperti WTP).',
      formula: 'Status Audit = Audited KAP dengan Opini WTP/WDP',
      laymanTip: 'Memiliki tingkat keandalan data paling tinggi dan memberikan poin maksimal pada penilaian kelengkapan data 5C.'
    },
    WTP: {
      abbr: 'WTP',
      fullName: 'Wajar Tanpa Pengecualian (Unqualified Opinion)',
      idName: 'Opini Audit Terbaik dari Kantor Akuntan Publik',
      category: 'Simulasi SWCM & Makro',
      definition: 'Pendapat auditor independen bahwa laporan keuangan perusahaan telah disajikan secara wajar dalam semua hal yang material sesuai Standar Akuntansi Keuangan (SAK) yang berlaku.',
      formula: 'Opini tertinggi dalam audit laporan keuangan KAP',
      laymanTip: 'Menunjukkan tata kelola pencatatan keuangan debitur transparan dan dapat dipercaya sebagai dasar analisa kredit.'
    },
    KAP: {
      abbr: 'KAP',
      fullName: 'Kantor Akuntan Publik',
      idName: 'Lembaga Auditor Keuangan Independen Resmi',
      category: 'Simulasi SWCM & Makro',
      definition: 'Badan usaha jasa akuntansi berizin resmi Kementerian Keuangan RI yang berwenang melakukan audit independen dan menerbitkan opini atas laporan keuangan perusahaan.',
      formula: 'Terdaftar di Kemenkeu RI / IAPI / OJK',
      laymanTip: 'Pastikan KAP penerbit laporan keuangan berstatus aktif dan terdaftar resmi (terutama KAP rekanan bank/OJK untuk plafon besar).'
    },
    YTD: {
      abbr: 'YTD',
      fullName: 'Year-to-Date',
      idName: 'Akumulasi Kinerja Sejak Awal Tahun Hingga Bulan Terkini',
      category: 'Simulasi SWCM & Makro',
      definition: 'Periode akumulasi kinerja keuangan mulai dari 1 Januari tahun berjalan hingga tanggal laporan terbaru (misal YTD September = akumulasi 9 bulan Jan–Sep).',
      formula: 'Akumulasi Jan s/d bulan posisi laporan berjalan',
      laymanTip: 'Saat membandingkan angka YTD (misal 6 atau 9 bulan) dengan setahun penuh, ingat untuk menyetahunkan (annualize) terlebih dahulu.'
    },
    FY: {
      abbr: 'FY',
      fullName: 'Full Year / Fiscal Year',
      idName: 'Tahun Buku Penuh (12 Bulan)',
      category: 'Simulasi SWCM & Makro',
      definition: 'Periode pelaporan keuangan penuh selama 12 bulan (umumnya 1 Januari hingga 31 Desember, misal FY 2024).',
      formula: 'Kinerja operasional penuh 12 bulan',
      laymanTip: 'Standar perbandingan utama antar tahun (misal FY 2022 vs FY 2023 vs FY 2024).'
    },
    StressTest: {
      abbr: 'Stress Test',
      fullName: 'Financial Stress-Testing',
      idName: 'Uji Ketahanan terhadap Guncangan Ekstrem',
      category: 'Simulasi SWCM & Makro',
      definition: 'Simulasi untuk menguji apakah arus kas dan modal kerja debitur tetap kuat membayar utang jika terjadi guncangan buruk seperti omzet anjlok, kurs melonjak, atau pembeli menunda bayar.',
      formula: 'Simulasi skenario Baseline vs Shock FX vs Severe Stress',
      laymanTip: 'Semakin baik hasil stress test, semakin kecil kemungkinan debitur macet saat ekonomi sedang sulit.'
    },
    Baseline: {
      abbr: 'Baseline',
      fullName: 'Baseline Scenario',
      idName: 'Skenario Dasar / Acuan Awal',
      category: 'Simulasi SWCM & Makro',
      definition: 'Titik acuan perhitungan awal yang menggunakan angka historis aktual debitur sebelum ditambahkan asumsi guncangan (shock) maupun skenario perbaikan.',
      formula: 'Parameter aktual tanpa penyesuaian ekstrem',
      laymanTip: 'Dipakai sebagai tolok ukur pembanding untuk melihat seberapa besar dampak shock atau efek positif mitigasi.'
    },
    Shock: {
      abbr: 'Shock',
      fullName: 'Macro / FX / Margin Shock',
      idName: 'Guncangan Mendadak (Kurs, Harga, atau Permintaan)',
      category: 'Simulasi SWCM & Makro',
      definition: 'Perubahan negatif yang terjadi secara tiba-tiba dan signifikan — misalnya depresiasi Rupiah (+10%–15%), kenaikan harga bahan baku impor, atau turunnya omzet mendadak.',
      formula: 'Parameter tekanan dalam simulator SWCM (FX Shock, Drop Sales, Margin Shock)',
      laymanTip: 'Mengukur seberapa sensitif keuntungan debitur bila terjadi gejolak pasar mendadak.'
    },
    ProForma: {
      abbr: 'Pro-Forma',
      fullName: 'Pro-Forma Financial Projection',
      idName: 'Proyeksi Keuangan Berbasis Asumsi / Skenario',
      category: 'Simulasi SWCM & Makro',
      definition: 'Perhitungan keuangan simulasi yang menggambarkan posisi laba rugi atau arus kas seandainya suatu transaksi kredit, restrukturisasi, atau pemulihan telah terjadi.',
      formula: 'Angka Historis + Penyesuaian Asumsi Fasilitas / Turnaround',
      laymanTip: 'Membantu komite melihat proyeksi kondisi debitur setelah kredit dicairkan dan mitigasi dijalankan.'
    },
    ForwardLooking: {
      abbr: 'Forward-Looking',
      fullName: 'Forward-Looking Credit Assessment',
      idName: 'Penilaian Berorientasi Masa Depan (Prospektif)',
      category: 'Simulasi SWCM & Makro',
      definition: 'Pendekatan analisa yang tidak hanya melihat data masa lalu (historis), tetapi memproyeksikan kemampuan bayar ke depan berdasarkan arus kas 12 bulan, kontrak aktif, dan prospek sektor.',
      formula: 'Proyeksi Cash Flow 12 Bulan + Prospek Industri + Kinerja Interim',
      laymanTip: 'Utang akan dibayar dari arus kas masa depan, sehingga analisa forward-looking wajib mendampingi rasio historis.'
    },
    SWOT: {
      abbr: 'SWOT',
      fullName: 'Strengths, Weaknesses, Opportunities, Threats',
      idName: 'Matriks Kekuatan, Kelemahan, Peluang & Ancaman',
      category: 'Simulasi SWCM & Makro',
      definition: 'Kerangka analisa strategis bisnis yang memetakan faktor internal (Kekuatan & Kelemahan) dan faktor eksternal pasar (Peluang & Ancaman) dari data riil debitur.',
      formula: 'Internal (S & W) + Eksternal (O & T)',
      laymanTip: 'Membantu analis melihat gambaran utuh daya saing perusahaan di luar sekadar angka neraca.'
    },
    BargainingPower: {
      abbr: 'Bargaining Power',
      fullName: 'Supplier & Buyer Bargaining Power',
      idName: 'Daya Tawar terhadap Pemasok & Pembeli',
      category: 'Simulasi SWCM & Makro',
      definition: 'Kekuatan posisi tawar perusahaan dalam menentukan harga jual, syarat tempo pembayaran ke pemasok (DOP), dan tempo tagihan ke pembeli (DOR).',
      formula: 'Tercermin dari tebalnya GPM serta perbandingan DOP vs DOR',
      laymanTip: 'Perusahaan dengan daya tawar kuat mampu menaikkan harga jual saat biaya naik dan mendapat tempo lebih longgar dari supplier.'
    },
    Outlook: {
      abbr: 'Outlook',
      fullName: 'Sector & Credit Outlook',
      idName: 'Prospek / Arah Perkembangan ke Depan',
      category: 'Simulasi SWCM & Makro',
      definition: 'Pandangan prospektif mengenai arah pertumbuhan industri dan tren risiko kredit debitur dalam 12 bulan ke depan (Positif, Stabil, atau Negatif).',
      formula: 'Evaluasi tren makro, permintaan sektor, dan struktur biaya',
      laymanTip: 'Sektor dengan outlook positif (kebutuhan pokok, infrastruktur prioritas) memiliki daya pulih lebih cepat dibanding sektor lesu.'
    },

    // --- KATEGORI: UNDERWRITING ASKRINDO ---
    Underwriting: {
      abbr: 'Underwriting',
      fullName: 'Credit Insurance Underwriting',
      idName: 'Proses Seleksi, Evaluasi & Penetapan Syarat Risiko Penjaminan',
      category: 'Underwriting Askrindo',
      definition: 'Rangkaian proses profesional untuk meneliti kelayakan calon debitur, mengukur tingkat risiko gagal bayar, menetapkan tarif premi (IJP), porsi coverage, dan merumuskan syarat pengaman (covenants) sebelum polis diterbitkan.',
      formula: 'Analisa 5C + DCC-SWCM + Forensik + Aktuaria -> Keputusan Akseptasi',
      laymanTip: 'Garda terdepan penjaga kualitas portofolio PT Askrindo agar premi yang diterima sepadan dengan risiko yang ditanggung.'
    },
    Underwriter: {
      abbr: 'Underwriter',
      fullName: 'Credit Risk Underwriter',
      idName: 'Analis Penilai & Penentu Kelayakan Risiko Penjaminan',
      category: 'Underwriting Askrindo',
      definition: 'Pejabat atau analis risiko profesional di perusahaan penjaminan/asuransi kredit yang bertugas menilai pengajuan kredit dari bank mitra dan menyusun rekomendasi akseptasi bagi Komite Pemutus.',
      formula: 'Penyusun Nota Analisa Underwriting & Struktur Mitigasi Risiko',
      laymanTip: 'Peran utama pengguna aplikasi ASCA dalam menjaga keseimbangan pertumbuhan bisnis dan kehati-hatian risiko.'
    },
    Coverage: {
      abbr: 'Coverage',
      fullName: 'Guarantee Coverage Percentage',
      idName: 'Persentase Porsi Risiko yang Dijamin Askrindo',
      category: 'Underwriting Askrindo',
      definition: 'Persentase bagian dari nilai pokok kredit yang dijamin oleh PT Askrindo jika debitur mengalami gagal bayar, sedangkan sisanya menjadi porsi risiko bersama Bank Mitra.',
      formula: 'Nilai Penjaminan = Plafond Kredit × Persentase Coverage (umumnya 40%–75%)',
      laymanTip: 'Pada Opsi Persetujuan Bersyarat, coverage diturunkan (misal 45%–55%) agar terjadi pembagian risiko (risk-sharing) yang adil dengan Bank Mitra.'
    },
    RiskSharing: {
      abbr: 'Risk-Sharing',
      fullName: 'Risk-Sharing / Co-Risk Participation',
      idName: 'Pembagian Risiko Bersama Bank Mitra',
      category: 'Underwriting Askrindo',
      definition: 'Prinsip di mana kerugian jika terjadi macet ditanggung bersama antara Askrindo (sesuai % coverage) dan Bank Mitra (sisa porsi tidak dijamin) agar bank tetap disiplin memantau debitur.',
      formula: 'Porsi Bank Mitra = 100% - Persentase Coverage Askrindo',
      laymanTip: 'Mencegah moral hazard: bank penyalur kredit tetap memiliki kepentingan langsung ("skin-in-the-game") untuk menjaga kredit tetap lancar.'
    },
    SkinInTheGame: {
      abbr: 'Skin-in-the-Game',
      fullName: 'Bank / Owner Skin-in-the-Game',
      idName: 'Keterlibatan Risiko Langsung Pemilik / Bank Mitra',
      category: 'Underwriting Askrindo',
      definition: 'Istilah keuangan yang berarti pihak pemberi kredit (Bank) atau pemilik perusahaan (UBO) ikut menanggung kerugian finansial nyata jika bisnis gagal, sehingga terdorong menjaga kinerja tetap sehat.',
      formula: 'Porsi tidak dijamin Bank Mitra + Modal Sendiri / PG Pemilik',
      laymanTip: 'Semakin besar skin-in-the-game bank & pemilik usaha, semakin kecil risiko penyalahgunaan dana kredit.'
    },
    MoralHazard: {
      abbr: 'Moral Hazard',
      fullName: 'Credit Moral Hazard',
      idName: 'Risiko Kelalaian / Penyalahgunaan Karena Merasa Dijamin',
      category: 'Underwriting Askrindo',
      definition: 'Risiko perilaku di mana debitur kurang disiplin membayar utang atau bank kurang ketat melakukan pengawasan karena merasa risiko kerugiannya sudah ditutup oleh asuransi kredit.',
      formula: 'Dimitigasi lewat Risk-Sharing, Escrow, Tranching & Personal Guarantee',
      laymanTip: 'Ditekan dengan cara pembagian risiko yang seimbang, penguncian arus kas, dan jaminan pribadi pemilik pengendali.'
    },
    Plafond: {
      abbr: 'Plafond',
      fullName: 'Credit Facility Limit / Plafond',
      idName: 'Batas Maksimum Fasilitas Pinjaman Kredit',
      category: 'Underwriting Askrindo',
      definition: 'Nilai maksimal kredit dalam Rupiah (atau ekuivalen valas) yang disetujui bank untuk dapat ditarik oleh debitur sesuai perjanjian kredit.',
      formula: 'Plafond Maksimal <= Kebutuhan Modal Kerja Riil / Kapasitas Bayar',
      laymanTip: 'Plafond yang terlalu besar melebihi kebutuhan modal kerja (over-financing) rawan disalahgunakan debitur untuk keperluan di luar bisnis.'
    },
    OverFinancing: {
      abbr: 'Over-Financing',
      fullName: 'Over-Financing Risk',
      idName: 'Pembiayaan Berlebih Melampaui Kebutuhan Usaha',
      category: 'Underwriting Askrindo',
      definition: 'Kondisi ketika plafond kredit yang diberikan melebihi kebutuhan riil modal kerja atau kemampuan kapasitas bayar debitur.',
      formula: 'Plafond Diajukan > Sustainable Credit Limit',
      laymanTip: 'Kelebihan dana pinjaman sering memicu penyimpangan penggunaan dana (side-streaming) dan beban bunga berlebih.'
    },
    Tenor: {
      abbr: 'Tenor',
      fullName: 'Credit Facility Tenor / Maturity Period',
      idName: 'Jangka Waktu Fasilitas Kredit hingga Jatuh Tempo',
      category: 'Underwriting Askrindo',
      definition: 'Lamanya periode waktu pinjaman (dalam hari atau bulan) sejak pencairan kredit sampai kewajiban harus dilunasi penuh kepada bank.',
      formula: 'Idealnya Tenor Fasilitas >= Gross Operating Cycle (DOI + DOR)',
      laymanTip: 'Tenor kredit modal kerja wajib selaras dengan kecepatan perputaran barang dan penagihan piutang agar tidak terjadi tenor mismatch.'
    },
    Tranching: {
      abbr: 'Tranching',
      fullName: 'Phased Drawdown / Tranching Facility',
      idName: 'Pencairan Kredit Bertahap Berbasis Kinerja',
      category: 'Underwriting Askrindo',
      definition: 'Strategi membagi total plafond kredit menjadi beberapa tahap pencairan kecil (misal Tranche 1 sebesar 30%–40%, Tranche 2 cair hanya jika pembayaran Tranche 1 lancar dan syarat terpenuhi).',
      formula: 'Total Plafond dibagi 2–3 Tranche (Tahapan Drawdown)',
      laymanTip: 'Cara paling efektif dan realistis untuk menguji disiplin debitur secara langsung sambil membatasi eksposur awal Askrindo.'
    },
    Drawdown: {
      abbr: 'Drawdown',
      fullName: 'Credit Facility Drawdown',
      idName: 'Penarikan / Pencairan Dana Fasilitas Kredit',
      category: 'Underwriting Askrindo',
      definition: 'Tindakan debitur menarik sebagian atau seluruh dana dari plafond kredit yang telah disetujui bank untuk membiayai transaksi usaha.',
      formula: 'Pencairan dilakukan per dokumen PO / Invoice terverifikasi',
      laymanTip: 'Drawdown bertahap mencegah dana menganggur atau dialihkan ke luar transaksi yang dibiayai.'
    },
    ConditionPrecedent: {
      abbr: 'Condition Precedent',
      fullName: 'Conditions Precedent (CP)',
      idName: 'Syarat Wajib Sebelum Pencairan / Penerbitan Polis',
      category: 'Underwriting Askrindo',
      definition: 'Daftar persyaratan mutlak yang HARUS dipenuhi dan dibuktikan oleh debitur/bank terlebih dahulu sebelum sertifikat penjaminan efektif atau kredit boleh dicairkan.',
      formula: 'Pra-syarat legal & operasional sebelum drawdown tahap pertama',
      laymanTip: 'Contoh nyata: verifikasi rekening koran 6 bulan, pengikatan agunan HT/Fidusia, pembukaan rekening escrow, dan penandatanganan PG.'
    },
    SinkingFund: {
      abbr: 'Sinking Fund',
      fullName: 'Debt Service Reserve / Sinking Fund',
      idName: 'Dana Cadangan Pelunasan Bertahap Terblokir',
      category: 'Underwriting Askrindo',
      definition: 'Dana cadangan tunai yang dibentuk secara bertahap (misal pemotongan 5%–15% dari setiap pencairan termin/penjualan yang masuk ke escrow) dan diblokir di bank khusus untuk menjamin pelunasan kredit.',
      formula: 'Akumulasi 10%–20% dari porsi penjaminan secara bertahap',
      laymanTip: 'Jauh lebih realistis daripada menyuruh debitur menyetor kas besar di muka, karena dananya terbentuk otomatis dari hasil usaha.'
    },
    DividendLock: {
      abbr: 'Dividend Lock',
      fullName: 'Dividend & Capex Lock Covenant',
      idName: 'Larangan Pembagian Dividen & Penarikan Modal Pemilik',
      category: 'Underwriting Askrindo',
      definition: 'Klausul perjanjian kredit yang melarang pemegang saham menarik keuntungan (dividen) atau melakukan belanja investasi non-rutin selama fasilitas kredit masih berjalan dan rasio belum pulih.',
      formula: 'Negative Covenant dalam Perjanjian Kredit / SPP',
      laymanTip: 'Memastikan seluruh laba yang dihasilkan perusahaan tetap berada di dalam kas perusahaan untuk memperkuat modal dan melunasi kredit.'
    },
    Subordination: {
      abbr: 'Subordination',
      fullName: 'Shareholder Loan Subordination',
      idName: 'Subordinasi Utang Pemegang Saham (Quasi-Equity)',
      category: 'Underwriting Askrindo',
      definition: 'Kesepakatan hukum bahwa utang perusahaan kepada pemegang saham/afiliasi tidak boleh dibayar kembali sebelum seluruh kredit bank dan penjaminan Askrindo lunas 100%.',
      formula: 'Utang Pemegang Saham diperlakukan setara modal tambahan (Quasi-Equity)',
      laymanTip: 'Memperkuat struktur permodalan secara realistis tanpa memaksa debitur mencari uang tunai baru di luar kemampuan.'
    },
    QuasiEquity: {
      abbr: 'Quasi-Equity',
      fullName: 'Quasi-Equity (Semi-Modal Sendiri)',
      idName: 'Pinjaman Pemegang Saham yang Disetarakan Modal',
      category: 'Underwriting Askrindo',
      definition: 'Utang jangka panjang dari pemegang saham yang telah disubordinasikan secara hukum sehingga berfungsi sebagai penyangga modal tambahan bagi kreditur bank.',
      formula: 'Ekuitas Efektif = Ekuitas Neraca + Utang Pemegang Saham Tersubordinasi',
      laymanTip: 'Membantu memperbaiki rasio DER secara efektif dan membuktikan komitmen jangka panjang pemilik perusahaan.'
    },
    Pricing: {
      abbr: 'Pricing',
      fullName: 'Risk-Based IJP Pricing',
      idName: 'Penetapan Tarif Premi IJP Berbasis Risiko',
      category: 'Underwriting Askrindo',
      definition: 'Penentuan besaran tarif Imbal Jasa Penjaminan (IJP) yang disesuaikan dengan tingkat risiko (rating & Expected Loss) debitur agar cukup menutup potensi klaim dan biaya operasional.',
      formula: 'Tarif IJP >= Break-Even IJP (PD × LGD × Loading Biaya)',
      laymanTip: 'Risiko lebih tinggi harus diimbangi penyesuaian tarif premi, penurunan porsi coverage, atau tambahan jaminan.'
    },
    RiskAppetite: {
      abbr: 'Risk Appetite',
      fullName: 'Corporate Risk Appetite',
      idName: 'Selera / Batas Toleransi Risiko Perusahaan',
      category: 'Underwriting Askrindo',
      definition: 'Tingkat dan jenis risiko maksimal yang bersedia diterima PT Askrindo sesuai kebijakan Direksi dan strategi portofolio untuk mencapai target bisnis secara sehat.',
      formula: 'Diatur dalam kebijakan RAC, limit sektor, dan kewenangan Komite',
      laymanTip: 'Pengajuan di luar risk appetite wajib ditolak atau direstrukturisasi berat agar masuk kembali ke batas toleransi.'
    },
    RiskPosture: {
      abbr: 'Risk Posture',
      fullName: 'Debtor Credit Risk Posture',
      idName: 'Postur / Tingkat Risiko Keseluruhan Debitur',
      category: 'Underwriting Askrindo',
      definition: 'Klasifikasi cepat tingkat bahaya risiko debitur hasil sintesis AI (LOW, MODERATE, ELEVATED, hingga CRITICAL).',
      formula: 'LOW / MODERATE = Terkendali; ELEVATED = Waspada; CRITICAL = Risiko Sangat Tinggi',
      laymanTip: 'Memberi sinyal visual instan seberapa ketat struktur pengaman yang diperlukan.'
    },
    Verdict: {
      abbr: 'Verdict',
      fullName: 'AI Underwriting Verdict',
      idName: 'Opini / Keputusan Rekomendasi Akhir Underwriting',
      category: 'Underwriting Askrindo',
      definition: 'Kesimpulan sikap underwriting yang merangkum hasil seluruh pengujian kuantitatif, forensik, eksternal, dan 5C (Layak Dijamin, Persetujuan Bersyarat Ketat, atau Tolak/Restrukturisasi).',
      formula: 'Keputusan sintesis berbasis data riil debitur',
      laymanTip: 'Menjadi dasar pertimbangan utama bagi Analis, Reviewer, dan Komite Pemutus Asuransi Kredit.'
    },
    EarlyWarning: {
      abbr: 'Early Warning',
      fullName: 'Early Warning System (EWS)',
      idName: 'Sistem Peringatan Dini Pemburukan Kredit',
      category: 'Underwriting Askrindo',
      definition: 'Indikator dan protokol pemantauan rutin (rekening koran, rasio interim, keterlambatan bayar buyer) untuk mendeteksi tanda-tanda masalah jauh sebelum debitur benar-benar gagal bayar.',
      formula: 'Monitoring bulanan/triwulanan atas trigger covenant',
      laymanTip: 'Semakin cepat gejala masalah terdeteksi, semakin besar peluang kredit diselamatkan tanpa klaim.'
    },
    RedFlag: {
      abbr: 'Red Flag',
      fullName: 'Underwriting Red Flag',
      idName: 'Bendera Merah / Sinyal Peringatan Kritis',
      category: 'Underwriting Askrindo',
      definition: 'Temuan anomali serius dalam data keuangan, legal, karakter, atau struktur transaksi yang berpotensi memicu gagal bayar atau kecurangan (fraud).',
      formula: 'Misal: GPM negatif, lonjakan utang pendek ekstrem, selisih data bank vs audited, blacklist',
      laymanTip: 'Setiap Red Flag wajib diklarifikasi tuntas melalui OTS/dokumen pendukung sebelum keputusan diambil.'
    },
    CriticalPoints: {
      abbr: 'Critical Points',
      fullName: 'Underwriting Critical Points',
      idName: 'Poin-Poin Temuan Kritis Penentu Keputusan',
      category: 'Underwriting Askrindo',
      definition: 'Ringkasan risiko paling krusial dari kondisi keuangan, siklus kas, dan struktur fasilitas debitur yang wajib menjadi perhatian utama Komite Pemutus.',
      formula: 'Sintesis kelemahan terbesar dari laporan keuangan & struktur kredit',
      laymanTip: 'Setiap Critical Point harus memiliki pasangan syarat mitigasi yang konkret agar risiko tertutup.'
    },
    DueDiligence: {
      abbr: 'Due Diligence',
      fullName: 'Credit & Legal Due Diligence',
      idName: 'Uji Tuntas & Pemeriksaan Mendalam Debitur',
      category: 'Underwriting Askrindo',
      definition: 'Proses verifikasi menyeluruh atas kebenaran dokumen keuangan, legalitas usaha, eksistensi fisik gudang/aset, rekam jejak pemilik, dan keabsahan kontrak kerja debitur.',
      formula: 'Verifikasi dokumen + OTS + Trade Checking (Supplier & Buyer)',
      laymanTip: 'Memastikan kondisi di lapangan 100% sesuai dengan yang dilaporkan di atas kertas.'
    },
    OTS: {
      abbr: 'OTS',
      fullName: 'On The Spot Inspection (Site Visit)',
      idName: 'Kunjungan & Verifikasi Lapangan Langsung',
      category: 'Underwriting Askrindo',
      definition: 'Pemeriksaan fisik langsung oleh analis/bank ke lokasi kantor, pabrik, gudang persediaan, dan lokasi aset agunan debitur untuk memastikan usaha berjalan nyata.',
      formula: 'Berita Acara OTS + Foto Geotagging + Wawancara Manajemen',
      laymanTip: 'Mencegah risiko debitur fiktif, stok gudang kosong/rusak, atau agunan bermasalah di lapangan.'
    },
    KPI: {
      abbr: 'KPI',
      fullName: 'Key Performance Indicator',
      idName: 'Indikator Kinerja Terukur',
      category: 'Underwriting Askrindo',
      definition: 'Tolok ukur angka spesifik yang digunakan untuk mengevaluasi apakah debitur berhasil menjalankan rencana perbaikan/covenant pada periode 30/60/90 hari.',
      formula: 'Target terukur (misal GPM >= 12%, DOR <= 45 hari, Escrow 100%)',
      laymanTip: 'Menjadikan syarat mitigasi bisa diawasi secara objektif, bukan sekadar janji lisan.'
    },
    DualStage: {
      abbr: 'Dual-Stage',
      fullName: 'Dual-Stage Underwriting Decision Framework',
      idName: 'Kerangka Keputusan 2-Tahap (Evaluasi Awal & Opsi Bersyarat)',
      category: 'Underwriting Askrindo',
      definition: 'Metode penyajian keputusan ASCA yang memisahkan (1) penilaian objektif kondisi eksisting dan (2) skema Opsi Persetujuan Bersyarat dengan covenants ketat apabila Komite tetap hendak menyetujui secara selektif.',
      formula: 'Tahap 1: Keputusan Objektif | Tahap 2: Opsi Persetujuan Bersyarat (Risk-Sharing 35%–75%)',
      laymanTip: 'Memberi ruang fleksibilitas bisnis yang tetap aman dan terukur bagi Komite Pemutus.'
    },
    FiveC: {
      abbr: '5C',
      fullName: '5C Credit Analysis (Character, Capacity, Capital, Collateral, Condition)',
      idName: 'Analisa 5 Pilar Kelayakan Kredit',
      category: 'Underwriting Askrindo',
      definition: 'Standar penilaian kredit perbankan menyeluruh yang mencakup Karakter/Integritas (Character), Kapasitas Bayar (Capacity), Permodalan (Capital), Agunan (Collateral), dan Kondisi Ekonomi/Sektor (Condition).',
      formula: 'Skor Terpadu 47 Parameter 5C Askrindo (skala 0–100)',
      laymanTip: 'Menilai sisi kualitatif & kuantitatif secara seimbang sehingga tidak hanya melihat neraca semata.'
    },
    Character: {
      abbr: 'Character',
      fullName: '5C Pillar: Character (Karakter & Integritas)',
      idName: 'Integritas, Rekam Jejak & Kepatuhan Debitur',
      category: 'Underwriting Askrindo',
      definition: 'Pilar 5C yang menilai kejujuran, reputasi bisnis, riwayat kredit SLIK OJK, status sengketa pengadilan (SIPP), keanggotaan asosiasi, dan pemberitaan media terhadap debitur dan pengurus.',
      formula: 'SLIK OJK + SIPP + Asosiasi + Media Screening + Riwayat Klaim',
      laymanTip: 'Debitur berkarakter buruk (tidak jujur/blacklist) tetap sangat berbahaya meskipun laporan keuangannya tampak bagus.'
    },
    Capacity: {
      abbr: 'Capacity',
      fullName: '5C Pillar: Capacity (Kapasitas Usaha & Bayar)',
      idName: 'Kemampuan Operasional & Arus Kas Melunasi Utang',
      category: 'Underwriting Askrindo',
      definition: 'Pilar 5C yang mengukur kemampuan manajemen menjalankan bisnis, mencetak laba, memutar persediaan/piutang, serta menghasilkan arus kas (DSCR) untuk membayar cicilan kredit.',
      formula: 'Pengalaman Manajemen + Profitabilitas + DSCR + Siklus Kas',
      laymanTip: 'Sumber pelunasan utama kredit (first way out) selalu berasal dari kapasitas usaha debitur.'
    },
    Capital: {
      abbr: 'Capital',
      fullName: '5C Pillar: Capital (Struktur Permodalan)',
      idName: 'Kekuatan Modal Sendiri & Solvabilitas Debitur',
      category: 'Underwriting Askrindo',
      definition: 'Pilar 5C yang menilai seberapa besar modal sendiri (ekuitas) pemilik yang tertanam di perusahaan dibandingkan total utang (DER/DAR) untuk menyerap potensi kerugian.',
      formula: 'Ekuitas, DER, DAR, dan Rasio Erosi Saldo Laba',
      laymanTip: 'Modal sendiri yang kuat menunjukkan keseriusan pemilik dan menjadi bantalan ketika bisnis mengalami tekanan.'
    },
    Condition: {
      abbr: 'Condition',
      fullName: '5C Pillar: Condition (Kondisi Ekonomi & Sektor)',
      idName: 'Kondisi Makroekonomi, Industri & Regulasi Usaha',
      category: 'Underwriting Askrindo',
      definition: 'Pilar 5C yang mengevaluasi prospek sektor industri debitur, tingkat NPL sektor, persaingan pasar, serta faktor eksternal makro (kurs, suku bunga, kebijakan pemerintah).',
      formula: 'Prospek Sektor + NPL Industri + Konteks Makroekonomi',
      laymanTip: 'Memastikan usaha debitur beroperasi di industri yang sehat dan mampu beradaptasi terhadap dinamika pasar.'
    },
    Uninsurable: {
      abbr: 'Uninsurable',
      fullName: 'Uninsurable Risk',
      idName: 'Risiko Belum Layak Dijamin (Tanpa Restrukturisasi)',
      category: 'Underwriting Askrindo',
      definition: 'Status risiko yang melampaui batas toleransi penerimaan penjaminan asuransi kredit pada struktur pengajuan awal, sehingga membutuhkan penolakan atau perombakan struktur menyeluruh.',
      formula: 'Rating D/DDD atau terdapat fatal red flag tanpa mitigasi',
      laymanTip: 'Dapat berubah menjadi layak bersyarat jika terdapat perbaikan kinerja riil (turnaround) dan struktur pengaman ketat.'
    },
    Precautionary: {
      abbr: 'Precautionary',
      fullName: 'Precautionary Risk Grade',
      idName: 'Peringkat Perhatian Khusus / Kehati-Hatian Ekstra',
      category: 'Underwriting Askrindo',
      definition: 'Kelas risiko menengah-bawah di mana debitur masih beroperasi namun memiliki kelemahan rasio/siklus kas tertentu sehingga memerlukan syarat tambahan dan pengawasan berkala.',
      formula: 'Skala Rating BB/B pada matriks risiko ASCA',
      laymanTip: 'Memerlukan penguatan agunan tambahan dan covenants pengendalian arus kas.'
    },
    Substandard: {
      abbr: 'Substandard',
      fullName: 'Substandard Credit Quality',
      idName: 'Kualitas Risiko Kurang Lancar / Di Bawah Standar',
      category: 'Underwriting Askrindo',
      definition: 'Kategori kualitas kredit di bawah standar kelayakan normal (setara Kol 3 / Rating CCC) dengan indikasi tekanan likuiditas atau margin yang signifikan.',
      formula: 'Skor komposit rendah dengan beberapa pelanggaran RAC',
      laymanTip: 'Tidak layak dijamin secara standar; hanya bisa dipertimbangkan dengan restrukturisasi skema dan risk-sharing ketat.'
    },
    Doubtful: {
      abbr: 'Doubtful',
      fullName: 'Doubtful Credit Quality',
      idName: 'Kualitas Risiko Diragukan (Potensi Macet Tinggi)',
      category: 'Underwriting Askrindo',
      definition: 'Klasifikasi kualitas kredit berisiko sangat tinggi (setara Kol 4 / Rating CC-DD) di mana kemampuan pelunasan debitur diragukan tanpa perbaikan fundamental yang terverifikasi.',
      formula: 'Defisit kas kronis, erosi modal berat, atau pelanggaran RAC mayor',
      laymanTip: 'Wajib verifikasi bukti turnaround terbaru atau ditolak untuk melindungi portofolio penjaminan.'
    },
    FastTrack: {
      abbr: 'Fast-Track',
      fullName: 'Fast-Track Approval',
      idName: 'Jalur Persetujuan Cepat (Debitur Prima)',
      category: 'Underwriting Askrindo',
      definition: 'Proses percepatan akseptasi penjaminan bagi debitur berkualitas sangat baik (Rating AAA/AA) yang seluruh rasio keuangan, arus kas, dan 5C-nya melampaui standar RAC.',
      formula: 'Skor komposit sangat tinggi tanpa temuan red flag',
      laymanTip: 'Meningkatkan kecepatan layanan (SLA) kepada bank mitra untuk portofolio debitur unggulan.'
    },
    HardCap: {
      abbr: 'Hard-Cap',
      fullName: 'Hard-Cap Limit / Coverage Ceiling',
      idName: 'Batas Atas Mutlak yang Tidak Boleh Dilampaui',
      category: 'Underwriting Askrindo',
      definition: 'Pembatasan maksimum secara tegas (baik pada nilai plafond, porsi coverage, maupun rating maksimum) yang tidak dapat dinaikkan sebelum penyebab risiko diselesaikan.',
      formula: 'Batas maksimum ketat berdasarkan aturan RAC / skor',
      laymanTip: 'Melindungi perusahaan dari pemberian porsi jaminan berlebih pada kasus berisiko tinggi.'
    },
    SubLimit: {
      abbr: 'Sub-Limit',
      fullName: 'Facility Sub-Limit',
      idName: 'Batas Bagian di Dalam Total Plafond Kredit',
      category: 'Underwriting Askrindo',
      definition: 'Pembatasan nominal terpisah untuk masing-masing jenis penggunaan fasilitas (misal sub-limit SCF dan sub-limit Forex/KMK) di dalam satu plafon gabungan.',
      formula: 'Jumlah Sub-Limit <= Total Plafond Induk',
      laymanTip: 'Memastikan debitur tidak menggunakan seluruh plafon untuk satu jenis transaksi berisiko tinggi saja.'
    },
    BackToBack: {
      abbr: 'Back-to-Back',
      fullName: 'Back-to-Back Financing / Collateral',
      idName: 'Skema Pembiayaan Terkait Langsung 1-on-1 dengan Transaksi/Kas',
      category: 'Underwriting Askrindo',
      definition: 'Struktur pembiayaan yang terikat langsung satu-banding-satu dengan kontrak/L/C pembeli terpercaya atau dijamin penuh dengan simpanan tunai/deposito terblokir.',
      formula: 'Setiap pencairan dikaitkan langsung dengan kontrak bayar atau agunan kas',
      laymanTip: 'Menurunkan risiko penyalahgunaan dana secara drastis karena sumber pelunasan sudah terkunci.'
    },
    LossAbsorbing: {
      abbr: 'Loss-Absorbing',
      fullName: 'Loss-Absorbing Buffer / Equity',
      idName: 'Kemampuan Menyerap Kerugian',
      category: 'Underwriting Askrindo',
      definition: 'Kapasitas modal sendiri (ekuitas) atau cadangan jaminan untuk menahan dampak kerugian operasional tanpa langsung menyebabkan gagal bayar ke kreditur.',
      formula: 'Tercermin dari tebalnya Ekuitas & Rasio DAR/DER',
      laymanTip: 'Semakin tebal bantalan loss-absorbing, semakin aman posisi bank dan Askrindo sebagai penjamin.'
    },
    TakeOver: {
      abbr: 'Take Over',
      fullName: 'Credit Take Over (Pengambilalihan Kredit)',
      idName: 'Pengalihan Fasilitas Kredit dari Bank Lain',
      category: 'Underwriting Askrindo',
      definition: 'Proses pemindahan fasilitas pinjaman debitur yang sedang berjalan dari bank lama ke bank mitra baru, sering disertai tambahan plafond (top-up) atau perbaikan suku bunga.',
      formula: 'Parameter khusus dalam evaluasi 5C Askrindo',
      laymanTip: 'Pada kredit take over, wajib periksa riwayat pembayaran di bank sebelumnya (SLIK & rekening koran 12 bulan) untuk memastikan bukan kredit bermasalah yang dipindahkan.'
    },
    Treaty: {
      abbr: 'Treaty',
      fullName: 'Reinsurance Treaty Agreement',
      idName: 'Dukungan Reasuransi Otomatis Berdasarkan Perjanjian',
      category: 'Underwriting Askrindo',
      definition: 'Perjanjian reasuransi otomatis antara PT Askrindo dengan perusahaan reasuransi untuk membagi sebagian risiko penjaminan yang masuk sesuai batas kapasitas treaty.',
      formula: 'Sebaran risiko otomatis antara retensi sendiri Askrindo & Reasuradur',
      laymanTip: 'Membantu menyebarkan risiko klaim besar agar tidak seluruhnya membebani modal sendiri Askrindo.'
    },
    Facultative: {
      abbr: 'Facultative',
      fullName: 'Facultative Reinsurance',
      idName: 'Reasuransi Kasus per Kasus (Di Atas Kapasitas Otomatis)',
      category: 'Underwriting Askrindo',
      definition: 'Penempatan reasuransi secara khusus per kasus debitur kepada perusahaan reasuransi ketika nilai plafon melebihi kapasitas otomatis (treaty) atau profil risikonya khusus.',
      formula: 'Memerlukan persetujuan akseptasi terpisah dari Reasuradur sebelum polis terbit',
      laymanTip: 'Pastikan konfirmasi dukungan fakultatif sudah diterima tertulis sebelum penjaminan efektif.'
    },
    Watchlist: {
      abbr: 'Watchlist',
      fullName: 'Credit Risk Watchlist',
      idName: 'Daftar Pantauan Khusus Risiko',
      category: 'Underwriting Askrindo',
      definition: 'Daftar debitur yang menunjukkan sinyal pelemahan awal sehingga memerlukan pemantauan intensif, kunjungan lapangan berkala, dan review laporan keuangan lebih sering.',
      formula: 'Pemicu Early Warning System sebelum jatuh ke NPL',
      laymanTip: 'Memungkinkan tindakan penyelamatan dini bersama bank mitra.'
    },
    Blacklist: {
      abbr: 'Blacklist',
      fullName: 'Blacklist / Daftar Hitam',
      idName: 'Daftar Hitam Pelanggaran Etika / Gagal Bayar',
      category: 'Underwriting Askrindo',
      definition: 'Catatan sanksi resmi dari asosiasi industri, bank sentral (DHN BI), atau lembaga berwenang terhadap perusahaan yang melakukan wanprestasi berat, penipuan, atau pelanggaran serius.',
      formula: 'Fatal Red Flag (Auto-Reject pada penilaian karakter 5C)',
      laymanTip: 'Debitur berstatus blacklist dilarang dijamin karena risiko karakter/integritas sangat tinggi.'
    },
    Benchmark: {
      abbr: 'Benchmark',
      fullName: 'Industry & RAC Benchmark',
      idName: 'Tolok Ukur Pembanding Standar Industri',
      category: 'Underwriting Askrindo',
      definition: 'Angka acuan standar sehat dari industri sejenis atau pedoman RAC Askrindo yang dipakai untuk menilai apakah rasio debitur tergolong baik, cukup, atau lemah.',
      formula: 'Perbandingan Rasio Aktual Debitur vs Ambang Batas Standar',
      laymanTip: 'Membantu menilai kinerja debitur secara objektif sesuai karakteristik sektor usahanya.'
    },
    Threshold: {
      abbr: 'Threshold',
      fullName: 'Covenant / Risk Threshold',
      idName: 'Ambang Batas Minimal / Maksimal yang Dipersyaratkan',
      category: 'Underwriting Askrindo',
      definition: 'Nilai batas numerik tegas yang ditetapkan dalam covenant atau RAC (contoh: GPM >= 12%, DSCR >= 1,25x, DER <= 3,5x) sebagai batas aman kepatuhan debitur.',
      formula: 'Batas numerik kepatuhan rasio',
      laymanTip: 'Pelanggaran terhadap threshold memicu hak evaluasi ulang atau pembatasan pencairan fasilitas.'
    },
    Roadmap: {
      abbr: 'Roadmap',
      fullName: '30/60/90-Day Mitigation Action Roadmap',
      idName: 'Peta Jalan Langkah Aksi Mitigasi Bertahap',
      category: 'Underwriting Askrindo',
      definition: 'Rencana kerja berurutan dalam jangka waktu 30, 60, hingga 90 hari berisi langkah konkret pra-akseptasi, pengikatan legal, hingga monitoring pasca pencairan.',
      formula: 'Fase 1 (Pra-Akseptasi) -> Fase 2 (Strukturisasi) -> Fase 3 (Monitoring)',
      laymanTip: 'Memastikan rekomendasi komite langsung ditindaklanjuti secara disiplin dengan tenggat jelas.'
    },
    Copilot: {
      abbr: 'Copilot',
      fullName: 'ASCA AI Credit Copilot',
      idName: 'Asisten Interaktif AI Underwriting Berbasis Data Riil',
      category: 'Underwriting Askrindo',
      definition: 'Fitur obrolan AI interaktif yang membaca seluruh dossier angka debitur aktif untuk membantu analis membedah rasio, mensimulasikan skenario what-if, dan menyusun draft surat klarifikasi ke bank mitra.',
      formula: 'Terhubung langsung ke seluruh data proyek aktif',
      laymanTip: 'Gunakan tombol Copilot di pojok kanan bawah kapan saja untuk bertanya atau meminta simulasi cepat.'
    },
    OCR: {
      abbr: 'OCR',
      fullName: 'AI Optical Character Recognition',
      idName: 'Teknologi Pembacaan & Ekstraksi Otomatis PDF/Foto Lapkeu',
      category: 'Underwriting Askrindo',
      definition: 'Teknologi kecerdasan buatan yang membaca dokumen scan PDF atau foto Laporan Keuangan dan langsung memindahkan seluruh angka Neraca & Laba Rugi ke form input ASCA.',
      formula: 'Scan PDF/Gambar -> Ekstraksi Otomatis 28 Pos Keuangan',
      laymanTip: 'Mempercepat input data secara drastis dan mengurangi risiko salah ketik manual.'
    },

    // --- KATEGORI: AGUNAN, LEGAL & TRADE ---
    Collateral: {
      abbr: 'Collateral',
      fullName: 'Credit Collateral (Primary & Additional)',
      idName: 'Agunan / Jaminan Kredit (Pokok & Tambahan)',
      category: 'Agunan, Legal & Trade',
      definition: 'Aset fisik maupun non-fisik yang diserahkan debitur dan diikat secara hukum sebagai sumber pelunasan kedua (second way out) apabila arus kas usaha debitur gagal membayar kredit.',
      formula: 'Agunan Pokok (Objek Dibiayai/Stok/Piutang) + Agunan Tambahan (Tanah/Bangunan/Kas)',
      laymanTip: 'Agunan yang kuat dan diikat sempurna menurunkan LGD (tingkat kerugian) secara signifikan.'
    },
    Escrow: {
      abbr: 'Escrow',
      fullName: 'Escrow Account (Rekening Penampungan Khusus)',
      idName: 'Rekening Penampungan Terkunci di Bank Mitra',
      category: 'Agunan, Legal & Trade',
      definition: 'Rekening bank khusus yang berada di bawah kontrol Bank Mitra untuk menampung 100% uang pembayaran dari pembeli/proyek, yang secara otomatis diprioritaskan melunasi kewajiban kredit sebelum sisanya dicairkan ke debitur.',
      formula: '100% Cash In Pembeli -> Rekening Escrow -> Auto-Debet Pelunasan Kredit',
      laymanTip: 'Pengaman arus kas terbaik untuk mencegah penyalahgunaan uang hasil penjualan oleh debitur.'
    },
    StandingInstruction: {
      abbr: 'Standing Instruction',
      fullName: 'Irrevocable Standing Instruction (SI)',
      idName: 'Instruksi Tetap Pemindahbukuan Otomatis Tidak Dapat Dibatalkan',
      category: 'Agunan, Legal & Trade',
      definition: 'Surat kuasa tertulis dari debitur kepada bank (bersifat tidak dapat dicabut sepihak selama kredit aktif) untuk secara otomatis memotong/mendebet dana di rekening escrow guna membayar cicilan, bunga, atau sinking fund.',
      formula: 'Auto-debet otomatis pada tanggal jatuh tempo atau saat dana masuk',
      laymanTip: 'Memastikan pembayaran ke bank berjalan otomatis tanpa menunggu kerelaan debitur mentransfer manual.'
    },
    HakTanggungan: {
      abbr: 'HT',
      fullName: 'Hak Tanggungan (HT Peringkat I / SKMHT / APHT)',
      idName: 'Pengikatan Hukum Jaminan Tanah & Bangunan',
      category: 'Agunan, Legal & Trade',
      definition: 'Hak jaminan kebendaan tertinggi atas tanah dan bangunan (SHM/SHGB) yang didaftarkan resmi di BPN sehingga memberi kreditur hak eksekusi lelang langsung (parate eksekusi) dan kedudukan didahulukan (preferen).',
      formula: 'SKMHT -> APHT (PPAT) -> Sertifikat Hak Tanggungan (SHT) BPN',
      laymanTip: 'HT Peringkat I memberikan kepastian hukum paling kuat saat eksekusi agunan dibanding jaminan di bawah tangan.'
    },
    Fidusia: {
      abbr: 'Fidusia',
      fullName: 'Jaminan Fidusia Notariil Terdaftar Kemenkumham',
      idName: 'Pengikatan Hukum Agunan Benda Bergerak / Piutang / Stok',
      category: 'Agunan, Legal & Trade',
      definition: 'Pengalihan hak kepemilikan atas benda bergerak (mesin, kendaraan, persediaan barang) atau tagihan piutang atas dasar kepercayaan yang didaftarkan resmi di Kemenkumham untuk hak eksekusi preferen.',
      formula: 'Akta Notariil Fidusia + Sertifikat Pendaftaran Fidusia Kemenkumham',
      laymanTip: 'Wajib didaftarkan online ke Kemenkumham agar memiliki kekuatan eksekutorial yang sah secara hukum.'
    },
    Cessie: {
      abbr: 'Cessie',
      fullName: 'Cessie Piutang Usaha (Assignment of Receivables)',
      idName: 'Pengalihan Hak Tagih Piutang kepada Bank',
      category: 'Agunan, Legal & Trade',
      definition: 'Pengikatan hukum pengalihan hak tagih piutang dari debitur kepada bank disertai surat pemberitahuan resmi (notifikasi) kepada pihak pembeli/bouwheer agar pembayaran langsung dikirim ke rekening bank.',
      formula: 'Akta Cessie Notariil + Pemberitahuan Resmi ke Pembeli/Bouwheer',
      laymanTip: 'Efektif untuk pembiayaan proyek/invoice karena pembeli langsung mengakui hak bayar kepada bank.'
    },
    PersonalGuarantee: {
      abbr: 'Personal Guarantee',
      fullName: 'Personal Guarantee (PG / Borgtocht)',
      idName: 'Jaminan Pribadi Pemegang Saham Pengendali',
      category: 'Agunan, Legal & Trade',
      definition: 'Perjanjian penanggungan utang secara pribadi (notariil) oleh pemilik saham pengendali (UBO), di mana seluruh harta kekayaan pribadi penjamin turut bertanggung jawab bila perusahaan gagal membayar kredit.',
      formula: 'Akta Borgtocht Notariil + Persetujuan Pasangan (bila menikah)',
      laymanTip: 'Mencegah moral hazard pemilik yang berlindung di balik status badan hukum PT saat perusahaan macet.'
    },
    CorporateGuarantee: {
      abbr: 'Corporate Guarantee',
      fullName: 'Corporate Guarantee (CG)',
      idName: 'Jaminan Perusahaan Induk / Grup Afiliasi',
      category: 'Agunan, Legal & Trade',
      definition: 'Kesanggupan hukum tertulis (notariil dengan persetujuan RUPS) dari perusahaan induk atau entitas grup yang lebih kuat secara finansial untuk menanggung pelunasan utang debitur jika terjadi gagal bayar.',
      formula: 'Akta Corporate Guarantee + Persetujuan RUPS/Dewan Komisaris',
      laymanTip: 'Sangat bernilai jika perusahaan penjamin (guarantor) memiliki ekuitas besar dan arus kas sehat.'
    },
    UBO: {
      abbr: 'UBO',
      fullName: 'Ultimate Beneficiary Owner',
      idName: 'Pemilik Manfaat Akhir / Pemilik Pengendali Sebenarnya',
      category: 'Agunan, Legal & Trade',
      definition: 'Individu/orang perseorangan yang pada akhirnya memiliki atau mengendalikan perusahaan secara nyata dan menerima manfaat ekonomi utama meskipun kepemilikan saham berlapis melalui beberapa PT.',
      formula: 'Identifikasi kepemilikan saham >= 25% atau pengendali de facto (Perpres 13/2018)',
      laymanTip: 'Pengecekan SLIK, karakter, dan pengikatan Personal Guarantee wajib diarahkan kepada UBO yang sebenarnya.'
    },
    Appraisal: {
      abbr: 'Appraisal',
      fullName: 'Independent Collateral Appraisal (KJPP)',
      idName: 'Penilaian Independen Nilai Pasar & Likuidasi Agunan',
      category: 'Agunan, Legal & Trade',
      definition: 'Proses taksasi resmi nilai wajar pasar dan nilai likuidasi cepat atas aset agunan oleh penilai internal bank atau Kantor Jasa Penilai Publik (KJPP) independen.',
      formula: 'Menghasilkan Nilai Pasar (Market Value) & Nilai Likuidasi (Liquidation Value)',
      laymanTip: 'Untuk agunan bernilai besar, laporan appraisal KJPP terbaru (< 1 tahun) wajib menjadi dasar perhitungan LTV.'
    },
    KJPP: {
      abbr: 'KJPP',
      fullName: 'Kantor Jasa Penilai Publik',
      idName: 'Lembaga Penilai Aset / Agunan Independen Berizin Resmi',
      category: 'Agunan, Legal & Trade',
      definition: 'Badan usaha profesi penilai aset independen yang memiliki izin resmi Kementerian Keuangan RI untuk menerbitkan laporan penilaian nilai pasar dan likuidasi agunan secara objektif.',
      formula: 'Standar Penilaian Indonesia (SPI)',
      laymanTip: 'Laporan KJPP menjamin nilai jaminan tidak digelembungkan (mark-up) sehingga proyeksi recovery akurat.'
    },
    CleanAndClear: {
      abbr: 'Clean & Clear',
      fullName: 'Legal Status Clean & Clear',
      idName: 'Status Hukum Aset Bersih Tanpa Sengketa / Sita',
      category: 'Agunan, Legal & Trade',
      definition: 'Kondisi legal aset agunan yang telah dicek resmi (misal pengecekan sertifikat BPN) dan dipastikan asli, tidak dalam sengketa pengadilan, tidak diblokir, dan tidak sedang dijaminkan ganda.',
      formula: 'Hasil Cek Sertifikat BPN + Verifikasi Lapangan',
      laymanTip: 'Syarat mutlak sebelum agunan dapat diakui dalam struktur pengaman penjaminan.'
    },
    CMA: {
      abbr: 'CMA',
      fullName: 'Collateral Management Agreement',
      idName: 'Perjanjian Pengelolaan & Pengawasan Gudang Agunan Pihak Ketiga',
      category: 'Agunan, Legal & Trade',
      definition: 'Skema pengawasan di mana pihak ketiga independen (Collateral Manager) menguasai kunci fisik gudang persediaan dan hanya mengizinkan pengeluaran barang atas perintah tertulis bank.',
      formula: 'Perjanjian Tripartit: Debitur + Bank + Collateral Manager Independen',
      laymanTip: 'Melindungi agunan persediaan komoditas/barang dagang agar tidak hilang atau dijual tanpa sepengetahuan bank.'
    },
    Warehouse: {
      abbr: 'Warehouse',
      fullName: 'Warehouse Control / Bonded Warehouse',
      idName: 'Gudang Penyimpanan Persediaan / Resi Gudang',
      category: 'Agunan, Legal & Trade',
      definition: 'Fasilitas penyimpanan stok barang dagangan/bahan baku yang dalam trade financing dapat diawasi ketat atau dijadikan jaminan Resi Gudang / CMA.',
      formula: 'Stock Opname berkala + Polis Asuransi Kebakaran/All Risks',
      laymanTip: 'Stok di gudang wajib diasuransikan dengan klausul Banker\'s Clause untuk melindungi nilai agunan pokok.'
    },
    MarineCargo: {
      abbr: 'Marine Cargo',
      fullName: 'Marine Cargo Insurance (Institute Cargo Clauses All Risks)',
      idName: 'Asuransi Pengangkutan Barang Jalur Laut / Impor',
      category: 'Agunan, Legal & Trade',
      definition: 'Perlindungan asuransi atas risiko kehilangan, tenggelam, atau kerusakan barang komoditas/bahan baku selama perjalanan pengapalan laut dari pelabuhan asal hingga gudang debitur.',
      formula: 'Polis Marine Cargo All Risks + Banker\'s Clause',
      laymanTip: 'Hanya diwajibkan bagi debitur yang memiliki aktivitas pengiriman impor jalur laut agar barang yang dibiayai terlindungi penuh.'
    },
    AllRisks: {
      abbr: 'All Risks',
      fullName: 'All Risks Insurance Coverage',
      idName: 'Jaminan Asuransi Risiko Menyeluruh',
      category: 'Agunan, Legal & Trade',
      definition: 'Cakupan polis asuransi kerugian paling luas yang menjamin hampir seluruh risiko kerusakan/kehilangan fisik barang atau aset agunan kecuali hal-hal yang secara tegas dikecualikan dalam polis.',
      formula: 'Polis kerugian fisik dengan Banker\'s Clause untuk Bank Mitra',
      laymanTip: 'Memastikan kebakaran gudang atau kecelakaan pengiriman tidak langsung membuat debitur bangkrut dan gagal bayar.'
    },
    ForexLine: {
      abbr: 'Forex Line',
      fullName: 'Foreign Exchange Credit Line (FX Line)',
      idName: 'Fasilitas Batas Transaksi Valuta Asing',
      category: 'Agunan, Legal & Trade',
      definition: 'Fasilitas perbankan khusus transaksi jual-beli atau lindung nilai mata uang asing (seperti USD/IDR) bagi debitur eksportir/importir untuk mengelola pembayaran valas.',
      formula: 'Limit transaksi Spot / Forward / Swap Valas di Bank Mitra',
      laymanTip: 'Penting untuk memitigasi risiko kerugian kurs mendadak bagi perusahaan berbahan baku impor.'
    },
    Hedging: {
      abbr: 'Hedging',
      fullName: 'Currency / Commodity Hedging (Lindung Nilai)',
      idName: 'Strategi Penguncian Risiko Fluktuasi Kurs / Harga',
      category: 'Agunan, Legal & Trade',
      definition: 'Transaksi keuangan (seperti Forward Contract atau FX Swap) yang mengunci nilai tukar mata uang asing di muka agar lonjakan kurs USD/IDR tidak menggerus margin laba debitur.',
      formula: 'Kontrak Forward / DNDF / Natural Hedge',
      laymanTip: 'Sangat direkomendasikan bagi debitur dengan utang/pembelian USD sementara pendapatan penjualan dalam Rupiah.'
    },
    LetterOfCredit: {
      abbr: 'L/C',
      fullName: 'Letter of Credit / SKBDN',
      idName: 'Surat Kredit Berdokumen (Impor & Domestik)',
      category: 'Agunan, Legal & Trade',
      definition: 'Jaminan pembayaran bersyarat yang diterbitkan bank atas permintaan pembeli (importir) kepada penjual (eksportir) bahwa pembayaran akan dilakukan bila dokumen pengapalan lengkap dan sesuai syarat.',
      formula: 'L/C untuk perdagangan internasional; SKBDN untuk transaksi dalam negeri',
      laymanTip: 'Memberikan kepastian transaksi barang nyata dan mengurangi risiko penipuan dagang dalam trade financing.'
    },
    Offtaker: {
      abbr: 'Offtaker',
      fullName: 'Offtaker / Bouwheer / Principal Buyer',
      idName: 'Pembeli Utama / Pemilik Proyek Pemberi Kerja',
      category: 'Agunan, Legal & Trade',
      definition: 'Perusahaan besar, BUMN, atau instansi pemerintah yang menjadi pembeli tetap hasil produksi debitur atau pemberi kontrak proyek yang menjadi sumber pembayaran kredit.',
      formula: 'Kualitas kredit offtaker menentukan keamanan piutang (DOR)',
      laymanTip: 'Offtaker bereputasi tinggi (BUMN/Tbk/Multinasional) sangat menurunkan risiko piutang tak tertagih.'
    },
    Underlying: {
      abbr: 'Underlying',
      fullName: 'Underlying Transaction / Document',
      idName: 'Transaksi / Dokumen Dasar Bisnis yang Nyata',
      category: 'Agunan, Legal & Trade',
      definition: 'Bukti transaksi ekonomi riil yang mendasari pencairan fasilitas kredit (seperti Kontrak Kerja, Purchase Order, Invoice, Surat Jalan, atau Bill of Lading).',
      formula: 'Setiap pencairan kredit wajib didukung dokumen underlying sah',
      laymanTip: 'Memastikan kredit benar-benar dipakai membiayai perputaran bisnis nyata, bukan transaksi fiktif.'
    },
    Invoice: {
      abbr: 'Invoice',
      fullName: 'Commercial Invoice / Faktur Tagihan',
      idName: 'Faktur Tagihan Resmi Penjualan',
      category: 'Agunan, Legal & Trade',
      definition: 'Dokumen tagihan pembayaran resmi yang diterbitkan penjual kepada pembeli disertai rincian barang, kuantitas, harga, dan tanggal jatuh tempo pembayaran.',
      formula: 'Dasar pencatatan piutang usaha & pencairan pembiayaan SCF',
      laymanTip: 'Untuk mencegah invoice fiktif, selalu cocokkan invoice dengan Surat Jalan bertanda tangan pembeli dan Faktur Pajak (e-Faktur).'
    },
    Subrogation: {
      abbr: 'Subrogasi',
      fullName: 'Subrogation Right (Hak Subrogasi)',
      idName: 'Hak Penagihan Kembali Penjamin Setelah Membayar Klaim',
      category: 'Agunan, Legal & Trade',
      definition: 'Hak hukum PT Askrindo untuk menggantikan kedudukan bank dalam menagih kembali sisa utang dan mengeksekusi agunan debitur setelah Askrindo membayarkan klaim kepada Bank Mitra.',
      formula: 'Recovery Subrogasi mengurangi beban kerugian bersih klaim',
      laymanTip: 'Efektivitas subrogasi sangat bergantung pada kelengkapan pengikatan agunan sejak awal akad kredit.'
    },
    PK: {
      abbr: 'PK',
      fullName: 'Perjanjian Kredit',
      idName: 'Kontrak Hukum Pinjaman Bank & Debitur',
      category: 'Agunan, Legal & Trade',
      definition: 'Akta perjanjian hukum resmi (notariil atau bawah tangan) antara bank dan debitur yang memuat plafond, suku bunga, jangka waktu, agunan, serta seluruh klausul covenants.',
      formula: 'Dokumen induk legalitas fasilitas kredit',
      laymanTip: 'Seluruh syarat persetujuan bersyarat dari Askrindo wajib dicantumkan dalam Perjanjian Kredit atau Surat Persetujuan Penjaminan (SPP).'
    },
    PKPU: {
      abbr: 'PKPU',
      fullName: 'Penundaan Kewajiban Pembayaran Utang',
      idName: 'Proses Hukum Restrukturisasi Utang di Pengadilan Niaga',
      category: 'Agunan, Legal & Trade',
      definition: 'Mekanisme hukum di Pengadilan Niaga (UU Kepailitan) yang diajukan debitur atau kreditur ketika perusahaan gagal membayar utang jatuh tempo, yang bila gagal damai berujung kepailitan.',
      formula: 'Diperiksa melalui database SIPP Pengadilan Negeri/Niaga',
      laymanTip: 'Status sedang dalam PKPU atau pailit merupakan sinyal bahaya fatal (uninsurable).'
    },
    SIPP: {
      abbr: 'SIPP',
      fullName: 'Sistem Informasi Penelusuran Perkara (Mahkamah Agung RI)',
      idName: 'Database Resmi Perkara Hukum & Sengketa Pengadilan',
      category: 'Agunan, Legal & Trade',
      definition: 'Portal publik resmi pengadilan di bawah Mahkamah Agung RI untuk mengecek apakah calon debitur atau pengurusnya sedang terlibat gugatan perdata, wanprestasi, PKPU, atau kepailitan.',
      formula: 'Verifikasi legal karakter debitur pada tab 5C',
      laymanTip: 'Langkah screening hukum wajib untuk mencegah penjaminan kepada perusahaan yang sedang digugat pailit/wanprestasi.'
    },
    OJK: {
      abbr: 'OJK',
      fullName: 'Otoritas Jasa Keuangan',
      idName: 'Lembaga Pengawas Sektor Jasa Keuangan Indonesia',
      category: 'Agunan, Legal & Trade',
      definition: 'Lembaga negara independen yang mengatur dan mengawasi seluruh perbankan, lembaga penjaminan, asuransi, dan pasar modal di Indonesia, serta mengelola sistem riwayat kredit SLIK.',
      formula: 'Regulator utama industri perbankan & penjaminan (PT Askrindo)',
      laymanTip: 'Standar penilaian kolektibilitas kredit (Kol 1 s/d Kol 5) dan pelaporan SLIK mengacu penuh pada regulasi OJK.'
    },
    Supplier: {
      abbr: 'Supplier',
      fullName: 'Vendor / Raw Material Supplier',
      idName: 'Pemasok Bahan Baku / Barang Dagangan',
      category: 'Aktivitas Modal Kerja',
      definition: 'Pihak penjual bahan baku atau produk jadi yang memasok kebutuhan usaha debitur dan dapat memberikan fasilitas tempo pembayaran (DOP).',
      formula: 'Diukur lewat kestabilan pasokan & tempo utang dagang (DOP)',
      laymanTip: 'Ketergantungan pada satu supplier tunggal berisiko tinggi bila pasokan tiba-tiba terhenti.'
    },
    Buyer: {
      abbr: 'Buyer',
      fullName: 'Customer / Offtaker Buyer',
      idName: 'Pembeli / Pelanggan Debitur',
      category: 'Aktivitas Modal Kerja',
      definition: 'Pihak pelanggan yang membeli produk/jasa dari debitur dan menjadi sumber utama kas masuk (pelunasan piutang/DOR) untuk membayar fasilitas kredit.',
      formula: 'Diukur lewat ketepatan bayar (DOR) dan kualitas kredit pembeli',
      laymanTip: 'Diversifikasi buyer bereputasi baik mencegah lonjakan piutang macet akibat satu pelanggan gagal bayar.'
    },
    DataGap: {
      abbr: 'Data-Gap',
      fullName: 'Bank Claim vs Audited Financial Data Gap',
      idName: 'Selisih / Kesenjangan Data Klaim Bank vs Audited',
      category: 'Underwriting Askrindo',
      definition: 'Perbedaan signifikan antara angka siklus usaha (DOR, DOI, DOP) yang diklaim dalam proposal bank/debitur dibandingkan hasil perhitungan aktual dari laporan keuangan audited.',
      formula: 'Selisih |Siklus Aktual Audited - Siklus Klaim Bank|',
      laymanTip: 'Selisih yang lebar wajib diklarifikasi karena berpotensi menyembunyikan risiko mismatch tenor kredit.'
    },
    HoldFund: {
      abbr: 'Hold Fund',
      fullName: 'Account Hold Fund / Blokir Dana',
      idName: 'Pemblokiran Saldo Rekening sebagai Pengaman Kredit',
      category: 'Agunan, Legal & Trade',
      definition: 'Penguncian sejumlah dana tertentu di rekening giro/tabungan/deposito debitur di bank mitra agar tidak dapat ditarik selama kewajiban penjaminan atau masa cicilan masih berlangsung.',
      formula: 'Saldo terblokir minimal 1x cicilan atau % tertentu dari plafond',
      laymanTip: 'Memberi bantalan cadangan likuid instan bagi bank saat terjadi keterlambatan bayar sementara.'
    },
    LongTermDebt: {
      abbr: 'Long-Term',
      fullName: 'Long-Term Liabilities / Long-Term Debt',
      idName: 'Utang / Liabilitas Jangka Panjang',
      category: 'Solvabilitas & Arus Kas',
      definition: 'Kewajiban utang perusahaan yang jatuh temponya lebih dari 12 bulan, seperti kredit investasi bank, pinjaman pemegang saham jangka panjang, atau sewa pembiayaan.',
      formula: 'Total Liabilitas - Liabilitas Jangka Pendek (CL)',
      laymanTip: 'Lebih ringan bagi likuiditas jangka pendek, namun tetap menambah beban bunga dan rasio DER.'
    },
    KMKBackup: {
      abbr: 'KMK Backup',
      fullName: 'Backup / Standby Working Capital Loan',
      idName: 'Kredit Modal Kerja Cadangan (Penyangga Gagal Bayar SCF)',
      category: 'Underwriting Askrindo',
      definition: 'Fasilitas KMK pendamping yang otomatis ditarik untuk melunasi fasilitas utama (misal SCF/Forex) ketika debitur belum memiliki kas saat jatuh tempo, sehingga efektif memperpanjang tenor pembiayaan.',
      formula: 'Tenor Efektif = Tenor Utama + Tenor KMK Backup',
      laymanTip: 'Jika KMK Backup sering terpakai, itu tanda siklus kas debitur lebih panjang dari tenor fasilitas utama (tenor mismatch).'
    },
    RatingGrade: {
      abbr: 'Rating / Grade',
      fullName: 'ASCA Credit Risk Rating Grade (AAA s/d DDD)',
      idName: 'Peringkat Kelas Risiko Kredit Debitur',
      category: 'Underwriting Askrindo',
      definition: 'Klasifikasi tingkat risiko debitur hasil skor komposit DCC-SWCM & 5C, dari AAA/AA (risiko sangat rendah), A/BBB (layak), BB/B (perhatian khusus), CCC/CC (di bawah standar), hingga D/DD/DDD (risiko gagal bayar sangat tinggi).',
      formula: 'Pemetaan Skor Komposit 0–100 ke skala AAA s/d DDD',
      laymanTip: 'Rating menentukan indikasi tarif IJP, porsi coverage maksimal, dan ketatnya syarat covenants.'
    },
    COVID19: {
      abbr: 'COVID-19',
      fullName: 'Pandemi Coronavirus Disease 2019',
      idName: 'Pandemi COVID-19 (2020–2022)',
      category: 'Simulasi SWCM & Makro',
      definition: 'Pandemi global yang di Indonesia memicu kebijakan PSBB/PPKM, pembatasan operasional dan distribusi, serta penurunan permintaan tajam pada banyak sektor usaha selama 2020–2022.',
      formula: 'Konteks makro historis laporan keuangan 2020–2022/2023',
      laymanTip: 'Kerugian di periode ini perlu dibedakan dari kerusakan struktural; cek data pemulihan terbaru (2024/YTD) sebelum memutuskan.'
    },
    KursUSDIDR: {
      abbr: 'USD/IDR',
      fullName: 'Nilai Tukar Dolar AS terhadap Rupiah',
      idName: 'Kurs Valuta Asing USD terhadap Rupiah',
      category: 'Simulasi SWCM & Makro',
      definition: 'Harga satu Dolar Amerika Serikat dalam Rupiah. Pelemahan Rupiah menaikkan biaya bahan baku impor dan kewajiban berdenominasi USD.',
      formula: 'Eksposur Rupiah = Nilai USD × Kurs USD/IDR',
      laymanTip: 'Debitur importir tanpa lindung nilai (hedging) sangat rentan terhadap lonjakan kurs (FX Shock).'
    },
    BIRate: {
      abbr: 'BI Rate',
      fullName: 'BI Rate (Suku Bunga Acuan Bank Indonesia)',
      idName: 'Suku Bunga Acuan Bank Indonesia',
      category: 'Simulasi SWCM & Makro',
      definition: 'Suku bunga kebijakan yang ditetapkan Bank Indonesia sebagai acuan suku bunga kredit dan simpanan perbankan nasional.',
      formula: 'Kenaikan BI Rate cenderung menaikkan bunga kredit modal kerja',
      laymanTip: 'Kenaikan suku bunga memperbesar beban bunga debitur dan menekan DSCR/ICR.'
    },
    ASCACognitiveAI: {
      abbr: 'ASCA Cognitive AI',
      fullName: 'ASCA Cognitive AI / Live AI Engine',
      idName: 'Mesin Kecerdasan Buatan Analisa Kredit ASCA',
      category: 'Underwriting Askrindo',
      definition: 'Mesin AI ASCA yang membaca seluruh data riil debitur (Neraca, Laba Rugi, DCC-SWCM, 5C, forensik, aktuaria, dan konteks eksternal) untuk menyusun analisa, verdict, dan covenants secara langsung (live), bukan teks template.',
      formula: 'Data Input Riil -> Analisa AI -> Terkunci otomatis selama data tidak berubah',
      laymanTip: 'Hasil AI tetap konsisten (terkunci) dan hanya diperbarui jika ada perubahan atau penambahan data input.'
    },
    SOP: {
      abbr: 'SOP',
      fullName: 'Standard Operating Procedure',
      idName: 'Prosedur Operasional Baku',
      category: 'Underwriting Askrindo',
      definition: 'Pedoman tertulis langkah kerja baku yang wajib diikuti dalam proses underwriting, akseptasi, dan monitoring penjaminan.',
      formula: 'Ketentuan internal perusahaan',
      laymanTip: 'Memastikan setiap keputusan penjaminan dapat dipertanggungjawabkan dan konsisten antar analis.'
    },
    AsosiasiUsaha: {
      abbr: 'Asosiasi',
      fullName: 'Asosiasi Usaha Sektoral (KTA)',
      idName: 'Keanggotaan Asosiasi Industri (mis. GAKOPTINDO, GAPMMI, KADIN, APINDO)',
      category: 'Agunan, Legal & Trade',
      definition: 'Organisasi pelaku usaha per sektor. Contoh: GAKOPTINDO (Gabungan Koperasi Produsen Tempe Tahu Indonesia), GAPMMI (Gabungan Produsen Makanan Minuman Indonesia), KADIN, dan APINDO. KTA = Kartu Tanda Anggota asosiasi.',
      formula: 'Verifikasi status keanggotaan & catatan sanksi/blacklist asosiasi',
      laymanTip: 'Untuk perusahaan swasta, rekam jejak di asosiasi sektor menjadi indikator karakter & reputasi usaha.'
    },
    RealTime: {
      abbr: 'Real-Time',
      fullName: 'Real-Time Calculation',
      idName: 'Perhitungan Seketika / Langsung',
      category: 'Underwriting Askrindo',
      definition: 'Proses perhitungan yang langsung diperbarui saat itu juga setiap kali data input diubah, tanpa perlu menekan tombol hitung ulang.',
      formula: '-',
      laymanTip: 'Seluruh rasio, skor, dan tab analisa ASCA otomatis menyesuaikan begitu angka di Input Data diubah.'
    },
    DataDriven: {
      abbr: 'Data-Driven',
      fullName: 'Data-Driven Analysis',
      idName: 'Analisa Berbasis Data Riil',
      category: 'Underwriting Askrindo',
      definition: 'Pendekatan analisa yang seluruh kesimpulannya diturunkan dari angka dan fakta yang benar-benar diinput, bukan asumsi atau teks baku.',
      formula: '-',
      laymanTip: 'Setiap argumen analisa wajib bisa ditelusuri ke angka sumber pada Input Data.'
    },
    AltmanVariables: {
      abbr: "X1–X4 (RE/TA, Eq/TL)",
      fullName: "Altman Z''-Score Financial Variables (NWC/TA, RE/TA, EBIT/TA, Eq/TL)",
      idName: '4 Komponen Rasio Pembentuk Skor Kebangkrutan Altman',
      category: 'Forensik & Aktuaria AI',
      definition: 'Empat rasio inti pembentuk Altman Z\'\'-Score: X1 = NWC/Total Aset (bantalan modal kerja), X2 = RE/TA atau Retained Earnings/Total Aset (akumulasi laba), X3 = EBIT/TA (produktivitas laba operasi), X4 = Eq/TL atau Ekuitas/Total Liabilitas (solvabilitas).',
      formula: 'X1=NWC/TA | X2=RE/TA | X3=EBIT/TA | X4=Eq/TL',
      laymanTip: 'Komponen negatif terbesar menunjukkan sumber utama tekanan solvabilitas perusahaan.'
    },
    EfficiencyLed: {
      abbr: 'Efficiency-Led',
      fullName: 'Efficiency-Led / Asset Turnover Driven ROE',
      idName: 'Kinerja Didorong Efisiensi Perputaran Aset Tinggi',
      category: 'Forensik & Aktuaria AI',
      definition: 'Karakteristik model bisnis (umum pada distribusi/perdagangan volume besar) di mana imbal hasil modal (ROE) terutama dihasilkan oleh tingginya kecepatan perputaran aset meski margin laba bersih tipis.',
      formula: 'Asset Turnover (Penjualan ÷ Total Aset) >= 1,2x',
      laymanTip: 'Bisnis model ini sangat bergantung pada kelancaran arus kas dan perputaran stok/piutang cepat.'
    },
    MarginLed: {
      abbr: 'Margin-Led',
      fullName: 'Margin-Led / Profitability Driven ROE',
      idName: 'Kinerja Didorong Tebalnya Margin Laba Bersih',
      category: 'Forensik & Aktuaria AI',
      definition: 'Karakteristik bisnis di mana tingkat keuntungan modal (ROE) terutama ditopang oleh tingginya Net Profit Margin (NPM >= 8%) per transaksi penjualan.',
      formula: 'NPM (Laba Bersih ÷ Penjualan) >= 8%',
      laymanTip: 'Memberikan bantalan tahan banting yang lebih kuat terhadap fluktuasi biaya dan penurunan omzet.'
    },
    ThreeFactor: {
      abbr: '3-Factor',
      fullName: 'DuPont 3-Factor Model',
      idName: 'Model Dekomposisi ROE 3-Faktor',
      category: 'Forensik & Aktuaria AI',
      definition: 'Pemecahan Return on Equity (ROE) menjadi 3 unsur: Net Profit Margin (NPM), Total Asset Turnover (AT), dan Equity Multiplier / Leverage (Lev).',
      formula: 'ROE = NPM × Asset Turnover × Leverage',
      laymanTip: 'Membantu melihat apakah ROE sehat karena untung atau hanya dipompa utang.'
    },
    TechnicalMargin: {
      abbr: 'Technical Margin',
      fullName: 'Actuarial Technical Underwriting Margin',
      idName: 'Selisih Teknis Premi IJP dikurangi Expected Loss',
      category: 'Forensik & Aktuaria AI',
      definition: 'Selisih antara pendapatan premi Imbal Jasa Penjaminan (IJP) yang diterima Askrindo dengan proyeksi rata-rata kerugian klaim (Expected Loss).',
      formula: 'Technical Margin = Estimasi Premi IJP - Expected Loss (EL)',
      laymanTip: 'Nilai positif berarti premi secara aktuaria memadai menutup risiko klaim; nilai negatif (underpriced) menandakan tarif premi terlalu murah untuk risikonya.'
    },
    Underpriced: {
      abbr: 'Underpriced',
      fullName: 'Underpriced Credit Guarantee Risk',
      idName: 'Tarif Premi Terlalu Rendah Dibanding Risiko Klaim',
      category: 'Forensik & Aktuaria AI',
      definition: 'Kondisi ketika indikasi tarif premi IJP yang dikenakan lebih kecil daripada Break-Even IJP aktuaria sehingga berpotensi merugikan portofolio penjaminan.',
      formula: 'Tarif IJP < Break-Even IJP (Technical Margin < 0)',
      laymanTip: 'Diatasi dengan menaikkan tarif IJP, menurunkan porsi coverage, atau memperkuat agunan untuk menekan LGD.'
    },
    HighRiskLoading: {
      abbr: 'High-Risk Loading / Special Rate',
      fullName: 'Risk-Based Premium Loading / Special Distressed Rate',
      idName: 'Penyesuaian Tambahan Tarif Premi Risiko Tinggi',
      category: 'Forensik & Aktuaria AI',
      definition: 'Faktor penambahan tarif premi atau biaya operasional risiko (+loading) yang dikenakan pada kelas risiko tinggi atau restrukturisasi khusus.',
      formula: 'Tarif Dasar Risiko + Faktor Loading Risiko & Biaya Modal',
      laymanTip: 'Memastikan kompensasi premi sebanding dengan risiko klaim dan biaya penanganan.'
    },
    TransferPricing: {
      abbr: 'Transfer Pricing',
      fullName: 'Related-Party / Intercompany Transfer Pricing',
      idName: 'Penetapan Harga Transaksi Antar-Perusahaan Afiliasi',
      category: 'Forensik & Aktuaria AI',
      definition: 'Kebijakan penentuan harga beli bahan baku atau harga jual barang antar entitas dalam satu grup pemilik yang berpotensi menggeser laba atau menggelembungkan HPP di satu perusahaan.',
      formula: 'Verifikasi kewajaran harga (Arm\'s Length Principle)',
      laymanTip: 'Jika GPM turun drastis tanpa sebab pasar yang jelas, periksa apakah ada transaksi pembelian/penjualan ke pihak afiliasi.'
    },
    SlowMoving: {
      abbr: 'Slow-Moving / INV-BLOAT',
      fullName: 'Slow-Moving Inventory / Inventory Bloat',
      idName: 'Persediaan Barang Bergerak Lambat / Menumpuk di Gudang',
      category: 'Forensik & Aktuaria AI',
      definition: 'Kondisi stok barang dagangan atau bahan baku yang terlalu lama tersimpan dan lambat terjual (DOI membengkak), sehingga mengunci uang kas dan berisiko kadaluarsa/usang.',
      formula: 'ISI > 1,25x dan DOI > 90 hari (Overstocked)',
      laymanTip: 'Periksa fisik gudang (Stock Opname) untuk memastikan nilai persediaan di neraca bukan stok rusak/mati.'
    },
    Evergreening: {
      abbr: 'Evergreening / Debt-Rollover',
      fullName: 'Debt Rollover / Loan Evergreening',
      idName: 'Praktik Tutup Lobang Utang Lama dengan Utang Baru',
      category: 'Forensik & Aktuaria AI',
      definition: 'Praktik memperpanjang atau menarik pinjaman jangka pendek baru semata-mata untuk melunasi utang yang jatuh tempo karena arus kas operasional bisnis sudah tidak mampu menghasilkan kas pelunasan.',
      formula: 'Utang Jangka Pendek melonjak saat laba bersih/OCF tertekan',
      laymanTip: 'Peringatan keras dalam perbankan karena menyembunyikan masalah gagal bayar yang terus menumpuk.'
    },
    CognitiveAIUI: {
      abbr: 'Cognitive / Executive Pulse',
      fullName: 'Cognitive Credit Analysis & Quantitative Forensics',
      idName: 'Analisa Kredit Kognitif & Forensik Kuantitatif',
      category: 'Underwriting Askrindo',
      definition: 'Sistem analisa mendalam bertingkat yang menggabungkan matematika forensik rasio (Altman, Beneish, DuPont, Aktuaria Basel) dengan penalaran kontekstual AI untuk menghasilkan opini underwriting komprehensif.',
      formula: 'Kuantitatif 7 Pilar + Forensik + Konteks Eksternal -> Sintesis AI',
      laymanTip: 'Executive Pulse menyajikan ringkasan cepat kondisi kritis dan hasil analisa AI tepat di halaman depan Dashboard.'
    },
    InlandTransit: {
      abbr: 'Inland Transit',
      fullName: 'Inland Transit Insurance / Domestic Cargo Risk',
      idName: 'Risiko & Asuransi Pengangkutan Barang Jalur Darat',
      category: 'Agunan, Legal & Trade',
      definition: 'Perlindungan asuransi kerugian atas barang dagangan atau komoditas selama proses pengiriman/distribusi menggunakan truk/armada darat maupun penyeberangan antar-pulau di dalam negeri.',
      formula: 'Polis Asuransi Pengangkutan Darat Askrindo + Banker\'s Clause',
      laymanTip: 'Melindungi nilai stok barang yang menjadi agunan pokok kredit saat dalam perjalanan distribusi antar kota.'
    },
    SeaFreight: {
      abbr: 'Sea Freight',
      fullName: 'International Sea Freight Logistics',
      idName: 'Pengiriman & Pengapalan Barang Jalur Laut / Impor',
      category: 'Agunan, Legal & Trade',
      definition: 'Metode pengangkutan komoditas atau barang impor menggunakan kapal laut dari pelabuhan luar negeri ke pelabuhan domestik.',
      formula: 'Membutuhkan Marine Cargo Insurance & Bill of Lading (B/L)',
      laymanTip: 'Waktu tempuh kapal laut & proses bea cukai memengaruhi lamanya DOI hingga kas kembali.'
    },
    InstituteCargoClauses: {
      abbr: 'Institute Cargo Clauses / ICC (A)',
      fullName: 'Institute Cargo Clauses (A) & Warehouse to Warehouse',
      idName: 'Klausula Standar Asuransi Kargo Paling Luas (All Risks)',
      category: 'Agunan, Legal & Trade',
      definition: 'Standar klausula polis asuransi kargo internasional dengan cakupan perlindungan terluas (ICC A = All Risks) yang menjamin barang secara berkesinambungan dari gudang pengirim sampai masuk gudang penerima (Warehouse to Warehouse).',
      formula: 'ICC (A) All Risks + Klausul Warehouse to Warehouse',
      laymanTip: 'Pastikan barang agunan terlindungi utuh sejak keluar pelabuhan asal hingga tersimpan aman di gudang debitur.'
    },
    PropertyAllRisks: {
      abbr: 'Property All Risks / PAR',
      fullName: 'Property All Risks (PAR) Insurance',
      idName: 'Asuransi Harta Benda / Bangunan & Mesin Menyeluruh',
      category: 'Agunan, Legal & Trade',
      definition: 'Polis asuransi komersial yang melindungi aset tetap (pabrik, gudang, ruko, kantor, mesin) dan persediaan tetap dari risiko kebakaran, petir, ledakan, banjir, hingga kerusuhan.',
      formula: 'Polis PAR + Banker\'s Clause atas nama Bank Mitra',
      laymanTip: 'Wajib dipasang pada aset tetap agunan tambahan agar nilai jaminan tidak musnah bila terjadi musibah kebakaran.'
    },
    BankersClause: {
      abbr: "Banker's Clause / Loss Payee",
      fullName: "Banker's Clause / Loss Payee Designation",
      idName: 'Klausul Hak Bank sebagai Penerima Pembayaran Klaim Asuransi',
      category: 'Agunan, Legal & Trade',
      definition: 'Klausul resmi di dalam polis asuransi kerugian (kargo/properti/kebakaran) yang menetapkan bahwa apabila terjadi musibah klaim atas objek agunan, uang santunan klaim asuransi dibayarkan langsung kepada Bank Mitra sebesar sisa saldo kredit.',
      formula: 'Tercantum di Polis Asuransi Agunan atas nama Bank Mitra / Askrindo',
      laymanTip: 'Mengunci agar uang klaim kebakaran/kerusakan barang dipakai melunasi utang bank terlebih dahulu.'
    },
    CollectionFreeze: {
      abbr: 'Collection Freeze',
      fullName: 'Accounts Receivable Collection Freeze Simulation',
      idName: 'Simulasi Pembekuan Tagihan (Pembeli Menunda Bayar)',
      category: 'Likuiditas & Kas',
      definition: 'Skenario uji ketahanan di mana arus pembayaran piutang dari pembeli terhenti sementara (macet tagih) sehingga perusahaan harus hidup murni dari cadangan kas tunai di rekening.',
      formula: 'Mengukur Pure Cash Runway saat arus kas masuk dari buyer = Rp 0',
      laymanTip: 'Menguji seberapa lama perusahaan bertahan tanpa langsung kolaps ketika pelanggan utama menunda pembayaran.'
    },
    CashRatio: {
      abbr: 'Cash Ratio',
      fullName: 'Cash & Equivalents to Current Liabilities Ratio',
      idName: 'Rasio Kecukupan Kas Tunai terhadap Utang Jangka Pendek',
      category: 'Likuiditas & Kas',
      definition: 'Rasio likuiditas paling ketat yang membandingkan murni saldo kas & bank tunai dengan total kewajiban utang lancar yang jatuh tempo dalam 1 tahun.',
      formula: '(Kas & Setara Kas ÷ Total Liabilitas Jangka Pendek) × 100%',
      laymanTip: 'Mengukur porsi utang jangka pendek yang bisa langsung dibayar seketika menggunakan uang tunai yang ada di bank hari ini.'
    },
    OneDebtorObligor: {
      abbr: 'One Debtor / One Obligor',
      fullName: 'One Debtor & One Obligor Group Concept',
      idName: 'Keterikatan Debitur Tunggal / Grup Konglomerasi Bisnis',
      category: 'Underwriting Askrindo',
      definition: 'Prinsip kehati-hatian kredit untuk mengidentifikasi apakah beberapa perusahaan berbeda sebenarnya dimiliki/dikendalikan oleh pemilik yang sama (One Obligor) atau saling menjamin/bergantung erat secara operasional (One Debtor).',
      formula: 'Evaluasi Batas Maksimum Pemberian Kredit / Akumulasi Risiko Grup',
      laymanTip: 'Jika satu perusahaan dalam grup bermasalah, risiko dapat menular (contagion risk) ke perusahaan afiliasi lainnya.'
    },
    GoPublic: {
      abbr: 'Go Public',
      fullName: 'Publicly Listed Company (Tbk)',
      idName: 'Perusahaan Terbuka Tercatat di Bursa Efek',
      category: 'Underwriting Askrindo',
      definition: 'Status perusahaan yang sahamnya telah dicatatkan di Bursa Efek Indonesia (BEI / Tbk) sehingga tunduk pada keterbukaan informasi ketat OJK, audit wajib berkala, dan tata kelola publik.',
      formula: 'Non Go Public = Perusahaan Tertutup (Swasta/Keluarga)',
      laymanTip: 'Perusahaan Tbk umumnya memiliki transparansi laporan keuangan lebih tinggi, sedangkan Non Go Public memerlukan verifikasi ekstra.'
    },
    CreditRatingAgency: {
      abbr: 'Pefindo / Fitch',
      fullName: 'Independent External Credit Rating Agency',
      idName: 'Lembaga Pemeringkat Efek Independen (Pefindo, Fitch, Moody\'s)',
      category: 'Forensik & Aktuaria AI',
      definition: 'Lembaga resmi berizin (seperti PT Pemeringkat Efek Indonesia / Pefindo dan Fitch Ratings) yang menerbitkan peringkat kesehatan kredit objektif bagi perusahaan penerbit obligasi/surat utang.',
      formula: 'Skala peringkat idAAA hingga idD / CCC',
      laymanTip: 'Adanya peringkat eksternal dari Pefindo/Fitch memperkuat validitas profil risiko debitur korporasi besar.'
    },
    iDeb: {
      abbr: 'iDeb',
      fullName: 'Informasi Debitur (SLIK OJK)',
      idName: 'Laporan Riwayat Fasilitas Kredit Individual/Korporasi OJK',
      category: 'Agunan, Legal & Trade',
      definition: 'Dokumen cetak/data resmi hasil penarikan sistem SLIK OJK yang merinci seluruh daftar bank pemberi kredit, baki debet, agunan, dan histori kolektibilitas 12–24 bulan terakhir.',
      formula: 'Data resmi SLIK OJK yang diperiksa sebelum akseptasi',
      laymanTip: 'Wajib memeriksa iDeb perusahaan sekaligus iDeb seluruh direksi/komisaris/pemegang saham pengendali.'
    },
    Retrosesi: {
      abbr: 'Retrosesi',
      fullName: 'Retrocession & Automatic Reinsurance Treaty',
      idName: 'Pelimpahan Kembali Sebagian Risiko Reasuransi',
      category: 'Underwriting Askrindo',
      definition: 'Mekanisme pengalihan lebih lanjut atas sebagian risiko yang ditanggung penjamin/reasuradur ke jaringan reasuradur lain (termasuk Automatic Treaty maupun Facultative) guna menjaga kapasitas permodalan.',
      formula: 'Kapasitas Treaty Otomatis + Dukungan Retrosesi / Fakultatif',
      laymanTip: 'Memastikan eksposur penjaminan bernilai besar tetap aman terlindungi lapis reasuransi.'
    },
    DistributorFinancing: {
      abbr: 'Distributor Financing',
      fullName: 'Distributor Supply Chain Financing',
      idName: 'Pembiayaan Modal Kerja Distributor Resmi',
      category: 'Underwriting Askrindo',
      definition: 'Skema fasilitas kredit dari bank yang diberikan kepada perusahaan distributor untuk membayar pembelian stok barang dari prinsipal/pabrikan besar dengan skema monitoring arus kas dan piutang.',
      formula: 'Pembiayaan pembelian persediaan -> Penjualan ritel -> Pelunasan ke Bank',
      laymanTip: 'Sangat aman bila ditopang surat penunjukan distributor resmi dari prinsipal bereputasi baik dan rekening escrow.'
    },
    FMCG: {
      abbr: 'FMCG',
      fullName: 'Fast-Moving Consumer Goods',
      idName: 'Barang Konsumsi Kebutuhan Sehari-hari yang Cepat Terjual',
      category: 'Aktivitas Modal Kerja',
      definition: 'Sektor industri produk kebutuhan sehari-hari (makanan, minuman, bahan pokok, sabun, kebutuhan rumah tangga) yang memiliki perputaran volume penjualan cepat dan permintaan relatif stabil.',
      formula: 'Karakteristik perputaran DOI cepat & margin tipis-menengah',
      laymanTip: 'Sektor FMCG kebutuhan pokok umumnya lebih tahan banting dibanding barang mewah saat ekonomi melambat.'
    },
    RiskGradeCategories: {
      abbr: 'Risk Grade Tiers',
      fullName: 'Minimum / Acceptable / Average / Allowable / Marginal Risk & Investment Grade',
      idName: 'Tingkatan Kualitas Risiko Kredit Askrindo',
      category: 'Underwriting Askrindo',
      definition: 'Kelas mutu kredit Askrindo: Minimum Risk (AAA) paling aman; Acceptable (AA), Average (A), Allowable Risk (BBB) layak jaminan dengan syarat wajar; Marginal Risk (BB) perlu kontrol ketat; bersama kelas AAA–BBB tergolong kelompok Investment Grade.',
      formula: 'Skor Komposit > 71 = Investment / Allowable Grade',
      laymanTip: 'Allowable/Marginal Risk menandakan perusahaan dapat dijamin asalkan covenants pembatasan risiko dipatuhi.'
    },
    FreeAndClear: {
      abbr: 'Free & Clear',
      fullName: 'Free and Clear Collateral Title',
      idName: 'Aset Bersih Bebas Beban Sita, Sengketa & Gadai Pihak Lain',
      category: 'Agunan, Legal & Trade',
      definition: 'Status aset agunan yang kepemilikannya sah tidak sedang dibebani hak tanggungan pihak lain, tidak dalam blokir BPN, serta bebas perkara hukum.',
      formula: 'Syarat mutlak sahnya pengikatan Hak Tanggungan Peringkat I',
      laymanTip: 'Verifikasi langsung melalui Surat Keterangan Pendaftaran Tanah (SKPT) BPN sebelum akad kredit.'
    },
    TrackRecord: {
      abbr: 'Track Record',
      fullName: 'Business & Repayment Track Record',
      idName: 'Rekam Jejak Kinerja Bisnis & Pembayaran Kredit',
      category: 'Underwriting Askrindo',
      definition: 'Catatan historis integritas debitur dalam menjalankan usaha, memenuhi kontrak dengan buyer, serta membayar kewajiban kredit di bank tanpa tunggakan/wanprestasi.',
      formula: 'Evaluasi usia usaha, SLIK OJK, SIPP, dan Trade Checking',
      laymanTip: 'Track record bersih > 5 tahun adalah salah satu sinyal karakter terkuat dalam penilaian kredit.'
    },
    Overstocked: {
      abbr: 'Overstocked',
      fullName: 'Excess Inventory / Overstocked Warehouse',
      idName: 'Kelebihan Stok Persediaan di Gudang',
      category: 'Aktivitas Modal Kerja',
      definition: 'Kondisi ketika nilai persediaan aktual melampaui batas optimal kebutuhan penjualan (DOI aktual > DOI aman), sehingga menyerap kas berlebih dan meningkatkan biaya simpan.',
      formula: 'Kas Terkunci = Selisih Kelebihan DOI × HPP Harian',
      laymanTip: 'Mempercepat perputaran kelebihan stok adalah cara tercepat membebaskan kas untuk membayar utang bank.'
    },
    SelfFinancing: {
      abbr: 'Self-Financing',
      fullName: 'Internal Equity Self-Financing',
      idName: 'Pembiayaan Aset Bersumber dari Modal Sendiri',
      category: 'Solvabilitas & Arus Kas',
      definition: 'Kemampuan perusahaan mendanai kebutuhan modal kerja atau aset operasionalnya menggunakan modal ekuitas internal pemilik tanpa bergantung penuh pada pinjaman bank.',
      formula: 'Rasio Ekuitas terhadap Total Aset (DAR/DER Sehat)',
      laymanTip: 'Menunjukkan tingkat kemandirian finansial dan komitmen modal pemilik terhadap keberlanjutan usaha.'
    },
    CashFlowTerms: {
      abbr: 'Opening / Inflow / Outflow / Ending Cash',
      fullName: 'Cash Flow Statement Components',
      idName: 'Komponen Pergerakan Saldo Kas (Saldo Awal, Kas Masuk, Kas Keluar, Saldo Akhir)',
      category: 'Solvabilitas & Arus Kas',
      definition: 'Opening = Saldo kas awal periode; Inflow = Uang tunai masuk dari penjualan/pencairan; Outflow = Uang tunai keluar untuk HPP, OPEX, bunga & pajak; Ending Cash = Saldo kas akhir setelah membayar seluruh kewajiban bulan tersebut.',
      formula: 'Ending Cash = Opening Cash + Inflow + Pencairan - Outflow - Angsuran Bank',
      laymanTip: 'Pastikan Ending Cash pada proyeksi 12 bulan selalu > Rp 0 (tidak pernah tekor/defisit di bulan mana pun).'
    },
    OperationalRoles: {
      abbr: 'Maker / Checker / Approver',
      fullName: 'Four-Eyes Principle (Maker - Checker - Approver)',
      idName: 'Pemisahan Wewenang Penyusun, Pemeriksa & Pemutus Nota',
      category: 'Underwriting Askrindo',
      definition: 'Prinsip tata kelola perbankan empat mata: Maker (Analis Underwriter penyusun nota), Checker/Reviewer (Pemeriksa independen), dan Approver (Komite Pemutus akhir) untuk menjamin objektivitas keputusan.',
      formula: 'Standar Good Corporate Governance (GCG) Asuransi Kredit',
      laymanTip: 'Memastikan tidak ada satu orang pun yang menyusun sekaligus menyetujui sendiri tanpa review berlapis.'
    },
    OverrideDecision: {
      abbr: 'Override',
      fullName: 'Manual Risk Grade / Ratio Override',
      idName: 'Penyesuaian Manual atas Hasil Perhitungan Otomatis Sistem',
      category: 'Underwriting Askrindo',
      definition: 'Kewenangan terukur analis/komite untuk menyesuaikan peringkat risiko atau parameter rasio apabila terdapat fakta kualitatif kuat di lapangan (wajib disertai alasan tertulis untuk Audit Trail).',
      formula: 'AUTO (Sistem) vs Manual Override dengan Justifikasi Komite',
      laymanTip: 'Setiap override harus terdokumentasi jelas agar dapat dipertanggungjawabkan saat audit internal maupun eksternal.'
    },
    PrudentUnderwriting: {
      abbr: 'Prudent',
      fullName: 'Prudential Banking & Underwriting Principle',
      idName: 'Prinsip Kehati-Hatian Berbasis Data',
      category: 'Underwriting Askrindo',
      definition: 'Pendekatan cermat, objektif, dan disiplin dalam menyalurkan atau menjamin kredit dengan menyeimbangkan pertumbuhan premi dan perlindungan terhadap risiko gagal bayar.',
      formula: 'Verifikasi data riil + Agunan memadai + Covenants ketat',
      laymanTip: 'Menjaga kesehatan portofolio kredit jangka panjang bagi PT Askrindo dan Bank Mitra.'
    },
    TriggerDefault: {
      abbr: 'Trigger',
      fullName: 'Default Trigger / Risk Covenant Trigger',
      idName: 'Faktor Pemicu Terjadinya Gagal Bayar / Klausul Pengaman',
      category: 'Underwriting Askrindo',
      definition: 'Kondisi atau angka ambang batas spesifik (misal siklus kas > tenor bank, kas habis, atau DSCR < 1,0x) yang secara otomatis memicu risiko macet atau mengaktifkan hak pengaman dalam perjanjian kredit.',
      formula: 'Deteksi selisih Siklus Konversi Kas vs Tenor Pinjaman',
      laymanTip: 'Mengidentifikasi pemicu gagal bayar lebih awal memungkinkan perbaikan struktur tenor sebelum kredit dicairkan.'
    },
    MarketableLiquidity: {
      abbr: 'Marketable / Marketabilitas',
      fullName: 'Collateral Marketability',
      idName: 'Kemudahan Aset Agunan Dijual / Dicairkan Menjadi Uang Tunai',
      category: 'Agunan, Legal & Trade',
      definition: 'Tingkat kemudahan dan kecepatan suatu aset jaminan (misal ruko di lokasi strategis vs mesin pabrik khusus) untuk laku terjual dengan harga wajar saat dilakukan lelang atau likuidasi.',
      formula: 'Menentukan besaran Haircut likuidasi agunan',
      laymanTip: 'Tanah/bangunan di pusat kota berstatus SHM jauh lebih marketable dibanding aset khusus di lokasi terpencil.'
    },
    CaptiveMarket: {
      abbr: 'Captive',
      fullName: 'Captive Market / Offtaker Base',
      idName: 'Pasar Terikat / Basis Pembeli Tetap yang Terjamin',
      category: 'Aktivitas Modal Kerja',
      definition: 'Segmen pasar atau kelompok pembeli jangka panjang yang secara konsisten dan berulang membeli produk debitur (misal kontrak pasokan rutin ke BUMN/pabrik besar), sehingga kepastian omzet lebih terjaga.',
      formula: 'Kontrak jangka panjang / berulang dengan buyer utama',
      laymanTip: 'Bisnis dengan pasar captive terverifikasi memiliki stabilitas pendapatan lebih baik daripada penjual eceran murni.'
    },
    ApproveDecision: {
      abbr: 'Approve / Allowable',
      fullName: 'Credit Underwriting Approval / Acceptance',
      idName: 'Persetujuan Akseptasi Penjaminan Kredit',
      category: 'Underwriting Askrindo',
      definition: 'Keputusan menyetujui pengajuan penjaminan asuransi kredit oleh Komite Pemutus, baik secara penuh (Fast-Track Approve) maupun dengan syarat pengaman tertentu (Persetujuan Bersyarat).',
      formula: 'Diterbitkan dalam Surat Persetujuan Penjaminan (SPP)',
      laymanTip: 'Pastikan seluruh syarat Condition Precedent di SPP dipenuhi sebelum polis berlaku efektif.'
    },
    HardcodeTerm: {
      abbr: 'Hardcode',
      fullName: 'Hardcoded Static Text (Template Kaku)',
      idName: 'Teks Baku Statis (Tidak Dinamis dari Data)',
      category: 'Underwriting Askrindo',
      definition: 'Penulisan teks atau angka secara kaku di dalam program tanpa membaca data aktual pengguna. ASCA 2.0 menghilangkan analisa hardcode dan menggantinya dengan perhitungan matematis riil serta Live AI.',
      formula: '100% Data Input -> Analisa Dinamis (Zero Hardcode)',
      laymanTip: 'Menjamin hasil analisa setiap debitur benar-benar unik dan akurat sesuai data keuangannya masing-masing.'
    },
    FinancialLineTerms: {
      abbr: 'Other Assets / Accrued / Interest Expense',
      fullName: 'Balance Sheet & Income Statement Foreign Terms',
      idName: 'Pos Laporan Keuangan (Aset Lain-Lain, Beban Akrual, Biaya Bunga)',
      category: 'Profitabilitas',
      definition: 'Other Assets = Aktiva lain-lain di luar aset lancar & tetap biasa (misal pajak tangguhan); Accrued Expenses = Biaya Yang Masih Harus Dibayar (YMH); Interest Expense = Beban bunga pinjaman bank; Tax = Pajak Penghasilan Badan.',
      formula: 'Bagian standar dari 28 pos Neraca & Laba Rugi ASCA',
      laymanTip: 'Membantu menyelaraskan istilah akuntansi internasional IFRS/PSAK dengan pos template Neraca Askrindo.'
    },
    CrossDefaultPledge: {
      abbr: 'Cross-Default / Pari Passu / Negative Pledge',
      fullName: 'Standard Corporate Credit Legal Covenants',
      idName: 'Klausul Hukum Gagal Bayar Silang, Setara Kreditur & Larangan Agunan Ganda',
      category: 'Agunan, Legal & Trade',
      definition: 'Cross-Default: gagal bayar pada satu utang otomatis dianggap gagal bayar pada fasilitas lainnya; Pari Passu: hak tagih setara minimal sejajar dengan kreditur sejenis lainnya; Negative Pledge: larangan menjaminkan aset bebas debitur ke pihak lain tanpa izin bank.',
      formula: 'Klausul standar Perjanjian Kredit (PK) korporasi',
      laymanTip: 'Melindungi bank dan Askrindo agar tidak dirugikan atau didahului kreditur lain saat debitur bermasalah.'
    },
    GraceAndSideStreaming: {
      abbr: 'Side-Streaming / Grace Period / Write-Off',
      fullName: 'Credit Risk & Restructuring Legal Terms',
      idName: 'Penyimpangan Dana Kredit / Masa Tenggang / Hapus Buku',
      category: 'Underwriting Askrindo',
      definition: 'Side-Streaming: penggunaan uang kredit menyimpang dari tujuan usaha yang disetujui; Grace Period: masa tenggang penundaan pembayaran pokok di awal kredit; Write-Off: penghapusbukuan kredit macet dari neraca bank setelah pencadangan penuh.',
      formula: 'Dicegah lewat Tranching berbasis PO/Invoice & Escrow Account',
      laymanTip: 'Pencairan bertahap langsung ke supplier/escrow adalah obat paling ampuh mencegah side-streaming.'
    },
    BillOfLadingAndTradeDocs: {
      abbr: 'B/L / PIB / FOB / CIF / SBLC / BG',
      fullName: 'Trade Finance & Bank Guarantee Instruments',
      idName: 'Dokumen Pengapalan Laut, Kepabeanan Impor & Garansi Bank',
      category: 'Agunan, Legal & Trade',
      definition: 'Bill of Lading (B/L): dokumen resmi pengangkutan kargo laut; PIB/PEB: Pemberitahuan Impor/Ekspor Barang bea cukai; FOB/CIF: syarat penyerahan barang & asuransi kargo internasional; Bank Garansi (BG) / SBLC: jaminan pembayaran tertulis dari bank.',
      formula: 'Dokumen verifikasi keaslian transaksi ekspor-impor & trade financing',
      laymanTip: 'Selalu minta salinan B/L dan PIB pada transaksi SCF impor sebagai bukti nyata kedatangan barang.'
    },
    ValasCurrencies: {
      abbr: 'USD / IDR (Valas)',
      fullName: 'United States Dollar / Indonesian Rupiah',
      idName: 'Mata Uang Dolar AS (Valas) & Rupiah Indonesia',
      category: 'Simulasi SWCM & Makro',
      definition: 'USD (United States Dollar) adalah mata uang valuta asing utama transaksi impor/ekspor, sedangkan IDR (Indonesian Rupiah) adalah mata uang domestik Indonesia. Ketidaksesuaian mata uang pendapatan (IDR) vs pembelian/utang (USD) menciptakan risiko kurs.',
      formula: 'Eksposur Valas = Nominal USD × Kurs Acuan USD/IDR',
      laymanTip: 'Jika debitur bertransaksi dalam USD tanpa lindung nilai (Hedging), pelemahan Rupiah akan menaikkan beban pokok seketika.'
    },
    AssetsLiabilitiesTerm: {
      abbr: 'Assets & Liabilities',
      fullName: 'Balance Sheet Assets (Aktiva) & Liabilities (Passiva)',
      idName: 'Harta Perusahaan (Aktiva) & Kewajiban Utang (Passiva)',
      category: 'Aktivitas Modal Kerja',
      definition: 'Assets (Aktiva) adalah seluruh harta dan sumber daya ekonomi milik perusahaan (aset lancar + aktiva tetap); Liabilities (Passiva Utang) adalah seluruh kewajiban pembayaran kepada pemasok, bank, dan kreditur.',
      formula: 'Total Assets = Total Liabilities + Shareholders Equity',
      laymanTip: 'Keseimbangan Neraca (Balance) terjadi apabila Total Aktiva persis sama dengan Total Kewajiban + Modal Sendiri.'
    },
    SurplusDeficitTerm: {
      abbr: 'Deficit / Surplus',
      fullName: 'Working Capital / Cash Flow Deficit vs Surplus',
      idName: 'Kekurangan (Defisit) vs Kelebihan (Surplus) Dana / Tenor',
      category: 'Likuiditas & Kas',
      definition: 'Surplus berarti dana, modal kerja, atau sisa hari tenor melebihi kebutuhan (aman); Deficit berarti terjadi kekurangan kas/modal kerja atau kekurangan hari tenor (cash gap) yang harus ditutup agar tidak gagal bayar.',
      formula: 'Modal Kerja Tersedia (NWC) - Kebutuhan 1 Siklus Kas',
      laymanTip: 'Deficit modal kerja besar menandakan ketergantungan tinggi pada utang bank jangka pendek.'
    },
    RiskScoreAndRate: {
      abbr: 'Score / Rate',
      fullName: 'Composite Credit Risk Score & Pricing Rate',
      idName: 'Skor Komposit Penilaian Risiko & Tingkat Suku Bunga/Tarif Premi',
      category: 'Underwriting Askrindo',
      definition: 'Score adalah angka penilaian komposit 7 Pilar DCC-SWCM (skala 0–100) yang menentukan kelas rating; Rate mengacu pada tingkat persentase suku bunga kredit bank atau tarif premi Imbal Jasa Penjaminan (IJP) per tahun.',
      formula: 'Skor Komposit -> Peringkat AAA s/d DDD -> Indikasi Rate IJP',
      laymanTip: 'Semakin tinggi Score kredit, semakin rendah tingkat risiko dan semakin kompetitif indikasi tarif IJP-nya.'
    }
  };

  // Merge ke ASCA_GLOSSARY global
  Object.entries(EXTRA_GLOSSARY_TERMS).forEach(([k, item]) => {
    item.key = k;
    ASCA_GLOSSARY[k] = item;
  });

  // 2. DAFTAR PEMETAAN FRASA & SINGKATAN (PISAHKAN CASE-SENSITIVE ACRONYM VS CASE-INSENSITIVE PHRASE)
  // Akronim pendek (2-4 huruf) WAJIB cocok HURUF BESAR PERSIS agar tidak salah menyorot kata biasa Indonesia!
  const STRICT_UPPERCASE_MAP = {
    'EBITDA': 'EBITDA',
    'EBIT': 'EBIT',
    'EBT': 'EBT',
    'OPEX': 'OPEX',
    'CAPEX': 'CAPEX',
    'COGS': 'COGS',
    'CADS': 'CADS',
    'NOCF': 'NOCF',
    'CBRT': 'CBRT',
    'SWCM': 'SWCM',
    'SLIK': 'SLIK',
    'SIPP': 'SIPP',
    'DSCR': 'DSCR',
    'DSRI': 'DSRI',
    'LVGI': 'LVGI',
    'ARTO': 'ARTO',
    'APTO': 'APTO',
    'PKPU': 'PKPU',
    'KJPP': 'KJPP',
    'SWOT': 'SWOT',
    'PPKM': 'PPKM',
    'PSBB': 'PPKM',
    'SKMHT': 'HakTanggungan',
    'APHT': 'HakTanggungan',
    'SKBDN': 'LetterOfCredit',
    'ΔOWC': 'deltaOWC',
    'OWC': 'OWC',
    'OCF': 'OCF',
    'FCF': 'FCF',
    'GPM': 'GPM',
    'NPM': 'NPM',
    'EAT': 'EAT',
    'DOI': 'DOI',
    'DOR': 'DOR',
    'DOP': 'DOP',
    'DSO': 'DSO',
    'DIO': 'DIO',
    'DPO': 'DPO',
    'CCC': 'CCC',
    'NWC': 'NWC',
    'RAC': 'RAC',
    'IJP': 'IJP',
    'DER': 'DER',
    'DAR': 'DAR',
    'ROE': 'ROE',
    'ROA': 'ROA',
    'DCC': 'DCC',
    'KMK': 'KMK',
    'SCF': 'SCF',
    'NPL': 'NPL',
    'LTV': 'LTV',
    'HPP': 'HPP',
    'ICR': 'ICR',
    'ICC': 'ICR',
    'LGD': 'LGD',
    'EAD': 'EAD',
    'GMI': 'GMI',
    'ISI': 'ISI',
    'BEP': 'Breakeven',
    'WTP': 'WTP',
    'KAP': 'KAP',
    'YTD': 'YTD',
    'OJK': 'OJK',
    'OCR': 'OCR',
    'CMA': 'CMA',
    'UBO': 'UBO',
    'OTS': 'OTS',
    'KPI': 'KPI',
    'YMH': 'YMH',
    'A/P': 'AP',
    'L/C': 'LetterOfCredit',
    'R/L': 'IncomeStatement',
    '5C': 'FiveC',
    'PD': 'PD',
    'EL': 'ExpectedLoss',
    'LR': 'LossRatio',
    'CR': 'CR',
    'QR': 'QR',
    'CA': 'CA',
    'CL': 'CL',
    'PO': 'PO',
    'AR': 'AR',
    'AP': 'AP',
    'FA': 'FixedAssets',
    'GP': 'GrossProfit',
    'HT': 'HakTanggungan',
    'PG': 'PersonalGuarantee',
    'CG': 'CorporateGuarantee',
    'FX': 'ForexLine',
    'FY': 'FY',
    'PK': 'PK',
    'YoY': 'YoY',
    'SOP': 'SOP',
    'KTA': 'AsosiasiUsaha',
    'GAKOPTINDO': 'AsosiasiUsaha',
    'GAPMMI': 'AsosiasiUsaha',
    'APINDO': 'AsosiasiUsaha',
    'KADIN': 'AsosiasiUsaha',
    'AAA': 'RatingGrade',
    'AA': 'RatingGrade',
    'BBB': 'RatingGrade',
    'BB': 'RatingGrade',
    'CC': 'RatingGrade',
    'DD': 'RatingGrade',
    'DDD': 'RatingGrade',
    'USD/IDR': 'KursUSDIDR',
    'RE/TA': 'AltmanVariables',
    'Eq/TL': 'AltmanVariables',
    'NWC/TA': 'AltmanVariables',
    'EBIT/TA': 'AltmanVariables',
    'X1': 'AltmanVariables',
    'X2': 'AltmanVariables',
    'X3': 'AltmanVariables',
    'X4': 'AltmanVariables',
    'AT': 'AssetTurnover',
    'Lev': 'Leverage',
    'Rec': 'RecoveryRate',
    'ICC': 'InstituteCargoClauses',
    'PAR': 'PropertyAllRisks',
    'FMCG': 'FMCG',
    'iDeb': 'iDeb',
    'IDEB': 'iDeb',
    'BG': 'BillOfLadingAndTradeDocs',
    'SBLC': 'BillOfLadingAndTradeDocs',
    'B/L': 'BillOfLadingAndTradeDocs',
    'PIB': 'BillOfLadingAndTradeDocs',
    'PEB': 'BillOfLadingAndTradeDocs',
    'FOB': 'BillOfLadingAndTradeDocs',
    'CIF': 'BillOfLadingAndTradeDocs',
    'Tax': 'FinancialLineTerms',
    'USD': 'ValasCurrencies',
    'IDR': 'ValasCurrencies',
    'ASSETS': 'AssetsLiabilitiesTerm',
    'LIABILITIES': 'AssetsLiabilitiesTerm',
    'DEFICIT': 'SurplusDeficitTerm',
    'SURPLUS': 'SurplusDeficitTerm',
    'SCORE': 'RiskScoreAndRate',
    'RATE': 'RiskScoreAndRate',
    'CRITICAL': 'RiskPosture',
    'ELEVATED': 'RiskPosture',
    'MODERATE': 'RiskPosture',
    'ENGINE': 'CognitiveAIUI'
  };

  // Kata / frasa asing panjang (case-insensitive aman karena bukan kata umum Bahasa Indonesia)
  const PHRASE_INSENSITIVE_MAP = {
    'Pure Cash Runway (Zero Revenue Freeze)': 'PureCashRunway',
    'Liquid Working Capital Runway': 'LiquidWorkingCapitalRunway',
    'Collateral Management Agreement': 'CMA',
    'Debt Service Coverage Ratio': 'DSCR',
    'Shareholder Loan Subordination': 'Subordination',
    'Ultimate Beneficiary Owner': 'UBO',
    'Stress-Tested Working Capital': 'SWCM',
    'Days Sales in Receivables': 'DSRI',
    'Defensive Interval Ratio': 'DefensiveInterval',
    'Daily Gross Cash Burn': 'GrossCashBurn',
    'Gross Operating Cycle': 'GrossOperatingCycle',
    'Cash Conversion Cycle': 'CCC',
    'Working Capital Gap': 'WorkingCapitalGap',
    'Operating Cash Flow': 'OCF',
    'Conditions Precedent': 'ConditionPrecedent',
    'Condition Precedent': 'ConditionPrecedent',
    'Gross Profit Margin': 'GrossProfitMargin',
    'Personal Guarantee': 'PersonalGuarantee',
    'Corporate Guarantee': 'CorporateGuarantee',
    'Standing Instruction': 'StandingInstruction',
    'Forensic Accounting': 'ForensicAccounting',
    'Financial Covenants': 'Covenant',
    'Financial Covenant': 'Covenant',
    'Non-Current Assets': 'FixedAssets',
    'Long-Term Liabilities': 'LongTermDebt',
    'Long-Term Debt': 'LongTermDebt',
    'Long-Term': 'LongTermDebt',
    'Debt to Equity Ratio': 'DER',
    'Debt to Asset Ratio': 'DAR',
    'Return on Equity': 'ROE',
    'Return on Assets': 'ROA',
    'Net Working Capital': 'NWC',
    'Days of Inventory': 'DOI',
    'Days of Receivables': 'DOR',
    'Days of Payables': 'DOP',
    'Dynamic Cash Conversion': 'DCC',
    'Equity Multiplier': 'Leverage',
    'Financing Gap': 'WorkingCapitalGap',
    'Cash Gap': 'TenorMismatch',
    'Gross Cycle': 'GrossOperatingCycle',
    'Fixed Asset': 'FixedAssets',
    'Non-Performing': 'NPL',
    'KMK Backup': 'KMKBackup',
    'Risk Grade': 'RatingGrade',
    'Rating': 'RatingGrade',
    'High-Risk': 'RiskPosture',
    'COVID-19': 'COVID19',
    'COVID': 'COVID19',
    'BI Rate': 'BIRate',
    'ASCA Cognitive AI': 'ASCACognitiveAI',
    'Live AI': 'ASCACognitiveAI',
    'Capability': 'Capacity',
    'Real-Time': 'RealTime',
    'Data-Driven': 'DataDriven',
    'Lockdown': 'PPKM',
    'Current Liabilities': 'CL',
    'Accounts Receivable': 'AR',
    'Through-the-Cycle': 'ThroughTheCycle',
    'Pure Cash Runway': 'PureCashRunway',
    'Defensive Interval': 'DefensiveInterval',
    'Supply Chain Financing': 'SCF',
    'Risk Acceptance Criteria': 'RAC',
    'Accounts Payable': 'AP',
    'Non-Performing Loan': 'NPL',
    'Interest Coverage': 'ICR',
    'Retained Earnings': 'RetainedEarnings',
    'Income Statement': 'IncomeStatement',
    'Self-Liquidating': 'SelfLiquidating',
    'Skin-in-the-Game': 'SkinInTheGame',
    'Bargaining Power': 'BargainingPower',
    'Letter of Credit': 'LetterOfCredit',
    'Severe Stagflasi': 'Stagflasi',
    "Altman Z''-Score": 'AltmanZScore',
    'Altman Z-Score': 'AltmanZScore',
    "Altman Z''": 'AltmanZScore',
    "Z''-Score": 'AltmanZScore',
    'Emerging Market': 'EmergingMarket',
    'Window-Dressing': 'WindowDressing',
    'Window Dressing': 'WindowDressing',
    'Net Profit Margin': 'NPM',
    'Gross Cash Burn': 'GrossCashBurn',
    'Working Capital': 'WorkingCapital',
    'Forward-Looking': 'ForwardLooking',
    'Shareholder Loan': 'Subordination',
    'Institute Cargo Clauses': 'InstituteCargoClauses',
    'Warehouse to Warehouse': 'InstituteCargoClauses',
    'Property All Risks': 'PropertyAllRisks',
    'Inland Transit Risk': 'InlandTransit',
    'Inland Transit': 'InlandTransit',
    'Sea Freight': 'SeaFreight',
    "Banker's Clause": 'BankersClause',
    'Bankers Clause': 'BankersClause',
    'Loss Payee': 'BankersClause',
    'Collection Freeze': 'CollectionFreeze',
    'Zero Revenue Freeze': 'PureCashRunway',
    'Revenue Freeze': 'PureCashRunway',
    'Quantitative Forensics': 'CognitiveAIUI',
    'Executive Pulse': 'CognitiveAIUI',
    'Deep Cognitive Credit Analysis': 'CognitiveAIUI',
    'Deep AI Credit Analysis': 'CognitiveAIUI',
    'Efficiency-Led': 'EfficiencyLed',
    'Margin-Led': 'MarginLed',
    'Technical Margin': 'TechnicalMargin',
    'Underpriced': 'Underpriced',
    'High-Risk Loading': 'HighRiskLoading',
    'Special Distressed Rate': 'HighRiskLoading',
    'Distressed': 'HighRiskLoading',
    'Transfer Pricing': 'TransferPricing',
    'Slow-Moving': 'SlowMoving',
    'Dead Stock': 'SlowMoving',
    'INV-BLOAT': 'SlowMoving',
    'Evergreening': 'Evergreening',
    'Debt-Rollover': 'Evergreening',
    'Evergreen': 'Evergreening',
    'Rollover': 'Evergreening',
    'Skin in the game': 'SkinInTheGame',
    'One Debtor': 'OneDebtorObligor',
    'One Obligor': 'OneDebtorObligor',
    'Non Go Public': 'GoPublic',
    'Go Public': 'GoPublic',
    'Pefindo': 'CreditRatingAgency',
    'Fitch': 'CreditRatingAgency',
    'Distributor Financing': 'DistributorFinancing',
    'Minimum Risk': 'RiskGradeCategories',
    'Acceptable Risk': 'RiskGradeCategories',
    'Average Risk': 'RiskGradeCategories',
    'Allowable Risk': 'RiskGradeCategories',
    'Marginal Risk': 'RiskGradeCategories',
    'Investment Grade': 'RiskGradeCategories',
    'Cash Ratio': 'CashRatio',
    'Free & Clear': 'FreeAndClear',
    'Free and Clear': 'FreeAndClear',
    'Track Record': 'TrackRecord',
    'Overstocked': 'Overstocked',
    'Self Financing': 'SelfFinancing',
    'Self-Financing': 'SelfFinancing',
    'Ending Cash': 'CashFlowTerms',
    'Opening Cash': 'CashFlowTerms',
    'Opening': 'CashFlowTerms',
    'Inflow': 'CashFlowTerms',
    'Outflow': 'CashFlowTerms',
    'Marketabilitas': 'MarketableLiquidity',
    'Marketable': 'MarketableLiquidity',
    'Retrosesi': 'Retrosesi',
    'Automatic Treaty': 'Treaty',
    'Critical Point': 'CriticalPoints',
    'Prudent': 'PrudentUnderwriting',
    'Captive': 'CaptiveMarket',
    'Approve': 'ApproveDecision',
    'Hardcode': 'HardcodeTerm',
    '3-Factor': 'ThreeFactor',
    'Other Assets': 'FinancialLineTerms',
    'Accrued Expenses': 'FinancialLineTerms',
    'Interest Expense': 'FinancialLineTerms',
    'Checker': 'OperationalRoles',
    'Approver': 'OperationalRoles',
    'Reviewer': 'OperationalRoles',
    'Maker': 'OperationalRoles',
    'Override': 'OverrideDecision',
    'Trigger': 'TriggerDefault',
    'Stressed': 'StressTest',
    'Cross-Default': 'CrossDefaultPledge',
    'Pari Passu': 'CrossDefaultPledge',
    'Negative Pledge': 'CrossDefaultPledge',
    'Side-Streaming': 'GraceAndSideStreaming',
    'Grace Period': 'GraceAndSideStreaming',
    'Write-Off': 'GraceAndSideStreaming',
    'Bill of Lading': 'BillOfLadingAndTradeDocs',
    'Bank Garansi': 'BillOfLadingAndTradeDocs',
    'Deficit': 'SurplusDeficitTerm',
    'Score': 'RiskScoreAndRate',
    'Overdue': 'Default',
    'CRITICAL RISK': 'RiskPosture',
    'ELEVATED RISK': 'RiskPosture',
    'MODERATE RISK': 'RiskPosture',
    'LOW RISK': 'RiskPosture',
    'LIVE SYNTHESIS': 'CognitiveAIUI',
    'NEURAL CREDIT ENGINE': 'CognitiveAIUI',
    'Risk Posture': 'RiskPosture',
    'Cash Collateral': 'CashCollateral',
    'Trade Financing': 'TradeFinancing',
    'Hak Tanggungan': 'HakTanggungan',
    'Critical Points': 'CriticalPoints',
    'Escrow Account': 'Escrow',
    'Tenor Mismatch': 'TenorMismatch',
    'Free Cash Flow': 'FCF',
    'Current Assets': 'CA',
    'Current Ratio': 'CR',
    'Expected Loss': 'ExpectedLoss',
    'Recovery Rate': 'RecoveryRate',
    'Asset Turnover': 'AssetTurnover',
    'Aging Schedule': 'AgingSchedule',
    'Clean & Clear': 'CleanAndClear',
    'Due Diligence': 'DueDiligence',
    'Dividend Lock': 'DividendLock',
    'Over-Financing': 'OverFinancing',
    'Loss-Absorbing': 'LossAbsorbing',
    'Severe Stress': 'SevereStress',
    'Force Majeure': 'ForceMajeure',
    'Early Warning': 'EarlyWarning',
    'Stress-Tested': 'StressTest',
    'Distress Zone': 'DistressZone',
    'Event-Driven': 'EventDriven',
    'Sinking Fund': 'SinkingFund',
    'Risk-Sharing': 'RiskSharing',
    'Risk Sharing': 'RiskSharing',
    'Risk Appetite': 'RiskAppetite',
    'Risk Posture': 'RiskPosture',
    'Marine Cargo': 'MarineCargo',
    'Gross Profit': 'GrossProfit',
    'Fixed Assets': 'FixedAssets',
    'Debt Service': 'DebtService',
    'Moral Hazard': 'MoralHazard',
    'Quasi-Equity': 'QuasiEquity',
    'Quick Ratio': 'QR',
    'Ring-Fenced': 'RingFenced',
    'Common-Size': 'CommonSize',
    'Back-to-Back': 'BackToBack',
    'Stress-Test': 'StressTest',
    'Stress Test': 'StressTest',
    'Asset Turn': 'AssetTurnover',
    'Loss Ratio': 'LossRatio',
    'Gross Loss': 'GrossLoss',
    'Status Quo': 'StatusQuo',
    'Forex Line': 'ForexLine',
    'Capex Lock': 'DividendLock',
    'Post-Audit': 'PostAudit',
    'Dual-Stage': 'DualStage',
    'Fast-Track': 'FastTrack',
    'Break-Even': 'Breakeven',
    'Breakeven': 'Breakeven',
    'Bond Rating': 'BondRatingEq',
    'Bond Eq': 'BondRatingEq',
    'Cash Runway': 'Runway',
    'Burn-Rate': 'GrossCashBurn',
    'Burn Rate': 'GrossCashBurn',
    'Cash Burn': 'GrossCashBurn',
    'Cash Trap': 'CashTrap',
    'Cash Flow': 'CashFlow',
    'Grey Zone': 'GreyZone',
    'Safe Zone': 'SafeZone',
    'Red Flags': 'RedFlag',
    'Red Flag': 'RedFlag',
    'All Risks': 'AllRisks',
    'Hold Fund': 'HoldFund',
    'Take Over': 'TakeOver',
    'Pro-Forma': 'ProForma',
    'Sub-Limit': 'SubLimit',
    'Hard-Cap': 'HardCap',
    'Data-Gap': 'DataGap',
    'In-House': 'InHouse',
    'Aging AR': 'AgingSchedule',
    'Subordination': 'Subordination',
    'Subordinasi': 'Subordination',
    'Subrogation': 'Subrogation',
    'Subrogasi': 'Subrogation',
    'Precautionary': 'Precautionary',
    'Underwriting': 'Underwriting',
    'Underwriter': 'Underwriter',
    'Uninsurable': 'Uninsurable',
    'Substandard': 'Substandard',
    'Facultative': 'Facultative',
    'Turnaround': 'Turnaround',
    'Collateral': 'Collateral',
    'Insolvency': 'Insolvency',
    'Insolvensi': 'Insolvency',
    'Borgtocht': 'PersonalGuarantee',
    'Tranching': 'Tranching',
    'Unaudited': 'InHouse',
    'Benchmark': 'Benchmark',
    'Threshold': 'Threshold',
    'Warehouse': 'Warehouse',
    'Appraisal': 'Appraisal',
    'Character': 'Character',
    'Condition': 'Condition',
    'Covenants': 'Covenant',
    'Stagflasi': 'Stagflasi',
    'Watchlist': 'Watchlist',
    'Blacklist': 'Blacklist',
    'Underlying': 'Underlying',
    'Bouwheer': 'Offtaker',
    'Offtaker': 'Offtaker',
    'Covenant': 'Covenant',
    'Drawdown': 'Drawdown',
    'Leverage': 'Leverage',
    'Distress': 'DistressZone',
    'Cyclical': 'Cyclical',
    'Doubtful': 'Doubtful',
    'Capacity': 'Capacity',
    'Mismatch': 'TenorMismatch',
    'Velocity': 'Velocity',
    'Baseline': 'Baseline',
    'Coverage': 'Coverage',
    'Aktuaria': 'Aktuaria',
    'Supplier': 'Supplier',
    'Haircuts': 'Haircut',
    'Haircut': 'Haircut',
    'Beneish': 'Beneish',
    'Accrual': 'Accrual',
    'Audited': 'Audited',
    'Interim': 'Interim',
    'Tranche': 'Tranching',
    'Plafond': 'Plafond',
    'Pricing': 'Pricing',
    'Verdict': 'Verdict',
    'Default': 'Default',
    'Capital': 'Capital',
    'Fidusia': 'Fidusia',
    'Hedging': 'Hedging',
    'Invoice': 'Invoice',
    'Copilot': 'Copilot',
    'Outlook': 'Outlook',
    'Roadmap': 'Roadmap',
    'Revenue': 'SalesRevenue',
    'DuPont': 'DuPont',
    'Escrow': 'Escrow',
    'Runway': 'Runway',
    'Buffer': 'Buffer',
    'Cessie': 'Cessie',
    'Treaty': 'Treaty',
    'Equity': 'Equity',
    'Basel': 'Basel',
    'Tenor': 'Tenor',
    'Shock': 'Shock',
    'Sales': 'SalesRevenue',
    'Buyer': 'Buyer'
  };

  // Build lookup tables + unified regex (sorted longest first so multi-word phrases always win!)
  const LOWER_PHRASE_LOOKUP = {};
  Object.entries(PHRASE_INSENSITIVE_MAP).forEach(([phrase, key]) => {
    LOWER_PHRASE_LOOKUP[phrase.toLowerCase()] = key;
  });

  const allPatterns = [
    ...Object.keys(PHRASE_INSENSITIVE_MAP),
    ...Object.keys(STRICT_UPPERCASE_MAP)
  ];
  // Deduplicate keeping longest first
  const seenPat = new Set();
  const sortedTerms = allPatterns
    .sort((a, b) => b.length - a.length)
    .filter((t) => {
      const k = t.toLowerCase();
      if (seenPat.has(k)) return false;
      seenPat.add(k);
      return true;
    });

  const SMART_GLOSSARY_REGEX = new RegExp(
    '(' +
      sortedTerms.map((term) => {
        const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const pfx = /^[A-Za-z0-9]/.test(term) ? '\\b' : '(?<![A-Za-z0-9])';
        const sfx = /[A-Za-z0-9]$/.test(term) ? '\\b' : '(?![A-Za-z0-9])';
        return pfx + escaped + sfx;
      }).join('|') +
    ')',
    'gi'
  );

  function resolveSmartGlossaryKey(matchedStr) {
    if (!matchedStr) return null;
    const clean = matchedStr.trim();
    // 1. Exact match in strict uppercase acronyms (e.g., PD, EL, CR, AR, AP, HT, PG, CG, FY, YoY)
    if (Object.prototype.hasOwnProperty.call(STRICT_UPPERCASE_MAP, clean)) {
      return STRICT_UPPERCASE_MAP[clean];
    }
    // 2. Case-insensitive match in full/multi-word foreign phrases
    const lower = clean.toLowerCase();
    if (Object.prototype.hasOwnProperty.call(LOWER_PHRASE_LOOKUP, lower)) {
      return LOWER_PHRASE_LOOKUP[lower];
    }
    // Note: if it only existed in STRICT_UPPERCASE_MAP (e.g., lowercase "pd", "ar", "el", "po"), return null so we NEVER falsely highlight Indonesian words!
    return null;
  }

  // Override global helper so existing callers stay compatible
  window.getGlossaryKeyForMatch = resolveSmartGlossaryKey;

  // 3. UPGRADE KATEGORI KAMUS LENGKAP (TAMBAH FORENSIK & AKTUARIA AI + AGUNAN, LEGAL & TRADE)
  window.renderGlobalGlossarySection = function renderGlobalGlossarySectionEnhanced() {
    const container = document.getElementById('glossaryCardsGrid');
    const pillsEl = document.getElementById('glossaryCategoryPills');
    if (!container || !pillsEl) return;

    const categories = [
      { id: 'ALL', label: `Semua Istilah (${Object.keys(ASCA_GLOSSARY).length})` },
      { id: 'Forensik & Aktuaria AI', label: "Forensik & Aktuaria AI (Altman Z'', Beneish, DuPont, PD, LGD, EL)" },
      { id: 'Underwriting Askrindo', label: 'Underwriting & Covenants (Coverage, Tranching, Sinking Fund, 5C)' },
      { id: 'Agunan, Legal & Trade', label: 'Agunan, Legal & Trade (Escrow, HT, Fidusia, Cessie, L/C, UBO)' },
      { id: 'Simulasi SWCM & Makro', label: 'Makro, Siklus & SWCM (Through-the-Cycle, Interim, Turnaround)' },
      { id: 'Aktivitas Modal Kerja', label: 'Modal Kerja & Neraca (DOI, DOR, DOP, CCC, AR, AP, Aging)' },
      { id: 'Likuiditas & Kas', label: 'Likuiditas & Kas (CR, QR, NWC, CBRT, Runway, Cash Trap)' },
      { id: 'Profitabilitas', label: 'Profitabilitas & Laba Rugi (GPM, NPM, EAT, EBITDA, COGS)' },
      { id: 'Solvabilitas & Arus Kas', label: 'Solvabilitas & Arus Kas (DSCR, DER, DAR, OCF, FCF, ICR)' }
    ];

    pillsEl.innerHTML = categories.map((cat) => `
      <button type="button" class="glossary-filter-pill ${activeGlossaryCategory === cat.id ? 'active' : ''}" onclick="selectGlossaryCategory('${cat.id.replace(/'/g, "\\'")}')">
        ${cat.label}
      </button>
    `).join('');

    filterGlossaryCards();
  };

  // Fix scrollToGlossaryTerm: reset filter otomatis jika istilah ada di kategori lain
  const origScrollToGlossaryTerm = window.scrollToGlossaryTerm;
  window.scrollToGlossaryTerm = function scrollToGlossaryTermEnhanced(termKey) {
    if (typeof scrollToGlossarySection === 'function') scrollToGlossarySection();
    const cardId = 'glossary-card-' + String(termKey).replace(/[^a-zA-Z0-9]/g, '');
    let cardEl = document.getElementById(cardId) || document.getElementById('glossary-card-' + termKey);
    if (!cardEl) {
      activeGlossaryCategory = 'ALL';
      const searchEl = document.getElementById('inputSearchGlossary');
      if (searchEl) searchEl.value = '';
      if (typeof renderGlobalGlossarySection === 'function') renderGlobalGlossarySection();
    }
    setTimeout(() => {
      cardEl = document.getElementById(cardId) || document.getElementById('glossary-card-' + termKey);
      if (cardEl) {
        cardEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        cardEl.style.boxShadow = '0 0 0 3px #f59e0b, 0 10px 25px rgba(245, 158, 11, 0.25)';
        cardEl.style.borderColor = '#f59e0b';
        setTimeout(() => {
          cardEl.style.boxShadow = '';
          cardEl.style.borderColor = '';
        }, 2600);
      } else if (typeof origScrollToGlossaryTerm === 'function') {
        origScrollToGlossaryTerm(termKey);
      }
    }, 320);
  };

  // 4. MESIN AUTO-HIGHLIGHT TOOLTIP MENYELURUH (SELURUH TAB, LABEL, PARAGRAF, LIST, LIVE AI & COPILOT)
  const SKIP_CLOSEST_SELECTOR = [
    '.abbr-term',
    '.no-glossary',
    '#sectionGlobalGlossary',
    '#ascaGlossaryTooltip',
    '#ascaTimelineTooltip',
    'input',
    'textarea',
    'select',
    'option',
    'button:not(.preset-pill)',
    'a',
    'script',
    'style',
    'svg',
    'canvas',
    'code',
    'pre',
    '.nav-tabs',
    '.tab-btn',
    '.case-banner-btn-group',
    '.floating-dock',
    '.btn:not(.preset-pill)',
    '.btn-ai-glow'
  ].join(', ');

  let glossaryEnhancing = false;

  window.enhanceGlossaryTerms = function enhanceGlossaryTermsUniversal(root) {
    if (glossaryEnhancing) return;
    const targets = root
      ? [root]
      : [
          document.getElementById('projectWorkspaceView'),
          document.getElementById('welcomeHubView'),
          document.getElementById('aiCopilotDrawer'),
          document.getElementById('modalAiFinExtractor'),
          document.getElementById('modalNewProject')
        ].filter(Boolean);
    if (targets.length === 0) return;

    glossaryEnhancing = true;
    try {
      targets.forEach((container) => {
        if (!container || container.closest('#sectionGlobalGlossary')) return;

        const textNodes = [];
        const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, null, false);
        let n;
        while ((n = walker.nextNode())) {
          const val = n.nodeValue;
          if (!val || val.length < 2) continue;
          const parent = n.parentElement;
          if (!parent || parent.closest(SKIP_CLOSEST_SELECTOR)) continue;
          SMART_GLOSSARY_REGEX.lastIndex = 0;
          if (SMART_GLOSSARY_REGEX.test(val)) {
            textNodes.push(n);
          }
        }

        textNodes.forEach((node) => {
          const parent = node.parentNode;
          if (!parent || !node.isConnected) return;
          if (parent.closest && parent.closest(SKIP_CLOSEST_SELECTOR)) return;

          const val = node.nodeValue;
          const frag = document.createDocumentFragment();
          let lastIdx = 0;
          let replacedCount = 0;

          SMART_GLOSSARY_REGEX.lastIndex = 0;
          val.replace(SMART_GLOSSARY_REGEX, (match, p1, offset) => {
            const termKey = resolveSmartGlossaryKey(match);
            if (!termKey || !ASCA_GLOSSARY[termKey]) return match;

            if (offset > lastIdx) {
              frag.appendChild(document.createTextNode(val.substring(lastIdx, offset)));
            }
            const gItem = ASCA_GLOSSARY[termKey];
            const span = document.createElement('span');
            span.className = 'abbr-term';
            span.dataset.term = termKey;
            span.tabIndex = 0;
            span.textContent = match;
            span.title = `${gItem.abbr} (${gItem.fullName}) — ${gItem.idName}`;
            frag.appendChild(span);
            lastIdx = offset + match.length;
            replacedCount++;
            return match;
          });

          if (replacedCount > 0) {
            if (lastIdx < val.length) {
              frag.appendChild(document.createTextNode(val.substring(lastIdx)));
            }
            const pDisplay = parent.nodeType === 1 ? window.getComputedStyle(parent).display : '';
            if (pDisplay === 'flex' || pDisplay === 'inline-flex' || pDisplay === 'grid' || pDisplay === 'inline-grid') {
              const runWrap = document.createElement('span');
              runWrap.className = 'glossary-text-run';
              runWrap.appendChild(frag);
              parent.replaceChild(runWrap, node);
            } else {
              parent.replaceChild(frag, node);
            }
          }
        });
      });
    } catch (err) {
      console.warn('[ASCA Glossary] Enhance error:', err);
    } finally {
      glossaryEnhancing = false;
    }
  };

  // 5. LIVE MUTATION OBSERVER (OTOMATIS SOROT ISTILAH ASING SETIAP KALI TAB / LIVE AI / COPILOT BERUBAH)
  let glossaryObserverTimer = null;
  function scheduleGlossaryEnhance() {
    if (glossaryEnhancing) return;
    if (glossaryObserverTimer) clearTimeout(glossaryObserverTimer);
    glossaryObserverTimer = setTimeout(() => {
      window.enhanceGlossaryTerms();
    }, 120);
  }

  function startGlossaryObserver() {
    const watchIds = ['projectWorkspaceView', 'welcomeHubView', 'aiCopilotDrawer', 'modalAiFinExtractor'];
    const obs = new MutationObserver((mutations) => {
      if (glossaryEnhancing) return;
      for (let i = 0; i < mutations.length; i++) {
        const m = mutations[i];
        if (m.addedNodes && m.addedNodes.length > 0) {
          const tgt = m.target && m.target.nodeType === 1 ? m.target : null;
          if (tgt && tgt.closest && tgt.closest('#sectionGlobalGlossary, #ascaGlossaryTooltip, #ascaTimelineTooltip')) {
            continue;
          }
          scheduleGlossaryEnhance();
          break;
        }
      }
    });

    watchIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el, { childList: true, subtree: true });
    });

    // Re-render kamus lengkap & jalankan scan awal
    if (typeof renderGlobalGlossarySection === 'function') {
      renderGlobalGlossarySection();
    }
    scheduleGlossaryEnhance();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(startGlossaryObserver, 250));
  } else {
    setTimeout(startGlossaryObserver, 180);
  }
})();
