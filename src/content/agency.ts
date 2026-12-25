export const RESIDENCE_COUNTRIES = [
  { code: "dominican-republic", flag: "🇩🇴", label: "Repiblik Dominikèn" },
  { code: "haiti", flag: "🇭🇹", label: "Ayiti" },
  { code: "mexico", flag: "🇲🇽", label: "Meksik" },
  { code: "usa", flag: "🇺🇸", label: "Etazini" },
  { code: "chile", flag: "🇨🇱", label: "Chili" },
  { code: "brazil", flag: "🇧🇷", label: "Brezil" },
  { code: "other", flag: "🌎", label: "Lòt peyi" }
] as const;

export type ResidenceCountryCode = (typeof RESIDENCE_COUNTRIES)[number]["code"];
export type AgencyDestination = "chile" | "brazil";

export const DESTINATION_COPY = {
  chile: {
    name: "Chili",
    capital: "Santiago",
    population: "18 480 432 moun (resansman 2024)",
    image: "/images/editorial/country-chile-santiago.png",
    imageAlt: "Vil Santiago ak mòn Andes yo dèyè li",
    shortIntroduction:
      "Chili se yon peyi nan Amerik di Sid, ant mòn Andes yo ak Oseyan Pasifik la. Santiago se kapital la. Chwazi rezon vwayaj ou pou wè kategori ak dokiman ki koresponn ak sitiyasyon ou.",
    overviewTitle: "Sa pou w konnen sou Chili",
    sourceUrl: "https://www.chile.gob.cl/haiti/"
  },
  brazil: {
    name: "Brezil",
    capital: "Brasília",
    population: "213 421 037 moun (estimasyon 2025)",
    image: "/images/editorial/country-brazil-rio.png",
    imageAlt: "Kris Redanmtè, mòn Sugarloaf ak bè Rio de Janeiro",
    shortIntroduction:
      "Brezil se pi gwo peyi Amerik di Sid, epi lang prensipal li se pòtigè. Brasília se kapital la. Chwazi objektif ou—vizit, fanmi, etid oswa travay—pou wè etap ki koresponn ak sitiyasyon ou.",
    overviewTitle: "Sa pou w konnen sou Brezil",
    sourceUrl: "https://www.gov.br/mre/pt-br/embaixada-porto-principe"
  }
} as const;

export const SUPPORT_EMAIL = "support@vwayajayisyen.com";

/** WhatsApp de ayuda según el país de destino (números dados por Wood). */
export const WHATSAPP_BY_DESTINATION = {
  brazil: "5512997329737",
  chile: "56995089849"
} as const;

export function whatsappUrl(destination: AgencyDestination): string {
  const message =
    destination === "brazil"
      ? "Bonjou, mwen vle ale Brezil. Mwen bezwen èd Vwayaj Ayisyen."
      : "Bonjou, mwen vle ale Chili. Mwen bezwen èd Vwayaj Ayisyen.";
  return `https://wa.me/${WHATSAPP_BY_DESTINATION[destination]}?text=${encodeURIComponent(message)}`;
}

export function whatsappLabel(destination: AgencyDestination): string {
  return destination === "brazil"
    ? "Si ou vle ale Brezil, ekri nou la a"
    : "Si ou vle ale Chili, ekri nou la a";
}

type ConsularOffice = { title: string; body: string; url: string };

const CONSULAR_OFFICES: Record<
  AgencyDestination,
  Partial<Record<ResidenceCountryCode, ConsularOffice>>
