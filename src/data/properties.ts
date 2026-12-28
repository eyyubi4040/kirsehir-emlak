import { ASSETS } from "../config/assets";

export type ListingType = "Satılık" | "Kiralık";
export type PropertyCategory = "Konut" | "Dubleks" | "Villa" | "Ticari" | "Arsa";

export interface Property {
  id: string;
  slug: string;
  code: string;
  title: string;
  subtitle: string;
  type: ListingType;
  category: PropertyCategory;
  price: number;
  pricePerSqm: number;
  district: string;
  neighborhood: string;
  city: string;
  grossArea: number;
  netArea: number;
  rooms: string;
  bathrooms: number;
  floor: string;
  buildingAge: string;
  heating: string;
  deedStatus: string;
  eligibleForLoan: boolean;
  featured: boolean;
  badge?: string;
  roiEstimate?: string;
  coverImage: string;
  gallery: string[];
  description: string;
  highlights: string[];
  neighborhoodScores: {
    transport: number;
    education: number;
    investment: number;
    lifestyle: number;
  };
  advisor: {
    name: string;
    role: string;
    phone: string;
    experience: string;
    licenseNo: string;
    avatar: string;
  };
}

export const PROPERTIES: Property[] = [
  {
    id: "ke-101",
    slug: "kervansaray-sehir-manzarali-4-1-sifir-cati-dubleksi",
    code: "KE-40261",
    title: "Kervansaray Şehir Manzaralı 4+1 Sıfır Çatı Dubleksi",
    subtitle: "Yerden ısıtmalı, geniş teraslı, kapalı otoparklı ve hemen oturuma hazır aile dairesi",
    type: "Satılık",
    category: "Dubleks",
    price: 5450000,
    pricePerSqm: 25950,
    district: "Merkez",
    neighborhood: "Kervansaray Mahallesi",
    city: "Kırşehir",
    grossArea: 210,
    netArea: 182,
    rooms: "4+1",
    bathrooms: 3,
    floor: "5-6. Kat (Çatı Dubleks)",
    buildingAge: "0 (Sıfır Bina)",
    heating: "Yerden Isıtma (Kombi)",
    deedStatus: "Kat Mülkiyetli (İskanlı)",
    eligibleForLoan: true,
    featured: true,
    badge: "Özel Portföy",
    roiEstimate: "%30 Yıllık Değer Artışı",
    coverImage: ASSETS.penthouse,
    gallery: [ASSETS.penthouse, ASSETS.interiorTerrace, ASSETS.interiorKitchen, ASSETS.interiorBedroom],
    description:
      "Kırşehir'in ferah ve yüksek rakımlı gelişim bölgesi Kervansaray Mahallesi'nde, açık şehir manzarasına hakim 4+1 sıfır çatı dubleksi. Geniş yaşam terası, lake mutfak dolapları, ebeveyn banyosu ve kapalı otoparkıyla kalabalık aileler için konforlu bir yaşam alanı sunar.",
    highlights: [
      "28 m² Şehir Manzaralı Açık Teras & Cam Balkon",
      "Yerden Isıtma Sistemi ve 1. Sınıf Isı/Ses Yalıtımı",
      "Ebeveyn Banyosu, Giyinme Odası ve Kiler",
      "Kapalı Otopark, Çift Asansör ve Güvenlik Kamerası",
      "Kayseri-Ankara Çevre Yoluna ve Okullara Yakın",
      "İskanlı, Kat Mülkiyetli ve Krediye Tam Uygun",
    ],
    neighborhoodScores: { transport: 93, education: 91, investment: 95, lifestyle: 94 },
    advisor: {
      name: "Emre Karahan",
      role: "Kıdemli Gayrimenkul & Yatırım Direktörü",
      phone: "+90 542 404 40 40",
      experience: "12 Yıl Tecrübe",
      licenseNo: "TTBS-4000184",
      avatar: ASSETS.advisorEmre,
    },
  },
  {
    id: "ke-102",
    slug: "mehtap-tepesi-mustakil-bahceli-5-1-modern-villa",
    code: "KE-40258",
    title: "Mehtap Tepesi Müstakil Bahçeli 5+1 Modern Villa",
    subtitle: "580 m² müstakil arsa içinde, şehir manzaralı veranda ve kış bahçeli özel mimari",
    type: "Satılık",
    category: "Villa",
    price: 11800000,
    pricePerSqm: 40000,
    district: "Merkez",
    neighborhood: "Mehtap Tepesi (Kervansaray Mah.)",
    city: "Kırşehir",
    grossArea: 295,
    netArea: 260,
    rooms: "5+1",
    bathrooms: 4,
    floor: "2 Katlı Tam Müstakil",
    buildingAge: "1 Yaşında",
    heating: "Doğalgaz Kombi + Yerden Isıtma",
    deedStatus: "Müstakil Tapulu",
    eligibleForLoan: true,
    featured: true,
    badge: "Müstakil Yaşam",
    roiEstimate: "%35 Yıllık Değer Artışı",
    coverImage: ASSETS.villa,
    gallery: [ASSETS.villa, ASSETS.luxuryGarden, ASSETS.interiorTerrace, ASSETS.interiorBath],
    description:
      "Kırşehir'de müstakil villa ve bahçeli konutların en çok tercih edilen bölgesi Mehtap Tepesi aksında (Kervansaray–Anadolu sınırı), yüksek konumu sayesinde temiz hava ve panoramik şehir manzarası sunan 5+1 tam müstakil villa. 580 m² tek tapulu bahçesi ve kış bahçesiyle dört mevsim izole bir yaşam sağlar.",
    highlights: [
      "580 m² Müstakil Tapulu Arsa & Otomatik Sulama Peyzajı",
      "Mehtap Tepesi Eteklerinde Kesintisiz Şehir Manzarası",
      "Dört Mevsim Kullanılabilen Isıtmalı Kış Bahçesi",
      "Çift Araçlık Uzaktan Kumandalı Kapalı Garaj",
      "Şömineli Geniş Salon ve Ada Mutfak Tasarımı",
      "Mantolamalı Doğal Taş Cephe ve Yüksek Isı Yalıtımı",
    ],
    neighborhoodScores: { transport: 89, education: 90, investment: 96, lifestyle: 98 },
    advisor: {
      name: "Selin Aksoy",
      role: "Konut & Müstakil Villa Portföy Uzmanı",
      phone: "+90 542 404 40 41",
      experience: "9 Yıl Tecrübe",
      licenseNo: "TTBS-4000219",
      avatar: ASSETS.advisorSelin,
    },
  },
  {
    id: "ke-103",
    slug: "asikpasa-park-cevresi-3-1-sifir-site-dairesi",
    code: "KE-40274",
    title: "Aşıkpaşa Park Çevresi 3+1 Sıfır Site Dairesi",
    subtitle: "Geniş peyzaj alanı, çocuk oyun parkı, asansörlü ve hemen oturuma hazır aile dairesi",
    type: "Satılık",
    category: "Konut",
    price: 3850000,
    pricePerSqm: 24060,
    district: "Merkez",
    neighborhood: "Aşıkpaşa Mahallesi",
    city: "Kırşehir",
    grossArea: 160,
    netArea: 140,
    rooms: "3+1",
    bathrooms: 2,
    floor: "4. Kat (Ara Kat)",
    buildingAge: "0 (Hemen Teslim)",
    heating: "Bireysel Kombi (Yerden Isıtma)",
    deedStatus: "Kat Mülkiyetli",
    eligibleForLoan: true,
    featured: true,
    badge: "Hemen Teslim",
    roiEstimate: "%28 Yıllık Değer Artışı",
    coverImage: ASSETS.residence,
    gallery: [ASSETS.residence, ASSETS.modernFacade, ASSETS.interiorKitchen, ASSETS.interiorBedroom],
    description:
      "Aşıkpaşa Mahallesi'nin planlı ve sakin konut bölgesinde güney-doğu cepheli, gün boyu doğal ışık alan ferah 3+1 ara kat daire. Çocuk oyun parkı, açık/kapalı otopark ve okullara yakınlığıyla aile yaşamı için eksiksiz tasarlandı.",
    highlights: [
      "Güney-Doğu Çift Cephe & Açık Park Manzarası",
      "Ankastre 3'lü Set ve Modern Lake Mutfak",
      "Cam Balkonlu 16 m² Geniş Yaşam Balkonu",
      "Çift Asansörlü, Su Depolu ve Isı Yalıtımlı Yeni Bina",
      "İlkokul, Lise ve Semt Pazarına 250 Metre Yürüme Mesafesi",
      "Krediye ve Takasa Uygun Esnek Ödeme Seçenekleri",
    ],
    neighborhoodScores: { transport: 95, education: 96, investment: 91, lifestyle: 94 },
    advisor: {
      name: "Mertcan Yılmaz",
      role: "Konut & Proje Satış Danışmanı",
      phone: "+90 542 404 40 42",
      experience: "7 Yıl Tecrübe",
      licenseNo: "TTBS-4000305",
      avatar: ASSETS.advisorMertcan,
    },
  },
  {
    id: "ke-104",
    slug: "terme-caddesi-cadde-cepheli-dukkan-ve-magaza",
    code: "KE-40249",
    title: "Terme Caddesi İşlek Konumda Cadde Cepheli Dükkan & Mağaza",
    subtitle: "Kırşehir'in en hareketli alışveriş aksında, geniş vitrinli ve yüksek kira getirili ticari mülk",
    type: "Satılık",
    category: "Ticari",
    price: 12500000,
    pricePerSqm: 52080,
    district: "Merkez",
    neighborhood: "Kuşdilli Mahallesi (Terme Cad.)",
    city: "Kırşehir",
    grossArea: 240,
    netArea: 215,
    rooms: "Açık Mağaza + Depo + Ofis",
    bathrooms: 2,
    floor: "Zemin + Asma Kat",
    buildingAge: "3 Yaşında",
    heating: "Kombi + Klima Altyapısı",
    deedStatus: "Ticari Kat Mülkiyetli",
    eligibleForLoan: true,
    featured: true,
    badge: "Yüksek Kira Getirisi",
    roiEstimate: "12 Yıl Amortisman",
    coverImage: ASSETS.commercial,
    gallery: [ASSETS.commercial, ASSETS.office, ASSETS.modernFacade, ASSETS.droneCity],
    description:
      "Kırşehir merkezde yaya trafiğinin en yoğun olduğu Terme Caddesi üzerinde; giyim mağazası, kurumsal zincir market, banka şubesi, eczane veya showroom kullanımına uygun 10 metre cam vitrin cepheli ticari dükkan. Yatırımcılar için düzenli ve güçlü kira getirisi sunar.",
    highlights: [
      "10 Metre Kesintisiz Ana Cadde Cam Vitrin Cephesi",
      "4.80 Metre Tavan Yüksekliği & Kullanışlı Asma Kat",
      "Kırşehir'in En Yüksek Yaya Trafikli Perakende Aksı",
      "Kurumsal Kiracıya Uygun (Aylık 85.000 TL Kira Potansiyeli)",
      "Arka Bölümde Depo, Mutfak Nişi ve Personel Lavabosu",
      "İskanlı, Ticari Kullanım İzinli ve Krediye Tam Uygun",
    ],
    neighborhoodScores: { transport: 99, education: 90, investment: 98, lifestyle: 93 },
    advisor: {
      name: "Emre Karahan",
      role: "Kıdemli Gayrimenkul & Yatırım Direktörü",
      phone: "+90 542 404 40 40",
      experience: "12 Yıl Tecrübe",
      licenseNo: "TTBS-4000184",
      avatar: ASSETS.advisorEmre,
    },
  },
  {
    id: "ke-105",
    slug: "kusdilli-villa-ve-konut-imarli-kose-parsel-arsa",
    code: "KE-40283",
    title: "Kuşdilli Müstakil Villa & Konut İmarlı 800 m² Köşe Parsel",
    subtitle: "Müstakil ev veya butik apartman yapımına uygun, altyapısı tamamlanmış tek tapu köşe arsa",
    type: "Satılık",
    category: "Arsa",
    price: 4400000,
    pricePerSqm: 5500,
    district: "Merkez",
    neighborhood: "Kuşdilli Mahallesi",
    city: "Kırşehir",
    grossArea: 800,
    netArea: 800,
    rooms: "İmarlı Parsel",
    bathrooms: 0,
    floor: "Emsal 1.20 / Konut & Villa",
    buildingAge: "İmarlı",
    heating: "Doğalgaz Hattı Mevcut",
    deedStatus: "Tek Tapu (Hissesiz)",
    eligibleForLoan: true,
    featured: true,
    badge: "Yatırım Fırsatı",
    roiEstimate: "%40+ Değer Potansiyeli",
    coverImage: ASSETS.land,
    gallery: [ASSETS.land, ASSETS.droneCity, ASSETS.hero, ASSETS.residence],
    description:
      "Kırşehir'de müstakil ev ve villa yapılaşmasının hızla arttığı Kuşdilli Mahallesi'nde, çift yola cepheli 800 m² köşe parsel. Elektrik, su, doğalgaz ve asfalt yol altyapısı tamamlanmış olup hemen ruhsat alıp inşaata başlanabilir.",
    highlights: [
      "Tek Tapu, Hissesiz ve Şerhsiz Temiz Mülkiyet",
      "Çift Yola Cepheli Köşe Parsel Avantajı",
      "Müstakil Villa veya Butik Konut Yapımına Uygun İmar",
      "Tüm Belediye Altyapısı ve Asfalt Yol Tamamlanmış",
      "Şehir Merkezine ve Özbağ Bağlantı Yoluna Yakın",
      "Kat Karşılığı Müteahhit Talebi Yüksek Lokasyon",
    ],
    neighborhoodScores: { transport: 91, education: 88, investment: 98, lifestyle: 92 },
    advisor: {
      name: "Emre Karahan",
      role: "Kıdemli Gayrimenkul & Yatırım Direktörü",
      phone: "+90 542 404 40 40",
      experience: "12 Yıl Tecrübe",
      licenseNo: "TTBS-4000184",
      avatar: ASSETS.advisorEmre,
    },
  },
  {
    id: "ke-106",
    slug: "medrese-mahallesi-merkezi-4-1-bahce-dubleksi",
    code: "KE-40290",
    title: "Medrese Mahallesi Merkezi 4+1 Geniş Bahçe Dubleksi",
    subtitle: "Özel kullanım bahçe terası, yenilenmiş modern mutfak ve çarşı merkezine yürüme mesafesi",
    type: "Satılık",
    category: "Dubleks",
    price: 4950000,
    pricePerSqm: 26050,
    district: "Merkez",
    neighborhood: "Medrese Mahallesi",
    city: "Kırşehir",
    grossArea: 190,
    netArea: 168,
    rooms: "4+1",
    bathrooms: 3,
    floor: "Bahçe Katı Dubleks",
    buildingAge: "0 (Sıfır)",
    heating: "Bireysel Kombi (Yerden Isıtma)",
    deedStatus: "Kat Mülkiyetli",
    eligibleForLoan: true,
    featured: true,
    badge: "Merkezi Konum",
    roiEstimate: "%29 Yıllık Değer Artışı",
    coverImage: ASSETS.interiorTerrace,
    gallery: [ASSETS.interiorTerrace, ASSETS.duplex, ASSETS.interiorKitchen, ASSETS.interiorBath],
    description:
      "Medrese Mahallesi'nin sakin ve merkezi sokaklarında, birinci sınıf malzeme ve modern iç mimariyle tamamlanmış 4+1 bahçe dubleksi. Geniş mutfağı ve salondan doğrudan açılan 35 m² özel kullanım bahçe terasıyla şehir içinde müstakil ev konforu sunar.",
    highlights: [
      "35 m² Müstakil Kullanım Peyzajlı Bahçe Terası",
      "Geniş Adalı Modern Mutfak ve Lake Dolaplar",
      "1. Sınıf Laminat Parke ve Gizli LED Aydınlatma",
      "Çamaşır Odası, Kiler ve Geniş Vestiyer Alanı",
      "Çarşı Merkezine, Okullara ve Kamu Kurumlarına 5 Dakika",
      "Kapalı Otopark ve Depo Alanı Dahil",
    ],
    neighborhoodScores: { transport: 97, education: 94, investment: 92, lifestyle: 95 },
    advisor: {
      name: "Selin Aksoy",
      role: "Konut & Müstakil Villa Portföy Uzmanı",
      phone: "+90 542 404 40 41",
      experience: "9 Yıl Tecrübe",
      licenseNo: "TTBS-4000219",
      avatar: ASSETS.advisorSelin,
    },
  },
  {
    id: "ke-107",
    slug: "bagbasi-universite-yakini-esyali-2-1-kiralik-daire",
    code: "KE-40302",
    title: "Bağbaşı Üniversite Yakını Full Eşyalı 2+1 Sıfır Kiralık Daire",
    subtitle: "Ahi Evran Üniversitesi Bağbaşı Yerleşkesi'ne yakın, akademisyen ve öğrencilere uygun",
    type: "Kiralık",
    category: "Konut",
    price: 18500,
    pricePerSqm: 195,
    district: "Merkez",
    neighborhood: "Bağbaşı Mahallesi",
    city: "Kırşehir",
    grossArea: 95,
    netArea: 82,
    rooms: "2+1",
    bathrooms: 1,
    floor: "3. Kat",
    buildingAge: "1 Yaşında",
    heating: "Doğalgaz Kombi",
    deedStatus: "Kiralık Sözleşmeli",
    eligibleForLoan: false,
    featured: false,
    badge: "Full Eşyalı",
    coverImage: ASSETS.interiorBedroom,
    gallery: [ASSETS.interiorBedroom, ASSETS.interiorKitchen, ASSETS.penthouse, ASSETS.residence],
    description:
      "Kırşehir Ahi Evran Üniversitesi Bağbaşı Yerleşkesi'ne ve toplu taşıma duraklarına birkaç dakika mesafede, sıfır modern mobilyalar, beyaz eşyalar ve fiber internet altyapısıyla taşınmaya hazır 2+1 kiralık daire.",
    highlights: [
      "Sıfır Modern Mobilya & A+++ Beyaz Eşya Seti",
      "Ahi Evran Üniversitesi Bağbaşı Kampüsüne Çok Yakın",
      "Fiber İnternet Altyapısı, Asansör ve Açık Otopark",
      "Minibüs, Otobüs Durakları ve Marketlere Yürüme Mesafesi",
    ],
    neighborhoodScores: { transport: 94, education: 98, investment: 91, lifestyle: 90 },
    advisor: {
      name: "Mertcan Yılmaz",
      role: "Konut & Proje Satış Danışmanı",
      phone: "+90 542 404 40 42",
      experience: "7 Yıl Tecrübe",
      licenseNo: "TTBS-4000305",
      avatar: ASSETS.advisorMertcan,
    },
  },
  {
    id: "ke-108",
    slug: "ankara-caddesi-kiralik-buro-ve-kurumsal-ofis-kati",
    code: "KE-40315",
    title: "Ankara Caddesi Üzeri Kiralık Büro & Kurumsal İş Yeri Katı",
    subtitle: "Hukuk bürosu, mali müşavirlik, mimarlık ofisi veya klinik kullanımına hazır tam kat",
    type: "Kiralık",
    category: "Ticari",
    price: 28000,
    pricePerSqm: 170,
    district: "Merkez",
    neighborhood: "Yenice Mahallesi (Ankara Cad.)",
    city: "Kırşehir",
    grossArea: 165,
    netArea: 148,
    rooms: "3 Çalışma Odası + Toplantı",
    bathrooms: 2,
    floor: "2. Kat (Tam Kat)",
    buildingAge: "2 Yaşında",
    heating: "Doğalgaz Kombi + Klima",
    deedStatus: "Ticari Kullanım İzinli",
    eligibleForLoan: false,
    featured: false,
    badge: "Hazır Ofis",
    coverImage: ASSETS.office,
    gallery: [ASSETS.office, ASSETS.commercial, ASSETS.modernFacade],
    description:
      "Ankara Caddesi ana ulaşım güzergahında; sekreterya karşılama alanı, toplantı odası, üç ayrı yönetici odası ve mutfak bölümüyle eksiksiz tasarlanmış kiralık kurumsal büro katı.",
    highlights: [
      "Cam Bölmeli Ferah Toplantı Odası ve Karşılama Alanı",
      "Hazır Ağ Kablolaması ve Fiber İnternet",
      "Ana Cadde Tabela Görünürlüğü Yüksek Cephe",
      "Adliye ve Resmi Kurumlara 3 Dakika Mesafede",
    ],
    neighborhoodScores: { transport: 97, education: 89, investment: 94, lifestyle: 91 },
    advisor: {
      name: "Selin Aksoy",
      role: "Konut & Müstakil Villa Portföy Uzmanı",
      phone: "+90 542 404 40 41",
      experience: "9 Yıl Tecrübe",
      licenseNo: "TTBS-4000219",
      avatar: ASSETS.advisorSelin,
    },
  },
];

