import {
  getConsularHelp,
  RESIDENCE_COUNTRIES,
  type AgencyDestination,
  type ResidenceCountryCode
} from "@/content/agency";

export type TravelGuideStep = {
  title: string;
  body: string;
  note?: string;
};

export type TravelGuide = {
  destination: AgencyDestination;
  residence: ResidenceCountryCode;
  residenceLabel: string;
  title: string;
  introduction: string;
  /** La situación real hoy, sin promesas. */
  situation: string;
  /** Aviso anti-estafa concreto. */
  warning: string;
  steps: readonly TravelGuideStep[];
  checklist: readonly string[];
  consularTitle: string;
  consularBody: string;
  consularUrl: string;
  processUrl: string;
  processLabel: string;
  sources: readonly { label: string; url: string }[];
  limited: boolean;
};

function residenceLabel(residence: ResidenceCountryCode): string {
  return RESIDENCE_COUNTRIES.find(({ code }) => code === residence)?.label ?? "peyi kote ou ye a";
}

/* ------------------------------------------------------------------ */
/* Brezil: sa ki vre jodi a (verifye 25 desanm 2026, sous ofisyèl)   */
/* ------------------------------------------------------------------ */

const BRAZIL_SITUATION =
  "Koute byen. Sa chanje. Ansyen viza imanitè VITEM III pou Ayisyen an pa louvri ankò pou demann endividyèl. VITEM se viza tanporè Brezil la. Depi 1ye janvye 2026, se Portaria 60/2025 ki pale. Viza imanitè a depann de yon òganizasyon. Òganizasyon an dwe gen akò ak gouvènman an pou resevwa moun. ACNUR Brezil di klè: kounye a pa gen òganizasyon otorize pou Ayisyen. ACNUR se ajans Nasyonzini pou refijye yo. Sa vle di: pa gen «viza imanitè» pou w achte. Pa genyen pou w mande poukont ou nan konsila nonplis. Chemen ki rete yo se sa yo. Reyinyon fanmi VITEM XI, si ou gen fanmi ki rete legalman Brezil. VIVIS, pou yon vizit reyèl ak tanporè. VIVIS se viza vizit la. Li pa pèmèt travay. Li pa pèmèt rete viv. Etid oswa travay, ak yon akseptasyon oswa kontra reyèl davans. Refij la mande sèlman lè ou deja anndan Brezil. Se CONARE ki deside. CONARE se komite ki deside refij yo. Pèsonn pa ka pwomèt ou yon viza.";

const BRAZIL_WARNING =
  "Atansyon fwod. Si yon moun vann ou «viza imanitè garanti», se fwod. Si li vann ou yon «plas», se fwod. Si li vann ou yon «lis patwosinaj», se fwod. Si li vann ou yon randevou, se fwod. Si li mande w peye sou yon kont pèsonèl oswa WhatsApp, se fwod. Anbasad Brezil nan Pòtoprens di li pa gen okenn lyen ak ajans ni «fasilite». eVisa Brezil la se sèlman pou sitwayen Etazini, Kanada ak Ostrali. Si yo vann ou eVisa ak paspò ayisyen, se fwod tou. Peye sèlman frè ofisyèl yo, ak resi. Pa achte tikè definitif anvan viza a soti.";

const BRAZIL_SOURCES = [
  {
    label: "ACNUR Brezil: antre Ayisyen (VITEM III, VITEM XI)",
    url: "https://help.unhcr.org/brazil/en/informativos-para/haitian-population/entry-haitian"
  },
  {
    label: "OIM Ayiti / CAVB: èd administratif VITEM XI",
    url: "https://haiti.iom.int/bvac"
  },
  {
    label: "Fòm viza Brezil la (formulario-mre.serpro.gov.br)",
    url: "https://formulario-mre.serpro.gov.br/"
  },
  {
    label: "Refij nan Brezil (gov.br, gratis, anndan peyi a sèlman)",
    url: "https://www.gov.br/pt-br/servicos/solicitar-refugio?hl=es-US"
  }
] as const;

const brazilFamilyStep: TravelGuideStep = {
  title: "Si ou gen fanmi legal Brezil: VITEM XI (reyinyon fanmi)",
  body: "VITEM XI se viza reyinyon fanmi an. Sa se pou mari oswa madanm, oswa patnè. Sa se pou papa oswa manman. Sa se pou pitit, granparan, pitit pitit. Sa se pou frè oswa sè ki depann de moun nan tou. Moun ki rele ou a dwe Brezilyen oswa gen rezidans legal Brezil. Moun ki te antre pa reyinyon fanmi pa ka rele ou. Moun ki gen sèlman pwotokòl refij pa ka rele ou nonplis. Pwotokòl refij la se papye pwovizwa moun k ap mande refij la. Prepare paspò ou. Prepare fòm sou entènèt la ak resi RER siyen an. RER se resi fòm viza a. Prepare foto. Prepare batistè oswa ak maryaj ki pwouve lyen an. Dokiman ayisyen dwe legalize nan Anbasad la. Prepare dosye penal ou. Prepare dokiman fanmi an Brezil, RG oswa CRNM li. RG se kat idantite Brezilyen an. CRNM se kat rezidan an. Prepare deklarasyon rezidans lan. Frè referans lan se 100 real-ò. Konfime montan egzak la nan konsila a anvan ou peye.",
  note: "Gen yon VITEM XI elektwonik espesyal. Li gratis. Li sèlman pou fanmi ki te deja mande otorizasyon rezidans pa reyinyon fanmi anvan, nan ansyen pwosesis la. Epi ki poko jwenn viza a. Li valab jiska 31 desanm 2026. Si yo pa t janm mande l anvan, chemen sa a pa pou ou."
};

