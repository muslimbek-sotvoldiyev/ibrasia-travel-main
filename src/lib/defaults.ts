import type { Content, L } from "./types";
import { withUz } from "./uz";

const un = (id: string, w = 1400) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=85`;

/** Rasmlar ibrasiatravel.pl saytidan olingan. Admin paneldan o'zingizniki bilan almashtiring. */
export const IMG = {
  registan: un("1733586092622-1b3201e802a5"),
  issykkul: un("1626767507695-7165523a5372"),
  bukhara: "https://upload.wikimedia.org/wikipedia/commons/0/05/Bukhara_Kalyan_minaret.JPG",
  songkul: "https://static.tildacdn.one/tild6566-3866-4566-b930-386163373563/_35.jpg",
  khiva: "https://shootplanet.com/wp-content/uploads/2023/11/uzbekistan-khiva-kalta-sunset-colors.jpg",
  alaarcha: un("1661546907952-077c6b4cdad0"),
  tashkent: "https://upload.wikimedia.org/wikipedia/commons/8/8d/Hazrati_Imam_Mosque_01.jpg",
  bishkek: "https://kgnomad.com/images/blog/bishkek-48-hours-hero.png",
  blueHour: un("1667698346537-5230acad6846"),
  skazka: "https://kyrgyzcore.com/assets/skazka-layers.jpg",
  poster1: "https://ibrasiatravel.pl/assets/central-asia-tour-poster.jpg",
  poster2: "https://ibrasiatravel.pl/assets/uzbekistan-kyrgyzstan-itinerary.jpg",
};

const t = (en: string, pl: string): L => ({ en, pl });  // uz — ./uz.ts dan avtomatik qo'shiladi

export const DEFAULT_CONTENT: Content = withUz<Content>({
  version: 1,
  settings: {
    brand: "IBRASIA TRAVEL",
    tagline: t("Silk Road & mountain escapes, from Europe", "Jedwabny Szlak i górskie wyprawy — z Europy"),
    phone: "+48 732 958 338",
    whatsapp: "48732958338",
    email: "",
    telegram: "https://t.me/",
    instagram: "https://www.instagram.com/ibrasia_travel/",
    facebook: "https://www.facebook.com/",
    address: t("Poland", "Polska"),
    webhookUrl: "",
    currency: "€",
  },

  hero: {
    eyebrow: t("10 days · 2 countries · 1 journey", "10 dni · 2 kraje · 1 podróż"),
    title: t("Two countries, one unforgettable journey", "Dwa kraje, jedna niezapomniana podróż"),
    subtitle: t(
      "Discover Uzbekistan's ancient Silk Road cities and Kyrgyzstan's wild, open mountain landscapes — organised by people who know them from the inside.",
      "Odkryj starożytne miasta Jedwabnego Szlaku w Uzbekistanie i dzikie, otwarte górskie krajobrazy Kirgistanu — z organizatorami, którzy znają je od środka."
    ),
    ctaPrimary: t("Explore the journey", "Poznaj podróż"),
    ctaSecondary: t("Ask us anything", "Zapytaj nas o wszystko"),
    // Hero video: mp4 ni public/videos/ ga qo'ying va shu yerga "/videos/hero.mp4" deb yozing (yoki Admin → Bosh ekran)
    video: "",
    videoMobile: "",
    slides: [
      { id: "s1", image: IMG.registan, kicker: t("UZBEKISTAN · SAMARKAND", "UZBEKISTAN · SAMARKANDA"), alt: t("Registan in Samarkand", "Registan w Samarkandzie") },
      { id: "s2", image: IMG.issykkul, kicker: t("KYRGYZSTAN · ISSYK-KUL", "KIRGISTAN · ISSYK-KUL"), alt: t("Issyk-Kul beneath the mountains", "Issyk-Kul pod górami") },
      { id: "s3", image: IMG.bukhara, kicker: t("UZBEKISTAN · BUKHARA", "UZBEKISTAN · BUCHARA"), alt: t("Kalyan Minaret in Bukhara", "Minaret Kalan w Buchara") },
      { id: "s4", image: IMG.songkul, kicker: t("KYRGYZSTAN · SONG-KUL", "KIRGISTAN · SONG-KUL"), alt: t("Yurts beside Song-Kul", "Jurty nad Song-Kul") },
      { id: "s5", image: IMG.khiva, kicker: t("UZBEKISTAN · KHIVA", "UZBEKISTAN · CHIWA"), alt: t("Kalta Minor at sunset in Khiva", "Kalta Minor o zachodzie słońca w Chiwie") },
      { id: "s6", image: IMG.alaarcha, kicker: t("KYRGYZSTAN · ALA-ARCHA", "KIRGISTAN · ALA-ARCZA"), alt: t("Alpine river in Ala-Archa", "Górska rzeka w Ala-Arczy") },
    ],
  },

  facts: [
    { id: "f1", value: "10", label: t("days of journey", "dni podróży") },
    { id: "f2", value: "2", label: t("countries", "kraje") },
    { id: "f3", value: "8+", label: t("places to explore", "miejsc do odkrycia") },
    { id: "f4", value: "EU → UZ → KG", label: t("departing from Europe", "wylot z Europy") },
  ],

  posters: [
    { id: "p1", title: t("Discover Central Asia", "Odkryj Azję Środkową"), caption: t("10-day journey", "10-dniowa podróż"), image: IMG.poster1 },
    { id: "p2", title: t("Uzbekistan & Kyrgyzstan", "Uzbekistan i Kirgistan"), caption: t("Explore the route", "Poznaj trasę"), image: IMG.poster2 },
  ],

  tours: [
    {
      id: "central-asia-10-days",
      title: t("Central Asia: Silk Road & Mountains", "Azja Środkowa: Jedwabny Szlak i góry"),
      tagline: t("The complete 10-day journey", "Kompletna 10-dniowa podróż"),
      summary: t(
        "Our flagship route: blue-domed Samarkand, Bukhara's brick lanes, Khiva's walled old town — then north to Bishkek, turquoise Issyk-Kul and a night in a yurt at Song-Kul.",
        "Nasza flagowa trasa: błękitna Samarkanda, ceglane uliczki Buchary, otoczona murami Chiwa — a potem na północ do Biszkeku, turkusowego Issyk-Kul i nocy w jurcie nad Song-Kul."
      ),
      image: IMG.registan,
      gallery: [IMG.registan, IMG.blueHour, IMG.bukhara, IMG.khiva, IMG.issykkul, IMG.songkul],
      days: 10,
      countries: ["Uzbekistan", "Kyrgyzstan"],
      route: ["Tashkent", "Samarkand", "Bukhara", "Khiva", "Bishkek", "Issyk-Kul", "Song-Kul"],
      price: "",
      dates: t("Departures on request", "Terminy na zapytanie"),
      groupSize: "6–14",
      level: t("Easy–moderate", "Łatwy–umiarkowany"),
      badge: t("Most popular", "Najpopularniejsza"),
      featured: true,
      highlights: [
        t("Registan Square at dusk and after dark", "Plac Registan o zmierzchu i po zmroku"),
        t("Walk the old city of Bukhara and Khiva's Itchan Kala", "Spacer po starym mieście Buchary i Itchan Kala w Chiwie"),
        t("Yurt night under the stars at Song-Kul", "Noc w jurcie pod gwiazdami nad Song-Kul"),
        t("Issyk-Kul and the Ala-Archa alpine valley", "Issyk-Kul i alpejska dolina Ala-Arcza"),
      ],
      included: [
        t("Accommodation (hotels, guesthouses, yurt camp)", "Zakwaterowanie (hotele, pensjonaty, obóz jurt)"),
        t("Local transfers and domestic transport", "Transfery i transport lokalny"),
        t("Local guides for city and nature programme", "Lokalni przewodnicy do programu miejskiego i górskiego"),
        t("Breakfasts and selected meals", "Śniadania i wybrane posiłki"),
        t("Assistance from IBRASIA TRAVEL before and during the trip", "Wsparcie IBRASIA TRAVEL przed i w trakcie podróży"),
      ],
      excluded: [
        t("International flights from Europe (we help you choose)", "Loty międzynarodowe z Europy (pomożemy wybrać)"),
        t("Travel insurance", "Ubezpieczenie podróżne"),
        t("Personal expenses and optional activities", "Wydatki osobiste i atrakcje dodatkowe"),
      ],
      itinerary: [
        { title: t("Europe → Tashkent", "Europa → Taszkent"), place: "Tashkent", text: t("Fly from Europe to Tashkent. Arrival, transfer to the hotel and a first evening stroll.", "Lot z Europy do Taszkentu. Przylot, transfer do hotelu i pierwszy wieczorny spacer.") },
        { title: t("Tashkent & Hazrati Imam", "Taszkent i Hazrati Imam"), place: "Tashkent", text: t("Blue domes above a quiet ensemble of mosques and madrasas, tilework, nearby stalls and the historic side of the capital.", "Błękitne kopuły nad cichym zespołem meczetów i medres, kafle, pobliskie stragany i historyczna strona stolicy.") },
        { title: t("To Samarkand — the Registan", "Do Samarkandy — Registan"), place: "Samarkand", text: t("Travel to Samarkand and see three madrasas framing the Registan, glowing at dusk. Return after dark for the illuminated arches.", "Przejazd do Samarkandy. Trzy medresy wokół Registanu rozświetlone o zmierzchu. Wieczorem wracamy zobaczyć podświetlone łuki.") },
        { title: t("Samarkand at leisure", "Samarkanda bez pośpiechu"), place: "Samarkand", text: t("Turquoise mosaics, mausoleums and bazaar life. Free time for tea houses and local markets.", "Turkusowe mozaiki, mauzolea i życie bazaru. Czas wolny na herbaciarnie i lokalne targi.") },
        { title: t("Bukhara — city of a thousand stories", "Buchara — miasto tysiąca opowieści"), place: "Bukhara", text: t("Brick lanes lead to the Kalyan Minaret. Shaded courtyards, trading domes, caravanserais and tea houses.", "Ceglane uliczki prowadzą do minaretu Kalan. Cieniste dziedzińce, kopuły handlowe, karawanseraje i herbaciarnie.") },
        { title: t("Khiva — inside the old walls", "Chiwa — wewnątrz starych murów"), place: "Khiva", text: t("Enter Itchan Kala through its gates: minarets, carved wooden columns and Kalta Minor glowing at sunset.", "Wchodzimy do Itchan Kala przez bramy: minarety, rzeźbione drewniane kolumny i Kalta Minor w blasku zachodu słońca.") },
        { title: t("Khiva → Bishkek", "Chiwa → Biszkek"), place: "Bishkek", text: t("Fly on to Kyrgyzstan. Evening in Bishkek: green avenues and cafés.", "Przelot do Kirgistanu. Wieczór w Biszkeku: zielone aleje i kawiarnie.") },
        { title: t("Bishkek & Ala-Archa", "Biszkek i Ala-Arcza"), place: "Bishkek", text: t("Ala-Too Square with the Tien Shan behind it, then glacial rivers and alpine trails in Ala-Archa National Park.", "Plac Ala-Too z Tien-szanem w tle, a potem lodowcowe rzeki i górskie szlaki w Parku Narodowym Ala-Arcza.") },
        { title: t("Issyk-Kul → Song-Kul", "Issyk-Kul → Song-Kul"), place: "Issyk-Kul", text: t("Bright water beneath the Tien Shan, then up to the high pastures of Song-Kul for a yurt night under a sky full of stars.", "Jasna woda pod Tien-szanem, a potem w górę na wysokie hale Song-Kul — noc w jurcie pod niebem pełnym gwiazd.") },
        { title: t("Return to Bishkek → Europe", "Powrót do Biszkeku → Europa"), place: "Bishkek", text: t("Scenic drive back, farewell dinner and departure flight home.", "Malowniczy powrót, kolacja pożegnalna i lot do domu.") },
      ],
    },
    {
      id: "uzbekistan-silk-road",
      title: t("Uzbekistan: The Silk Road Classic", "Uzbekistan: klasyczny Jedwabny Szlak"),
      tagline: t("Samarkand · Bukhara · Khiva · Tashkent", "Samarkanda · Buchara · Chiwa · Taszkent"),
      summary: t(
        "Turquoise domes, caravanserais and tea houses: Uzbekistan's four legendary cities in one relaxed itinerary.",
        "Turkusowe kopuły, karawanseraje i herbaciarnie: cztery legendarne miasta Uzbekistanu w jednym spokojnym programie."
      ),
      image: IMG.bukhara,
      gallery: [IMG.bukhara, IMG.tashkent, IMG.khiva, IMG.blueHour],
      days: 7,
      countries: ["Uzbekistan"],
      route: ["Tashkent", "Samarkand", "Bukhara", "Khiva"],
      price: "",
      dates: t("Departures on request", "Terminy na zapytanie"),
      groupSize: "6–14",
      level: t("Easy", "Łatwy"),
      highlights: [
        t("Registan at blue hour", "Registan o niebieskiej godzinie"),
        t("Kalyan Minaret and Bukhara's trading domes", "Minaret Kalan i kopuły handlowe Buchary"),
        t("Itchan Kala, Khiva's preserved desert town", "Itchan Kala — zachowane pustynne miasto Chiwy"),
      ],
      included: [
        t("Accommodation and local transport", "Zakwaterowanie i transport lokalny"),
        t("Local guides", "Lokalni przewodnicy"),
        t("Breakfasts", "Śniadania"),
      ],
      excluded: [t("International flights", "Loty międzynarodowe"), t("Travel insurance", "Ubezpieczenie podróżne")],
      itinerary: [
        { title: t("Arrival in Tashkent", "Przylot do Taszkentu"), place: "Tashkent", text: t("Hazrati Imam ensemble and the old city.", "Zespół Hazrati Imam i stare miasto.") },
        { title: t("Samarkand", "Samarkanda"), place: "Samarkand", text: t("The Registan and its blue-hour glow.", "Registan i jego blask o niebieskiej godzinie.") },
        { title: t("Samarkand — mausoleums & bazaar", "Samarkanda — mauzolea i bazar"), place: "Samarkand", text: t("Mosaics, mausoleums, local markets.", "Mozaiki, mauzolea, lokalne targi.") },
        { title: t("Bukhara", "Buchara"), place: "Bukhara", text: t("Kalyan Minaret, courtyards and caravanserais.", "Minaret Kalan, dziedzińce i karawanseraje.") },
        { title: t("Bukhara at leisure", "Buchara bez pośpiechu"), place: "Bukhara", text: t("Tea houses and crafts.", "Herbaciarnie i rzemiosło.") },
        { title: t("Khiva", "Chiwa"), place: "Khiva", text: t("Walk Itchan Kala, sunset at Kalta Minor.", "Spacer po Itchan Kala, zachód słońca przy Kalta Minor.") },
        { title: t("Departure", "Wylot"), place: "Tashkent", text: t("Transfer and flight home.", "Transfer i lot do domu.") },
      ],
    },
    {
      id: "kyrgyzstan-mountains",
      title: t("Kyrgyzstan: Mountains & Yurts", "Kirgistan: góry i jurty"),
      tagline: t("Bishkek · Issyk-Kul · Song-Kul · Ala-Archa", "Biszkek · Issyk-Kul · Song-Kul · Ala-Arcza"),
      summary: t(
        "Wild, open landscapes: alpine rivers, a turquoise lake beneath the Tien Shan and nights in a yurt camp.",
        "Dzikie, otwarte krajobrazy: górskie rzeki, turkusowe jezioro pod Tien-szanem i noce w obozie jurt."
      ),
      image: IMG.songkul,
      gallery: [IMG.songkul, IMG.issykkul, IMG.alaarcha, IMG.skazka, IMG.bishkek],
      days: 7,
      countries: ["Kyrgyzstan"],
      route: ["Bishkek", "Ala-Archa", "Issyk-Kul", "Skazka Canyon", "Song-Kul"],
      price: "",
      dates: t("Summer departures on request", "Terminy letnie na zapytanie"),
      groupSize: "4–12",
      level: t("Moderate", "Umiarkowany"),
      highlights: [
        t("Hiking in Ala-Archa National Park", "Wędrówki w Parku Narodowym Ala-Arcza"),
        t("Red rock formations at Skazka Canyon", "Czerwone formacje skalne Kanionu Skazka"),
        t("Yurt night at Song-Kul", "Noc w jurcie nad Song-Kul"),
      ],
      included: [
        t("Accommodation incl. yurt camp", "Zakwaterowanie w tym obóz jurt"),
        t("4x4 / minibus transport", "Transport 4x4 / minibus"),
        t("Local guide", "Lokalny przewodnik"),
      ],
      excluded: [t("International flights", "Loty międzynarodowe"), t("Travel insurance", "Ubezpieczenie podróżne")],
      itinerary: [
        { title: t("Arrival in Bishkek", "Przylot do Biszkeku"), place: "Bishkek", text: t("Ala-Too Square, cafés and mountain views.", "Plac Ala-Too, kawiarnie i widoki na góry.") },
        { title: t("Ala-Archa", "Ala-Arcza"), place: "Ala-Archa", text: t("Glacial rivers and high alpine trails.", "Lodowcowe rzeki i wysokogórskie szlaki.") },
        { title: t("To Issyk-Kul", "Na Issyk-Kul"), place: "Issyk-Kul", text: t("Bright water beneath the Tien Shan.", "Jasna woda pod Tien-szanem.") },
        { title: t("Skazka Canyon", "Kanion Skazka"), place: "Skazka Canyon", text: t("Red sandstone formations.", "Czerwone formacje z piaskowca.") },
        { title: t("Up to Song-Kul", "Na Song-Kul"), place: "Song-Kul", text: t("High pastures and a yurt night.", "Wysokie hale i noc w jurcie.") },
        { title: t("Song-Kul — stars & horses", "Song-Kul — gwiazdy i konie"), place: "Song-Kul", text: t("Free day, optional horse ride.", "Dzień wolny, opcjonalna przejażdżka konna.") },
        { title: t("Back to Bishkek", "Powrót do Biszkeku"), place: "Bishkek", text: t("Scenic drive and departure.", "Malowniczy powrót i wylot.") },
      ],
    },
  ],

  places: [
    { id: "pl1", country: "uzbekistan", name: t("Samarkand", "Samarkanda"), subtitle: t("The Registan", "Registan"), text: t("Three madrasas frame a square of turquoise mosaics. Best seen at dusk, when the facades begin to glow.", "Trzy medresy otaczają plac pełen turkusowych mozaik. Najpiękniejszy o zmierzchu, gdy fasady zaczynają lśnić."), image: IMG.registan },
    { id: "pl2", country: "uzbekistan", name: t("Bukhara", "Buchara"), subtitle: t("City of a thousand stories", "Miasto tysiąca opowieści"), text: t("Brick lanes lead to the Kalyan Minaret. Shaded courtyards, trading domes, caravanserais and tea houses reward a slow walk.", "Ceglane uliczki prowadzą do minaretu Kalan. Cieniste dziedzińce, kopuły handlowe, karawanseraje i herbaciarnie wynagradzają powolny spacer."), image: IMG.bukhara },
    { id: "pl3", country: "uzbekistan", name: t("Tashkent", "Taszkent"), subtitle: t("Hazrati Imam", "Hazrati Imam"), text: t("Blue domes above a quiet ensemble of mosques and madrasas — the historic side of the capital.", "Błękitne kopuły nad cichym zespołem meczetów i medres — historyczna strona stolicy."), image: IMG.tashkent },
    { id: "pl4", country: "uzbekistan", name: t("Khiva", "Chiwa"), subtitle: t("Inside the old walls", "Wewnątrz starych murów"), text: t("Step through the gates of Itchan Kala into a preserved desert town of minarets, carved wooden columns and sandy lanes.", "Przejdź przez bramy Itchan Kala do zachowanego pustynnego miasta minaretów, rzeźbionych drewnianych kolumn i piaszczystych uliczek."), image: IMG.khiva },
    { id: "pl5", country: "uzbekistan", name: t("Samarkand", "Samarkanda"), subtitle: t("Blue-hour magic", "Magia niebieskiej godziny"), text: t("After sunset the Registan shifts from blue to indigo; illuminated arches and a calmer mood.", "Po zachodzie słońca Registan przechodzi od błękitu do indygo; podświetlone łuki i spokojniejszy nastrój."), image: IMG.blueHour },
    { id: "pl6", country: "kyrgyzstan", name: t("Bishkek", "Biszkek"), subtitle: t("Green avenues & mountain views", "Zielone aleje i widoki na góry"), text: t("A relaxed capital of leafy avenues and cafés with the Tien Shan on the horizon.", "Wyluzowana stolica pełna zielonych alej i kawiarni, z Tien-szanem na horyzoncie."), image: IMG.bishkek },
    { id: "pl7", country: "kyrgyzstan", name: t("Issyk-Kul", "Issyk-Kul"), subtitle: t("Bright water beneath the Tien Shan", "Jasna woda pod Tien-szanem"), text: t("One of the world's largest alpine lakes, ringed by snow-capped peaks.", "Jedno z największych jezior wysokogórskich świata, otoczone ośnieżonymi szczytami."), image: IMG.issykkul },
    { id: "pl8", country: "kyrgyzstan", name: t("Song-Kul", "Song-Kul"), subtitle: t("Yurt nights under a sky of stars", "Noce w jurcie pod gwiazdami"), text: t("High pastures, grazing horses and a yurt camp far from any city lights.", "Wysokie hale, pasące się konie i obóz jurt z dala od miejskich świateł."), image: IMG.songkul },
    { id: "pl9", country: "kyrgyzstan", name: t("Ala-Archa", "Ala-Arcza"), subtitle: t("Glacial rivers & alpine trails", "Lodowcowe rzeki i górskie szlaki"), text: t("A national park an hour from Bishkek with glaciers, waterfalls and well-marked trails.", "Park narodowy godzinę od Biszkeku z lodowcami, wodospadami i dobrze oznakowanymi szlakami."), image: IMG.alaarcha },
    { id: "pl10", country: "kyrgyzstan", name: t("Skazka Canyon", "Kanion Skazka"), subtitle: t("The Fairy-Tale Canyon", "Bajkowy kanion"), text: t("Red sandstone ridges on the southern shore of Issyk-Kul.", "Czerwone grzbiety z piaskowca na południowym brzegu Issyk-Kul."), image: IMG.skazka },
  ],

  gallery: [
    { id: "g1", src: IMG.registan, category: "uzbekistan", caption: t("Registan, Samarkand", "Registan, Samarkanda") },
    { id: "g2", src: IMG.issykkul, category: "kyrgyzstan", caption: t("Issyk-Kul Lake", "Jezioro Issyk-Kul") },
    { id: "g3", src: IMG.bukhara, category: "uzbekistan", caption: t("Kalyan Minaret, Bukhara", "Minaret Kalan, Buchara") },
    { id: "g4", src: IMG.songkul, category: "kyrgyzstan", caption: t("Yurts at Song-Kul", "Jurty nad Song-Kul") },
    { id: "g5", src: IMG.khiva, category: "uzbekistan", caption: t("Kalta Minor, Khiva", "Kalta Minor, Chiwa") },
    { id: "g6", src: IMG.alaarcha, category: "kyrgyzstan", caption: t("Alpine river, Ala-Archa", "Górska rzeka, Ala-Arcza") },
    { id: "g7", src: IMG.tashkent, category: "uzbekistan", caption: t("Hazrati Imam, Tashkent", "Hazrati Imam, Taszkent") },
    { id: "g8", src: IMG.bishkek, category: "kyrgyzstan", caption: t("Bishkek and the Tien Shan", "Biszkek i Tien-szan") },
    { id: "g9", src: IMG.blueHour, category: "uzbekistan", caption: t("Registan at blue hour", "Registan o niebieskiej godzinie") },
    { id: "g10", src: IMG.skazka, category: "kyrgyzstan", caption: t("Skazka Canyon", "Kanion Skazka") },
  ],

  // public/video ichidagi videolar
  videos: [
    { id: "v1", title: t("Samarkand — the Registan after dark", "Samarkanda — Registan po zmroku"), url: "/video/video1.MP4", poster: IMG.blueHour, orientation: "portrait" },
    { id: "v2", title: t("Song-Kul — a night in a yurt", "Song-Kul — noc w jurcie"), url: "/video/video2.MP4", poster: IMG.songkul, orientation: "portrait" },
    { id: "v3", title: t("Central Asia — video 3", "Azja Centralna — wideo 3"), url: "/video/video3.MP4", poster: IMG.registan, orientation: "portrait" },
    { id: "v4", title: t("Central Asia — video 4", "Azja Centralna — wideo 4"), url: "/video/video4.mp4", poster: IMG.issykkul, orientation: "portrait" },
  ],

  why: [
    { id: "w1", icon: "map", title: t("Everything in one place", "Wszystko w jednym miejscu"), text: t("Route, stays, transport and guides — planned as a single, clear journey.", "Trasa, noclegi, transport i przewodnicy — zaplanowane jako jedna, przejrzysta podróż.") },
    { id: "w2", icon: "users", title: t("Local knowledge", "Lokalna wiedza"), text: t("People on the ground in both countries, speaking your language.", "Ludzie na miejscu w obu krajach, mówiący w Twoim języku.") },
    { id: "w3", icon: "sparkles", title: t("Small groups", "Małe grupy"), text: t("More space, more stories, less rush at every stop.", "Więcej przestrzeni, więcej historii, mniej pośpiechu na każdym przystanku.") },
    { id: "w4", icon: "shield", title: t("Personal support", "Osobiste wsparcie"), text: t("Talk to us before, during and after the trip — in Polish or English.", "Rozmawiaj z nami przed, w trakcie i po podróży — po polsku lub angielsku.") },
  ],

  // Haqiqiy sharhlarni admin paneldan qo'shing — ular bo'lmasa bo'lim ko'rinmaydi.
  reviews: [],

  faq: [
    { id: "q1", q: t("When is the best time to travel?", "Kiedy najlepiej jechać?"), a: t("Spring (April–June) and autumn (September–October) are ideal for Uzbekistan's cities. Song-Kul and the high mountains are best from June to September.", "Wiosna (kwiecień–czerwiec) i jesień (wrzesień–październik) są idealne na miasta Uzbekistanu. Song-Kul i wysokie góry najlepiej odwiedzać od czerwca do września.") },
    { id: "q2", q: t("Do I need a visa?", "Czy potrzebna jest wiza?"), a: t("Rules change and depend on your passport. We check the current requirements for you before booking and guide you through anything needed.", "Przepisy się zmieniają i zależą od paszportu. Przed rezerwacją sprawdzamy aktualne wymagania i pomagamy w formalnościach.") },
    { id: "q3", q: t("How do I get there from Europe?", "Jak dolecieć z Europy?"), a: t("We help you choose flights to Tashkent (and home from Bishkek). The programme starts on arrival.", "Pomagamy wybrać loty do Taszkentu (i powrót z Biszkeku). Program zaczyna się po przylocie.") },
    { id: "q4", q: t("Is the journey suitable for beginners?", "Czy podróż jest dla początkujących?"), a: t("Yes. City days are relaxed; mountain days have easy options. Tell us your fitness level and we'll adapt.", "Tak. Dni w miastach są spokojne, a w górach są łatwe opcje. Powiedz nam o swojej kondycji, a dostosujemy program.") },
    { id: "q5", q: t("Can you make a private trip?", "Czy możecie zorganizować podróż prywatną?"), a: t("Absolutely — for couples, families or friends, with your own dates and pace.", "Oczywiście — dla par, rodzin lub znajomych, w Twoich terminach i własnym tempie.") },
  ],
});