export interface DistrictMetric {
  name: string;
  avgSqmPrice: number;
  yearlyChange: string;
  demandLevel: "Çok Yüksek" | "Yüksek" | "Yükselen";
  activeListings: number;
  highlight: string;
  image: string;
}

export const KIRSEHIR_DISTRICTS: DistrictMetric[] = [
  {
    name: "Kervansaray & Mehtap Tepesi",
    avgSqmPrice: 28500,
    yearlyChange: "+%34.2",
    demandLevel: "Çok Yüksek",
    activeListings: 38,
    highlight: "Müstakil villalar, manzaralı dubleksler ve yeni konut projeleri",
    image: ASSETS.luxuryGarden,
  },
  {
    name: "Kuşdilli & Terme Cad.",
    avgSqmPrice: 27400,
    yearlyChange: "+%36.8",
    demandLevel: "Çok Yüksek",
    activeListings: 34,
    highlight: "Bahçeli müstakil evler, villalar ve şehrin ana ticaret caddesi",
    image: ASSETS.commercial,
  },
  {
    name: "Aşıkpaşa",
    avgSqmPrice: 25200,
    yearlyChange: "+%28.4",
    demandLevel: "Yüksek",
    activeListings: 32,
    highlight: "Aile yaşamına uygun düzenli siteler, okullar ve parklar",
    image: ASSETS.residence,
  },
  {
    name: "Nasuhdede",
    avgSqmPrice: 26800,
    yearlyChange: "+%31.5",
    demandLevel: "Çok Yüksek",
    activeListings: 29,
    highlight: "Hastane, otogar ve merkeze yakın sıfır modern apartmanlar",
    image: ASSETS.modernFacade,
  },
  {
    name: "Bağbaşı",
    avgSqmPrice: 22900,
    yearlyChange: "+%29.6",
    demandLevel: "Yüksek",
    activeListings: 27,
    highlight: "Ahi Evran Üniversitesi yerleşkesi, TOKİ ve kiralık daireler",
    image: ASSETS.land,
  },
  {
    name: "Yenice & Medrese",
    avgSqmPrice: 29600,
    yearlyChange: "+%30.8",
    demandLevel: "Yüksek",
    activeListings: 25,
    highlight: "Çarşı merkezi, resmi kurumlar ve ana cadde iş yerleri",
    image: ASSETS.interiorTerrace,
  },
];