const brazilVisitStep: TravelGuideStep = {
  title: "Si se yon vizit reyèl: VIVIS (pa pou travay, pa pou rete)",
  body: "VIVIS se viza vizit la. Paspò ayisyen bezwen viza pou vizit. Ou dwe montre paspò valab ou. Ou dwe montre travay oswa etid ou kote ou rete a. Ou dwe montre lajan sou kont ou. Referans ofisyèl nan Pòtoprens: 100 dola ameriken pou chak jou sejou. Ou dwe montre rezèvasyon ale-retou a. Ou dwe montre lojman an oswa lèt envitasyon an. Ou dwe montre dosye penal ou. Frè a se 80 dola ameriken pou Ayisyen. Yo konsilte Brasília anvan yo bay VIVIS ak VITEM XI bay Ayisyen. Sa ka fè l pran plis tan.",
  note: "VIVIS pa yon viza travay. Li pa yon viza rezidans. Si rezon reyèl ou se rete viv oswa travay, pa sèvi ak vizit la kòm rakousi. Yo ka refize ou. Yo ka anile viza a. Sa ka gate lòt demach pita."
};

const brazilArrivalStep: TravelGuideStep = {
  title: "Lè viza a soti, epi lè ou rive Brezil",
  body: "Vwayaje nan dat viza a valab yo. Si se VITEM XI, ale nan Polícia Federal nan 90 jou maksimòm apre ou rive, pou dokiman ou. Kenbe kopi tout resi ak nimewo dosye yo. Pa achte tikè definitif anvan apwobasyon an."
};

