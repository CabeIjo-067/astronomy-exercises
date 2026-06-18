// Data Soal Astronomi
const astronomyData = {
    wien: [
        {
            number: 1,
            question: "Sebuah bintang memiliki panjang gelombang pada intensitas pancaran maksimum ($\\lambda_{max}$) sebesar $500 \\text{ nm}$. Berapakah perkiraan suhu permukaan bintang tersebut?",
            answer: "5796 K",
            pembahasan: "Berdasarkan Hukum Wien $\\lambda_{max} \\cdot T = b$. Maka, $T = \\frac{2.898 \\times 10^{-3} \\text{ m}\\cdot\\text{K}}{500 \\times 10^{-9} \\text{ m}} = 5796 \\text{ K}$."
        },
        {
            number: 2,
            question: "Bintang A memiliki suhu permukaan $3000 \\text{ K}$ dan Bintang B bersuhu $6000 \\text{ K}$. Tentukan perbandingan panjang gelombang maksimum ($\\lambda_{max}$) Bintang A terhadap Bintang B!",
            answer: "2:1",
            pembahasan: "Hukum Wien menyatakan $\\lambda_{max}$ berbanding terbalik dengan suhu ($T$). $\\frac{\\lambda_A}{\\lambda_B} = \\frac{T_B}{T_A} = \\frac{6000}{3000} = \\frac{2}{1}$."
        },
        {
            number: 3,
            question: "Radiasi Latar Belakang Kosmik (CMB) memiliki suhu rata-rata $2.725 \\text{ K}$. Di daerah panjang gelombang manakah radiasi ini paling kuat memancar?",
            answer: "1.06 mm",
            pembahasan: "$\\lambda_{max} = \\frac{2.898 \\times 10^{-3}}{2.725} \\approx 1.063 \\times 10^{-3} \\text{ m}$ atau $\\approx 1.06 \\text{ mm}$, yang berada di rentang gelombang mikro."
        },
        {
            number: 4,
            question: "Bintang Rigel merupakan bintang raksasa biru dengan suhu permukaan sekitar $11000 \\text{ K}$. Tentukan panjang gelombang maksimumnya dalam satuan Angstrom ($\\text{\\AA}$)!",
            answer: "2634 Å",
            pembahasan: "$\\lambda_{max} = \\frac{2.898 \\times 10^{-3}}{11000} \\approx 2.634 \\times 10^{-7} \\text{ m} = 263.4 \\text{ nm} = 2634 \\text{ \\AA}$."
        },
        {
            number: 5,
            question: "Jika sebuah benda hitam sempurna dipanaskan hingga suhunya menjadi tiga kali lipat dari suhu semula, bagaimana perubahan panjang gelombang maksimumnya?",
            answer: "1/3",
            pembahasan: "Karena $\\lambda_{max} \\propto \\frac{1}{T}$, jika $T$ menjadi $3T$, maka $\\lambda_{max}$ menjadi $\\frac{1}{3}$ kalinya."
        },
        {
            number: 6,
            question: "Panjang gelombang maksimum Matahari adalah sekitar $5000 \\text{ \\AA}$. Jika sebuah bintang memancarkan spektrum dengan $\\lambda_{max} = 10000 \\text{ \\AA}$, berapakah suhu permukaannya jika suhu Matahari dianggap $5800 \\text{ K}$?",
            answer: "2900 K",
            pembahasan: "Karena panjang gelombang maksimumnya dua kali lipat lebih panjang dari Matahari, suhunya pasti setengah dari suhu Matahari. $\\frac{1}{2} \\times 5800 \\text{ K} = 2900 \\text{ K}$."
        },
        {
            number: 7,
            question: "Suhu tubuh rata-rata manusia adalah $37^\\circ\\text{C}$. Tentukan panjang gelombang di mana tubuh manusia memancarkan radiasi termal terkuat!",
            answer: "9.35 μm",
            pembahasan: "Konversi suhu ke Kelvin: $T = 37 + 273 = 310 \\text{ K}$. $\\lambda_{max} = \\frac{2.898 \\times 10^{-3}}{310} \\approx 9.35 \\times 10^{-6} \\text{ m} = 9.35 \\mu\\text{m}$."
        },
        {
            number: 8,
            question: "Suatu bintang menunjukkan intensitas spektrum tertinggi pada frekuensi $1.5 \\times 10^{15} \\text{ Hz}$. Hitung suhu permukaannya! (Petunjuk: ubah frekuensi ke $\\lambda$ dahulu).",
            answer: "14490 K",
            pembahasan: "$\\lambda = \\frac{c}{f} = \\frac{3 \\times 10^8}{1.5 \\times 10^{15}} = 2 \\times 10^{-7} \\text{ m} = 200 \\text{ nm}$. $T = \\frac{2.898 \\times 10^{-3}}{200 \\times 10^{-9}} = 14490 \\text{ K}$."
        },
        {
            number: 9,
            question: "Mengapa bintang merah (seperti Antares) dapat dipastikan lebih dingin dibandingkan bintang biru (seperti Spica) hanya dengan melihat warnanya?",
            answer: "Karena cahaya merah memiliki panjang gelombang lebih besar",
            pembahasan: "Hukum Wien ($\\lambda_{max} \\cdot T = b$) membuktikan bahwa semakin besar panjang gelombang maksimum (arah merah/inframerah), semakin rendah suhu permukaannya."
        },
        {
            number: 10,
            question: "Bintang deret utama tipe spektrum O memiliki $\\lambda_{max}$ sekitar $96.6 \\text{ nm}$. Berapakah suhunya?",
            answer: "30000 K",
            pembahasan: "$T = \\frac{2.898 \\times 10^{-3}}{96.6 \\times 10^{-9}} = 30000 \\text{ K}$."
        }
    ],
    spektroskopi: [
        {
            number: 11,
            question: "Berapakah frekuensi foton yang memiliki panjang gelombang $600 \\text{ nm}$?",
            answer: "5×10^14 Hz",
            pembahasan: "$f = \\frac{c}{\\lambda} = \\frac{3 \\times 10^8 \\text{ m/s}}{600 \\times 10^{-9} \\text{ m}} = 5 \\times 10^{14} \\text{ Hz}$."
        },
        {
            number: 12,
            question: "Hitunglah energi sebuah foton sinar-X yang memiliki panjang gelombang $1 \\text{ nm}$!",
            answer: "1.98×10^-16 J",
            pembahasan: "$E = \\frac{hc}{\\lambda} = \\frac{(6.626 \\times 10^{-34}) \\cdot (3 \\times 10^8)}{1 \\times 10^{-9}} \\approx 1.98 \\times 10^{-16} \\text{ J}$."
        },
        {
            number: 13,
            question: "Garis spektrum hidrogen H-alpha pada kondisi diam terukur di panjang gelombang $656.3 \\text{ nm}$. Pada spektrum sebuah galaksi, garis ini teramati bergeser menjadi $662.86 \\text{ nm}$. Berapakah kecepatan radial galaksi tersebut? (Gunakan rumus non-relativistik).",
            answer: "3000 km/s",
            pembahasan: "Pergeseran Doppler $\\Delta \\lambda = 662.86 - 656.3 = 6.56 \\text{ nm}$. $v = c \\cdot \\frac{\\Delta \\lambda}{\\lambda_{diam}} = (300000 \\text{ km/s}) \\cdot \\frac{6.56}{656.3} = 3000 \\text{ km/s}$. Galaksi bergerak menjauh."
        },
        {
            number: 14,
            question: "Sebuah awan gas hidrogen antarbintang bertemperatur rendah dan berkerapatan tipis berada di depan sebuah bintang panas. Tipe spektrum apa yang akan teramati oleh astronom di Bumi?",
            answer: "Spektrum serapan",
            pembahasan: "Berdasarkan Hukum Kirchhoff tentang spektroskopi, cahaya kontinyu dari sumber panas yang melewati gas dingin dan tipis akan menghasilkan spektrum serapan (garis gelap pada spektrum kontinyu)."
        },
        {
            number: 15,
            question: "Apa yang membedakan pelebaran garis spektrum (line broadening) akibat rotasi bintang dengan akibat suhu (termal)?",
            answer: "Rotasi memberikan pergeseran Doppler makroskopis",
            pembahasan: "Keduanya melebarkan garis spektrum karena efek Doppler, tetapi rotasi bergantung pada inklinasi pandangan dan profil spesifik (bentuk U), sementara pelebaran termal berbentuk distribusi Gaussian."
        },
        {
            number: 16,
            question: "Sebuah bintang bergerak mendekati pengamat dengan kecepatan $30 \\text{ km/s}$. Pada panjang gelombang berapakah garis absorpsi dengan panjang gelombang diam $500 \\text{ nm}$ akan teramati?",
            answer: "499.95 nm",
            pembahasan: "$v = -30 \\text{ km/s}$ (mendekat/blueshift). $\\frac{\\Delta \\lambda}{500} = \\frac{-30}{300000} \\Rightarrow \\Delta \\lambda = -0.05 \\text{ nm}$. Maka $\\lambda_{teramati} = 500 - 0.05 = 499.95 \\text{ nm}$."
        },
        {
            number: 17,
            question: "Urutkan gelombang elektromagnetik berikut dari yang energinya paling rendah ke yang paling tinggi: Sinar Gamma, Ultraviolet, Radio, Cahaya Tampak, Inframerah.",
            answer: "Radio, Inframerah, Cahaya Tampak, Ultraviolet, Sinar Gamma",
            pembahasan: "Energi berbanding lurus dengan frekuensi ($E=hf$) dan berbanding terbalik dengan panjang gelombang. Gelombang radio memilki $\\lambda$ terbesar (energi terkecil), dan Gamma memiliki $\\lambda$ terkecil (energi terbesar)."
        },
        {
            number: 18,
            question: "Spektrograf teleskop resolusi tinggi memisahkan dua garis spektrum yang terpisah sebesar $0.1 \\text{ nm}$ pada $\\lambda = 500 \\text{ nm}$. Berapakah daya urai (resolving power, $R$) instrumen tersebut?",
            answer: "5000",
            pembahasan: "Daya urai didefinisikan sebagai $R = \\frac{\\lambda}{\\Delta \\lambda} = \\frac{500}{0.1} = 5000$."
        },
        {
            number: 19,
            question: "Garis spektrum manakah yang dihasilkan oleh transisi elektron hidrogen dari tingkat energi n=3 ke n=2?",
            answer: "Balmer-alpha (H-alpha)",
            pembahasan: "Transisi yang berakhir pada n=2 dinamakan deret Balmer. Perpindahan dari 1 tingkat di atasnya (n=3) dinamakan garis alpha, yang memiliki warna khas merah ($\\sim 656 \\text{ nm}$)."
        },
        {
            number: 20,
            question: "Mengapa kita tidak dapat mengamati spektrum sinar-X maupun Ultraviolet ekstrim dari bintang dengan menggunakan teleskop landas bumi (ground-based)?",
            answer: "Karena diserap oleh atmosfer Bumi",
            pembahasan: "Lapisan ozon dan molekul gas lainnya di atmosfer Bumi sangat tidak tembus (opak) terhadap panjang gelombang sinar-X dan UV, sehingga observasinya harus menggunakan teleskop luar angkasa."
        }
    ],
    luminositas: [
        {
            number: 21,
            question: "Bintang A memiliki radius 2 kali radius Matahari ($2R_\\odot$) dan suhu efektif sama dengan Matahari ($1T_\\odot$). Berapakah luminositasnya dibandingkan Matahari?",
            answer: "4 L⊙",
            pembahasan: "Berdasarkan hukum Stefan-Boltzmann $L = 4\\pi R^2 \\sigma T^4$. Jika $R$ menjadi 2 kali lipat dan $T$ tetap, maka $L \\propto R^2 = 2^2 = 4$ kali lebih besar."
        },
        {
            number: 22,
            question: "Bintang B memiliki radius sama dengan Matahari ($1R_\\odot$) tetapi suhunya 2 kali suhu Matahari ($2T_\\odot$). Berapa luminositas Bintang B?",
            answer: "16 L⊙",
            pembahasan: "$L \\propto T^4$. Jika $T$ menjadi 2 kali lipat, maka $L \\propto 2^4 = 16$ kali luminositas Matahari."
        },
        {
            number: 23,
            question: "Konstanta surya (Fluks Matahari yang diterima di puncak atmosfer Bumi) adalah sekitar $1361 \\text{ W/m}^2$ pada jarak $1 \\text{ SA}$. Jika Bumi dipindahkan ke jarak $2 \\text{ SA}$, berapakah fluks yang diterimanya?",
            answer: "340.25 W/m²",
            pembahasan: "Berdasarkan Hukum Kuadrat Terbalik $E = \\frac{L}{4\\pi d^2}$, fluks berbanding terbalik dengan kuadrat jarak. Jika jarak $2 \\times$, fluks menjadi $\\frac{1}{2^2} = \\frac{1}{4}$. $\\frac{1361}{4} = 340.25 \\text{ W/m}^2$."
        },
        {
            number: 24,
            question: "Bintang bermassa $2 M_\\odot$ yang berada di Deret Utama secara teori akan memiliki luminositas kurang lebih sebesar... (Gunakan relasi massa-luminositas $L \\propto M^{3.5}$)",
            answer: "11.3 L⊙",
            pembahasan: "$L/L_\\odot = (M/M_\\odot)^{3.5}$. $L = 2^{3.5} = 2^3 \\cdot \\sqrt{2} = 8 \\cdot 1.414 \\approx 11.3$ kali Luminositas Matahari."
        },
        {
            number: 25,
            question: "Bintang X dan Y memiliki luminositas yang sama. Pengamat di Bumi mencatat fluks Bintang X adalah $\\frac{1}{9}$ dari fluks Bintang Y. Bagaimana perbandingan jarak kedua bintang tersebut dari pengamat?",
            answer: "3:1",
            pembahasan: "$E_X / E_Y = (d_Y / d_X)^2$. $\\frac{1}{9} = (d_Y / d_X)^2 \\Rightarrow \\frac{1}{3} = d_Y / d_X \\Rightarrow d_X = 3 \\cdot d_Y$."
        },
        {
            number: 26,
            question: "Raksasa merah memiliki suhu permukaan yang relatif rendah (misal $3000 \\text{ K}$) tetapi memancarkan luminositas puluhan hingga ribuan kali lipat Matahari. Bagaimana hal ini bisa dijelaskan secara matematis?",
            answer: "Karena radius bintang raksasa merah sangat besar",
            pembahasan: "Meskipun komponen $T^4$ pada persamaan $L = 4\\pi R^2 \\sigma T^4$ berkurang, komponen luas permukaan ($4\\pi R^2$) mengalami peningkatan yang sangat eksponensial, sehingga nilai total $L$ menjadi besar."
        },
        {
            number: 27,
            question: "Sebuah bintang memiliki luminositas $10000 L_\\odot$ dan suhunya setengah kali suhu Matahari ($0.5 T_\\odot$). Berapa radius bintang tersebut dalam satuan $R_\\odot$?",
            answer: "400 R⊙",
            pembahasan: "$L/L_\\odot = (R/R_\\odot)^2 \\cdot (T/T_\\odot)^4$. $10000 = (R/R_\\odot)^2 \\cdot (0.5)^4 = (R/R_\\odot)^2 \\cdot 0.0625$. $(R/R_\\odot)^2 = 160000$. $R/R_\\odot = 400$."
        },
        {
            number: 28,
            question: "Luminositas Matahari adalah $\\sim 3.8 \\times 10^{26} \\text{ Watt}$. Angka ini mempresentasikan besaran fisika apa?",
            answer: "Total energi yang dipancarkan Matahari dalam 1 detik",
            pembahasan: "Watt adalah satuan daya yang setara dengan Joule per detik ($\\text{J/s}$). Luminositas adalah daya pancar energi total."
        },
        {
            number: 29,
            question: "Bintang A terukur memancarkan fluks sebesar $E$ dari jarak $10 \\text{ parsec}$. Jika ada debu antarbintang yang menyerap separuh dari cahaya bintang A sebelum sampai ke pengamat, berapa jarak teoritis bintang tersebut jika ia diasumsikan memancarkan fluks murni yang sama persis namun tanpa ada debu?",
            answer: "14.1 parsec",
            pembahasan: "Fluks teramati menjadi $0.5E$. Agar fluks melemah menjadi setengah akibat dari jarak tanpa debu: $d_{baru} = \\sqrt{2} \\cdot 10 \\approx 14.14 \\text{ parsec}$."
        },
        {
            number: 30,
            question: "Mengapa kita menggunakan istilah \"Suhu Efektif\" ($T_{eff}$) pada bintang, alih-alih sekadar \"Suhu\"?",
            answer: "Karena bintang bukanlah benda hitam sempurna",
            pembahasan: "Bintang memiliki gradien suhu di atmosfernya (tidak satu suhu statis). Suhu efektif didefinisikan sebagai suhu benda hitam ekuivalen yang memancarkan fluks permukaan yang sama sesuai dengan Hukum Stefan-Boltzmann."
        }
    ],
    magnitudo: [
        {
            number: 31,
            question: "Bintang Vega memiliki magnitudo semu $m=0$. Bintang sekunder memiliki magnitudo $m=5$. Berapa kali lebih terangkah Bintang Vega dibandingkan bintang tersebut?",
            answer: "100",
            pembahasan: "Menggunakan rumus Pogson $\\Delta m = m_2 - m_1 = -2.5 \\log(\\frac{E_2}{E_1})$. Beda magnitudo 5 sama dengan rasio fluks 100 kali."
        },
        {
            number: 32,
            question: "Matahari memiliki magnitudo mutlak ($M$) sebesar $+4.83$. Berapakah magnitudo semu Matahari apabila dipindahkan ke jarak standar $10 \\text{ parsec}$?",
            answer: "4.83",
            pembahasan: "Berdasarkan definisi, magnitudo mutlak ($M$) adalah magnitudo semu ($m$) suatu objek apabila diletakkan tepat pada jarak $10 \\text{ parsec}$. Jadi, $m = M = +4.83$."
        },
        {
            number: 33,
            question: "Sebuah eksoplanet mengorbit bintang induknya. Bintang tersebut memiliki magnitudo semu $m=10$ dan magnitudo mutlak $M=5$. Berapakah jarak bintang tersebut dari pengamat di Bumi?",
            answer: "100 parsec",
            pembahasan: "Gunakan rumus Modulus Jarak $m - M = -5 + 5 \\log d$. $10 - 5 = -5 + 5 \\log d$. $10 = 5 \\log d$. $\\log d = 2 \\Rightarrow d = 10^2 = 100 \\text{ pc}$."
        },
        {
            number: 34,
            question: "Bintang A memancarkan fluks cahaya sejumah 2.512 kali lipat dari Bintang B ke Bumi. Jika Bintang A memiliki magnitudo semu $m=2$, berapakah magnitudo semu Bintang B?",
            answer: "3",
            pembahasan: "Rasio fluks 2.512 melambangkan beda 1 magnitudo. Bintang A lebih terang, maka angka magnitudonya lebih kecil. Magnitudo Bintang B $= 2 + 1 = 3$."
        },
        {
            number: 35,
            question: "Terdapat sistem bintang ganda identik (binary star) di mana tiap anggotanya memiliki magnitudo semu $m=5$. Berapakah magnitudo semu total/gabungan sistem bintang tersebut jika dilihat dengan mata telanjang?",
            answer: "4.25",
            pembahasan: "Fluks gabungan adalah $2\\times$ fluks bintang tunggal. $m_{tot} - m_1 = -2.5 \\log(2)$. $m_{tot} = 5 - (2.5 \\times 0.301) \\approx 4.25$."
        },
        {
            number: 36,
            question: "Sebuah bintang berada di jarak $50 \\text{ parsec}$, namun pandangan ke arah bintang tersebut tertutup oleh debu antarbintang yang menyerap cahaya dan menghasilkan ekstingsi sebesar $A = 1 \\text{ magnitudo}$. Jika magnitudo mutlak bintang itu $M = 0$, berapakah magnitudo semunya ($m$) yang teramati di Bumi?",
            answer: "4.49",
            pembahasan: "Rumus dengan ekstingsi: $m - M = -5 + 5 \\log d + A$. $m - 0 = -5 + 5 \\log(50) + 1$. $m = -5 + 8.495 + 1 = 4.495 \\approx 4.49$."
        },
        {
            number: 37,
            question: "Magnitudo limit pengamatan mata telanjang manusia normal rata-rata adalah $m=6$. Sebuah teleskop amatir mampu mengumpulkan cahaya $10000$ kali lebih banyak daripada pupil mata. Berapakah magnitudo limit yang bisa dicapai teleskop tersebut?",
            answer: "16",
            pembahasan: "Rasio fluks $10000 = 10^4$ kali melambangkan perbedaan $\\Delta m = 2.5 \\log(10^4) = 10$ magnitudo. Magnitudo limit $= 6 + 10 = 16$."
        },
        {
            number: 38,
            question: "Sebuah bintang deret utama memiliki paralaks trigonometri sebesar $p = 0.02''$. Tentukan jarak bintang tersebut dan nilai Modulus Jaraknya!",
            answer: "50 pc, 3.49",
            pembahasan: "Jarak $d = \\frac{1}{p} = \\frac{1}{0.02} = 50 \\text{ parsec}$. Modulus jarak $(m-M) = -5 + 5 \\log(50) = -5 + 8.49 = 3.49$."
        },
        {
            number: 39,
            question: "Jika Bintang 1 memiliki magnitudo mutlak $M_1 = 0$ dan Bintang 2 memiliki magnitudo mutlak $M_2 = 5$, berapakah rasio luminositas Bintang 1 terhadap Bintang 2?",
            answer: "100",
            pembahasan: "Magnitudo mutlak mencerminkan luminositas (terang intrinsik). Perbedaan magnitudo mutlaknya adalah $\\Delta M = 5 - 0 = 5$, maka rasionya adalah $100$ kali."
        },
        {
            number: 40,
            question: "Jarak modulus semu ke galaksi Andromeda dilaporkan sebesar $\\sim 24.4$. Jarak sesungguhnya adalah sekitar $2.5$ juta tahun cahaya. Mengapa jarak modulus sangat berguna dalam astronomi ekstragalaksi?",
            answer: "Karena setara secara logaritmik dengan jarak",
            pembahasan: "Modulus jarak ($m-M$) langsung mengkorelasikan apa yang diukur di langit ($m$) dan besaran yang diketahui dari lilin standar ($M$), tanpa melibatkan angka jarak yang terlalu besar dalam perhitungan matematis observasional."
        }
    ]
};