export const LIFESTYLE_COLLECTIONS = [
  {
    title: "Mehtap Tepesi & Kuşdilli Villaları",
    subtitle: "Geniş müstakil bahçeler, şehir manzarası ve izole aile yaşamı",
    count: "9 Müstakil Portföy",
    image: ASSETS.luxuryGarden,
    link: "/portfoy?kategori=Villa",
    span: "lg:col-span-6",
  },
  {
    title: "Geniş Teraslı 4+1 Dubleksler",
    subtitle: "Yerden ısıtmalı, ferah salonlu ve kapalı otoparklı yeni daireler",
    count: "12 Seçkin İlan",
    image: ASSETS.penthouse,
    link: "/portfoy?kategori=Dubleks",
    span: "lg:col-span-6",
  },
  {
    title: "Sıfır Aile Daireleri",
    subtitle: "Aşıkpaşa, Nasuhdede ve Bağbaşı'nda oturuma hazır konutlar",
    count: "24 Konut Seçeneği",
    image: ASSETS.interiorKitchen,
    link: "/portfoy?kategori=Konut",
    span: "lg:col-span-4",
  },
  {
    title: "Cadde Dükkan & Ofisler",
    subtitle: "Terme ve Ankara Caddesi üzerinde yüksek kira getirili iş yerleri",
    count: "8 Ticari Mülk",
    image: ASSETS.commercial,
    link: "/portfoy?kategori=Ticari",
    span: "lg:col-span-4",
  },
  {
    title: "Tek Tapu İmarlı Arsalar",
    subtitle: "Kuşdilli ve Özbağ gelişim akslarında yapıya hazır parseller",
    count: "14 Yatırım Parseli",
    image: ASSETS.droneCity,
    link: "/portfoy?kategori=Arsa",
    span: "lg:col-span-4",
  },
];

