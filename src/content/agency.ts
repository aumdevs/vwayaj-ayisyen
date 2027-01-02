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

export const NEWS_COUNTRIES = [
  { code: "chile", flag: "🇨🇱", label: "Chili" },
  { code: "brazil", flag: "🇧🇷", label: "Brezil" },
  { code: "mexico", flag: "🇲🇽", label: "Meksik" },
  { code: "usa", flag: "🇺🇸", label: "Etazini" },
  { code: "canada", flag: "🇨🇦", label: "Kanada" },
  { code: "france", flag: "🇫🇷", label: "Frans" },
  { code: "dominican-republic", flag: "🇩🇴", label: "Repiblik Dominikèn" }
] as const;

export type NewsCountry = (typeof NEWS_COUNTRIES)[number]["label"];

export function newsCountryFlag(country: NewsCountry): string {
  return NEWS_COUNTRIES.find((item) => item.label === country)?.flag ?? "🌎";
}

export type NewsArticle = {
  slug: string;
  country: NewsCountry;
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
    slug: "repiblik-dominiken-7169-moun-depote-desenm-2026",
    country: "Repiblik Dominikèn",
    publishedAt: "2027-01-01",
    title: "Repiblik Dominikèn: 7 169 moun depòte nan dènye semèn 2026 la",
    summary:
      "Migración di li depòte 7 169 etranje san papye regilye ant 24 ak 30 desanm. Operasyon yo kontinye 31 desanm tou.",
    image: "/images/editorial/news-chile-documents.webp",
    imageAlt: "Moun k ap resevwa konsèy sou dokiman migrasyon",
    paragraphs: [
      "1ye janvye 2027, Direksyon Jeneral Migrasyon Repiblik Dominikèn (DGM) anonse li depòte 7 169 etranje ki te san estati migratwa regilye pandan dènye semèn 2026 la. Yo pase yo nan fwontyè Dajabón, Elías Piña, Jimaní ak Pedernales. Ant 24 ak 30 desanm, otorite yo te kenbe 7 746 moun nan operasyon yo.",
      "Dajabón se kote yo kenbe plis moun: 1 136. Apre sa Santo Domingo ak 1 092 moun. Te gen operasyon Valverde, Elías Piña ak Pedernales tou. Operasyon yo kontinye 31 desanm, depi granmaten, nan plizyè katye Gran Santo Domingo ak Distri Nasyonal la.",
      "Ou rete Repiblik Dominikèn san papye regilye? Kontwòl yo ap kontinye. Kenbe dokiman ou yo sou ou. Si ou gen yon demach an kou, kenbe prèv li. Chèche èd legal si yo kenbe ou oswa si fanmi ou pa konnen kote ou ye."
    ],
    points: [
      "7 169 moun depòte nan dènye semèn 2026 la.",
      "7 746 moun te kenbe ant 24 ak 30 desanm.",
      "Operasyon yo kontinye 31 desanm tou."
    ],
    sourceName: "DiarioDigitalRD / DGM",
    sourceUrl:
      "https://diariodigitalrd.com/2027/01/01/migracion-cierra-el-2027-con-7169-haitianos-deportados.html/"
  },
  {
    slug: "kanada-pewi-travay-ayisyen-renouvle-2027",
    country: "Kanada",
    publishedAt: "2027-01-01",
    title: "Kanada: Ayisyen ki gen pèmi travay espesyal ka renouvle l jiska 30 desanm 2027",
    summary:
      "Se sèlman moun ki deja gen pèmi travay nan mezi espesyal yo ki ka mande yon sèl renouvèlman. Nouvo pèmi a ka dire jiska 3 an.",
    image: "/images/editorial/news-chile-work-health.webp",
    imageAlt: "Travayè k ap resevwa konsèy sou travay",
    paragraphs: [
      "Ayisyen k ap travay Kanada ak mezi espesyal 2024 yo gen jiska 30 desanm 2027 pou yo mande renouvle pèmi travay yo. Imigrasyon Kanada (IRCC) chanje mezi yo 28 oktòb 2026. Renouvèlman an se sèlman pou moun ki deja gen yon pèmi travay yo te ba yo nan mezi espesyal sa yo.",
      "Chak moun ka jwenn yon sèl renouvèlman. Nouvo pèmi a ka valab jiska 3 an. Li pa ka depase dat paspò ou fini. Si paspò ou ap fini anvan 3 an, li pi bon pou ou renouvle paspò a anvan ou depoze demann lan. Demann lan fèt sou entènèt, nan kont IRCC ou. Frè yo rete: 155 dola kanadyen plis 100 dola pou pèmi ouvè a.",
      "Atansyon: vizitè, etidyan ak moun ki gen pèmi sejou tanporè pa ka chanje pèmi ak mezi espesyal yo ankò. Yo dwe itilize wout nòmal yo. Sa a se enfòmasyon jeneral, se pa konsèy legal. Verifye sitiyasyon ou sou paj ofisyèl IRCC a anvan ou peye nenpòt moun."
    ],
    points: [
      "Dat limit pou mande: 30 desanm 2027.",
      "Yon sèl renouvèlman, jiska 3 an.",
      "Se sèlman pou moun ki deja gen pèmi espesyal la."
    ],
    sourceName: "IRCC / AYINEWS",
    sourceUrl: "https://www.ayinews.com/haitiens-canada-permis-travail-2027/"
  },
  {
    slug: "etazini-ice-kenbe-koup-ayisyen-entevyou-kat-vet-2026",
    country: "Etazini",
    publishedAt: "2026-12-29",
    title: "Etazini: ICE kenbe yon koup ayisyen nan entèvyou kat vèt yo",
    summary:
      "Ralph ak Isenada Jules rete Etazini depi plis pase 35 an. Yo travay nan lopital. Sendika yo mande pou yo lage yo touswit.",
    image: "/images/editorial/news-brazil-humanitarian.webp",
    imageAlt: "Fanmi migran k ap resevwa èd",
    paragraphs: [
      "17 desanm 2026, Ralph Jules ak madanm li Isenada Jules ale nan entèvyou rezidans pèmanan yo, kat vèt la, nan Long Island, New York. Se pitit gason yo, sitwayen ameriken, ki te depoze demann lan an 2024. Ajan ICE mete yo minòt pandan entèvyou a. Ralph rete nan prizon New Jersey. Isenada rete Texas.",
      "Koup la rete Etazini depi plis pase 35 an. Yo tou de travay nan lopital kòm teknisyen swen pasyan. Ralph te gen TPS depi 2010. TPS pou Ayisyen fini an jiyè 2026, men demann kat vèt li toujou an kou epi li gen pèmi travay ki mache ak demann sa a.",
      "Ralph te gen kansè de fwa. Li bezwen medikaman li chak jou ak tretman nan venn chak mwa. Sendika 1199SEIU mande 29 desanm pou ICE lage koup la touswit, ba Ralph tout swen li bezwen, epi kite demann kat vèt yo kontinye. Ou gen entèvyou migrasyon Etazini? Pale ak yon avoka imigrasyon anvan ou ale."
    ],
    points: [
      "Yo kenbe koup la 17 desanm nan entèvyou kat vèt la.",
      "Yo rete Etazini depi plis pase 35 an.",
      "Sendika yo mande liberasyon yo touswit."
    ],
    sourceName: "1199SEIU",
    sourceUrl:
      "https://www.1199seiu.org/1199seiu-demands-immediate-release-of-two-long-island-hospital-workers-detained-by-ice-at-green-card-interview/"
  },
  {
    slug: "frans-regilarizasyon-metiers-en-tension-fini-31-desanm-2026",
    country: "Frans",
    publishedAt: "2026-12-28",
    title: "Frans: wout regilarizasyon « métiers en tension » la fini 31 desanm 2026",
    summary:
      "28 desanm, pa t gen okenn pwolongasyon ki te pibliye. Anpil Ayisyen an Frans travay nan sektè sa yo: batiman, restoran, èd adomisil.",
    image: "/images/editorial/news-brazil-policy.webp",
    imageAlt: "Travayè k ap li enfòmasyon sou papye travay",
    paragraphs: [
      "28 desanm 2026, yo verifye: wout regilarizasyon « métiers en tension » la fini 31 desanm 2026 an Frans. Se wout pou moun san papye k ap travay nan metye ki manke travayè, tankou batiman, restoran ak èd adomisil. Aswè 28 desanm lan, okenn pwolongasyon pa t pibliye nan Journal officiel.",
      "Kondisyon yo te: omwen 3 an an Frans san koupe, omwen 12 mwa travay salarye nan 24 dènye mwa yo nan yon metye ki sou lis ofisyèl la, epi travay nan metye sa a lè ou depoze dosye a. Se ou menm ki depoze dosye a nan prefekti kote ou rete a, san patwon ou.",
      "Apre 31 desanm, wout espesyal sa a fèmen. Ap rete wout jeneral la, ki pi difisil epi prefè a deside. Si ou te depoze dosye ou an desanm, kenbe prèv dat depo a byen. Sa a se enfòmasyon jeneral, se pa konsèy legal. Pale ak yon avoka oswa yon asosyasyon ki ede migran."
    ],
    points: [
      "Dat limit la te 31 desanm 2026.",
      "28 desanm, pa t gen pwolongasyon ki pibliye.",
      "Kenbe prèv dat depo dosye ou a byen."
    ],
    sourceName: "Haïti Today / service-public.fr",
    sourceUrl:
      "https://haititodaymedia.com/france-la-regularisation-metiers-en-tension-se-termine-le-31-decembre-2026-toujours-aucune-prolongation-publiee-au-soir-du-28-decembre/"
  },
  {
    slug: "meksik-tapachula-65-mil-migran-tann-comar-2026",
    country: "Meksik",
    publishedAt: "2026-12-24",
    title: "Meksik: anviwon 65 000 migran bloke Tapachula ap tann repons COMAR",
    summary:
      "Pifò moun sa yo se Ayisyen ak Kiben. Anpil ladan yo pase Nwèl lwen fanmi yo, nan sid Meksik.",
    image: "/images/editorial/news-brazil-community.webp",
    imageAlt: "Kominote migran k ap rankontre",
    paragraphs: [
      "24 desanm 2026, anpil migran pase Nwèl Tapachula, nan sid Meksik, lwen fanmi yo. Òganizasyon sivil yo estime anviwon 65 000 migran bloke nan fwontyè sid la. Yo ap tann repons Komisyon Meksiken Èd Refijye yo, COMAR. Pifò moun sa yo se Ayisyen ak Kiben.",
      "Anvan, Meksik te sèlman yon wout pou pase ale Etazini. Kounye a, ak règ Etazini yo ki vin pi di, anpil moun rete Tapachula. Yo chèche travay la pou yo viv epi ede fanmi yo. Gen moun yo depòte soti Etazini ki pase fèt yo la tou, san fanmi yo.",
      "Ou Tapachula ap tann COMAR? Kenbe tout papye demann ou yo. Ale nan randevou ou yo. Pa peye moun ki pwomèt yo ka fè dosye ou pase pi vit. Chèche èd nan òganizasyon ki ede migran gratis."
    ],
    points: [
      "Anviwon 65 000 migran bloke nan sid Meksik.",
      "Pifò se Ayisyen ak Kiben.",
      "Yo ap tann repons COMAR."
    ],
    sourceName: "El Horizonte / EFE",
    sourceUrl:
      "https://www.elhorizonte.mx/nacional/caravana-migrante-centroamericana-celebra-navidad-en-chiapas/7979400846"
  },
  {
    slug: "chili-gad-ayisyen-isselin-registe-mouri-puente-alto-2027",
    country: "Chili",
    publishedAt: "2027-01-01",
    title: "Chili: yon gad ayisyen mouri apre yo tire sou li nan yon sipèmache Puente Alto",
    summary:
      "Isselin Registe t ap travay kòm gad sekirite. Li mouri nan lopital apre atak la. Polis ap chèche moun ki fè sa.",
    image: "/images/editorial/news-chile-work-health.webp",
    imageAlt: "Pwofesyonèl ayisyen k ap resevwa konsèy sou travay nan Santiago",
    paragraphs: [
      "Jedi 31 desanm 2026, vè 6è nan aswè, yon gwoup moun ame antre nan sipèmache aCuenta sou Avenida Eyzaguirre, nan Puente Alto, Santiago. Yo ale sou gad sekirite yo. Yo tire. De gad blese ak bal.",
      "Yo mennen yo vit nan Lopital Sótero del Río. Youn nan yo mouri la. Yo idantifye l 1ye janvye: se Isselin Registe, yon Ayisyen. Li t ap travay pou konpayi sekirite MK RRHH. Lòt gad la vivan. Li pa an danje pou l mouri, dapre polis PDI.",
      "Pwokirè a di se yon vòl ki fini ak omisid. Gwoup la te vle rive kote yo sere lajan magazen an. Gad yo anpeche vòl la. Lè sa a, atakè yo tire sou yo. Polis PDI ap mennen ankèt la. 1ye janvye, yo poko te arete pèsonn.",
      "Nou voye kondoleyans bay fanmi Isselin Registe. Ou travay kòm gad sekirite nan Chili? Lavi ou pi enpòtan pase machandiz magazen an. Si moun ame antre, pa mete lavi ou an danje. Ale lwen, rele Carabineros nan 133 lè ou an sekirite. Ou gen enfòmasyon sou atak sa a? Ou ka rele PDI, oswa Denuncia Seguro nan *4242. Ou pa oblije bay non ou."
    ],
    points: [
      "Isselin Registe, gad ayisyen, mouri nan lopital.",
      "Atak la fèt 31 desanm nan Puente Alto.",
      "Polis ap chèche atakè yo. Yo poko arete pèsonn."
    ],
    sourceName: "Medio Local / BioBioChile / Fiscalía",
    sourceUrl:
      "https://www.mediolocal.cl/metropolitana/puente-alto/puente-alto-guardia-muere-supermercado-acuenta/"
  },
  {
    slug: "brezil-cuiaba-kado-nwel-timoun-ayisyen-2027",
    country: "Brezil",
    publishedAt: "2027-01-01",
    title: "Cuiabá, Brezil: yo bay timoun fanmi ayisyen kado Nwèl",
    summary:
      "Yon asosyasyon ale nan katye Silvanópolis. Yo bay kado bay timoun fanmi ayisyen ak lòt fanmi migran.",
    image: "/images/editorial/news-brazil-community.webp",
    imageAlt: "Kominote ayisyèn nan Brezil k ap rankontre",
    paragraphs: [
      "1ye janvye 2027, yo anonse yon aksyon solidarite nan Cuiabá, kapital Mato Grosso. Asosyasyon Companhia da Alegria ale nan katye Silvanópolis ak katye ki tou pre yo pandan fèt Nwèl 2026 la.",
      "Yo pale ak fanmi yo, yo anbrase yo, epi yo bay timoun yo kado. Te gen anpil timoun fanmi ayisyen. Te gen timoun fanmi senegalè ak lòt nasyonalite tou.",
      "Asosyasyon an remèsye volontè yo ak tout moun ki bay don. Aksyon sa a montre kominote a ap resevwa fanmi migran yo nan Cuiabá."
    ],
    points: [
      "Aksyon an fèt nan Silvanópolis, Cuiabá.",
      "Timoun fanmi ayisyen resevwa kado Nwèl.",
      "Se asosyasyon Companhia da Alegria ki fè l."
    ],
    sourceName: "Companhia da Alegria MT",
    sourceUrl:
      "https://www.companhiadaalegriamt.com.br/noticias/316-solidariedade-sem-fronteiras-companhia-da-alegria-leva-presentes-de-natal-as-criancas-de-familias-imigrantes-em-cuiaba/"
  },
  {
    slug: "chili-nouvo-anbasade-chili-ayiti-sepulveda-2026",
    country: "Chili",
    publishedAt: "2026-12-31",
    title: "Chili chwazi Juan Pedro Sepúlveda kòm nouvo anbasadè li nan Ayiti",
    summary:
      "Prezidan Kast chwazi l 31 desanm. Li te deja travay nan anbasad Chili nan Ayiti anvan.",
    image: "/images/editorial/news-chile-documents.webp",
    imageAlt: "Yon fanm ayisyèn k ap resevwa konsèy sou rezidans nan Santiago",
    paragraphs: [
      "31 desanm 2026, Ministè Relasyon Eksteryè Chili anonse Prezidan José Antonio Kast chwazi Juan Pedro Sepúlveda kòm anbasadè Chili nan Ayiti. Ayiti deja bay apwobasyon li. Li ka kòmanse travay li.",
      "Juan Pedro Sepúlveda se diplomat karyè. Anvan, li t ap travay nan anbasad Chili nan Ajantin. Li te deja travay nan anbasad Chili nan Ayiti. Li te travay tou ak Nasyonzini sou Ayiti.",
      "Sa pa chanje règ viza yo kounye a. Sèvis konsilè Chili nan Pòtoprens toujou sispann. Pa peye moun ki di yo ka ba ou viza la. Toujou verifye enfòmasyon sou paj ofisyèl Chili yo anvan ou fè yon demach."
    ],
    points: [
      "Juan Pedro Sepúlveda se nouvo anbasadè Chili nan Ayiti.",
      "Li te deja travay nan Ayiti anvan.",
      "Sèvis konsilè Pòtoprens toujou sispann."
    ],
    sourceName: "Ministerio de Relaciones Exteriores de Chile",
    sourceUrl:
      "https://www.minrel.gob.cl/sala-de-prensa/presidente-jose-antonio-kast-designa-nuevos-embajadores-de-chile-en-haiti"
  },
  {
    slug: "chili-la-serena-kontwol-migrasyon-31-desanm-2026",
    country: "Chili",
    publishedAt: "2026-12-31",
    title: "Chili: kontwòl migrasyon nan La Serena. Te gen yon Ayisyen pami 49 moun yo kontwole.",
    summary:
      "PDI ak Sèvis Migrasyon kontwole magazen nan La Serena. Yo fè 12 denonsyasyon epi yo bay 2 lòd ekspilsyon.",
    image: "/images/editorial/news-chile-documents.webp",
    imageAlt: "Yon fanm ayisyèn k ap resevwa konsèy sou rezidans nan Santiago",
    paragraphs: [
      "31 desanm 2026, Sèvis Nasyonal Migrasyon Chili anonse yon kontwòl nan La Serena, rejyon Coquimbo. Polis PDI fè kontwòl la nan magazen sou Avenida del Mar ak Avenida Costanera. Yo kontwole 49 moun etranje. Pami yo, te gen yon Ayisyen.",
      "Yo fè 12 denonsyasyon pou vyolasyon lwa migrasyon an. Yo bay 2 moun etranje lòd ekspilsyon tou. Sous la pa di nasyonalite 2 moun sa yo. Yo pa arete pèsonn nan kontwòl sa a.",
      "Ou ap viv oswa travay nan Chili? Mache ak papye ou yo, oswa yon kopi sou telefòn ou. Travay sèlman si papye ou ba ou dwa travay. Ou resevwa yon papye otorite yo ba ou? Li dat la byen epi chèche èd legal rapid."
    ],
    points: [
      "Yo kontwole 49 moun etranje nan La Serena.",
      "Te gen yon Ayisyen pami yo.",
      "Yo fè 12 denonsyasyon epi yo bay 2 lòd ekspilsyon."
    ],
    sourceName: "Servicio Nacional de Migraciones (SERMIG)",
    sourceUrl:
      "https://serviciomigraciones.cl/migraciones-y-pdi-fiscalizan-locales-comerciales-en-la-serena-2/"
  },
  {
    slug: "chili-araucania-kontwol-migrasyon-31-desanm-2026",
    country: "Chili",
    publishedAt: "2026-12-31",
    title: "Chili: kontwòl migrasyon nan La Araucanía. Ayisyen te pami moun yo kontwole.",
    summary:
      "PDI kontwole 30 moun nan Temuco, Villarrica, Pitrufquén ak Angol. Yo denonse 11 moun pou pwoblèm migrasyon.",
    image: "/images/editorial/news-chile-work-health.webp",
    imageAlt: "Pwofesyonèl ayisyen k ap resevwa konsèy sou travay nan Santiago",
    paragraphs: [
      "31 desanm 2026, yo anonse yon kontwòl migrasyon PDI te fè mèkredi a nan rejyon La Araucanía. Yo ale nan magazen nan Temuco, Villarrica, Pitrufquén ak Angol. Yo kontwole 30 moun etranje. Ayisyen te pami nasyonalite yo.",
      "Yo denonse 11 moun pou vyolasyon lwa migrasyon an. Pwoblèm yo jwenn yo se travay san otorizasyon, antre nan peyi a nan wout ki pa otorize, ak moun ki pa respekte kontwòl siyati yo. Yo bay yon Bolivyen ak yon Venezyelyen lòd ekspilsyon. Sous la pa di yo bay Ayisyen lòd ekspilsyon nan kontwòl sa a.",
      "Ou travay nan Chili? Verifye si papye ou ba ou dwa travay anvan ou kòmanse. Kenbe kontra travay ou ak papye ou yo an sekirite. Si otorite yo kontwole ou, rete kalm epi montre papye ou genyen yo."
    ],
    points: [
      "Yo kontwole 30 moun etranje nan La Araucanía.",
      "Yo denonse 11 moun pou pwoblèm migrasyon.",
      "Travay san otorizasyon se youn nan pwoblèm yo jwenn."
    ],
    sourceName: "Alerta Noticias Temuco / PDI",
    sourceUrl: "https://alertanoticiastemuco.cl/pdi-fiscalizacion-migratoria-la-araucania/"
  },
  {
    slug: "chili-kou-siprem-anile-ekspilsyon-ayisyen-2026",
    country: "Chili",
    publishedAt: "2026-12-31",
    title: "Chili: Kou Siprèm anile ekspilsyon yon Ayisyen yo te lye pa erè ak pwotestasyon",
    summary:
      "Nonm lan te gen rezidans definitif. Tribinal la di pa t gen prèv li te nan pwotestasyon yo.",
    image: "/images/editorial/news-chile-documents.webp",
    imageAlt: "Yon fanm ayisyèn k ap resevwa konsèy sou rezidans nan Santiago",
    paragraphs: [
      "31 desanm 2026, Kou Siprèm Chili konfime yon desizyon an favè yon Ayisyen. Li anile revokasyon rezidans definitif li. Li anile lòd ekspilsyon an tou. Li anile entèdiksyon pou l pa retounen pandan 25 ane a tou.",
      "Nonm lan antre Chili legalman an 2017. Li jwenn rezidans definitif an 2021. Yo te arete l nan Quilicura nan yon kontwòl idantite. Apre, otorite migrasyon yo te lye l ak pwotestasyon. Tribinal la di pa t gen prèv pou sa.",
      "Tribinal la mande Sèvis Migrasyon an rele nonm lan. Yo dwe gade sitiyasyon li ankò, ak nouvo enfòmasyon yo. Desizyon sa a se pou ka sa a sèlman. Ou resevwa yon lòd ekspilsyon? Chèche yon avoka touswit. Kenbe tout papye ou yo."
    ],
    points: [
      "Kou Siprèm anile ekspilsyon an.",
      "Rezidans definitif la pa revoké ankò.",
      "Sèvis Migrasyon an dwe gade ka a ankò."
    ],
    sourceName: "Veredictum",
    sourceUrl: "https://veredictum.cl/corte-suprema-confirma-amparo-y-deja-sin-efecto-expulsion/"
  },
  {
    slug: "chili-nouvo-anbasade-ayiti-guy-lamothe-2026",
    country: "Chili",
    publishedAt: "2026-12-30",
    title: "Guy Lamothe se nouvo anbasadè Ayiti nan Chili",
    summary: "Li prezante papye ofisyèl li bay Prezidan Kast 30 desanm nan Santiago.",
    image: "/images/editorial/news-chile-documents.webp",
    imageAlt: "Yon fanm ayisyèn k ap resevwa konsèy sou rezidans nan Santiago",
    paragraphs: [
      "30 desanm 2026, Guy Lamothe prezante papye ofisyèl li nan Palè La Moneda, Santiago. Prezidan José Antonio Kast resevwa l. Kounye a, li se anbasadè Ayiti nan Chili ofisyèlman.",
      "Guy Lamothe se ekonomis ak diplomat. Li gen plis pase 30 ane eksperyans. Li te deja anbasadè Ayiti nan Chili ant 2001 ak 2004.",
      "Anbasad la ka ede ak papye ayisyen, tankou paspò. Men pou rezidans Chili, se Sèvis Migrasyon Chili a ki deside. Toujou verifye enfòmasyon sou paj ofisyèl yo anvan ou ale."
    ],
    sourceName: "Diario Estrategia",
    sourceUrl:
      "https://www.diarioestrategia.cl/texto-diario/mostrar/6150684/presidente-kast-recibe-cartas-credenciales-nuevos-embajadores-china-costa-rica-guatemala-haiti"
  },
  {
    slug: "brezil-viza-fanmi-ayisyen-pwolonje-2027",
    country: "Brezil",
    publishedAt: "2026-12-30",
    title: "Brezil pwolonje viza reyinyon fanmi pou Ayisyen jiska fen 2027",
    summary:
      "Règ la rete jiska 31 desanm 2027. Men li se sèlman pou moun ki te deja gen otorizasyon anvan.",
    image: "/images/editorial/news-brazil-community.webp",
    imageAlt: "Yon fanmi ayisyen reyini nan yon katye São Paulo",
    paragraphs: [
      "30 desanm 2026, Brezil pibliye yon nouvo règ. Viza elektwonik pou reyinyon fanmi ayisyen rete jiska 31 desanm 2027. Anvan, li te dwe fini 31 desanm 2026.",
      "Atansyon: sa pa louvri nouvo demann. Li se sèlman pou Ayisyen ann Ayiti ki te deja gen otorizasyon rezidans anvan, dapre ansyen règ 2023 la. Yo dwe fini demann viza a anvan 31 desanm 2027. Apre dat sa a, otorizasyon an p ap valab ankò.",
      "Fanmi ou nan ka sa a? Pa tann dènye moman. Verifye dosye ou sou paj ofisyèl Ministè Jistis Brezil la. Pa peye yon moun ki pwomèt ou viza pi vit."
    ],
    points: [
      "Nouvo dat limit: 31 desanm 2027.",
      "Se sèlman pou moun ki te deja gen otorizasyon anvan.",
      "Pa gen nouvo demann ak règ sa a."
    ],
    sourceName: "Atlas Público (Diário Oficial da União)",
    sourceUrl:
      "https://atlaspublico.com.br/noticias/ministerios-da-justica-e-das-relacoes-exteriores-prorrogam-116181"
  },
  {
    slug: "chili-pinto-kontwol-travay-27-ayisyen-2026",
    country: "Chili",
    publishedAt: "2026-12-29",
    title: "Chili: otorite yo kontwole yon fèm nan Pinto. Te gen 27 Ayisyen k ap travay la.",
    summary:
      "Yo jwenn pwoblèm nan travay la ak nan kondisyon sante yo. Konpayi a resevwa yon pwosè.",
    image: "/images/editorial/news-chile-work-health.webp",
    imageAlt: "Pwofesyonèl ayisyen k ap resevwa konsèy sou travay nan Santiago",
    paragraphs: [
      "29 desanm 2026, plizyè otorite ale nan yon fèm mirtij nan Pinto, rejyon Ñuble. Te gen Carabineros, PDI, Sèvis Migrasyon, Sante ak Travay. Yo kontwole 73 travayè etranje. Pami yo, te gen 27 Ayisyen ak 46 Bolivyen.",
      "Yo jwenn pwoblèm nan kondisyon travay ak sante yo. Yo louvri yon pwosè kont konpayi a. Yo rele konpayi a pou pwoblèm travay yo tou.",
      "Ou travay nan agrikilti nan Chili? Konpayi a dwe ba ou dlo, lonbraj, twalèt ak pwoteksyon. Ou dwe gen kontra travay. Kenbe papye ou yo toujou avèk ou, oswa yon kopi sou telefòn ou."
    ],
    sourceName: "Chillán Online / Servicio Nacional de Migraciones",
    sourceUrl:
      "https://www.chillanonline.cl/V7/fiscalizacion-migratoria-en-predio-agricola-de-pinto-deriva-en-el-inicio-de-un-sumario-sanitario/"
  },
  {
    slug: "brezil-votorantim-kres-timoun-kreyol-2027",
    country: "Brezil",
    publishedAt: "2026-12-28",
    title: "Votorantim, Brezil: paran ayisyen ka enskri timoun nan krèch sou entènèt an kreyòl",
    summary: "Nouvo sistèm nan kòmanse 4 janvye 2027. Li pale kreyòl ayisyen tou.",
    image: "/images/editorial/news-brazil-community.webp",
    imageAlt: "Yon fanmi ayisyen reyini nan yon katye São Paulo",
    paragraphs: [
      "28 desanm 2026, Meri Votorantim anonse yon nouvo sistèm sou entènèt. Votorantim se yon vil nan eta São Paulo. Sistèm nan se pou enskri bebe ak timoun piti nan krèch minisipal yo. Krèch se lekòl pou timoun piti.",
      "Sistèm nan kòmanse 4 janvye 2027. Paran yo ka enskri sou entènèt. Yo ka wè lis apèl yo. Yo ka wè papye yo bezwen yo tou. Paj la pale pòtigè, anglè, espayòl ak kreyòl ayisyen. Sa ap ede fanmi ayisyen ki rete nan vil la.",
      "Ou rete Votorantim epi ou gen yon timoun piti? Prepare papye timoun nan ak papye ou yo. Si ou gen dout, ale nan Sekretarya Edikasyon an: Avenida Santo Antônio, 562, Barra Funda. Telefòn: (15) 3343-2800."
    ],
    points: [
      "Sistèm nan kòmanse 4 janvye 2027.",
      "Enskripsyon an fèt sou entènèt, an kreyòl ayisyen tou.",
      "Li se pou bebe ak timoun piti nan krèch minisipal yo."
    ],
    sourceName: "Prefeitura de Votorantim",
    sourceUrl:
      "https://www.votorantim.sp.gov.br/portal/noticias/0/3/16441/prefeitura-lanca-plataforma-para-inscricoes-on-line-nas-creches-municipais-de-votorantim"
  },
  {
    slug: "brezil-santa-rosa-asosyasyon-ayisyen-nwel-2026",
    country: "Brezil",
    publishedAt: "2026-12-26",
    title: "Santa Rosa, Brezil: asosyasyon ayisyèn nan fete 2 ane epi envite tout moun pou Nwèl",
    summary:
      "Plis pase 250 Ayisyen ap viv Santa Rosa. Asosyasyon an ede ak papye, travay ak sante.",
    image: "/images/editorial/news-brazil-contributions.webp",
    imageAlt: "Moun ayisyen ak brezilyen k ap bati yon pwojè kominotè ansanm",
    paragraphs: [
      "Asosyasyon Ayisyen Santa Rosa, nan sid Brezil, fete 2 ane li 20 desanm 2026. Pou 24 desanm, li òganize yon dine Nwèl. Li envite tout moun, kèlkeswa nasyonalite yo. Te gen aktivite ak kado pou timoun yo.",
      "Plis pase 250 moun orijin ayisyèn ap viv Santa Rosa. Pami yo, gen plis pase 100 timoun. Anviwon 30 Ayisyen deja jwenn nasyonalite brezilyen la.",
      "Asosyasyon an travay ak inivèsite Unijuí. Yo ede ak dwa travay, sante, papye migrasyon ak nasyonalite. Ou fèk rive nan yon vil Brezil? Chèche asosyasyon ayisyèn nan vil ou a. Yo ka ede ou konprann premye etap yo."
    ],
    sourceName: "Le Floridien / Jornal Noroeste",
    sourceUrl:
      "https://lefloridien.com/haitian-community-in-southern-brazil-strengthens-bonds-through-christmas-celebration/"
  },
  {
    slug: "brezil-aksidan-br470-twa-ayisyen-mouri-2026",
    country: "Brezil",
    publishedAt: "2026-12-23",
    title: "Brezil: twa Ayisyen mouri nan yon aksidan machin nan Santa Catarina",
    summary: "Yon manman, pitit fi li ak chofè a mouri 23 desanm sou wout BR-470, nan Rodeio.",
    image: "/images/editorial/news-brazil-humanitarian.webp",
    imageAlt: "Moun ayisyen k ap resevwa oryantasyon nan yon sant akèy Brezil",
    paragraphs: [
      "23 desanm 2026, nan maten, yon machin frape yon kamyon sou wout BR-470, nan Rodeio, Santa Catarina. Twa moun nan machin nan mouri. Yo tout se Ayisyen.",
      "Viktim yo se Marie Policia Desilus, 49 ane, pitit fi li Joubelkie Dorlus, 20 ane, ak chofè a Gabiston Vilma, 28 ane. Manman an ak pitit fi a te ap viv Toledo, Paraná. Polis wout la ap ankete sou kòz aksidan an toujou.",
      "Nou voye kondoleyans bay fanmi yo ak tout kominote ayisyèn nan Brezil. Sou wout, kondwi dousman. Pa depase lòt machin si ou pa wè byen. Mete senti sekirite toujou."
    ],
    sourceName: "INFO.COM / Polícia Rodoviária Federal",
    sourceUrl:
      "https://info.arrocheono.com.br/as-vesperas-do-natal-acidente-na-br-470-deixa-tres-vitimas-e-provoca-comocao-em-santa-catarina/"
  },
  {
    slug: "chili-tribinal-anile-lod-papa-ayisyen-pitit-chilyen-2026",
    country: "Chili",
    publishedAt: "2026-12-23",
    title: "Chili: tribinal anile lòd pou yon papa ayisyen kite peyi a",
    summary:
      "Papa a gen yon pitit chilyen. Tribinal la mande Sèvis Migrasyon an gade dosye a ankò.",
    image: "/images/editorial/news-chile-temporary-residence.webp",
    imageAlt: "Yon fanm ayisyèn k ap prepare dokiman rezidans tanporè anvan vwayaj",
    paragraphs: [
      "23 desanm 2026, Kou Apèl Valparaíso anile yon lòd kont yon papa ayisyen. Sèvis Migrasyon an te refize rezidans tanporè li. Li te ba li 30 jou pou kite Chili. Papa a gen yon pitit ki chilyen.",
      "Tribinal la di rezon refi a te deja regle. Li di Sèvis la pa t panse ak fanmi nonm lan. Li mande yo relouvri dosye a epi bay yon nouvo desizyon. Tribinal la pa bay rezidans la dirèkteman.",
      "Ou gen pitit nan Chili epi yo refize papye ou? Kenbe prèv fanmi ou, tankou sètifika nesans pitit la. Chèche yon avoka serye anvan dat limit la fini."
    ],
    sourceName: "Diario Constitucional",
    sourceUrl: "https://ernestovera.com/migraciones-orden-abandono-padre-haitiano-chile/"
  },
  {
    slug: "chili-kou-siprem-90-jou-papye-rezidans-ayisyen-2026",
    country: "Chili",
    publishedAt: "2026-12-23",
    title: "Chili: Kou Siprèm bay yon Ayisyen 90 jou anplis pou papye rezidans li",
    summary:
      "Li te manke sètifika antecedentes penales Ayiti a. Tribinal la di yo dwe ba li tan pou l pote l.",
    image: "/images/editorial/news-chile-documents.webp",
    imageAlt: "Yon fanm ayisyèn k ap resevwa konsèy sou rezidans nan Santiago",
    paragraphs: [
      "23 desanm 2026, yo pibliye yon desizyon Kou Siprèm Chili an favè yon Ayisyen. Sèvis Migrasyon an te refize rezidans definitif li. Li te mande l kite peyi a. Rezon an: li pa t pote sètifika antecedentes penales Ayiti a, legalize oswa apostiye.",
      "Kou Apèl Chillán te refize demann li anvan. Men Kou Siprèm chanje desizyon an. Li di pwosedi a dwe jis. Yo dwe bay moun nan yon chans rezonab pou l konplete papye yo. Sa enpòtan sitou si moun nan gen lavi li nan Chili.",
      "Tribinal la mande Sèvis Migrasyon an bay nonm lan 90 jou anplis. Apre sa, yo dwe gade demann rezidans li ankò. Desizyon sa a pa bay rezidans otomatikman. Ou manke yon papye nan dosye ou? Kenbe prèv ou te eseye jwenn li. Chèche èd legal anvan dat limit la fini."
    ],
    points: [
      "Kou Siprèm bay 90 jou anplis pou papye a.",
      "Papye ki te manke a se sètifika antecedentes penales la.",
      "Apre 90 jou yo, Sèvis Migrasyon an dwe gade dosye a ankò."
    ],
    sourceName: "Ernesto Vera Rodríguez",
    sourceUrl: "https://ernestovera.com/residencia-definitiva-plazo-90-dias-corte-suprema/"
  },
  {
    slug: "chili-trwa-bebe-paran-ayisyen-chillan-2026",
    country: "Chili",
    publishedAt: "2026-12-22",
    title: "Chillán, Chili: yon manman ayisyèn fè twa bebe an menm tan",
    summary: "Elian, Kaliyah ak Kailany fèt 14 desanm nan lopital Chillán. Yo tout an sante.",
    image: "/images/editorial/news-chile-public-health.webp",
    imageAlt: "Yon fanm ayisyèn k ap resevwa swen sante nan Chili",
    paragraphs: [
      "14 desanm 2026, Joline Aurelien fè twa bebe nan Lopital Herminda Martín, nan Chillán. Bebe yo se Elian, Kaliyah ak Kailany. Yo fèt apre 35 semèn gwosès. Lopital la anonse nouvèl la 22 desanm.",
      "Dokte yo di gwosès twa bebe konsa ra anpil. Plizyè ekip lopital la travay ansanm pou manman an ak bebe yo. Manman an remèsye ekip lopital la pou bon tretman an.",
      "Ou ansent nan Chili? Ou ka ale nan sant sante piblik yo. Ale nan kontwòl gwosès yo regilyèman. Si ou pa gen papye, mande èd nan sant sante a oswa nan minisipalite a."
    ],
    sourceName: "Hospital de Chillán / La Discusión",
    sourceUrl:
      "https://www.pulsoangelino.cl/noticia/nacen-trillizos-de-padres-haitianos-en-el-hospital-de-chillan"
  },

  {
    slug: "brezil-12-mil-viza-reyinifikasyon-fanmi-2026",
    country: "Brezil",
    publishedAt: "2026-12-18",
    title: "Brezil bay plis pase 12 mil viza. Fanmi ayisyen ka reyini.",
    summary:
      "Ministè Jistis Brezil pale sou travay, papye ak viza pou fanmi reyini. Men sa li di pou ane a.",
    image: "/images/editorial/news-brazil-community.webp",
    imageAlt: "Yon fanmi ayisyen reyini nan yon katye São Paulo",
    paragraphs: [
      "18 desanm 2026, se Jounen Entènasyonal Migran an. Ministè Jistis Brezil pale sou travay li fè nan ane a. Li di li bay plis pase 12 mil 500 viza. Viza sa yo se pou fanmi ayisyen reyini. Yo te renouvle règ ki pèmèt demach sa a.",
      "Ministè a pale sou travay tou. Li di gen 28 mil nouvo plas travay pou migran ki gen dwa travay. Li di tou prèske 7 mil moun jwenn natiralizasyon. Ayisyen pami moun ki natiralize plis an 2026.",
      "Fanmi ou vle reyini Brezil? Kòmanse sou paj ofisyèl la. Swiv etap yo youn apre lòt. Pa peye yon moun ki pwomèt ou viza pi vit. Se otorite yo ki deside."
    ],
    points: [
      "Plis pase 12 mil 500 viza reyinyon fanmi pou Ayisyen an 2026.",
      "Demach la kòmanse ak moun ki deja ap viv legalman Brezil.",
      "Gade etap yo sou paj ofisyèl la. Fè sa anvan ou peye anyen."
    ],
    sourceName: "Ministério da Justiça (gov.br)",
    sourceUrl:
      "https://www.gov.br/mj/pt-br/assuntos/noticias/dia-internacional-do-migrante-brasil-avanca-na-integracao-de-migrantes-com-acesso-ao-trabalho-a-documentacao-e-a-direitos"
  },
  {
    slug: "sao-paulo-sant-gratis-dokiman-travay-migran",
    country: "Brezil",
    publishedAt: "2026-12-17",
    title: "São Paulo: yon sant gratis ede ou ak papye ak travay",
    summary:
      "Sant CIC do Imigrante resevwa Ayisyen tou. Li ede ak RNM, travay ak kou pòtigè. Ou pa peye.",
    image: "/images/editorial/news-brazil-contributions.webp",
    imageAlt: "Moun ayisyen ak brezilyen k ap bati yon pwojè kominotè ansanm",
    paragraphs: [
      "Sant CIC do Imigrante la nan sant São Paulo. An 2026, li ede moun plis pase 54 mil fwa. Moun yo soti nan 63 peyi. Ayisyen pami moun li resevwa plis.",
      "La, ou ka fè Registro Nacional Migratório (RNM) ou. Ou ka renouvle l tou. Yo ka ede ou chèche travay. Yo ka ede ou prepare CV ou. Ou ka swiv kou pòtigè. Tout sèvis yo gratis.",
      "Ou ap viv São Paulo? Ou bezwen regle papye ou oswa chèche travay? Sant sa a se yon bon kote pou kòmanse. Pote papye ou genyen yo. Mande èd la anvan ou peye yon moun deyò."
    ],
    points: [
      "Sèvis yo gratis nan CIC do Imigrante, São Paulo.",
      "Yo ede ou ak RNM, travay, CV ak kou pòtigè.",
      "Ayisyen pami moun yo resevwa plis la."
    ],
    sourceName: "Agência SP",
    sourceUrl: "https://www.agenciasp.sp.gov.br/justica-e-cidadania/migrantes-documentos/"
  },
  {
    slug: "chili-kou-travay-komite-ayisyen-fodep",
    country: "Chili",
    publishedAt: "2026-11-24",
    title: "Chili: Ayisyen fini kou. Yo ka jwenn travay pi fasil.",
    summary:
      "Kominote ayisyèn nan fini kou bank, kwafè ak koud. Yo resevwa èd legal pou papye yo tou.",
    image: "/images/editorial/news-chile-work-health.webp",
    imageAlt: "Pwofesyonèl ayisyen k ap resevwa konsèy sou travay nan Santiago",
    paragraphs: [
      "Yon pwojè ap fòme Ayisyen nan Chili. Rapò 24 novanm 2026 la di patisipan yo fini kou sèvis bank ak dekorasyon. Yo fini pati teyori kou kwafè a. Nan kou koud la, yo deja koupe twal yo.",
      "Pwojè a fè yon premye jounen konsèy legal tou. Yo ede patisipan yo konprann pwoblèm papye yo. Yo deside kiyès ki bezwen èd an pèsòn. Yo deside kiyès ki ka jwenn èd sou entènèt.",
      "Yon bon fòmasyon ede ou jwenn travay. Bon konsèy legal ede ou tou. Ou nan yon pwogram konsa? Kenbe sètifika ou yo. Verifye si papye ou ba ou dwa travay."
    ],
    sourceName: "FODEP",
    sourceUrl: "https://fodep.cl/fdp/2026/11/24/seguimiento-de-proyectos-fodep-13/"
  },
  {
    slug: "brezil-festival-ayiti-sao-paulo-2026",
    country: "Brezil",
    publishedAt: "2026-11-30",
    title: "Festival Ayiti nan São Paulo rasanble kominote a",
    summary: "Te gen debat, mizik ak pwodwi ayisyen. Kominote a lanse yon rezo pou ede Ayiti.",
    image: "/images/editorial/news-brazil-community.webp",
    imageAlt: "Yon fanmi ayisyen reyini nan yon katye São Paulo",
    paragraphs: [
      "Festival «O Haiti É Aqui» te fèt 5 desanm 2026. Li te fèt nan FESPSP, São Paulo. Te gen debat, liv, mizik ak pwodwi ayisyen. Kominote ayisyèn nan Brezil lanse yon rezo solidarite ak Ayiti.",
      "Gwoup ayisyen tankou MAPA ak USIH ede òganize festival la. Gwoup brezilyen ede tou. Yon pwofesè di plis pase 200 mil Ayisyen ap viv Brezil. Pifò ap viv nan Sidès ak nan Sid peyi a.",
      "Aktivite konsa ede nouvo moun. Ou ka jwenn kontak ak enfòmasyon. Ou ka jwenn sipò tou. Men pou papye, toujou verifye sou paj ofisyèl yo."
    ],
    sourceName: "FESPSP",
    sourceUrl:
      "https://fespsp.org.br/festival-promove-debates-cultura-e-solidariedade-ao-haiti-no-campus-da-fespsp/"
  },
  {
    slug: "brezil-tribinal-fanmi-ayisyen-antre-san-viza",
    country: "Brezil",
    publishedAt: "2026-11-26",
    title: "Tribinal di: madanm ak pitit yon Ayisyen ka antre Brezil san viza anvan",
    summary:
      "Jij yo panse ak pwoteksyon fanmi an. Yo panse tou li difisil pou jwenn viza nan konsila Brezil ann Ayiti.",
    image: "/images/editorial/news-brazil-humanitarian.webp",
    imageAlt: "Moun ayisyen k ap resevwa oryantasyon nan yon sant akèy Brezil",
    paragraphs: [
      "Tribinal TRF-6 konfime yon desizyon. Madanm yon Ayisyen ka antre Brezil san viza anvan. Pitit minè li a ka antre tou. Nonm lan ap viv legalman Brezil depi 2014. Li gen papye valab. Li gen travay tou.",
      "Tribinal la panse ak diyite moun. Li panse ak pwoteksyon fanmi an ak timoun nan. Li wè li difisil vre pou jwenn viza ann Ayiti. Men otorite migrasyon yo toujou kontwole antre a. Apre, fanmi an dwe regle papye yo.",
      "Desizyon sa a se pou yon sèl fanmi. Se pa yon règ pou tout fanmi. Sitiyasyon ou sanble ak sa? Chèche yon avoka serye. Prepare prèv lyen fanmi an. Prepare prèv lavi ou nan Brezil tou."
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
    summary:
      "Nonm lan te gen rezidans definitif. Men yo te arete l pou zam. Sa mennen yon lòd ekspilsyon.",
    image: "/images/editorial/news-chile-documents.webp",
    imageAlt: "Yon fanm ayisyèn k ap resevwa konsèy sou rezidans nan Santiago",
    paragraphs: [
      "Kou Apèl Valparaíso rejte demann yon Ayisyen 14 desanm 2026. Li te mande pwoteksyon kont lòd ekspilsyon an. Se Soussekretè Enteryè a ki te bay lòd la. Tribinal la di yon lòt tribinal te deja gade ka a 11 desanm. Pa t gen nouvo eleman.",
      "Nonm lan di li gen madanm ak yon pitit chilyen. Li di li te gen rezidans definitif tou. Otorite yo di rezon an se arestasyon li. Yo te arete l 18 oktòb 2026 nan Melipilla. Yo di li te pote yon zam koupe oswa pwenti.",
      "Rezidans definitif pa pwoteje ou kont tout pwoblèm legal. Ou resevwa yon lòd ekspilsyon? Chèche yon avoka touswit. Respekte dat tribinal yo ba ou."
    ],
    sourceName: "Veredictum",
    sourceUrl: "https://veredictum.cl/?p=92815"
  },
  {
    slug: "chili-rapo-kontwole-timoun-ayisyen-reyinifikasyon",
    country: "Chili",
    publishedAt: "2026-06-24",
    title: "Timoun ayisyen nan Chili: rapò final la montre gwo dezòd",
    summary:
      "Kontwolè Jeneral la jwenn sètifika ki ekspire. Li jwenn papye ki manke tou. Li mande ankèt.",
    image: "/images/editorial/news-chile-temporary-residence.webp",
    imageAlt: "Yon fanm ayisyèn k ap prepare dokiman rezidans tanporè anvan vwayaj",
    paragraphs: [
      "Kontwolè Jeneral Chili pibliye rapò final li 24 jen 2026. Rapò a pale sou pwogram ki te fè timoun ayisyen antre Chili. Yon jou anvan, PDI jwenn 64 timoun. Yo pa t ka jwenn tras timoun sa yo anvan.",
      "Rapò a jwenn pèmi ak sètifika ki ekspire. Gen sètifika ki pa t legalize. Gen papye enpòtan ki te manke. Te gen pwoblèm ak kontwòl vòl charter yo tou. Kontwolè a mande ankèt nan Sèvis Nasyonal Migrasyon, PDI ak Soussekretarya Timoun nan. Li mande yo suiv timoun yo byen.",
      "Fanmi ou vle reyini? Prepare papye timoun yo byen. Sètifika yo dwe valab. Fè legalizasyon yo mande yo. Fè demach la sèlman nan kote ofisyèl yo."
    ],
    points: [
      "Yo jwenn 64 timoun anvan rapò a soti.",
      "Gen ankèt ki louvri nan twa enstitisyon.",
      "Papye timoun yo dwe valab epi konplè depi nan kòmansman."
    ],
    sourceName: "Diario y Radio Universidad Chile",
    sourceUrl:
      "https://radio.uchile.cl/2026/06/24/ninos-haitianos-contraloria-publica-su-informe-final-y-acusa-desorden-en-instituciones-a-cargo-del-programa-de-reunificacion-familiar/"
  },
  {
    slug: "brezil-plan-nasyonal-migrasyon-2026",
    country: "Brezil",
    publishedAt: "2026-07-03",
    title: "Brezil fini premye plan nasyonal li pou migrasyon",
    summary: "Plan an bay direksyon pou migrasyon, refij ak apatrid nan peyi a.",
    image: "/images/editorial/news-brazil-policy.webp",
    imageAlt: "Moun migran k ap resevwa eksplikasyon sou dokiman nan yon biwo Brezil",
    paragraphs: [
      "Ministè Jistis ak Sekirite Piblik Brezil anonse yon nouvèl an jiyè 2026. Li fini premye Plan Nasyonal Migrasyon, Refij ak Apatrid la. Plan an soti nan konferans ak atelye. Li soti nan yon konsiltasyon piblik tou.",
      "Ou ap prepare lavi ou Brezil? Nouvèl sa a enpòtan pou ou. Plan an di kijan sèvis piblik yo dwe travay ansanm. Men plan an pa bay viza otomatik. Li pa ranplase règ yon demach presi.",
      "Ou gen yon demach k ap fèt? Kontinye suiv biwo ki responsab dosye ou a. Pou viza, se konsila a. Pou kèk otorizasyon, se Ministério da Justiça. Pou enskripsyon ak papye anndan Brezil, se Polícia Federal."
    ],
    points: [
      "Plan an pale sou migrasyon, refij ak apatrid.",
      "Li pa garanti rezilta pou dosye ou.",
      "Ou dwe suiv demach ki bon pou sitiyasyon ou."
    ],
    sourceUrl:
      "https://www.gov.br/mj/pt-br/assuntos/noticias-1/i-planamigra-reune-diretrizes-acoes-e-indicadores-da-politica-migratoria"
  },
  {
    slug: "brezil-kontribisyon-migran-ak-refijye",
    country: "Brezil",
    publishedAt: "2026-07-17",
    title: "Yon nouvo piblikasyon montre valè moun migran nan Brezil",
    summary: "Ministè Jistis la pale sou papye, akèy ak lavi nan kominote a.",
    image: "/images/editorial/news-brazil-contributions.webp",
    imageAlt: "Moun ayisyen ak brezilyen k ap bati yon pwojè kominotè ansanm",
    paragraphs: [
      "Ministè Jistis ak Sekirite Piblik la pibliye yon tèks 17 jiyè 2026. Li raple travay Depatman Migrasyon an. Travay sa a se regle papye, resevwa moun, refij ak ede moun viv nan kominote a.",
      "Mesaj la klè. Migrasyon se pa sèlman kontwòl fwontyè. Papye enpòtan. Dwa enpòtan. Travay enpòtan. Lavi nan kominote a enpòtan tou. Tout fè pati menm chemen an.",
      "Pa melanje refij ak rezidans. Se pa tout Ayisyen ki ranpli kondisyon refij yo. Brezil gen lòt kalite rezidans. Youn ladan yo ka bon pou sitiyasyon ou."
    ],
    sourceUrl:
      "https://www.gov.br/mj/pt-br/assuntos/noticias-1/populacao-migrante-e-refugiada-contribui-para-as-sociedades-que-a-acolhem-apontam-estudos"
  },
  {
    slug: "brezil-rezidans-sa-pou-verifye",
    country: "Brezil",
    publishedAt: "2026-07-23",
    title: "Paj Brezil la mete enfòmasyon sou rezidans ajou",
    summary: "Paj la esplike kalite rezidans yo. Li di ki biwo ki resevwa demann lan tou.",
    image: "/images/editorial/news-brazil-residency-online.webp",
    imageAlt: "Yon pwofesyonèl ayisyen k ap prepare demann rezidans sou entènèt",
    paragraphs: [
      "Paj Ministè Jistis la montre kalite otorizasyon rezidans yo. Li di si demann lan pase nan MigranteWeb. Li di si li pase nan Polícia Federal tou. Yo mete paj la ajou an jiyè 2026.",
      "Pa kòmanse ak yon lis papye ou wè sou rezo sosyal. Premye, chwazi kalite rezidans ki bon pou ou. Èske se pou fanmi? Èske se pou travay? Èske se pou etid? Èske se pou rezon imanitè? Oswa yon lòt kalite lalwa pèmèt?",
      "Ou fin chwazi kalite a? Gade lis papye aktyèl la. Gade frè ou dwe peye yo. Gade ki kote pou depoze demann lan. Yon papye ki manke ka fè ou tann plis. Yon move kalite ka fè ou tann plis tou."
    ],
    sourceUrl:
      "https://www.gov.br/mj/pt-br/assuntos/seus-direitos/migracoes/autorizacao-de-residencia"
  },
  {
    slug: "brezil-akey-imanite-nouvo-kad",
    country: "Brezil",
    publishedAt: "2025-12-31",
    title: "Brezil pibliye nouvo règ pou akèy imanitè",
    summary: "Nouvo règ la ranplase ansyen règ la. Ansyen règ la te pale espesyalman sou Ayiti.",
    image: "/images/editorial/news-brazil-humanitarian.webp",
    imageAlt: "Moun ayisyen k ap resevwa oryantasyon nan yon sant akèy Brezil",
    paragraphs: [
      "Nan fen 2025, Brezil pibliye Portaria Interministerial MJSP/MRE nimewo 60. Li pale sou akèy imanitè. Li tèks aktyèl la anvan ou fè plan ou. Pa baze plan ou sou ansyen règ yo.",
      "Gen yon règ imanitè pa vle di yo apwouve tout demann. Otorite a verifye nasyonalite ou. Li verifye sitiyasyon ou. Li verifye papye ou ak kondisyon demach la.",
      "Ou deyò Brezil? Verifye ki konsila ki responsab kote ou rete a. Ou deja anndan Brezil? Verifye si se Polícia Federal ki responsab. Oswa verifye si se yon lòt biwo."
    ],
    sourceUrl:
      "https://www.gov.br/mj/pt-br/assuntos/seus-direitos/migracoes/portal-de-imigracao-laboral/normas-migratorias-1/portarias/portarias-interministeriais/portaria-interministerial-mjsp-mre-no-60-de-30-de-dezembro-de-2025.pdf/view"
  },
  {
    slug: "brezil-reyinifikasyon-fanmi-ayisyen",
    country: "Brezil",
    publishedAt: "2026-08-03",
    title: "Reyinyon fanmi Brezil: ki kote pou w suiv demach la",
    summary:
      "Yon paj espesyal rasanble etap yo ak kontak yo. Li konsène kèk fanmi ayisyen ak apatrid.",
    image: "/images/editorial/news-brazil-community.webp",
    imageAlt: "Yon fanmi ayisyen reyini nan yon katye São Paulo",
    paragraphs: [
      "Ministè Jistis Brezil gen yon paj espesyal. Paj la pale sou otorizasyon rezidans ak viza reyinyon fanmi. Li konsène kèk Ayisyen oswa apatrid. Moun sa yo gen fanmi nan Brezil.",
      "Demach la kòmanse ak moun ki deja Brezil la. Moun sa a dwe nan yon kategori yo aksepte. Apre biwo a fin analize dosye a, konsila a ka kontakte fanmi ann Ayiti. Konsila a ap pale sou etap viza a.",
      "Yo resevwa demann ou pa vle di yo apwouve l. Kenbe nimewo dosye ou. Sèvi ak kontak ofisyèl la sèlman. Pa voye papye bay yon moun ou pa konnen."
    ],
    sourceUrl:
      "https://www.gov.br/mj/pt-br/assuntos/seus-direitos/refugio/servicos/visto-para-reuniao-familiar"
  },
  {
    slug: "chili-rezidans-definitif-2026",
    country: "Chili",
    publishedAt: "2026-01-07",
    title: "Chili mete enfòmasyon rezidans definitif ajou pou 2026",
    summary:
      "Paj sèvis la esplike kondisyon yo ak papye yo. Li esplike kijan pou depoze demann lan tou.",
    image: "/images/editorial/news-chile-documents.webp",
    imageAlt: "Yon fanm ayisyèn k ap resevwa konsèy sou rezidans nan Santiago",
    paragraphs: [
      "ChileAtiende mete paj rezidans definitif la ajou nan kòmansman 2026. Paj la ede ou konprann kiyès ki ka mande. Li di ki papye ou ka bezwen. Li di kijan demach la fèt sou entènèt.",
      "Rezidans definitif se pa premye etap pou tout moun. An jeneral, ou dwe gen yon estati tanporè anvan. Estati sa a dwe pèmèt ou aplike. Ou dwe respekte kondisyon kategori ou a tou.",
      "Anvan ou voye demann lan, verifye papye etranje ou yo. Gade si yo toujou valab. Gade si ou bezwen apostiy oswa legalizasyon. Gade si ou bezwen tradiksyon tou. Kenbe kopi resi yo. Kenbe mesaj sistèm ofisyèl la voye ba ou yo."
    ],
    sourceUrl: "https://www.chileatiende.gob.cl/fichas/104688-solicitud-de-residencia-definitiva"
  },
  {
    slug: "chili-rezidans-tanpore-deyo-peyi",
    country: "Chili",
    publishedAt: "2026-05-15",
    title: "Rezidans tanporè Chili: èske ou dwe kòmanse deyò peyi a?",
    summary: "Plizyè kategori mande pou ou aplike sou entènèt. Ou dwe aletranje lè ou aplike.",
    image: "/images/editorial/news-chile-temporary-residence.webp",
    imageAlt: "Yon fanm ayisyèn k ap prepare dokiman rezidans tanporè anvan vwayaj",
    paragraphs: [
      "Sèvis Nasyonal Migrasyon Chili se pi bon kote pou enfòmasyon. Paj kategori a di kiyès ki ka aplike. Li di si ou dwe kòmanse demach la deyò Chili tou.",
      "Pa antre kòm vizitè ak lide pou chanje estati ou apre. Sa pa otomatik. Ou ka aplike anndan peyi a sèlman nan kèk sitiyasyon. Se lalwa ki di ki sitiyasyon.",
      "Prepare paspò ou anvan ou kòmanse. Prepare prèv rezon vwayaj la. Prepare papye sivil yo tou. Yon demann sou entènèt pa ranplase antre legal. Li pa ranplase papye anplis yo ka mande ou tou."
    ],
    sourceUrl: "https://serviciomigraciones.cl/residencia-temporal/"
  },
  {
    slug: "chili-kat-idantite-pou-etranje",
    country: "Chili",
    publishedAt: "2026-08-18",
    title: "Kat idantite Chili: kat la vini apre pèmisyon an",
    summary: "Cédula de identidad la sèvi pou idantifye ou. Men li pa bay estati migratwa.",
    image: "/images/editorial/news-chile-identity-card.webp",
    imageAlt: "Yon pwofesyonèl ayisyen nan yon sèvis kat idantite nan Santiago",
    paragraphs: [
      "Nan Chili, Registro Civil bay cédula de identidad la. Li bay li bay etranje ki gen bon pèmisyon an. Kat la ede ou nan anpil demach chak jou. Men se pa kat la ki bay rezidans.",
      "Anvan ou deplase, verifye pèmisyon ou. Gade si li deja an vigè. Gade ki papye Registro Civil mande. Non ou dwe menm sou tout papye yo. Dat nesans ou dwe menm tou.",
      "Gen yon erè nan idantite ou? Mande biwo responsab la korije l. Pa voye foto papye ou bay yon moun nan chat prive."
    ],
    sourceUrl:
      "https://www.chileatiende.gob.cl/fichas/3337-cedula-de-identidad-para-personas-extranjeras"
  },
  {
    slug: "chili-travay-ak-kontra",
    country: "Chili",
    publishedAt: "2026-08-25",
    title: "Travay Chili: kontra a dwe mache ak papye ou",
    summary:
      "Yon òf travay pa ranplase pèmisyon travay la. Ou bezwen pèmisyon pou travay legalman.",
    image: "/images/editorial/news-chile-work-health.webp",
    imageAlt: "Pwofesyonèl ayisyen k ap resevwa konsèy sou travay nan Santiago",
    paragraphs: [
      "Ou vle travay fòmèlman nan Chili? Ou bezwen yon estati oswa yon otorizasyon. Li dwe pèmèt ou travay. Yon kontra ka fè pati dosye ou. Men kontra a pa retire lòt kondisyon migrasyon yo.",
      "Li kontra a anvan ou siyen. Non patwon an dwe klè. Travay la dwe klè. Salè a dwe klè. Lè travay yo ak kote travay la dwe klè tou. Pa bay lajan pou yon pwomès travay ou pa ka verifye.",
      "Dirección del Trabajo bay enfòmasyon sou dwa travay. Li bay enfòmasyon sou obligasyon tou. Pou kesyon sou estati migratwa, ale nan Sèvis Nasyonal Migrasyon an."
    ],
    sourceUrl: "https://www.dt.gob.cl/portal/1626/w3-channel.html"
  },
  {
    slug: "chili-sante-piblik-pou-migran",
    country: "Chili",
    publishedAt: "2026-08-25",
    title: "Sante piblik Chili: sa depann de enskripsyon ou",
    summary: "FONASA ak rezo sante a gen chemen diferan. Sa depann de estati ou ak sitiyasyon ou.",
    image: "/images/editorial/news-chile-public-health.webp",
    imageAlt: "Yon fanm ayisyèn k ap resevwa oryantasyon nan yon sant sante Santiago",
    paragraphs: [
      "Sistèm sante piblik Chili a gen règ enskripsyon. Li gen nivo pwoteksyon diferan tou. Verifye ki papye ou genyen. Verifye ki sant sante ki bon pou adrès ou.",
      "Gen yon ijans? Chèche èd touswit. Pa tann yon demach fini. Pou swen regilye, mande sant sante bò lakay ou. Mande ki etap ou dwe fè. Kenbe prèv demann ou yo.",
      "Pa pataje dyagnostik ou nan gwoup piblik. Pa pataje foto rezilta ou. Pa pataje nimewo idantite ou. Sèvi ak chanèl sante yo. Oswa sèvi ak yon sipò prive ki bon."
    ],
    sourceUrl: "https://www.fonasa.cl/sites/fonasa/beneficiarios"
  }
] as const;

export function getNewsArticle(slug: string): NewsArticle | undefined {
  // Old links may arrive percent-encoded and/or with accented slugs
  // (e.g. "sipr%C3%A8m"); fold accents so they still resolve.
  let decoded = slug;
  try {
    decoded = decodeURIComponent(slug);
  } catch {
    decoded = slug;
  }
  const folded = decoded
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
  return NEWS_ARTICLES.find((article) => article.slug === folded);
}
