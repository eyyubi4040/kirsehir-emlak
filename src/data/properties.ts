import { ASSETS } from "../config/assets";

export type ListingType = "Satılık" | "Kiralık";
export type PropertyCategory = "Konut" | "Villa" | "Rezidans" | "Ticari" | "Arsa";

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
    slug: "kervansaray-panoramik-4-1-luks-rezidans-dubleks",
    code: "KE-40261",
    title: "Kervansaray Panoramik 4+1 Akıllı Rezidans Dubleks",
    subtitle: "Yerden ısıtmalı, çift teraslı, kapalı otoparklı ve tam otomasyonlu seçkin yaşam alanı",
    type: "Satılık",
    category: "Rezidans",
    price: 7850000,
    pricePerSqm: 34130,
    district: "Merkez",
    neighborhood: "Kervansaray Mahallesi",
    city: "Kırşehir",
    grossArea: 230,
    netArea: 198,
    rooms: "4+1",
    bathrooms: 3,
    floor: "11-12. Kat (Çatı Dubleks)",
    buildingAge: "0 (Sıfır Proje)",
    heating: "Yerden Isıtma (Pay Ölçerli)",
    deedStatus: "Kat Mülkiyetli (İskanlı)",
    eligibleForLoan: true,
    featured: true,
    badge: "Özel Portföy",
    roiEstimate: "%34 Yıllık Değer Artışı",
    coverImage: ASSETS.penthouse,
    gallery: [ASSETS.penthouse, ASSETS.interiorTerrace, ASSETS.interiorKitchen, ASSETS.interiorBedroom],
    description:
      "Kırşehir'in en hızlı değer kazanan prestij bölgesi Kervansaray Mahallesi'nde, kesintisiz şehir ve vadi manzarasına hakim 4+1 panoramik rezidans dubleks. Akıllı ev otomasyon sistemi, İtalyan lake mutfak, gizli LED mimari aydınlatma ve 2 araçlık tahsisli kapalı otopark ile ayrıcalıklı bir yaşam standardı sunar.",
    highlights: [
      "KNX Akıllı Ev & Mobil İklimlendirme Kontrolü",
      "38 m² Panoramik Açık Teras & Barbekü Alanı",
      "7/24 Güvenlik, Plaka Tanıma & Elektrikli Araç Şarj İstasyonu",
      "Ebeveyn Giyinme Odası ve Jakuzili Spa Banyo",
      "Ahi Evran Üniversitesi ve Çevre Yoluna 4 Dakika",
      "Isı ve Ses Yalıtımlı Üçlü Konfor Cam Cephe",
    ],
    neighborhoodScores: { transport: 94, education: 92, investment: 96, lifestyle: 95 },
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
    slug: "bagbasi-mustakil-bahceli-tas-ve-cam-villa",
    code: "KE-40258",
    title: "Bağbaşı Müstakil Bahçeli Modern Taş & Cam Villa",
    subtitle: "620 m² arsa içinde tam müstakil, özel peyzajlı veranda ve kış bahçeli mimari tasarım",
    type: "Satılık",
    category: "Villa",
    price: 12400000,
    pricePerSqm: 38750,
    district: "Merkez",
    neighborhood: "Bağbaşı Mahallesi",
    city: "Kırşehir",
    grossArea: 320,
    netArea: 285,
    rooms: "5+2",
    bathrooms: 4,
    floor: "2 Katlı Tam Müstakil",
    buildingAge: "1 Yaşında",
    heating: "Isı Pompası + Yerden Isıtma",
    deedStatus: "Müstakil Tapulu",
    eligibleForLoan: true,
    featured: true,
    badge: "Müstakil Yaşam",
    roiEstimate: "%38 Yıllık Değer Artışı",
    coverImage: ASSETS.villa,
    gallery: [ASSETS.villa, ASSETS.luxuryGarden, ASSETS.interiorTerrace, ASSETS.interiorBath],
    description:
      "Doğal Anadolu kalker taşı, sedir ahşap cephe detayları ve yerden tavana ısı cam mimarisiyle Bağbaşı'nın en nezih villa aksında konumlanan bu özel mülk; 620 m² müstakil parsel üzerinde size ve ailenize tamamen izole, güvenli ve yüksek standartlı bir yaşam alanı sunuyor.",
    highlights: [
      "620 m² Müstakil Tapulu Arsa & Otomatik Sulama Peyzajı",
      "Dört Mevsim Kullanılabilen Isıtmalı Kış Bahçesi",
      "Özel Havuz Altyapısına Hazır Geniş Arka Bahçe",
      "Çift Araçlık Uzaktan Kumandalı Kapalı Garaj",
      "Şömineli 58 m² Galeri Boşluklu Ana Salon",
      "Güneş Enerjisi (GES) Çatı Entegrasyon Altyapısı",
    ],
    neighborhoodScores: { transport: 88, education: 90, investment: 95, lifestyle: 98 },
    advisor: {
      name: "Selin Aksoy",
      role: "Lüks Konut & Villa Portföy Uzmanı",
      phone: "+90 542 404 40 41",
      experience: "9 Yıl Tecrübe",
      licenseNo: "TTBS-4000219",
      avatar: ASSETS.advisorSelin,
    },
  },
  {
    id: "ke-103",
    slug: "asikpasa-vadi-park-3-1-sifir-site-dairesi",
    code: "KE-40274",
    title: "Aşıkpaşa Vadi Park 3+1 Sıfır Akıllı Site Dairesi",
    subtitle: "Geniş peyzaj avlusu, sosyal tesis, yürüyüş parkuru ve sıfır oturuma hazır teslim",
    type: "Satılık",
    category: "Konut",
    price: 4350000,
    pricePerSqm: 26360,
    district: "Merkez",
    neighborhood: "Aşıkpaşa Mahallesi",
    city: "Kırşehir",
    grossArea: 165,
    netArea: 144,
    rooms: "3+1",
    bathrooms: 2,
    floor: "5. Kat (Ara Kat)",
    buildingAge: "0 (Hemen Teslim)",
    heating: "Merkezi Pay Ölçer (Yerden)",
    deedStatus: "Kat Mülkiyetli",
    eligibleForLoan: true,
    featured: true,
    badge: "Hemen Teslim",
    roiEstimate: "%29 Yıllık Değer Artışı",
    coverImage: ASSETS.residence,
    gallery: [ASSETS.residence, ASSETS.modernFacade, ASSETS.interiorKitchen, ASSETS.interiorBedroom],
    description:
      "Aşıkpaşa Mahallesi'nin modern şehircilik aksında yer alan Vadi Park projesinde güney-doğu cepheli, gün boyu doğal ışık alan ferah 3+1 ara kat daire. Çocuk oyun parkları, kapalı fitness salonu ve site içi yürüyüş yollarıyla aileler için eksiksiz tasarlandı.",
    highlights: [
      "Güney-Doğu Çift Cephe & Kesintisiz Park Manzarası",
      "Ankastre 3'lü Set ve Adalı Modern Mutfak",
      "Cam Balkonlu 18 m² Geniş Yaşam Balkonu",
      "Çift Asansörlü, Jeneratörlü ve Su Depolu Yeni Blok",
      "İlkokul, Lise ve Semt Pazarına 250 Metre Yürüme Mesafesi",
      "Krediye ve Takasa Uygun Esnek Ödeme Seçenekleri",
    ],
    neighborhoodScores: { transport: 95, education: 96, investment: 91, lifestyle: 93 },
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
    slug: "ankara-caddesi-kurumsal-plaza-ve-cadde-magazasi",
    code: "KE-40249",
    title: "Ankara Caddesi Prestij Plaza & Cadde Mağazası",
    subtitle: "Ana bulvar üzerinde 14 metre cepheli, kurumsal kiracıya uygun yüksek getirili ticari mülk",
    type: "Satılık",
    category: "Ticari",
    price: 16900000,
    pricePerSqm: 44470,
    district: "Merkez",
    neighborhood: "Yenice Mahallesi (Ankara Cad.)",
    city: "Kırşehir",
    grossArea: 380,
    netArea: 345,
    rooms: "Açık Plan + 4 Ofis",
    bathrooms: 3,
    floor: "Zemin + Asma Kat",
    buildingAge: "2 Yaşında",
    heating: "VRV Merkezi İklimlendirme",
    deedStatus: "Ticari Kat Mülkiyetli",
    eligibleForLoan: true,
    featured: true,
    badge: "Yüksek Kira Getirisi",
    roiEstimate: "11 Yıl Amortisman",
    coverImage: ASSETS.commercial,
    gallery: [ASSETS.commercial, ASSETS.office, ASSETS.modernFacade, ASSETS.droneCity],
    description:
      "Kırşehir'in en yüksek yaya ve araç trafiğine sahip Ankara Caddesi aksında, banka şubesi, kurumsal showroom, özel klinik veya genel merkez kullanımına uygun 14 metre vitrin cepheli A+ ticari mülk. Önünde 8 araçlık özel müşteri park alanı bulunmaktadır.",
    highlights: [
      "14 Metre Kesintisiz Cam Vitrin Cephesi",
      "5.40 Metre Yüksek Tavanlı Zemin Showroom",
      "VRV Merkezi İklimlendirme & Fiber Altyapı",
      "Yüksek Kurumsal Kira Çarpanı (Aylık 125.000 TL Potansiyel)",
      "Cadde Üzeri 8 Araçlık Tahsisli Müşteri Otoparkı",
      "İskanlı, Yapı Kullanım İzinli ve Krediye Tam Uygun",
    ],
    neighborhoodScores: { transport: 99, education: 88, investment: 98, lifestyle: 92 },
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
    slug: "kusdilli-gelisim-aksinda-konut-imarli-yatirim-arsasi",
    code: "KE-40283",
    title: "Kuşdilli Gelişim Aksında 4 Kat İmarlı Köşe Parsel Arsa",
    subtitle: "Kat karşılığı ve villa/butik proje geliştirmeye hazır, altyapısı tamamlanmış köşe parsel",
    type: "Satılık",
    category: "Arsa",
    price: 5600000,
    pricePerSqm: 7000,
    district: "Merkez",
    neighborhood: "Kuşdilli Mahallesi",
    city: "Kırşehir",
    grossArea: 800,
    netArea: 800,
    rooms: "İmarlı Parsel",
    bathrooms: 0,
    floor: "Emsal 1.60 / 4 Kat",
    buildingAge: "İmarlı",
    heating: "Doğalgaz Hattı Mevcut",
    deedStatus: "Tek Tapu (Hissesiz)",
    eligibleForLoan: true,
    featured: true,
    badge: "Yatırım Fırsatı",
    roiEstimate: "%45+ Proje Kârlılığı",
    coverImage: ASSETS.land,
    gallery: [ASSETS.land, ASSETS.droneCity, ASSETS.hero, ASSETS.residence],
    description:
      "Kırşehir'in yeni nazım imar planında öne çıkan Kuşdilli gelişim koridorunda, çift yola cepheli 800 m² köşe parsel. Elektrik, su, doğalgaz ve asfalt yol altyapısı tamamlanmış olup hemen ruhsat alıp inşaata başlanabilir veya orta vadede yüksek prim için değerlendirilebilir.",
    highlights: [
      "Tek Tapu, Hissesiz ve Şerhsiz Temiz Mülkiyet",
      "Çift Caddeye Cepheli Köşe Parsel Avantajı",
      "Emsal 1.60 / 4 Kat Konut İmarlı",
      "Tüm Belediye Altyapısı ve Asfalt Yol Tamamlanmış",
      "Yeni Şehir Parkı ve Çevre Yolu Bağlantısına 600 Metre",
      "Kat Karşılığı Müteahhit Talebi Yüksek Lokasyon",
    ],
    neighborhoodScores: { transport: 91, education: 87, investment: 99, lifestyle: 89 },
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
    slug: "medrese-bahceli-4-1-modern-tasarim-dubleks",
    code: "KE-40290",
    title: "Medrese Mahallesi Özel Tasarım 4+1 Bahçe Dubleksi",
    subtitle: "Mermer adalı şef mutfağı, özel bahçe terası ve birinci sınıf iç mimari uygulama",
    type: "Satılık",
    category: "Konut",
    price: 5950000,
    pricePerSqm: 29750,
    district: "Merkez",
    neighborhood: "Medrese Mahallesi",
    city: "Kırşehir",
    grossArea: 200,
    netArea: 176,
    rooms: "4+1",
    bathrooms: 3,
    floor: "Bahçe Katı Dubleks",
    buildingAge: "0 (İç Mimarlı)",
    heating: "Bireysel Kombi (Yerden Isıtma)",
    deedStatus: "Kat Mülkiyetli",
    eligibleForLoan: true,
    featured: true,
    badge: "İç Mimarlı",
    roiEstimate: "%31 Yıllık Değer Artışı",
    coverImage: ASSETS.interiorTerrace,
    gallery: [ASSETS.interiorTerrace, ASSETS.duplex, ASSETS.interiorKitchen, ASSETS.interiorBath],
    description:
      "Medrese Mahallesi'nin sakin ve köklü sokaklarında, iç mimar ekibi tarafından baştan sona özel malzemelerle dekore edilmiş 4+1 bahçe dubleksi. Geniş mermer mutfak adası, ceviz kaplama dolaplar ve salondan doğrudan açılan 45 m² özel kullanım bahçe terası ile benzersiz bir konfor sunar.",
    highlights: [
      "Özel Tasarım Honlu Mermer Adalı Şef Mutfağı",
      "45 m² Müstakil Kullanım Peyzajlı Bahçe Terası",
      "Doğal Masif Meşe Parke ve Akustik Duvar Panelleri",
      "Çamaşır Odası, Kiler ve Geniş Portmanto Alanı",
      "Şehir Merkezine, AVM'lere ve Kamu Kurumlarına 5 Dakika",
      "Kapalı Otopark ve Depo Alanı Dahil",
    ],
    neighborhoodScores: { transport: 97, education: 94, investment: 92, lifestyle: 96 },
    advisor: {
      name: "Selin Aksoy",
      role: "Lüks Konut & Villa Portföy Uzmanı",
      phone: "+90 542 404 40 41",
      experience: "9 Yıl Tecrübe",
      licenseNo: "TTBS-4000219",
      avatar: ASSETS.advisorSelin,
    },
  },
  {
    id: "ke-107",
    slug: "terme-caddesi-esyalı-2-1-kurumsal-kiralik-rezidans",
    code: "KE-40302",
    title: "Terme Caddesi Full Eşyalı 2+1 Prestige Kiralık Rezidans",
    subtitle: "Akademisyen, doktor ve kurumsal yöneticiler için anahtar teslim lüks rezidans",
    type: "Kiralık",
    category: "Rezidans",
    price: 24500,
    pricePerSqm: 222,
    district: "Merkez",
    neighborhood: "Yenice Mahallesi (Terme Cad.)",
    city: "Kırşehir",
    grossArea: 110,
    netArea: 96,
    rooms: "2+1",
    bathrooms: 1,
    floor: "6. Kat",
    buildingAge: "1 Yaşında",
    heating: "Merkezi Pay Ölçer",
    deedStatus: "Kiralık Sözleşmeli",
    eligibleForLoan: false,
    featured: false,
    badge: "Full Eşyalı",
    coverImage: ASSETS.interiorBedroom,
    gallery: [ASSETS.interiorBedroom, ASSETS.interiorKitchen, ASSETS.penthouse, ASSETS.residence],
    description:
      "Terme Caddesi'ne paralel prestijli rezidans bloğunda sıfır modern mobilyalar, Siemens beyaz eşyalar ve yüksek hızlı fiber internet altyapısıyla taşınmaya hazır 2+1 kiralık daire.",
    highlights: [
      "Sıfır Tasarım Mobilya & Siemens A+++ Beyaz Eşya",
      "1000 Mbps Fiber İnternet Altyapısı Hazır",
      "7/24 Resepsiyon ve Kapalı Otopark",
      "Eğitim ve Araştırma Hastanesine 6 Dakika",
    ],
    neighborhoodScores: { transport: 98, education: 93, investment: 90, lifestyle: 95 },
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
    slug: "bahcelievler-butik-ofis-ve-danismanlik-kati",
    code: "KE-40315",
    title: "Bahçelievler Kurumsal Kiralık Ofis & Danışmanlık Katı",
    subtitle: "Hukuk bürosu, mimarlık ofisi veya yazılım şirketi için hazır dekorasyonlu A sınıfı ofis",
    type: "Kiralık",
    category: "Ticari",
    price: 42000,
    pricePerSqm: 200,
    district: "Merkez",
    neighborhood: "Bahçelievler Mahallesi",
    city: "Kırşehir",
    grossArea: 210,
    netArea: 185,
    rooms: "4 Yönetici Odası + Toplantı",
    bathrooms: 2,
    floor: "2. Kat (Tam Kat)",
    buildingAge: "2 Yaşında",
    heating: "VRV Klima + Yerden Isıtma",
    deedStatus: "Ticari Kullanım İzinli",
    eligibleForLoan: false,
    featured: false,
    badge: "Hazır Ofis",
    coverImage: ASSETS.office,
    gallery: [ASSETS.office, ASSETS.commercial, ASSETS.modernFacade],
    description:
      "Bahçelievler iş merkezinde akustik cam bölmeli toplantı salonu, sekreterya karşılama alanı ve mutfak bölümüyle eksiksiz tasarlanmış kiralık tam ofis katı.",
    highlights: [
      "Akustik Cam Bölmeli 10 Kişilik Toplantı Odası",
      "Hazır Network Kablolama ve Sunucu Odası",
      "Geniş Karşılama Lobisi ve Misafir Otoparkı",
      "Adliye ve Resmi Kurumlara 3 Dakika Mesafede",
    ],
    neighborhoodScores: { transport: 96, education: 89, investment: 94, lifestyle: 91 },
    advisor: {
      name: "Selin Aksoy",
      role: "Lüks Konut & Villa Portföy Uzmanı",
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
    name: "Kervansaray",
    avgSqmPrice: 31800,
    yearlyChange: "+%34.2",
    demandLevel: "Çok Yüksek",
    activeListings: 42,
    highlight: "Yeni rezidans projeleri ve üniversite aksı",
    image: ASSETS.modernFacade,
  },
  {
    name: "Bağbaşı",
    avgSqmPrice: 34500,
    yearlyChange: "+%38.6",
    demandLevel: "Çok Yüksek",
    activeListings: 24,
    highlight: "Müstakil villa ve lüks bahçeli konut bölgesi",
    image: ASSETS.luxuryGarden,
  },
  {
    name: "Aşıkpaşa",
    avgSqmPrice: 26400,
    yearlyChange: "+%29.4",
    demandLevel: "Yüksek",
    activeListings: 36,
    highlight: "Aile yaşamına uygun modern siteler ve parklar",
    image: ASSETS.residence,
  },
  {
    name: "Yenice & Ankara Cad.",
    avgSqmPrice: 39200,
    yearlyChange: "+%36.1",
    demandLevel: "Çok Yüksek",
    activeListings: 19,
    highlight: "Ticari çekim merkezi ve yüksek kira çarpanı",
    image: ASSETS.commercial,
  },
  {
    name: "Medrese",
    avgSqmPrice: 28900,
    yearlyChange: "+%30.8",
    demandLevel: "Yüksek",
    activeListings: 28,
    highlight: "Merkezi konum, kentsel dönüşüm ve prestijli daireler",
    image: ASSETS.interiorTerrace,
  },
  {
    name: "Kuşdilli",
    avgSqmPrice: 24100,
    yearlyChange: "+%42.5",
    demandLevel: "Yükselen",
    activeListings: 31,
    highlight: "Yeni imarlı arsa ve proje yatırım koridoru",
    image: ASSETS.land,
  },
];