function brazilGuide(residence: ResidenceCountryCode): TravelGuide {
  const origin = residenceLabel(residence);
  const consular = getConsularHelp("brazil", residence);
  const base = {
    destination: "brazil" as const,
    residence,
    residenceLabel: origin,
    situation: BRAZIL_SITUATION,
    warning: BRAZIL_WARNING,
    consularTitle: consular.title,
    consularBody: consular.body,
    consularUrl: consular.url,
    processUrl: "https://formulario-mre.serpro.gov.br/",
    processLabel: "Fòm viza Brezil la",
    sources: BRAZIL_SOURCES,
    limited: false
  };

  switch (residence) {
    case "haiti":
      return {
        ...base,
        title: "Ale Brezil pandan wap viv Ayiti",
        introduction:
          "Zanmi, ann pale klè depi Ayiti. Pa gen viza imanitè endividyèl pou w mande kounye a. Men sa ki egziste tout bon, etap pa etap, san w pa gaspiye lajan.",
        steps: [
          {
            title: "Premye kesyon an: èske fanmi ou te deja mande reyinyon fanmi anvan?",
            body: "Si fanmi ou Brezil te deja mande otorizasyon rezidans pa reyinyon fanmi nan ansyen pwosesis la, epi viza a poko soti, ou ka fè demann VITEM XI elektwonik espesyal la poukont ou. Li gratis. Ou fè l sou entènèt, pandan ou Ayiti. Etap 1: Voye kopi paj paspò ou. Etap 2: Voye foto resan ou. Etap 3: Pou minè, voye otorizasyon paran an. Validite a konfime ak kòd QR. Si yo pa t janm mande l, etap sa a pa aplike pou ou.",
            note: "Sant OIM oswa CAVB ann Ayiti ka ede prepare dosye VITEM XI. OIM se òganizasyon migrasyon an. Men se otorite konsilè brezilyen an ki deside. Pa peye moun pou «plas»."
          },
          brazilFamilyStep,
          {
            ...brazilVisitStep,
            body: `${brazilVisitStep.body} Nan Pòtoprens, men sa yo mande. Paspò valab 6 mwa oswa plis, ak 2 paj lib. Foto. Batistè ofisyèl. Prèv travay, negòs oswa etid ann Ayiti. Relve bankè 3 mwa. Rezèvasyon ale-retou. Pa achte definitif anvan viza a. Lojman oswa lèt envitasyon. Dosye jidisyè. Etap 1: Ranpli fòm elektwonik la. Etap 2: Voye dokiman sou e-Consular. e-Consular se sit konsila a sou entènèt. Etap 3: Tann imèl ofisyèl la. Etap 4: Pran randevou. Etap 5: Ale an pèsòn ak orijinal yo. Frè 80 dola a peye nan SOGEBANK, sou kont Anbasad la 130210552. Benefisyè a se AMBASSADE DU BRÉSIL. Li pa peye sou entènèt. Kenbe resi orijinal la. Si yo refize, yo pa remèt lajan an.`
          },
          {
            title: "Randevou nan Anbasad la: sèlman ak randevou",
            body: "Anbasad Brezil nan Pétion-Ville resevwa sèlman ak randevou. Pa ale san randevou. Pa peye moun devan pòt la. Ekri sèlman nan consular.principe@itamaraty.gov.br. Oswa rele +509 2256-9662 pou kesyon konsilè."
          },
          brazilArrivalStep
        ],
        checklist: [
          "Paspò ayisyen valab (6 mwa oswa plis pou VIVIS) ak foto resan",
          "Batistè ofisyèl; ak maryaj si se lyen fanmi an",
          "Dokiman fanmi an Brezil (RG/CRNM) si se VITEM XI",
          "Prèv travay/etid ak relve bankè 3 mwa si se VIVIS",
          "Dosye penal / jidisyè",
          "Resi frè ofisyèl la (SOGEBANK pou VIVIS nan Pòtoprens)"
        ]
      };
    case "dominican-republic":
      return {
        ...base,
        title: "Ale Brezil pandan wap viv Repiblik Dominikèn",
        introduction:
          "Depi Sendomeng, premye règ la se sa a: ou dwe legal nan Repiblik Dominikèn anvan. Apre sa, men etap reyèl yo pou Brezil.",
        steps: [
          {
            title: "Premye: rete legal nan Repiblik Dominikèn",
            body: "Anbasad Brezil nan Santo Domingo di klè. Viza vizit la bay sèlman moun ki pwouve estati migratwa yo nan Repiblik Dominikèn pèmèt yo retounen la apre vwayaj la. San dokiman dominiken valab, nòmalman yo pa trete dosye a. Oswa yo refize l. Regilarize ou la anvan. Oswa fè demach la depi Ayiti. Sonje: paspò dominiken antre Brezil san viza. Men paspò ayisyen bezwen viza, menm si w ap viv Sendomeng."
          },
          {
            ...brazilVisitStep,
            body: `${brazilVisitStep.body} Nan Santo Domingo, men etap yo. Etap 1: Ranpli fòm nan. Etap 2: Eskane tout bagay an PDF: foto, siyati sou fèy blan, paspò, sètifikasyon, prèv lajan. Prepare sètifikasyon travay ak RNC antrepriz la. RNC se nimewo rejis antrepriz dominiken an. Oswa sètifikasyon lekòl. Prepare relve bankè 3 dènye mwa yo. Prepare rezèvasyon ale-retou a. Prepare lojman an, oswa lèt moun k ap resevwa ou Brezil ak siyati rekonèt nan cartório. Cartório se biwo notè Brezil la. Paspò valab plis pase 6 mwa. Foto 2x2 fon blan. Dosye penal Procuraduría, apostiye pa Cancillería dominiken an. Procuraduría se pwokirè dominiken an. Cancillería se ministè afè etranjè a. Prepare dokiman dominiken ki pwouve ou ka retounen. Etap 3: Voye tout dokiman yo nan visa.sdomingos@itamaraty.gov.br. Se apre sa yo ba ou randevou. Frè pou Ayisyen: 80 dola ameriken.`
          },
          {
            ...brazilFamilyStep,
            body: `${brazilFamilyStep.body} Depi Sendomeng, se menm Anbasad la. Se menm imèl viza a: visa.sdomingos@itamaraty.gov.br. Ak ki fèt Sendomeng dwe apostiye. Ak ayisyen dwe legalize. Yo konsilte Brasília anvan pou Ayisyen.`
          },
          brazilArrivalStep
        ],
        checklist: [
          "Dokiman dominiken valab ki pwouve ou ka retounen Sendomeng",
          "Paspò ayisyen valab plis pase 6 mwa, foto 2x2 fon blan",
          "Sètifikasyon travay ak RNC oswa sètifikasyon lekòl",
          "Relve bankè 3 dènye mwa yo",
          "Dosye penal apostiye; dokiman fanmi si se VITEM XI",
          "Tout dokiman eskane an PDF pou visa.sdomingos@itamaraty.gov.br"
        ]
      };
    case "mexico":
      return {
        ...base,
        title: "Ale Brezil pandan wap viv Meksik",
        introduction:
          "Depi Meksik, konsila Brezil nan Vil Meksik la resevwa demann viza pou tout peyi a. Men kijan pou w fè l pwòp, san entèmedyè.",
        steps: [
          {
            title: "Premye: estati ou nan Meksik",
            body: "Konsila a resevwa moun ki rete nan jiridiksyon li. Jiridiksyon an se zòn li responsab la. Pote dokiman migratwa meksiken valab ou, kat rezidan oswa vizitè. Pote paspò ayisyen ou tou. Si ou pa gen estati, ekri yo anvan. Yo ka mande prèv rezidans legal ak posibilite retou."
          },
          {
            title: "Ekri konsila a anvan ou depanse",
            body: "Etap 1: Ekri nan consular.mexico@itamaraty.gov.br. Di nasyonalite ayisyen ou. Di estati ou nan Meksik. Di kalite viza w ap mande: VIVIS, VITEM XI, etid oswa travay. Mande lis dokiman ki ajou a ak montan egzak frè a. Etap 2: Ranpli fòm sou entènèt la. Siyen resi RER a. Etap 3: Voye dokiman sou e-Consular, ec-mexico.itamaraty.gov.br. Etap 4: Tann validasyon an anvan randevou a."
          },
          brazilFamilyStep,
          {
            ...brazilVisitStep,
            body: `${brazilVisitStep.body} Pote orijinal yo nan randevou a: paspò, foto, estati meksiken, dosye penal. Prèv lajan ak travay pou VIVIS. Lyen fanmi pou VITEM XI. Akseptasyon oswa kontra pou etid oswa travay. Dokiman meksiken apostiye. Dokiman ayisyen legalize.`
          },
          brazilArrivalStep
        ],
        checklist: [
          "Dokiman migratwa meksiken valab + paspò ayisyen",
          "Repons konsila a ak lis dokiman ki ajou a",
          "Fòm sou entènèt ak resi RER siyen, foto",
          "Dosye penal; prèv lajan/travay oswa dokiman fanmi",
          "Dokiman apostiye (Meksik) / legalize (Ayiti)"
        ]
      };
    case "usa":
      return {
        ...base,
        title: "Ale Brezil pandan wap viv Etazini",
        introduction:
          "Depi Etazini, atansyon ak yon gwo konfizyon. eVisa Brezil la pa pou paspò ayisyen. Men chemen nòmal la.",
        steps: [
          {
            title: "eVisa a pa pou ou ak paspò ayisyen",
            body: "eVisa Brezil la se sèlman pou sitwayen Etazini, Kanada ak Ostrali, ak paspò peyi sa yo. Si ou rete Etazini ak paspò ayisyen, ou fè viza konsilè nòmal. Se VIVIS oswa VITEM, nan konsila ki responsab eta ou. Si ou deja sitwayen ameriken ak paspò Etazini, eVisa a ka sèvi pou vizit. Pou rete viv oswa travay, se VITEM nan konsila."
          },
          {
            title: "Premye: estati ou Etazini ak bon konsila a",
            body: "Pote prèv estati ou: green card, viza valab, I-797, elatriye. Green card se kat rezidans Etazini an. Pote prèv ou rete nan jiridiksyon konsila a. Konsila yo mande anjeneral rezidans legal Etazini pou trete moun lòt nasyonalite. Konfime pa imèl anvan. Egzanp Miami, pou sid Florid: 3150 SW 38th Avenue, Suite 100, Miami, FL 33146. Telefòn: +1 (305) 285-6200. Imèl: visa.miami@itamaraty.gov.br. Si ou aplike nan move konsila, yo retounen dosye a."
          },
          brazilFamilyStep,
          brazilVisitStep,
          brazilArrivalStep
        ],
        checklist: [
          "Paspò ayisyen + prèv estati legal Etazini",
          "Konsila ki responsab eta ou (konfime nan anyè ofisyèl la)",
          "Fòm sou entènèt, e-Consular konsila sa a, foto",
          "Dosye penal; prèv lajan/travay oswa dokiman fanmi",
          "Frè ofisyèl konsila a endike a, ak resi"
        ]
      };
    case "chile":
      return {
        ...base,
        title: "Ale Brezil pandan wap viv Chili",
        introduction:
          "Depi Chili, se Konsila Jeneral Brezil nan Santiago ki trete viza yo. Men etap yo, nan lòd.",
        steps: [
          {
            title: "Premye: estati ou nan Chili",
            body: "Pote kat rezidans chilyen valab ou. Oswa prèv demach ou an kou. Konsila a ka mande prèv ou rete legalman Chili. Si ou pa gen estati, mande anvan pa imèl: visa.santiago@itamaraty.gov.br."
          },
          {
            title: "Demann sou e-Consular Santiago",
            body: "Etap 1: Rasanble paspò ayisyen ou, rezidans chilyen ou, foto, fòm RER. Rasanble dosye penal ou, Chili oswa Ayiti, selon sa yo mande. Rasanble prèv lajan ak travay pou VIVIS. Oswa lyen fanmi ak CRNM oswa RG fanmi an pou VITEM XI. Oswa akseptasyon oswa kontra pou etid oswa travay. Etap 2: Fè demann lan sou e-Consular Santiago. Etap 3: Tann validasyon an. Konsila a pale de revizyon nan 2 jou ouvrab sou paj VITEM li yo. Etap 4: Randevou an pèsòn ak orijinal yo. Frè a peye jan e-Consular endike l."
          },
          brazilFamilyStep,
          brazilVisitStep,
          brazilArrivalStep
        ],
        checklist: [
          "Rezidans chilyen valab oswa prèv demach an kou",
          "Paspò ayisyen, foto, fòm RER",
          "Dosye penal selon sa konsila a mande",
          "Prèv lajan/travay oswa dokiman fanmi Brezil",
          "Validasyon e-Consular anvan randevou a"
        ]
      };
    case "brazil":
      return {
        ...base,
        title: "Ou deja ap viv nan Brezil",
        introduction:
          "Si ou deja Brezil, kesyon an se estati ou anndan peyi a. Men sa ki egziste tout bon kounye a.",
        steps: [
          {
            title: "Si ou te deja Brezil anvan 31 desanm 2025: tranzisyon an",
            body: "Portaria 60/2025 pèmèt moun peyi ansyen règ yo mande rezidans pa akèy imanitè. Ayiti ladan l. Kondisyon an: ou te deja Brezil anvan 31 desanm 2025. Ou mande l dirèkteman nan Polícia Federal. Rezidans la pou 2 an. Kèlkeswa sitiyasyon migratwa ou te genyen. Sa pa sèvi pou moun ki deyò Brezil. Ale ak paspò oswa dokiman ayisyen ou, menm si l ekspire. Ale ak batistè oswa maryaj. Ale ak deklarasyon ou pa gen dosye penal. Ale ak foto 3x4 si byometri a pa mache."
          },
          {
            title: "Refij: sèlman anndan Brezil, pou pwoteksyon reyèl",
            body: "Refij se pa yon viza. Se pa yon rakousi. Se pwoteksyon pou moun ki gen krentif fonde pèsekisyon. Se CONARE ki deside. Li gratis. Etap 1: Enskri sou Sisconare ak yon imèl valab. Sisconare se sit demann refij la. Etap 2: Fini demann lan. Kenbe nimewo kontwòl la. Etap 3: Pran randevou nan Polícia Federal. Etap 4: Ale an pèsòn pou Pwotokòl Refij la. Li valab 1 an. Li renouvlab gratis. Etap 5: Tcheke Sisconare omwen 1 fwa pa mwa. Mande refij san rezon pwoteksyon, sèlman pou rete, fini ak refi. Li ka gate lòt chemen tou."
          },
          {
            title: "Dokiman chak jou: CPF, CRNM, travay",
            body: "CPF la gratis. Nan biwo konvansyone, 7 real. CPF se nimewo pèsonèl ou nan Brezil. Li sèvi pou bank, Pix, travay ak MEI. MEI se ti biznis yon sèl moun. CPF pa bay rezidans. CRNM se kat rezidan an. Carteira de Trabalho Digital la gratis, ak CPF ak kont gov.br. Gade paj enfòmasyon Brezil la pou dokiman, travay, kay, sante ak biznis, etap pa etap."
          }
        ],
        checklist: [
          "Paspò oswa dokiman ayisyen ou, menm si l ekspire",
          "Batistè oswa ak maryaj",
          "Pwotokòl / CRNM / CPF si ou deja genyen yo",
          "Nimewo kontwòl Sisconare si se refij",
          "Kopi foto tout dokiman yo nan telefòn ou"
        ]
      };
    default:
      return {
        ...base,
        title: "Ale Brezil pandan wap viv nan yon lòt peyi",
        introduction:
          "Depi yon lòt peyi, règ jeneral la senp. Se konsila Brezil kote ou rete legalman an. Se menm meni viza a. Men kijan pou w pa twonpe ou.",
        steps: [
          {
            title: "Premye: rete legal kote ou ye a",
            body: "Chèche konsila Brezil ki responsab kote ou rete legalman nan anyè ofisyèl la. Konsila yo mande anjeneral rezidans oswa estati nan peyi sa a. Yo mande posibilite pou w retounen la tou. Si ou iregilye oswa an tranzit, yo pwobableman voye ou nan konsila peyi rezidans ou oswa Ayiti."
          },
          brazilFamilyStep,
          brazilVisitStep,
          {
            title: "Dokiman yo: apostiy oswa legalizasyon",
            body: "Dokiman peyi kote ou ye a: apostiy, si peyi a nan Konvansyon La Haye. Apostiy se so ofisyèl ki fè dokiman an valab lòt bò. Dokiman ayisyen: legalizasyon konsilè brezilyen. Lè ou anrejistre Brezil, yo ka mande tradiksyon jire an pòtigè. Ekri konsila a anvan pou lis egzak la ak montan frè a."
          },
          brazilArrivalStep
        ],
        checklist: [
          "Prèv ou rete legalman nan peyi kote ou ye a",
          "Konsila Brezil ki responsab zòn ou (anyè ofisyèl)",
          "Paspò ayisyen, foto, fòm sou entènèt",
          "Dosye penal; prèv lajan/travay oswa dokiman fanmi",
          "Dokiman apostiye / legalize selon peyi a"
        ]
      };
  }
}