> = {
  brazil: {
    haiti: {
      title: "Anbasad Brezil nan Pòtoprens (Pétion-Ville)",
      body: "Immeuble Hexagone, kwen rue Clerveaux ak rue Darguin, Pétion-Ville. Seksyon konsilè a nan rez-de-chaussée. Yo resevwa sèlman ak randevou: pa ale san randevou, pa peye moun devan pòt la. Telefòn konsilè: +509 2256-9662. Imèl: consular.principe@itamaraty.gov.br.",
      url: "https://www.gov.br/mre/pt-br/embaixada-porto-principe"
    },
    "dominican-republic": {
      title: "Anbasad Brezil nan Santo Domingo",
      body: "Downtown Center Business Tower, etaj 8A, Av. Núñez de Cáceres kwen Rómulo Betancourt, Bella Vista, Santo Domingo. Telefòn: +1 (809) 532-4200. Imèl viza: visa.sdomingos@itamaraty.gov.br. Ou dwe pwouve ou rete legalman nan Repiblik Dominikèn epi ou ka retounen la.",
      url: "https://www.gov.br/mre/pt-br/embaixada-sao-domingos/servicos-consulares/visto-visa/visa-de-turismo-vivis"
    },
    mexico: {
      title: "Konsila Jeneral Brezil nan Vil Meksik",
      body: "Av. Paseo de las Palmas 405, biwo 903/904, Lomas de Chapultepec, Miguel Hidalgo, CP 11000, Vil Meksik. Telefòn: +52 (55) 4160-3961. Imèl: consular.mexico@itamaraty.gov.br. Ekri yo anvan ak estati ou nan Meksik pou yo ba w lis dokiman ki ajou a.",
      url: "https://www.gov.br/mre/pt-br/consulado-geral-do-brasil-mexico"
    },
    usa: {
      title: "Konsila Brezil nan eta kote ou rete Ozetazini",
      body: "Pa egzanp Miami (pou sid Florid): 3150 SW 38th Avenue, Suite 100, Miami, FL 33146. Telefòn: +1 (305) 285-6200. Imèl viza: visa.miami@itamaraty.gov.br. Si ou rete yon lòt eta, chèche konsila ki responsab eta ou nan anyè ofisyèl la: si w aplike nan move konsila, yo ka retounen dosye a. Atansyon: eVisa Brezil la se sèlman pou sitwayen Etazini, Kanada ak Ostrali; ak paspò ayisyen, se viza konsilè nòmal.",
      url: "https://www.gov.br/mre/pt-br/assuntos/portal-consular/reparticoes-consulares-do-brasil"
    },
    chile: {
      title: "Konsila Jeneral Brezil nan Santiago",
      body: "Av. Los Militares 6191, Las Condes, Santiago. Telefòn: +56 2 2820-5800. Imèl viza: visa.santiago@itamaraty.gov.br. Demach la kòmanse sou e-Consular; pote rezidans chilyen ou oswa prèv demach ou an kou.",
      url: "https://www.gov.br/mre/pt-br/consulado-santiago/o-consulado-geral-do-brasil-em-santiago"
    },
    other: {
      title: "Konsila Brezil nan peyi kote ou rete legalman",
      body: "Chèche konsila Brezil ki responsab kote ou rete legalman nan anyè ofisyèl la. Konsila yo mande anjeneral prèv ou rete legalman nan peyi sa a epi ou ka retounen la. Si ou pa legal la, yo ka voye w nan konsila peyi rezidans ou oswa Ayiti.",
      url: "https://www.gov.br/mre/pt-br/assuntos/portal-consular/reparticoes-consulares-do-brasil"
    }
  },
  chile: {
    haiti: {
      title: "Seksyon konsilè Chili nan Pòtoprens: sèvis yo sispann",
      body: "Chili di sèvis konsilè nan Pòtoprens sispann tanporèman. Pa peye okenn moun ki di li ka resevwa w la, epi pa ale san w pa konfime sou consulado.gob.cl yo relouvri. Viza vizit la mande sou entènèt (SAC) epi rezidans la mande sou entènèt nan SERMIG. Kesyon: OIRS Ministè Relasyon Eksteryè Chili a.",
      url: "https://www.consulado.gob.cl/consulados-en-el-exterior/haiti/puerto-principe/seccion-consular-de-chile-en-puerto-principe"
    },
    "dominican-republic": {
      title: "Seksyon konsilè Chili nan Santo Domingo",
      body: "Av. Anacaona 11, Parque Mirador Sur, Distrito Nacional, Santo Domingo. Telefòn: +1 809 797 3744. Imèl: santodomingo@consulado.gob.cl. Ou dwe pwouve rezidans oswa estati ou nan Repiblik Dominikèn; si ou pa rete la, rezon sejou ou ak prèv ou te antre legalman.",
      url: "https://www.consulado.gob.cl/consulados-en-el-exterior/republica-dominicana/santo-domingo/seccion-consular-de-chile-en-santo-domingo"
    },
    mexico: {
      title: "Konsila Jeneral Chili nan Vil Meksik",
      body: "Depi 30 novanm 2026 yo resevwa tanporèman nan Anbasad Chili a: Andrés Bello N.º 10, etaj 18, Edificio Forum, Colonia Polanco, Miguel Hidalgo, Vil Meksik, sèlman ak randevou. Telefòn: +52 55 5531 0486. Imèl: ciudaddemexico@consulado.gob.cl. Konfime adrès la anvan ou ale.",
      url: "https://www.consulado.gob.cl/comunidades/actividades/consulado-general-de-chile-en-ciudad-de-mexico-cambia-temporalmente-de"
    },
    usa: {
      title: "Konsila Chili nan eta kote ou rete Ozetazini",
      body: "Pa egzanp Miami: 800 Brickell Avenue, Suite 1200, Miami, FL 33131, telefòn +1 305 373 8623, imèl miami@consulado.gob.cl. Nouyòk: 600 Third Avenue, Suite 2808, New York, NY 10016, telefòn +1 212 980 3706, imèl nuevayork@consulado.gob.cl. Chwazi konsila ki responsab eta ou nan anyè ofisyèl la.",
      url: "https://www.consulado.gob.cl/redes/chile-en-el-mundo"
    },
    brazil: {
      title: "Konsila Chili nan eta kote ou rete Brezil",
      body: "Pa egzanp São Paulo: Avenida Paulista N.º 1009, Conj. 1001, 10yèm etaj, CEP 01311-100, São Paulo-SP. Telefòn: +55 11 3286 7600. Imèl: saopaulo@consulado.gob.cl. Porto Alegre: Rua Padre Chagas 79, Conj. 602, telefòn +55 51 3346 4189, imèl portoalegre@consulado.gob.cl. Chwazi konsila ki responsab eta ou.",
      url: "https://www.consulado.gob.cl/redes/chile-en-el-mundo"
    },
    other: {
      title: "Konsila Chili ki responsab peyi kote ou ye a",
      body: "Chèche konsila chilyen ki responsab zòn ou nan anyè ofisyèl la. Si pa gen konsila nan peyi sa a, mande OIRS Ministè Relasyon Eksteryè a ki biwo ki responsab anvan ou peye oswa vwayaje. Ou dwe pwouve estati ou nan peyi sa a oswa prèv ou te antre legalman.",
      url: "https://www.consulado.gob.cl/redes/chile-en-el-mundo"
    }
  }
};