export const LIFESTYLE_COLLECTIONS = [
  {
    title: "Panoramik Rezidanslar",
    subtitle: "Akıllı ev altyapısı ve kesintisiz şehir manzarası",
    count: "14 Seçkin İlan",
    image: ASSETS.penthouse,
    link: "/portfoy?kategori=Rezidans",
    span: "lg:col-span-6",
  },
  {
    title: "Müstakil Bahçeli Villalar",
    subtitle: "Doğal taş mimari, özel peyzaj ve izole yaşam",
    count: "9 Özel Portföy",
    image: ASSETS.luxuryGarden,
    link: "/portfoy?kategori=Villa",
    span: "lg:col-span-6",
  },
  {
    title: "İç Mimarlı Modern Yaşam",
    subtitle: "Adalı şef mutfakları, spa banyolar ve sıcak ahşap",
    count: "21 Konut Seçeneği",
    image: ASSETS.interiorKitchen,
    link: "/portfoy?kategori=Konut",
    span: "lg:col-span-4",
  },
  {
    title: "Prestijli Ticari & Plaza",
    subtitle: "Ana bulvar cepheli yüksek kira getirili yatırımlar",
    count: "8 Kurumsal Mülk",
    image: ASSETS.commercial,
    link: "/portfoy?kategori=Ticari",
    span: "lg:col-span-4",
  },
  {
    title: "Yüksek Primli İmarlı Arsalar",
    subtitle: "Gelişim akslarında tek tapu, proje hazır parseller",
    count: "12 Yatırım Parseli",
    image: ASSETS.droneCity,
    link: "/portfoy?kategori=Arsa",
    span: "lg:col-span-4",
  },
];