/* ------------------------------------------------------------------ */
/* Chili: sa ki vre jodi a (verifye 25 desanm 2026, sous ofisyèl)     */
/* ------------------------------------------------------------------ */

const CHILE_SITUATION =
  "Koute byen. Ak paspò ayisyen, ou bezwen viza konsilè anvan pou w antre Chili. Menm pou vizit. Yo rele vizit la Permanencia Transitoria. Viza vizit la pa garanti antre a. Li pa pèmèt travay. An jeneral, ou pa ka mande rezidans anndan Chili apre w fin antre kòm vizitè. Pou w viv Chili, se Rezidans Tanporè nan SERMIG. SERMIG se sèvis migrasyon Chili a. Demann lan sou entènèt. An jeneral, depi deyò Chili. Epi sèlman si ou antre nan yon kategori reyèl: reyinyon fanmi ak yon Chilyen oswa rezidan definitif, travay ak kontra oswa òf fòmèl reyèl, etid ak enskripsyon, elatriye. Pa gen rezidans otomatik paske ou Ayisyen. Refij la mande sèlman anndan Chili. Li mande nan 7 jou ouvrab apre antre a. Pèsonn pa ka pwomèt ou yon viza.";

const CHILE_WARNING =
  "Atansyon fwod. Si yon moun pwomèt ou viza oswa rezidans garanti, se fwod. Si li pwomèt «san dokiman» oswa «san entèvyou», se fwod. Si li vann ou yon randevou, yon kontra travay oswa yon lèt envitasyon, se fwod. SERMIG pa janm mande peman sou kont pèsonèl. Sèvi sèlman ak sit .gob.cl yo: consulado.gob.cl, serviciomigraciones.cl. Verifye viza elektwonik la soti nan imèl ofisyèl konsila a. Pa bay paspò orijinal ou bay yon entèmedyè. Pa bay modpas SERMIG oswa ClaveÚnica ou. ClaveÚnica se kle dijital ou pou demach Leta. Pa bay kòd ou nonplis. Dokiman fo se rezon refi. Li ka mennen entèdiksyon antre tou.";