export const TESTIMONIALS = [
  {
    name: "Dr. Hakan Demirtaş",
    role: "Kervansaray 4+1 Dubleks Alıcısı",
    quote:
      "Kırşehir'e tayinim çıktığında 48 saat içinde bütçeme ve beklentime tam uyan 3 alternatif sundular. Ekspertiz raporundan tapu devrine kadar tek bir pürüz yaşamadım.",
    rating: 5,
    metric: "48 Saatte Doğru Mülk",
    propertyImage: ASSETS.penthouse,
    propertyLabel: "Kervansaray 4+1 Dubleks",
  },
  {
    name: "Zeynep & Burak Kaya",
    role: "Mehtap Tepesi Villa Alıcısı",
    quote:
      "Dijital değerleme analizleri ve şeffaf pazarlık yönetimi sayesinde mülkümüzü gerçek piyasa değerinde güvenle aldık. Alıştığımız klasik emlakçılıktan çok farklı bir seviye.",
    rating: 5,
    metric: "Şeffaf Tapu & Ekspertiz",
    propertyImage: ASSETS.villa,
    propertyLabel: "Mehtap Tepesi Müstakil Villa",
  },
  {
    name: "Ahmet Özdemir",
    role: "Terme Caddesi İş Yeri Sahibi",
    quote:
      "Cadde üzerindeki dükkanımızın kurumsal kiralama ve değerleme sürecini profesyonelce yönettiler. 12 gün içinde güvenilir bir kiracıyla sözleşme imzaladık.",
    rating: 5,
    metric: "12 Günde Güvenilir Kiracı",
    propertyImage: ASSETS.commercial,
    propertyLabel: "Terme Cad. Cadde Mağazası",
  },
];