export const TESTIMONIALS = [
  {
    name: "Dr. Hakan Demirtaş",
    role: "Kervansaray 4+1 Alıcısı",
    quote:
      "Kırşehir'e tayinim çıktığında 48 saat içinde bütçeme ve beklentime tam uyan 3 alternatif sundular. Ekspertiz raporundan tapu devrine kadar tek bir pürüz yaşamadım.",
    rating: 5,
    metric: "48 Saatte Doğru Mülk",
    propertyImage: ASSETS.penthouse,
    propertyLabel: "Kervansaray 4+1 Rezidans",
  },
  {
    name: "Zeynep & Burak Kaya",
    role: "Bağbaşı Villa Yatırımcısı",
    quote:
      "Dijital değerleme analizleri ve şeffaf pazarlık yönetimi sayesinde mülkümüzü gerçek piyasa değerinde güvenle aldık. Alıştığımız klasik emlakçılıktan çok farklı bir seviye.",
    rating: 5,
    metric: "Şeffaf Tapu & Ekspertiz",
    propertyImage: ASSETS.villa,
    propertyLabel: "Bağbaşı Müstakil Villa",
  },
  {
    name: "Ahmet Özdemir",
    role: "Ankara Caddesi Ticari Mülk Sahibi",
    quote:
      "Ticari dükkanımızın kurumsal kiralama ve değerleme sürecini profesyonelce yönettiler. 12 gün içinde ulusal bir marka ile sözleşme imzaladık.",
    rating: 5,
    metric: "12 Günde Kurumsal Kiracı",
    propertyImage: ASSETS.commercial,
    propertyLabel: "Ankara Cad. Prestij Plaza",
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
    specialty: "Ticari Gayrimenkul, Arsa Geliştirme & Lüks Rezidans",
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
    specialty: "Müstakil Villa, İç Mimarlı Konut & Aile Portföyleri",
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
    specialty: "Sıfır Konut Projeleri, Kurumsal Kiralama & Değerleme",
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