const CHILE_SOURCES = [
  {
    label: "Viza pou antre Chili (seleksyon pa nasyonalite)",
    url: "https://www.consulado.gob.cl/informacion-sobre-visas-para-ingresar-a-chile"
  },
  {
    label: "Otorizasyon anvan / viza vizit: kondisyon yo",
    url: "https://www.consulado.gob.cl/autorizacion-previa-o-visa"
  },
  {
    label: "SERMIG: Rezidans Tanporè (kategori yo)",
    url: "https://serviciomigraciones.cl/residencia-temporal/"
  },
  {
    label: "SERMIG: reyinyon fanmi",
    url: "https://serviciomigraciones.cl/residencia-temporal/subcategorias/reunificacion-familiar/"
  },
  {
    label: "SERMIG: travay (aktivite legal peye)",
    url: "https://serviciomigraciones.cl/residencia-temporal/subcategorias/actividades-remuneradas/"
  }
] as const;

const chileVisitStep: TravelGuideStep = {
  title: "Vizit tanporè: viza anvan, sou entènèt (SAC)",
  body: "Demann lan fèt sou entènèt nan Sèvis Konsilè an liy lan, SAC. Ou kòmanse depi paj ofisyèl la. Prepare fòm nan, ak rezon vwayaj la ak dire sejou a. Prepare foto koulè fon blan 5×5 cm. Prepare kopi paj paspò ou. Prepare prèv lajan ou: 3 dènye fich peman ak relve bankè 3 dènye mwa yo. Si ou mande depi yon lòt peyi pase nasyonalite ou, prepare prèv rezidans oswa estati nan peyi sa a. Oswa prèv ou te antre legalman la. Konsila a ka mande dokiman anplis. Li ka mande dosye penal apostiye oswa legalize. Li ka mande entèvyou ak orijinal yo. Desizyon an vini pa imèl. Si yo apwouve, yo voye enstriksyon peman. Ou gen 30 jou pou peye. Viza a rive elektwonik. Enprime l. Pote l ak paspò ou. Verifye frè ak dire sejou pou Ayiti nan seleksyon ofisyèl pa nasyonalite a anvan ou achte tikè.",
  note: "Viza a pa garanti antre a. Otorite fwontyè a ka refize si kondisyon yo pa ranpli. Kòm vizitè, ou pa ka travay. An jeneral, ou pa ka chanje an rezidans anndan Chili."
};