export const FAQ_ITEMS = [
  {
    q: "Ücretsiz gayrimenkul değerleme (ekspertiz) hizmetiniz nasıl çalışıyor?",
    a: "Online değerleme formunu doldurduğunuzda Kırşehir'in güncel mahalle bazlı metrekare satış verileri ve emsal karşılaştırmalarıyla ön değer bandı anında hesaplanır. Ardından lisanslı uzmanımız 24 saat içinde yerinde inceleme ile kesin ekspertiz raporunu ücretsiz sunar.",
  },
  {
    q: "Tapu, konut kredisi ve belediye rayiç süreçlerini siz mi takip ediyorsunuz?",
    a: "Evet. Tüm anlaşmalı bankalardan en avantajlı faiz oranlarının karşılaştırılması, WebTapu başvuruları, zorunlu deprem sigortası (DASK) ve tapu devir randevuları baştan sona operasyon ekibimiz tarafından yürütülür.",
  },
  {
    q: "Şehir dışından veya yurt dışından Kırşehir'de gayrimenkul yatırımı yapabilir miyim?",
    a: "Kesinlikle. Gurbetçi ve şehir dışı yatırımcılarımız için canlı görüntülü mülk turu, drone çevre çekimi, imar durumu doğrulaması ve noter vekaletli güvenli alım-satım süreçlerini uçtan uca yönetiyoruz.",
  },
  {
    q: "Portföyünüzdeki tüm ilanlar yetkili ve doğrulanmış mı?",
    a: "Kırşehir Emlak'ta yayınlanan her gayrimenkulün tapu kaydı, iskan durumu, ipotek/haciz kontrolleri ve mal sahibi yetkilendirmesi (EİDS uyumlu) yayın öncesinde eksiksiz doğrulanır.",
  },
];