export function getConsularHelp(destination: AgencyDestination, residence: ResidenceCountryCode) {
  const office = CONSULAR_OFFICES[destination][residence];
  if (office) return office;
  return {
    title: `Otorite migrasyon ${DESTINATION_COPY[destination].name}`,
    body: "Ou deja nan peyi a: demach ou se ak otorite migrasyon ki anndan peyi a, pa ak yon konsila aletranje.",
    url: DESTINATION_COPY[destination].sourceUrl
  };
}

export type NewsArticle = {
  slug: string;
  country: "Chili" | "Brezil";
  publishedAt: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  paragraphs: readonly string[];
  points?: readonly string[];
  sourceUrl: string;
  sourceName?: string;
};

export const NEWS_ARTICLES: readonly NewsArticle[] = [
  {
    slug: "brezil-12-mil-viza-reyinifikasyon-fanmi-2026",
    country: "Brezil",
    publishedAt: "2026-12-18",
    title: "Brezil bay plis pase 12 mil viza pou fanmi ayisyen reyini",
    summary:
      "Ministè Jistis la fè bilan ane a: travay, dokiman ak viza reyinyon fanmi pou Ayisyen.",
    image: "/images/editorial/news-brazil-community.webp",
    imageAlt: "Yon fanmi ayisyen reyini nan yon katye São Paulo",
    paragraphs: [
      "Nan okazyon Jounen Entènasyonal Migran an, 18 desanm 2026, Ministè Jistis Brezil prezante bilan travay li pou ane a. Dapre ministè a, plis pase 12 mil 500 viza reyinyon fanmi te bay pou Ayisyen pandan ane 2026 la, apre yo te renouvle règ ki pèmèt pwosedi sa a.",
      "Ministè a pale tou de 28 mil nouvo plas travay pou migran ki otorize travay, epi prèske 7 mil demann natiralizasyon ki te apwouve. Ayiti parèt pami peyi kote moun ki natiralize an 2026 yo soti plis.",
      "Si fanmi ou vle reyini nan Brezil, kòmanse ak paj ofisyèl reyinyon fanmi an epi swiv etap yo la. Pa peye yon moun ki pwomèt ou viza a pi vit: desizyon an rete nan men otorite yo."
    ],
    points: [
      "Plis pase 12 mil 500 viza reyinyon fanmi pou Ayisyen an 2026.",
      "Pwosedi a kòmanse ak moun ki deja ap viv legalman nan Brezil.",
      "Verifye etap yo sou paj ofisyèl la anvan ou peye anyen."
    ],
    sourceName: "Ministério da Justiça (gov.br)",
    sourceUrl:
      "https://www.gov.br/mj/pt-br/assuntos/noticias/dia-internacional-do-migrante-brasil-avanca-na-integracao-de-migrantes-com-acesso-ao-trabalho-a-documentacao-e-a-direitos"
  },
  {
    slug: "sao-paulo-sant-gratis-dokiman-travay-migran",
    country: "Brezil",
    publishedAt: "2026-12-17",
    title: "São Paulo: yon sant gratis ede migran ak dokiman ak travay",
    summary:
      "CIC do Imigrante resevwa Ayisyen tou: RNM, oryantasyon travay ak kou pòtigè, san peye.",
    image: "/images/editorial/news-brazil-contributions.webp",
    imageAlt: "Moun ayisyen ak brezilyen k ap bati yon pwojè kominotè ansanm",
    paragraphs: [
      "Sant Entegrasyon Sitwayènte pou Imigran an (CIC do Imigrante), nan sant São Paulo, te fè plis pase 54 mil sèvis pandan ane 2026 la pou moun ki soti nan 63 peyi. Ayisyen fè pati nasyonalite yo resevwa plis la.",
      "Nan sant la, yon moun ka fè oswa renouvle Registro Nacional Migratório (RNM), mande oryantasyon pou travay, resevwa èd pou prepare CV li, swiv kou pòtigè epi jwenn enfòmasyon sou plas travay. Sèvis yo gratis.",
      "Si ou ap viv São Paulo epi ou bezwen regilarize dokiman ou oswa chèche travay, sant sa a se yon bon premye pòt. Ale ak dokiman ou genyen yo epi mande oryantasyon anvan ou peye yon entèmedyè."
    ],
    points: [
      "Sèvis yo gratis nan CIC do Imigrante, São Paulo.",
      "Yo ede ak RNM, travay, CV ak kou pòtigè.",
      "Ayisyen fè pati moun yo resevwa plis la."
    ],
    sourceName: "Agência SP",
    sourceUrl: "https://www.agenciasp.sp.gov.br/justica-e-cidadania/migrantes-documentos/"
  },
  {
    slug: "chili-kou-travay-komite-ayisyen-fodep",
    country: "Chili",
    publishedAt: "2026-11-24",
    title: "Chili: Ayisyen fini kou pou yo ka jwenn travay pi fasil",
    summary:
      "Kominote ayisyèn nan fini kou bankè, kwafè ak koud, epi yo resevwa èd legal pou papye yo.",
    image: "/images/editorial/news-chile-work-health.webp",
    imageAlt: "Pwofesyonèl ayisyen k ap resevwa konsèy sou travay nan Santiago",
    paragraphs: [
      "Yon pwojè fòmasyon pou Kominote Ayisyèn nan Chili ap avanse. Nan rapò 24 novanm 2026 la, responsab pwojè a di patisipan yo fini kou sèvis bankè ak dekorasyon, yo fini pati teyori kou kwafè a, epi nan kou koud la yo koupe twal yo deja.",
      "Pwojè a òganize tou yon premye jounen konsèy legal pou ede patisipan yo konprann difikilte yo genyen nan demach migrasyon yo, epi deside kiyès ki bezwen swivi an pèsòn oswa sou entènèt.",
      "Fòmasyon pratik ak bon oryantasyon legal ede yon moun antre nan mache travay la ak plis konfyans. Si ou patisipe nan yon pwogram konsa, kenbe sètifika ou yo epi verifye toujou si estati migratwa ou pèmèt ou travay."
    ],
    sourceName: "FODEP",
    sourceUrl: "https://fodep.cl/fdp/2026/11/24/seguimiento-de-proyectos-fodep-13/"
  },
  {
    slug: "brezil-festival-ayiti-sao-paulo-2026",
    country: "Brezil",
    publishedAt: "2026-11-30",
    title: "Festival Ayiti nan São Paulo rasanble kominote a",
    summary:
      "Debat, mizik, literati ak pwodwi ayisyen: kominote a lanse yon rezo solidarite ak Ayiti.",
    image: "/images/editorial/news-brazil-community.webp",
    imageAlt: "Yon fanmi ayisyen reyini nan yon katye São Paulo",
    paragraphs: [
      "Festival «O Haiti É Aqui» te fèt 5 desanm 2026 nan FESPSP, São Paulo. Te gen debat, literati, mizik ak yon fwa pwodwi tipik ayisyen. Kominote ayisyèn nan Brezil te pwofite moman an pou lanse yon rezo solidarite ak Ayiti.",
      "Òganizasyon ayisyèn tankou MAPA ak USIH te patisipe nan òganizasyon an ansanm ak òganizasyon brezilyen. Dapre yon pwofesè yo site, plis pase 200 mil migran ayisyen ap viv nan Brezil, sitou nan Sidès ak nan Sid peyi a.",
      "Aktivite kominotè konsa ede nouvo moun jwenn kontak, enfòmasyon ak sipò. Men pou papye ak demach ofisyèl, toujou verifye enfòmasyon an nan sous ofisyèl yo."
    ],
    sourceName: "FESPSP",
    sourceUrl:
      "https://fespsp.org.br/festival-promove-debates-cultura-e-solidariedade-ao-haiti-no-campus-da-fespsp/"
  },
  {
    slug: "brezil-tribinal-fanmi-ayisyen-antre-san-viza",
    country: "Brezil",
    publishedAt: "2026-11-26",
    title: "Tribinal otorize madanm ak pitit yon Ayisyen antre Brezil san viza anvan",
    summary:
      "Jij yo konsidere pwoteksyon fanmi an ak difikilte pou jwenn viza nan konsila Brezil ann Ayiti.",
    image: "/images/editorial/news-brazil-humanitarian.webp",
    imageAlt: "Moun ayisyen k ap resevwa oryantasyon nan yon sant akèy Brezil",
    paragraphs: [
      "Tribinal Rejyonal Federal 6yèm Rejyon an (TRF-6) konfime yon desizyon ki otorize konpayon ak pitit minè yon Ayisyen antre nan Brezil san viza konsilè anvan. Nonm lan ap viv legalman nan Brezil depi 2014, ak dokiman migratwa valab epi yon travay.",
      "Tribinal la konsidere diyite moun, pwoteksyon fanmi an ak timoun nan, epi difikilte reyèl pou jwenn viza nan konsila Brezil ann Ayiti. Desizyon an pa retire kontwòl otorite migrasyon yo sou antre a ni regilarizasyon dokiman apre a.",
      "Se yon desizyon pou yon ka presi, se pa yon règ otomatik pou tout fanmi. Si sitiyasyon ou sanble ak sa, chèche asistans legal serye epi prepare prèv lyen fanmi an ak lavi ou nan Brezil."
    ],
    sourceName: "Consultor Jurídico (Conjur)",
    sourceUrl:
      "https://conjur.com.br/2026-nov-26/trf-6-autoriza-entrada-de-companheira-e-filho-de-haitiano-no-brasil-sem-visto-previo/"
  },
  {
    slug: "chili-tribinal-rejte-anpago-ekspilsyon-ayisyen",
    country: "Chili",
    publishedAt: "2026-12-16",
    title: "Chili: tribinal rejte demann yon Ayisyen kont ekspilsyon li",
    summary: "Menm ak rezidans definitif, yon arestasyon pou zam te mennen yon lòd ekspilsyon.",
    image: "/images/editorial/news-chile-documents.webp",
    imageAlt: "Yon fanm ayisyèn k ap resevwa konsèy sou rezidans nan Santiago",
    paragraphs: [
      "Kou Apèl Valparaíso rejte 14 desanm 2026 demann pwoteksyon yon sitwayen ayisyen kont lòd ekspilsyon Soussekretè Enteryè a te bay kont li. Tribinal la di yon lòt tribinal te deja egzamine ka a 11 desanm, san nouvo eleman.",
      "Nonm lan te di li gen madanm ak yon pitit chilyen, epi li te gen rezidans definitif. Dapre otorite yo, rezon ekspilsyon an se arestasyon li 18 oktòb 2026 nan Melipilla pou pote yon zam koupe oswa pwenti.",
      "Ka sa a montre rezidans definitif pa pwoteje yon moun kont tout konsekans legal. Si ou resevwa yon lòd ekspilsyon, chèche asistans legal touswit epi respekte delè tribinal yo."
    ],
    sourceName: "Veredictum",
    sourceUrl: "https://veredictum.cl/?p=92815"
  },
  {
    slug: "chili-rapò-kontwolè-timoun-ayisyen-reyinifikasyon",
    country: "Chili",
    publishedAt: "2026-06-24",
    title: "Timoun ayisyen nan Chili: rapò final montre gwo dezòd nan pwogram nan",
    summary:
      "Kontwolè Jeneral la jwenn sètifika ekspire, dokiman ki manke, epi li mande ankèt administratif.",
    image: "/images/editorial/news-chile-temporary-residence.webp",
    imageAlt: "Yon fanm ayisyèn k ap prepare dokiman rezidans tanporè anvan vwayaj",
    paragraphs: [
      "Kontwolè Jeneral Repiblik Chili a pibliye 24 jen 2026 rapò final li sou pwogram reyinyon fanmi ki te fè timoun ayisyen antre nan peyi a. Yon jou anvan, PDI te lokalize 64 timoun òganis la pa t ka jwenn tras yo.",
      "Rapò a jwenn pèmi ki te bay ak sètifika ekspire oswa ki pa legalize, dokiman obligatwa ki te manke, epi pwoblèm nan kontwòl vòl charter yo. Kontwolè a mande ankèt administratif nan Sèvis Nasyonal Migrasyon, PDI ak Soussekretarya Timoun nan, epi swivi aktif pou timoun yo.",
      "Pou fanmi ki vle reyini, leson an klè: prepare dokiman timoun yo kòrèkteman, ak sètifika valab ak legalizasyon ki mande yo, epi fè demach la sèlman nan chanèl ofisyèl yo."
    ],
    points: [
      "64 timoun yo te lokalize anvan rapò a soti.",
      "Gen ankèt administratif ki louvri nan twa enstitisyon.",
      "Dokiman timoun yo dwe valab epi konplè depi nan kòmansman."
    ],
    sourceName: "Diario y Radio Universidad Chile",
    sourceUrl:
      "https://radio.uchile.cl/2026/06/24/ninos-haitianos-contraloria-publica-su-informe-final-y-acusa-desorden-en-instituciones-a-cargo-del-programa-de-reunificacion-familiar/"
  },
  {
    slug: "brezil-plan-nasyonal-migrasyon-2026",
    country: "Brezil",
    publishedAt: "2026-07-03",
    title: "Brezil fini premye plan nasyonal li pou migrasyon ak refij",
    summary: "Plan an rasanble direksyon pou politik migrasyon, refij ak apatrid nan peyi a.",
    image: "/images/editorial/news-brazil-policy.webp",
    imageAlt: "Moun migran k ap resevwa eksplikasyon sou dokiman nan yon biwo Brezil",
    paragraphs: [
      "Ministè Jistis ak Sekirite Piblik Brezil anonse li fini fòmilasyon premye Plan Nasyonal Migrasyon, Refij ak Apatrid la nan mwa jiyè 2026. Dokiman an soti nan pwopozisyon konferans, atelye teknik ak yon konsiltasyon piblik.",
      "Pou yon moun k ap prepare lavi li nan Brezil, nouvèl sa a enpòtan paske plan an bay direksyon jeneral pou fason plizyè sèvis piblik dwe travay ansanm. Li pa kreye yon viza otomatik epi li pa ranplase kondisyon yon pwosedi espesifik.",
      "Si ou gen yon demach k ap fèt, kontinye suiv biwo ki responsab dosye ou: konsila pou viza, Ministério da Justiça pou kèk otorizasyon, oswa Polícia Federal pou enskripsyon ak dokiman migratwa anndan Brezil."
    ],
    points: [
      "Plan an konsène migrasyon, refij ak apatrid.",
      "Li pa garanti yon rezilta pou yon dosye endividyèl.",
      "Chak moun dwe kontinye swiv pwosedi ki koresponn ak sitiyasyon li."
    ],
    sourceUrl:
      "https://www.gov.br/mj/pt-br/assuntos/noticias-1/i-planamigra-reune-diretrizes-acoes-e-indicadores-da-politica-migratoria"
  },
  {
    slug: "brezil-kontribisyon-migran-ak-refijye",
    country: "Brezil",
    publishedAt: "2026-07-17",
    title: "Nouvo piblikasyon mete aksan sou kontribisyon moun migran nan Brezil",
    summary: "Ministè Jistis la prezante travay li sou dokiman, akèy ak entegrasyon lokal.",
    image: "/images/editorial/news-brazil-contributions.webp",
    imageAlt: "Moun ayisyen ak brezilyen k ap bati yon pwojè kominotè ansanm",
    paragraphs: [
      "Nan yon piblikasyon 17 jiyè 2026, Ministè Jistis ak Sekirite Piblik la raple travay Depatman Migrasyon an sou regilarizasyon dokiman, akèy, refij ak entegrasyon sosyal ak ekonomik.",
      "Mesaj prensipal la se ke migrasyon pa limite ak kontwòl fwontyè. Dokiman, aksè a dwa, travay ak entegrasyon nan kominote a fè pati menm chemen an.",
      "Pou evite konfizyon, separe enfòmasyon sou refij ak enfòmasyon sou rezidans. Se pa tout moun ayisyen ki ranpli kondisyon legal refij; Brezil genyen lòt baz rezidans ki ka koresponn ak yon sitiyasyon espesifik."
    ],
    sourceUrl:
      "https://www.gov.br/mj/pt-br/assuntos/noticias-1/populacao-migrante-e-refugiada-contribui-para-as-sociedades-que-a-acolhem-apontam-estudos"
  },
  {
    slug: "brezil-rezidans-sa-pou-verifye",
    country: "Brezil",
    publishedAt: "2026-07-23",
    title: "Pòtal Brezil la mete enfòmasyon sou otorizasyon rezidans ajou",
    summary: "Paj la esplike plizyè baz legal ak ki administrasyon ki resevwa demann lan.",
    image: "/images/editorial/news-brazil-residency-online.webp",
    imageAlt: "Yon pwofesyonèl ayisyen k ap prepare demann rezidans sou entènèt",
    paragraphs: [
      "Pòtal Ministè Jistis la montre diferan kategori otorizasyon rezidans epi li endike si demann lan pase nan MigranteWeb oswa nan Polícia Federal. Paj la te mete ajou nan mwa jiyè 2026.",
      "Pa kòmanse ak yon lis dokiman ou jwenn sou rezo sosyal. Premye desizyon an se chwazi baz legal ki koresponn ak objektif ou: fanmi, travay, etid, rezon imanitè oswa yon lòt kategori ki egziste nan lwa a.",
      "Lè ou fin idantifye kategori a, tcheke lis dokiman aktyèl la, frè ki aplikab ak kote pou depoze demann lan. Yon dokiman ki manke oswa yon move kategori ka fè pwosedi a pran plis tan."
    ],
    sourceUrl:
      "https://www.gov.br/mj/pt-br/assuntos/seus-direitos/migracoes/autorizacao-de-residencia"
  },
  {
    slug: "brezil-akey-imanite-nouvo-kad",
    country: "Brezil",
    publishedAt: "2025-12-31",
    title: "Brezil pibliye yon nouvo kad pou akèy imanitè",
    summary: "Nouvo dispozisyon an ranplase ansyen règ ki te konsantre espesyalman sou Ayiti.",
    image: "/images/editorial/news-brazil-humanitarian.webp",
    imageAlt: "Moun ayisyen k ap resevwa oryantasyon nan yon sant akèy Brezil",
    paragraphs: [
      "Nan fen 2025, Brezil pibliye Portaria Interministerial MJSP/MRE nimewo 60 sou akèy imanitè. Se tèks aktyèl la ki dwe li anvan yon moun baze yon pwojè sou enfòmasyon ki te sikile anba ansyen règ yo.",
      "Egzistans yon kad imanitè pa vle di tout demann apwouve. Otorite a verifye nasyonalite, sikonstans, dokiman ak kondisyon pwosedi a.",
      "Si ou deyò Brezil, verifye sèvis konsilè ki responsab kote ou rete a. Si ou deja anndan Brezil, verifye si Polícia Federal oswa yon lòt administrasyon se pòt antre pou sitiyasyon ou."
    ],
    sourceUrl:
      "https://www.gov.br/mj/pt-br/assuntos/seus-direitos/migracoes/portal-de-imigracao-laboral/normas-migratorias-1/portarias/portarias-interministeriais/portaria-interministerial-mjsp-mre-no-60-de-30-de-dezembro-de-2025.pdf/view"
  },
  {
    slug: "brezil-reyinifikasyon-fanmi-ayisyen",
    country: "Brezil",
    publishedAt: "2026-08-03",
    title: "Ki kote pou suiv reyinyon fanmi pou moun ayisyen nan Brezil",
    summary: "Yon paj dedye rasanble pwosedi ak kontak pou kèk fanmi ayisyen ak apatrid.",
    image: "/images/editorial/news-brazil-community.webp",
    imageAlt: "Yon fanmi ayisyen reyini nan yon katye São Paulo",
    paragraphs: [
      "Ministè Jistis Brezil kenbe yon paj espesyal pou otorizasyon rezidans ak viza reyinyon fanmi ki konsène kèk moun ayisyen oswa apatrid ki gen lyen fanmi nan Brezil.",
      "Pwosedi a kòmanse ak moun ki deja nan Brezil nan kategori ki admèt la. Apre analiz administrasyon an, sèvis konsilè a ka kontakte manm fanmi ki ann Ayiti pou etap viza a.",
      "Pa konfonn yon demann ki resevwa ak yon apwobasyon. Kenbe nimewo dosye ou, itilize kontak ofisyèl la epi pa voye dokiman bay entèmedyè ki pa idantifye."
    ],
    sourceUrl:
      "https://www.gov.br/mj/pt-br/assuntos/seus-direitos/refugio/servicos/visto-para-reuniao-familiar"
  },
  {
    slug: "chili-rezidans-definitif-2026",
    country: "Chili",
    publishedAt: "2026-01-07",
    title: "Chili mete fich rezidans definitif la ajou pou 2026",
    summary: "Fich sèvis la esplike kondisyon jeneral, dokiman ak fason pou depoze demann lan.",
    image: "/images/editorial/news-chile-documents.webp",
    imageAlt: "Yon fanm ayisyèn k ap resevwa konsèy sou rezidans nan Santiago",
    paragraphs: [
      "ChileAtiende mete fich sou rezidans definitif la ajou nan kòmansman 2026. Fich la ede moun konprann kiyès ki ka mande, ki dokiman ki ka nesesè ak fason pwosedi a fèt sou entènèt.",
      "Rezidans definitif pa premye etap pou tout moun. An jeneral, moun nan dwe gen yon estati tanporè ki pèmèt li aplike epi respekte kondisyon ki asosye ak kategori li.",
      "Anvan ou soumèt, verifye validite dokiman etranje yo, bezwen apostiy oswa legalizasyon, ak nenpòt tradiksyon ki mande. Kenbe kopi resi ak kominikasyon ki soti nan sistèm ofisyèl la."
    ],
    sourceUrl: "https://www.chileatiende.gob.cl/fichas/104688-solicitud-de-residencia-definitiva"
  },
  {
    slug: "chili-rezidans-tanpore-deyo-peyi",
    country: "Chili",
    publishedAt: "2026-05-15",
    title: "Rezidans tanporè Chili: verifye si demann lan dwe kòmanse deyò peyi a",
    summary:
      "Plizyè kategori mande pou moun nan aplike sou platfòm migrasyon an pandan li aletranje.",
    image: "/images/editorial/news-chile-temporary-residence.webp",
    imageAlt: "Yon fanm ayisyèn k ap prepare dokiman rezidans tanporè anvan vwayaj",
    paragraphs: [
      "Sèvis Nasyonal Migrasyon Chili a se sous prensipal pou kategori rezidans tanporè. Paj kategori a endike kiyès ki ka aplike ak si yon demann dwe kòmanse pandan moun nan deyò Chili.",
      "Pa antre kòm vizitè ak lide pou chanje estati otomatikman apre sa. Posiblite pou aplike anndan peyi a limite ak sitiyasyon lalwa defini.",
      "Prepare paspò, prèv objektif vwayaj la ak dokiman sivil yo anvan ou kòmanse. Yon demann sou entènèt pa ranplase kondisyon pou antre legalman oswa pou reponn demann dokiman siplemantè."
    ],
    sourceUrl: "https://serviciomigraciones.cl/residencia-temporal/"
  },
  {
    slug: "chili-kat-idantite-pou-etranje",
    country: "Chili",
    publishedAt: "2026-08-18",
    title: "Kat idantite pou etranje nan Chili: dokiman an vini apre pèmisyon an",
    summary: "Cédula de identidad la sèvi pou idantifikasyon, men li pa kreye yon estati migratwa.",
    image: "/images/editorial/news-chile-identity-card.webp",
    imageAlt: "Yon pwofesyonèl ayisyen nan yon sèvis kat idantite nan Santiago",
    paragraphs: [
      "Nan Chili, Registro Civil okipe cédula de identidad pou etranje ki gen pèmisyon ki apwopriye a. Kat la fasilite anpil demach chak jou, men se pa li ki bay rezidans lan.",
      "Tcheke si pèmisyon ou deja antre an vigè ak ki dokiman Registro Civil mande anvan ou deplase. Non, dat nesans ak lòt done yo dwe koresponn ak dokiman migratwa ou.",
      "Si gen yon erè nan idantite ou, chèche korije l nan administrasyon ki responsab la. Pa sèvi ak yon twazyèm moun ki mande foto dokiman ou nan yon chat prive."
    ],
    sourceUrl:
      "https://www.chileatiende.gob.cl/fichas/3337-cedula-de-identidad-para-personas-extranjeras"
  },
  {
    slug: "chili-travay-ak-kontra",
    country: "Chili",
    publishedAt: "2026-08-25",
    title: "Travay nan Chili: kontra a dwe mache ak estati migratwa a",
    summary: "Yon òf travay pa ranplase pèmisyon ki nesesè pou travay legalman.",
    image: "/images/editorial/news-chile-work-health.webp",
    imageAlt: "Pwofesyonèl ayisyen k ap resevwa konsèy sou travay nan Santiago",
    paragraphs: [
      "Pou travay fòmèlman nan Chili, yon moun bezwen yon estati oswa otorizasyon ki pèmèt aktivite a. Yon kontra kapab fè pati yon dosye, men li pa anile lòt kondisyon migrasyon yo.",
      "Li kontra a anvan ou siyen: idantite patwon an, travay la, salè a, lè travay ak kote travay la dwe klè. Pa bay lajan pou yon pwomès travay ki pa ka verifye.",
      "Dirección del Trabajo bay enfòmasyon sou dwa ak obligasyon nan relasyon travay. Pou kestyon sou estati migratwa, sèvi ak Sèvis Nasyonal Migrasyon an."
    ],
    sourceUrl: "https://www.dt.gob.cl/portal/1626/w3-channel.html"
  },
  {
    slug: "chili-sante-piblik-pou-migran",
    country: "Chili",
    publishedAt: "2026-08-25",
    title: "Aksè nan sante piblik Chili depann de enskripsyon ak sitiyasyon moun nan",
    summary: "FONASA ak rezo sante a bay chemen diferan selon estati ak kondisyon moun nan.",
    image: "/images/editorial/news-chile-public-health.webp",
    imageAlt: "Yon fanm ayisyèn k ap resevwa oryantasyon nan yon sant sante Santiago",
    paragraphs: [
      "Sistèm sante piblik Chili a gen règ enskripsyon ak nivo pwoteksyon. Yon moun dwe verifye ki dokiman li genyen ak ki sant sante ki koresponn ak adrès li.",
      "Nan yon ijans, chèche asistans san tann yon demach administratif fini. Pou swen regilye, mande sant sante lokal la ki etap ki nesesè epi konsève prèv demann ou yo.",
      "Pa pataje dyagnostik, foto rezilta oswa nimewo idantite nan gwoup piblik pou mande èd. Itilize chanèl sante oswa sipò prive ki apwopriye."
    ],
    sourceUrl: "https://www.fonasa.cl/sites/fonasa/beneficiarios"
  }
] as const;

export function getNewsArticle(slug: string): NewsArticle | undefined {
  return NEWS_ARTICLES.find((article) => article.slug === slug);
}