const chileResidenceStep: TravelGuideStep = {
  title: "Pou w viv Chili: Rezidans Tanporè nan SERMIG, depi deyò",
  body: "Rezidans Tanporè a dire jiska 2 an. Ou mande l sou entènèt nan Pòtal Demach Dijital SERMIG la. Si ou deyò, se «Residencia Temporal en el extranjero». Kategori prensipal yo: reyinyon fanmi, travay (aktivite legal peye), etidyan, rezon imanitè, ak lòt kategori lalwa defini. Ayiti pa nan Mercosur. Kidonk kategori Mercosur a pa aplike pou paspò ayisyen, menm si w ap viv Brezil. Dokiman jeneral yo: paspò valab omwen 1 an depi demann lan. Dosye penal peyi orijin oswa rezidans 5 dènye ane yo, pou majè, emèt depi 60 jou maksimòm. Foto fon blan. Dokiman kategori a. Dokiman etranje dwe apostiye oswa legalize. Dokiman an franse oswa kreyòl bezwen tradiksyon ofisyèl. Frè a varye selon nasyonalite ak kategori. Verifye l nan tablo ofisyèl SERMIG la. Depi deyò, yo peye nan pòtal Tesorería anvan yo fini voye demann lan. Tesorería se trezò Leta a. Si yo ba ou rezidans lan, antre Chili nan 90 jou apre Estampado Electrónico a. Estampado Electrónico se viza elektwonik rezidans lan.",
  note: "San kategori reyèl, pa gen chemen rezidans. Kategori reyèl la se fanmi ki kalifye, kontra oswa òf travay reyèl, enskripsyon etid. Yon «kontra» yo vann ou oswa ki fo se rezon refi."
};

const chileFamilyStep: TravelGuideStep = {
  title: "Fanmi Chili: reyinyon fanmi oswa depandan, pa konfonn yo",
  body: "Reyinyon fanmi se sèlman si fanmi ou Chili a se Chilyen oswa li gen Rezidans Definitif. Epi ou se mari oswa madanm, oswa patnè sivil. Oswa papa oswa manman. Oswa pitit minè, pitit ak andikap, pitit selibatè mwens pase 24 an k ap etidye. Oswa minè anba swen li. Ou mande l nan pòtal SERMIG la. Depi deyò, oswa depi anndan si ou te antre regilyèman. Si fanmi ou a gen sèlman Rezidans Tanporè, chemen an se «depandan» titilè a. Titilè a se moun ki gen rezidans lan. Depandan an se mari, madanm oswa konpayon, ak pitit, nan ka lalwa prevwa. Li depann de validite titilè a. Prepare paspò ou, dosye penal ou, foto. Prepare sètifika ki pwouve lyen an, legalize oswa apostiye, ak tradiksyon ofisyèl si sa nesesè."
};

const chileWorkStudyStep: TravelGuideStep = {
  title: "Travay oswa etid: kontra oswa enskripsyon reyèl anvan",
  body: "Travay: demann lan fèt depi deyò Chili. Ak kontra travay: patwon ak domisil Chili, siyen devan notè chilyen epi pa ou devan konsila a. Oswa kontra sèvis. Oswa òf fòmèl ou aksepte: pèmi 90 jou. Lè ou antre, ou gen 45 jou pou prezante kontra definitif la. Yo mande dosye fiskal patwon an oswa prèv likidite. San patwon, kontra oswa òf reyèl, pa gen chemen travay. Etid: enskripsyon nan yon etablisman Leta rekonèt, ak mwayen pou w viv. Demann lan fèt depi deyò, nan SERMIG. Pa antre kòm vizitè pou w «chanje an etidyan» anndan."
};

const chileRefugeStep: TravelGuideStep = {
  title: "Refij: sèlman anndan Chili, nan 7 jou ouvrab",
  body: "Refij la pa mande nan anbasad ni konsila deyò Chili. Li mande anndan teritwa chilyen an. An pèsòn, devan Depatman Refij SERMIG nan Santiago oswa Direksyon Rejyonal la. Nan 7 jou ouvrab apre antre a. Se pwoteksyon pou moun ki pèsekite oswa ki kouri vyolans jeneralize. Se pa yon rakousi migratwa. Demach la gratis. Pèsonn deyò Chili pa ka vann ou refij chilyen. Pèsonn pa ka garanti rekonesans nonplis."
};