export const ADVISORS = [
  {
    name: "Emre Karahan",
    role: "Kurucu Ortak & Yatırım Direktörü",
    experience: "12 Yıl",
    specialty: "Ticari Gayrimenkul, Arsa Geliştirme & Sıfır Konut Projeleri",
    salesVolume: "420+ Başarılı İşlem",
    licenseNo: "TTBS-4000184",
    initials: "EK",
    avatar: ASSETS.advisorEmre,
    phone: "+90 542 404 40 40",
  },
  {
    name: "Selin Aksoy",
    role: "Kıdemli Portföy Yöneticisi",
    experience: "9 Yıl",
    specialty: "Müstakil Villa, Bahçeli Evler & Aile Daireleri",
    salesVolume: "285+ Başarılı İşlem",
    licenseNo: "TTBS-4000219",
    initials: "SA",
    avatar: ASSETS.advisorSelin,
    phone: "+90 542 404 40 41",
  },
  {
    name: "Mertcan Yılmaz",
    role: "Proje Satış & Kiralama Uzmanı",
    experience: "7 Yıl",
    specialty: "Sıfır Konutlar, Bağbaşı Kiralık Daireler & Değerleme",
    salesVolume: "210+ Başarılı İşlem",
    licenseNo: "TTBS-4000305",
    initials: "MY",
    avatar: ASSETS.advisorMertcan,
    phone: "+90 542 404 40 42",
  },
];

export function formatTRY(amount: number): string {
  return new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: "TRY",
    maximumFractionDigits: 0,
  }).format(amount);
}