function chileGuide(residence: ResidenceCountryCode): TravelGuide {
  const origin = residenceLabel(residence);
  const consular = getConsularHelp("chile", residence);
  const base = {
    destination: "chile" as const,
    residence,
    residenceLabel: origin,
    situation: CHILE_SITUATION,
    warning: CHILE_WARNING,
    consularTitle: consular.title,
    consularBody: consular.body,
    consularUrl: consular.url,
    processUrl: "https://serviciomigraciones.cl/residencia-temporal/",
    processLabel: "Rezidans Tanporè SERMIG",
    sources: CHILE_SOURCES,
    limited: false
  };

  switch (residence) {
    case "haiti":
      return {
        ...base,
        title: "Ale Chili pandan wap viv Ayiti",
        introduction:
          "Zanmi, depi Ayiti gen yon bagay enpòtan anvan tout lòt. Konsila Chili nan Pòtoprens sispann sèvis li yo. Men chemen reyèl yo, san w pa peye fwod.",
        steps: [
          {
            title: "Konsila Pòtoprens lan sispann: pa peye moun la",
            body: "Paj ofisyèl Seksyon Konsilè Chili nan Pòtoprens di sèvis konsilè yo sispann tanporèman. Y ap anonse relouvèti a. Pa peye okenn moun ki di li ka resevwa ou la. Pa peye moun ki vann ou randevou. Pa peye moun ki pale de «viza imanitè oswa reyinyon OIM» ak lajan. Adrès ak telefòn istorik yo pa vle di gen sèvis kounye a. Pou kesyon: OIRS Ministè Relasyon Eksteryè Chili a. OIRS se biwo enfòmasyon ak plent ministè a. Konfime relouvèti a sou consulado.gob.cl."
          },
          {
            ...chileVisitStep,
            body: `${chileVisitStep.body} Si sistèm nan oswa konsila a mande entèvyou oswa orijinal, epi Pòtoprens toujou sispann, mande OIRS oswa imèl ofisyèl la ki kote etap sa a fèt. Fè sa anvan ou vwayaje nan yon lòt peyi oswa peye. Pa achte tikè ki pa ranbousab anvan viza a.`
          },
          chileResidenceStep,
          chileFamilyStep,
          chileWorkStudyStep,
          chileRefugeStep
        ],
        checklist: [
          "Paspò ayisyen valab (omwen 1 an pou rezidans)",
          "Foto koulè fon blan 5×5 cm",
          "Prèv lajan: 3 fich peman + relve bankè 3 mwa (vizit)",
          "Dosye penal resan (60 jou maksimòm pou rezidans)",
          "Sètifika lyen fanmi / kontra / enskripsyon selon kategori a",
          "Dokiman legalize + tradiksyon ofisyèl si yo an franse/kreyòl"
        ]
      };
    case "dominican-republic":
      return {
        ...base,
        title: "Ale Chili pandan wap viv Repiblik Dominikèn",
        introduction:
          "Depi Sendomeng, konsila Chili a la. Men premye règ la se estati ou nan Repiblik Dominikèn. Men etap yo.",
        steps: [
          {
            title: "Premye: estati ou nan Repiblik Dominikèn",
            body: "Pou viza vizit chilyen an mande depi Sendomeng ak paspò ayisyen, ou dwe pwouve rezidans oswa estati migratwa ou nan Repiblik Dominikèn. Si ou pa rete la, pwouve rezon sejou ou ak prèv ou te antre legalman: so antre nan paspò a oswa lòt dokiman. Si ou iregilye la, demann lan fèb. Ou ekspoze ak kontwòl dominiken tou. Regilarize ou la anvan, ak otorite dominiken yo."
          },
          chileVisitStep,
          chileResidenceStep,
          chileFamilyStep,
          chileWorkStudyStep,
          chileRefugeStep
        ],
        checklist: [
          "Prèv rezidans/estati nan Repiblik Dominikèn oswa antre legal",
          "Paspò ayisyen valab, foto 5×5 fon blan",
          "Prèv lajan 3 mwa (vizit); dosye penal resan (rezidans)",
          "Dokiman kategori a: lyen fanmi, kontra oswa enskripsyon",
          "Dokiman apostiye/legalize + tradiksyon ofisyèl si sa nesesè",
          "Kontak konsila a: santodomingo@consulado.gob.cl, +1 809 797 3744"
        ]
      };
    case "mexico":
      return {
        ...base,
        title: "Ale Chili pandan wap viv Meksik",
        introduction:
          "Depi Meksik, konsila Chili nan Vil Meksik la resevwa ak randevou, nan yon adrès tanporè. Men etap yo san konfizyon.",
        steps: [
          {
            title: "Premye: estati ou nan Meksik",
            body: "Ou dwe pwouve rezidans oswa estati migratwa meksiken ou. Si ou pa rete la, pwouve rezon sejou ou ak prèv antre legal. Yon demach oswa refij nan Meksik pa ba ou viza chilyen otomatik. Chak peyi deside pou kont li."
          },
          {
            ...chileVisitStep,
            body: `${chileVisitStep.body} Konsila a ka mande entèvyou oswa dosye penal anplis nan Vil Meksik, ak randevou. Adrès tanporè depi 30 novanm 2026: Andrés Bello N.º 10, etaj 18, Polanco. Ekri ciudaddemexico@consulado.gob.cl pou konfime anvan ou ale.`
          },
          chileResidenceStep,
          chileFamilyStep,
          chileWorkStudyStep,
          chileRefugeStep
        ],
        checklist: [
          "Prèv estati nan Meksik oswa antre legal",
          "Paspò ayisyen valab, foto 5×5 fon blan",
          "Prèv lajan 3 mwa (vizit); dosye penal resan (rezidans)",
          "Dokiman kategori a: lyen fanmi, kontra oswa enskripsyon",
          "Randevou konfime ak ciudaddemexico@consulado.gob.cl"
        ]
      };
    case "usa":
      return {
        ...base,
        title: "Ale Chili pandan wap viv Etazini",
        introduction:
          "Depi Etazini, gen plizyè konsila Chili. Chwazi sa ki responsab eta ou. Men etap yo.",
        steps: [
          {
            title: "Premye: estati ou Etazini ak bon konsila a",
            body: "Ou dwe pwouve rezidans oswa estati migratwa ameriken ou. Si ou pa rete la, pwouve rezon sejou ou ak prèv antre legal. Gen viza oswa rezidans Etazini pa retire otomatikman viza chilyen an pou paspò ayisyen. Verifye egzanpsyon yo nan seleksyon ofisyèl la. Pa sipoze. Egzanp: Miami, 800 Brickell Avenue, Suite 1200, +1 305 373 8623, miami@consulado.gob.cl. Nouyòk, 600 Third Avenue, Suite 2808, +1 212 980 3706, nuevayork@consulado.gob.cl, ak randevou. Soti Etazini ka afekte yon estati oswa demach ameriken an kou. Mande konsèy migratwa Etazini anvan ou vwayaje."
          },
          chileVisitStep,
          chileResidenceStep,
          chileFamilyStep,
          chileWorkStudyStep,
          chileRefugeStep
        ],
        checklist: [
          "Prèv estati Etazini oswa antre legal",
          "Konsila Chili ki responsab eta ou (anyè ofisyèl)",
          "Paspò ayisyen valab, foto 5×5 fon blan",
          "Prèv lajan 3 mwa (vizit); dosye penal resan (rezidans)",
          "Dokiman kategori a, apostiye/legalize jan sa mande"
        ]
      };
    case "brazil":
      return {
        ...base,
        title: "Ale Chili pandan wap viv Brezil",
        introduction:
          "Depi Brezil, atansyon ak yon gwo manti. Rete Brezil pa ba ou rezidans chilyen ni Mercosur ak paspò ayisyen. Men chemen reyèl la.",
        steps: [
          {
            title: "Premye: estati ou Brezil, epi Mercosur pa aplike",
            body: "Ou dwe pwouve rezidans oswa estati migratwa brezilyen ou: rezidans, refij, selon ka ou. Oswa prèv antre legal. Rezidans brezilyen pa bay rezidans chilyen. Kategori Mercosur a se selon nasyonalite peyi akò yo. Li pa selon kote w ap viv. Ayiti pa ladan l."
          },
          {
            ...chileVisitStep,
            body: `${chileVisitStep.body} Konsila selon eta ou: São Paulo, Avenida Paulista N.º 1009, Conj. 1001, +55 11 3286 7600, saopaulo@consulado.gob.cl. Porto Alegre, Rua Padre Chagas 79, Conj. 602, +55 51 3346 4189, portoalegre@consulado.gob.cl. Brasília, brasilia@consulado.gob.cl. Río de Janeiro, riodejaneiro@consulado.gob.cl. Randevou São Paulo a fèt sou platfòm ofisyèl la. Pa achte lè a nan men moun.`
          },
          {
            ...chileResidenceStep,
            body: `${chileResidenceStep.body} Dokiman brezilyen an pòtigè bezwen tradiksyon ofisyèl. SERMIG eksepte sèlman espanyòl ak anglè. Yo bezwen apostiy oswa legalizasyon tou.`
          },
          chileFamilyStep,
          chileWorkStudyStep,
          chileRefugeStep
        ],
        checklist: [
          "Prèv estati Brezil (CRNM/pwotokòl) oswa antre legal",
          "Konsila Chili ki responsab eta ou",
          "Paspò ayisyen valab, foto 5×5 fon blan",
          "Prèv lajan 3 mwa (vizit); dosye penal resan (rezidans)",
          "Dokiman brezilyen apostiye + tradiksyon ofisyèl an espanyòl"
        ]
      };
    case "chile":
      return {
        ...base,
        title: "Ou deja ap viv nan Chili",
        introduction:
          "Si ou deja Chili, kesyon an se estati ou ak SERMIG. Men sa ki enpòtan pou w konnen, san pwomès.",
        steps: [
          {
            title: "Kòm vizitè, ou pa ka travay ni chanje an rezidans an jeneral",
            body: "Permanencia Transitoria, vizit la, pa pèmèt travay peye. Sof pèmi eksepsyonèl SERMIG. An jeneral, ou pa ka mande rezidans anndan Chili. Eksepsyon yo limite: lyen fanmi ak Chilyen oswa rezidan definitif, depandan yon titilè Rezidans Tanporè, rezon imanitè, oswa lòt ka lalwa defini. Pa travay san otorizasyon. Sa ka gate dosye ou."
          },
          chileFamilyStep,
          {
            title: "Apre rezidans lan: kat idantite, RUN/RUT, ClaveÚnica",
            body: "Etap 1: Pèmi rezidans SERMIG anvan. Etap 2: Kat idantite etranje nan Registro Civil. Registro Civil se biwo eta sivil la. Mande randevou nan 30 jou apre rezidans lan kòmanse. Nimewo RUN ki sou kat la se menm nimewo RUT la pou taks. RUN se nimewo idantite a. RUT se nimewo taks la. Etap 3: Avèk kat la, ou ka jwenn ClaveÚnica. ClaveÚnica se kle dijital ou pou demach Leta. Ou ka jwenn CuentaRUT, kontra fòmèl ak lokasyon fòmèl tou. Gade paj enfòmasyon Chili a pou dokiman, travay, kay, sante, biznis ak lekòl pitit ou."
          },
          chileRefugeStep
        ],
        checklist: [
          "Paspò ak dokiman antre / pèmi ou genyen kounye a",
          "Dat ekspirasyon estati ou",
          "Sètifika lyen fanmi si se reyinyon fanmi/depandan",
          "Estampado Electrónico si rezidans lan apwouve",
          "Randevou Registro Civil nan 30 jou apre rezidans lan"
        ]
      };
    default:
      return {
        ...base,
        title: "Ale Chili pandan wap viv nan yon lòt peyi",
        introduction:
          "Depi yon lòt peyi, règ yo menm. Viza vizit anvan. Rezidans SERMIG depi deyò si ou gen kategori. Men kijan pou w kòmanse pwòp.",
        steps: [
          {
            title: "Premye: konsila ki responsab la ak estati ou",
            body: "Chèche konsila chilyen ki responsab zòn ou nan anyè ofisyèl la. Si pa gen konsila nan peyi sa a, mande OIRS Ministè Relasyon Eksteryè a ki biwo ki responsab. Fè sa anvan ou peye oswa vwayaje. Ou dwe pwouve rezidans oswa estati nan peyi sa a. Oswa prèv ou te antre legalman la."
          },
          chileVisitStep,
          chileResidenceStep,
          chileFamilyStep,
          chileWorkStudyStep,
          chileRefugeStep
        ],
        checklist: [
          "Prèv estati nan peyi kote ou ye a oswa antre legal",
          "Konsila Chili ki responsab zòn ou (anyè ofisyèl)",
          "Paspò ayisyen valab, foto 5×5 fon blan",
          "Prèv lajan 3 mwa (vizit); dosye penal resan (rezidans)",
          "Dokiman kategori a, apostiye/legalize + tradiksyon ofisyèl"
        ]
      };
  }
}

export function getTravelGuide(
  destination: AgencyDestination,
  residence: ResidenceCountryCode
): TravelGuide {
  return destination === "brazil" ? brazilGuide(residence) : chileGuide(residence);
}
