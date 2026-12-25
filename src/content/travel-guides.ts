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
  "Koute byen, paske sa chanje: ansyen viza imanitè VITEM III pou Ayisyen an pa louvri ankò pou demann endividyèl. Depi 1ye janvye 2026 se Portaria 60/2025 ki pale, epi viza imanitè a depann de yon òganizasyon ki gen akò ak gouvènman an pou resevwa moun. ACNUR Brezil di klè: kounye a pa gen òganizasyon otorize pou Ayisyen. Sa vle di: pa gen «viza imanitè» pou w achte oswa pou w mande poukont ou nan konsila. Chemen ki rete yo se: reyinyon fanmi VITEM XI si ou gen fanmi ki rete legalman Brezil, VIVIS pou yon vizit reyèl ak tanporè (li pa pèmèt travay ni rete viv), etid oswa travay ak yon akseptasyon oswa kontra reyèl davans. Refij la mande sèlman lè ou deja anndan Brezil, epi se CONARE ki deside. Pèsonn pa ka pwomèt ou yon viza.";

const BRAZIL_WARNING =
  "Atansyon fwod: si yon moun vann ou «viza imanitè garanti», yon «plas», yon «lis patwosinaj», yon randevou, oswa li mande w peye sou yon kont pèsonèl oswa WhatsApp, se fwod. Anbasad Brezil nan Pòtoprens di li pa gen okenn lyen ak ajans ni «fasilite». eVisa Brezil la se sèlman pou sitwayen Etazini, Kanada ak Ostrali: si yo vann ou eVisa ak paspò ayisyen, se fwod tou. Peye sèlman frè ofisyèl yo, ak resi, epi pa achte tikè definitif anvan viza a soti.";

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
  body: "Sa se pou mari/madanm oswa patnè, papa/manman, pitit, granparan, pitit pitit, oswa frè/sè ki depann de moun nan, lè moun ki rele w la se Brezilyen oswa li gen rezidans legal Brezil. Moun ki te antre pa reyinyon fanmi, oswa ki gen sèlman pwotokòl refij, pa ka rele w. Prepare paspò, fòm sou entènèt la ak resi RER siyen, foto, batistè oswa ak maryaj ki pwouve lyen an (dokiman ayisyen dwe legalize nan Anbasad la), dosye penal, dokiman fanmi an Brezil (RG/CRNM) ak deklarasyon rezidans. Frè referans lan se 100 real-ò; konfime montan egzak la nan konsila a anvan ou peye.",
  note: "Gen yon VITEM XI elektwonik espesyal, gratis, sèlman pou fanmi ki te deja mande otorizasyon rezidans pa reyinyon fanmi anvan (ansyen pwosesis la) epi ki poko jwenn viza a. Li valab jiska 31 desanm 2026. Si yo pa t janm mande l anvan, chemen sa a pa pou ou."
};

const brazilVisitStep: TravelGuideStep = {
  title: "Si se yon vizit reyèl: VIVIS (pa pou travay, pa pou rete)",
  body: "Paspò ayisyen bezwen viza pou vizit. Ou dwe montre: paspò valab, travay oswa etid kote ou rete a, lajan sou kont ou (referans ofisyèl nan Pòtoprens: 100 dola ameriken pou chak jou sejou), rezèvasyon ale-retou, lojman oswa lèt envitasyon, ak dosye penal. Frè a se 80 dola ameriken pou Ayisyen. Yo konsilte Brasília anvan yo bay VIVIS ak VITEM XI bay Ayisyen, sa ka fè l pran plis tan.",
  note: "VIVIS pa yon viza travay ni rezidans. Si rezon reyèl ou se rete viv oswa travay, pa sèvi ak vizit la kòm rakousi: yo ka refize w, anile viza a, epi sa ka gate lòt demach pita."
};

const brazilArrivalStep: TravelGuideStep = {
  title: "Lè viza a soti, epi lè ou rive Brezil",
  body: "Vwayaje nan dat viza a valab yo. Si se VITEM XI, ale nan Polícia Federal nan 90 jou maksimòm apre ou rive pou dokiman ou. Kenbe kopi tout resi ak nimewo dosye yo. Pa achte tikè definitif anvan apwobasyon an."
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
          "Zanmi, ann pale klè depi Ayiti: pa gen viza imanitè endividyèl pou w mande kounye a. Men sa ki egziste tout bon, etap pa etap, san w pa gaspiye lajan.",
        steps: [
          {
            title: "Premye kesyon an: èske fanmi ou te deja mande reyinyon fanmi anvan?",
            body: "Si fanmi ou Brezil te deja mande otorizasyon rezidans pa reyinyon fanmi nan ansyen pwosesis la epi viza a poko soti, ou ka fè demann VITEM XI elektwonik espesyal la poukont ou, gratis, sou entènèt pandan ou Ayiti: kopi paj paspò, foto resan, epi otorizasyon paran pou minè. Validite a konfime ak kòd QR. Si yo pa t janm mande l, etap sa a pa aplike pou ou.",
            note: "Sant OIM/CAVB ann Ayiti ka ede prepare dosye VITEM XI, men se otorite konsilè brezilyen an ki deside. Pa peye moun pou «plas»."
          },
          brazilFamilyStep,
          {
            ...brazilVisitStep,
            body: `${brazilVisitStep.body} Nan Pòtoprens: paspò valab 6 mwa oswa plis ak 2 paj lib, foto, batistè ofisyèl, prèv travay/negòs oswa etid ann Ayiti, relve bankè 3 mwa, rezèvasyon ale-retou (pa achte definitif anvan viza a), lojman oswa lèt envitasyon, dosye jidisyè. Ranpli fòm elektwonik la, voye dokiman sou e-Consular, tann imèl ofisyèl la, pran randevou, epi ale an pèsòn ak orijinal yo. Frè 80 dola a peye nan SOGEBANK sou kont Anbasad la 130210552 (benefisyè AMBASSADE DU BRÉSIL), pa sou entènèt; kenbe resi orijinal la. Si yo refize, yo pa remèt lajan an.`
          },
          {
            title: "Randevou nan Anbasad la: sèlman ak randevou",
            body: "Anbasad Brezil nan Pétion-Ville resevwa sèlman ak randevou. Pa ale san randevou, pa peye moun devan pòt la, epi ekri sèlman nan consular.principe@itamaraty.gov.br oswa rele +509 2256-9662 pou kesyon konsilè."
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
          "Depi Sendomeng, premye règ la se: ou dwe legal nan Repiblik Dominikèn anvan. Apre sa, men etap reyèl yo pou Brezil.",
        steps: [
          {
            title: "Premye: rete legal nan Repiblik Dominikèn",
            body: "Anbasad Brezil nan Santo Domingo di klè: viza vizit la bay sèlman moun ki pwouve estati migratwa yo nan Repiblik Dominikèn pèmèt yo retounen la apre vwayaj la. San dokiman dominiken valab, nòmalman yo pa trete dosye a oswa yo refize l. Regilarize w la anvan, oswa fè demach la depi Ayiti. Sonje: paspò dominiken antre Brezil san viza, men paspò ayisyen bezwen viza menm si w ap viv Sendomeng."
          },
          {
            ...brazilVisitStep,
            body: `${brazilVisitStep.body} Nan Santo Domingo: ranpli fòm nan, eskane tout bagay an PDF (foto, siyati sou fèy blan, paspò, sètifikasyon, prèv lajan), sètifikasyon travay ak RNC antrepriz la oswa sètifikasyon lekòl, relve bankè 3 dènye mwa yo, rezèvasyon ale-retou, lojman oswa lèt moun k ap resevwa w Brezil ak siyati rekonèt nan cartório, paspò valab plis pase 6 mwa, foto 2x2 fon blan, dosye penal Procuraduría apostiye pa Cancillería dominiken an, ak dokiman dominiken ki pwouve ou ka retounen. Voye tout dokiman yo nan visa.sdomingos@itamaraty.gov.br; se apre sa yo ba w randevou. Frè pou Ayisyen: 80 dola ameriken.`
          },
          {
            ...brazilFamilyStep,
            body: `${brazilFamilyStep.body} Depi Sendomeng se menm Anbasad la ak menm imèl viza a: visa.sdomingos@itamaraty.gov.br. Ak ki fèt Sendomeng dwe apostiye; ak ayisyen dwe legalize. Yo konsilte Brasília anvan pou Ayisyen.`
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
            body: "Konsila a resevwa moun ki rete nan jiridiksyon li. Pote dokiman migratwa meksiken valab ou (kat rezidan/vizitè) ansanm ak paspò ayisyen ou. Si ou pa gen estati, ekri yo anvan: yo ka mande prèv rezidans legal ak posibilite retou."
          },
          {
            title: "Ekri konsila a anvan ou depanse",
            body: "Ekri nan consular.mexico@itamaraty.gov.br: di nasyonalite ayisyen ou, estati ou nan Meksik ak kalite viza w ap mande (VIVIS, VITEM XI, etid oswa travay). Mande lis dokiman ki ajou a ak montan egzak frè a. Apre sa, ranpli fòm sou entènèt la, siyen resi RER a, voye dokiman sou e-Consular (ec-mexico.itamaraty.gov.br) epi tann validasyon an anvan randevou a."
          },
          brazilFamilyStep,
          {
            ...brazilVisitStep,
            body: `${brazilVisitStep.body} Pote orijinal yo nan randevou a: paspò, foto, estati meksiken, dosye penal, prèv lajan/travay pou VIVIS oswa lyen fanmi pou VITEM XI, oswa akseptasyon/kontra pou etid/travay. Dokiman meksiken apostiye; dokiman ayisyen legalize.`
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
          "Depi Etazini, atansyon ak yon gwo konfizyon: eVisa Brezil la pa pou paspò ayisyen. Men chemen nòmal la.",
        steps: [
          {
            title: "eVisa a pa pou ou ak paspò ayisyen",
            body: "eVisa Brezil la se sèlman pou sitwayen Etazini, Kanada ak Ostrali ak paspò peyi sa yo. Si ou rete Etazini ak paspò ayisyen, ou fè viza konsilè nòmal (VIVIS oswa VITEM) nan konsila ki responsab eta ou. Si ou deja sitwayen ameriken ak paspò Etazini, eVisa a ka sèvi pou vizit; pou rete viv oswa travay, se VITEM nan konsila."
          },
          {
            title: "Premye: estati ou Etazini ak bon konsila a",
            body: "Pote prèv estati ou (green card, viza valab, I-797, elatriye) ak prèv ou rete nan jiridiksyon konsila a. Konsila yo mande anjeneral rezidans legal Etazini pou trete moun lòt nasyonalite; konfime pa imèl anvan. Egzanp Miami (sid Florid): 3150 SW 38th Avenue, Suite 100, Miami, FL 33146, +1 (305) 285-6200, visa.miami@itamaraty.gov.br. Si w aplike nan move konsila, yo retounen dosye a."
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
            body: "Pote kat rezidans chilyen valab ou oswa prèv demach ou an kou. Konsila a ka mande prèv ou rete legalman Chili. Si ou pa gen estati, mande anvan pa imèl: visa.santiago@itamaraty.gov.br."
          },
          {
            title: "Demann sou e-Consular Santiago",
            body: "Rasanble paspò ayisyen, rezidans chilyen, foto, fòm RER, dosye penal (Chili/Ayiti selon sa yo mande), prèv lajan/travay pou VIVIS oswa lyen fanmi ak CRNM/RG fanmi an pou VITEM XI, oswa akseptasyon/kontra pou etid/travay. Fè demann lan sou e-Consular Santiago epi tann validasyon an (konsila a pale de revizyon nan 2 jou ouvrab sou paj VITEM li yo). Apre sa, randevou an pèsòn ak orijinal yo; frè a peye jan e-Consular endike l."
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
            body: "Portaria 60/2025 pèmèt moun peyi ansyen règ yo (Ayiti ladan l) ki te deja Brezil anvan 31 desanm 2025 mande rezidans pa akèy imanitè dirèkteman nan Polícia Federal, pou 2 an, kèlkeswa sitiyasyon migratwa yo te genyen. Sa pa sèvi pou moun ki deyò Brezil. Ale ak paspò oswa dokiman ayisyen ou (menm si l ekspire), batistè/maryaj, deklarasyon ou pa gen dosye penal, epi foto 3x4 si byometri a pa mache."
          },
          {
            title: "Refij: sèlman anndan Brezil, pou pwoteksyon reyèl",
            body: "Refij se pa yon viza ni yon rakousi: se pwoteksyon pou moun ki gen krentif fonde pèsekisyon. Se CONARE ki deside, gratis. Etap yo: enskri sou Sisconare ak yon imèl valab, fini demann lan, kenbe nimewo kontwòl la, pran randevou nan Polícia Federal, ale an pèsòn pou Pwotokòl Refij la (valab 1 an, renouvlab gratis), epi tcheke Sisconare omwen 1 fwa pa mwa. Mande refij san rezon pwoteksyon, sèlman pou rete, fini ak refi epi li ka gate lòt chemen."
          },
          {
            title: "Dokiman chak jou: CPF, CRNM, travay",
            body: "CPF la gratis (7 real nan biwo konvansyone) epi li sèvi pou bank, Pix, travay ak MEI; li pa bay rezidans. CRNM se kat rezidan an. Carteira de Trabalho Digital la gratis ak CPF ak kont gov.br. Gade paj enfòmasyon Brezil la pou dokiman, travay, kay, sante ak biznis etap pa etap."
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
          "Depi yon lòt peyi, règ jeneral la senp: konsila Brezil kote ou rete legalman an, epi menm meni viza a. Men kijan pou w pa twonpe w.",
        steps: [
          {
            title: "Premye: rete legal kote ou ye a",
            body: "Chèche konsila Brezil ki responsab kote ou rete legalman nan anyè ofisyèl la. Konsila yo mande anjeneral rezidans oswa estati nan peyi sa a epi posibilite pou w retounen la. Si ou iregilye oswa an tranzit, yo pwobableman voye w nan konsila peyi rezidans ou oswa Ayiti."
          },
          brazilFamilyStep,
          brazilVisitStep,
          {
            title: "Dokiman yo: apostiy oswa legalizasyon",
            body: "Dokiman peyi kote ou ye a: apostiy si peyi a nan Konvansyon La Haye. Dokiman ayisyen: legalizasyon konsilè brezilyen. Lè w anrejistre Brezil, yo ka mande tradiksyon jire an pòtigè. Ekri konsila a anvan pou lis egzak la ak montan frè a."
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
  "Koute byen: ak paspò ayisyen, ou bezwen viza konsilè anvan pou w antre Chili, menm pou vizit (yo rele l Permanencia Transitoria). Viza vizit la pa garanti antre a, li pa pèmèt travay, epi an jeneral ou pa ka mande rezidans anndan Chili apre w fin antre kòm vizitè. Pou w viv Chili, se Rezidans Tanporè nan SERMIG, sou entènèt, an jeneral depi deyò Chili, epi sèlman si ou antre nan yon kategori reyèl: reyinyon fanmi ak yon Chilyen oswa rezidan definitif, travay ak kontra oswa òf fòmèl reyèl, etid ak enskripsyon, elatriye. Pa gen rezidans otomatik paske ou Ayisyen. Refij la mande sèlman anndan Chili, nan 7 jou ouvrab apre antre a. Pèsonn pa ka pwomèt ou yon viza.";

const CHILE_WARNING =
  "Atansyon fwod: si yon moun pwomèt ou viza oswa rezidans garanti, «san dokiman», «san entèvyou», oswa li vann ou yon randevou, yon kontra travay oswa yon lèt envitasyon, se fwod. SERMIG pa janm mande peman sou kont pèsonèl. Sèvi sèlman ak sit .gob.cl yo (consulado.gob.cl, serviciomigraciones.cl) epi verifye viza elektwonik la soti nan imèl ofisyèl konsila a. Pa bay paspò orijinal ou, modpas SERMIG/ClaveÚnica oswa kòd bay yon entèmedyè. Dokiman fo se rezon refi epi li ka mennen entèdiksyon antre.";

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
  body: "Demann lan fèt sou entènèt nan Sèvis Konsilè an liy (SAC), depi paj ofisyèl la. Prepare: fòm ak rezon vwayaj la ak dire sejou a, foto koulè fon blan 5×5 cm, kopi paj paspò ou, prèv lajan ou (3 dènye fich peman ak relve bankè 3 dènye mwa yo), epi si w mande depi yon lòt peyi pase nasyonalite ou, prèv rezidans/estati nan peyi sa a oswa prèv ou te antre legalman la. Konsila a ka mande dokiman anplis, dosye penal apostiye/legalize, oswa entèvyou ak orijinal yo. Desizyon an vini pa imèl; si yo apwouve, yo voye enstriksyon peman (30 jou pou peye) epi viza a rive elektwonik: enprime l epi pote l ak paspò ou. Verifye frè ak dire sejou pou Ayiti nan seleksyon ofisyèl pa nasyonalite a anvan ou achte tikè.",
  note: "Viza a pa garanti antre a: otorite fwontyè a ka refize si kondisyon yo pa ranpli. Kòm vizitè ou pa ka travay, epi an jeneral ou pa ka chanje an rezidans anndan Chili."
};

const chileResidenceStep: TravelGuideStep = {
  title: "Pou w viv Chili: Rezidans Tanporè nan SERMIG, depi deyò",
  body: "Rezidans Tanporè a dire jiska 2 an epi li mande sou entènèt nan Pòtal Demach Dijital SERMIG la, «Residencia Temporal en el extranjero» si ou deyò. Kategori prensipal yo: reyinyon fanmi, travay (aktivite legal peye), etidyan, rezon imanitè ak lòt kategori lalwa defini. Ayiti pa nan Mercosur, kidonk kategori Mercosur a pa aplike pou paspò ayisyen, menm si w ap viv Brezil. Dokiman jeneral: paspò valab omwen 1 an depi demann lan, dosye penal peyi orijin oswa rezidans 5 dènye ane yo (majè, emèt depi 60 jou maksimòm), foto fon blan, epi dokiman kategori a. Dokiman etranje dwe apostiye oswa legalize; dokiman an franse oswa kreyòl bezwen tradiksyon ofisyèl. Frè a varye selon nasyonalite ak kategori: verifye l nan tablo ofisyèl SERMIG la, epi depi deyò yo peye nan pòtal Tesorería anvan yo fini voye demann lan. Si yo ba w li, antre Chili nan 90 jou apre Estampado Electrónico a.",
  note: "San kategori reyèl (fanmi ki kalifye, kontra/òf travay reyèl, enskripsyon etid), pa gen chemen rezidans. Yon «kontra» yo vann ou oswa ki fo se rezon refi."
};

const chileFamilyStep: TravelGuideStep = {
  title: "Fanmi Chili: reyinyon fanmi oswa depandan, pa konfonn yo",
  body: "Reyinyon fanmi se sèlman si fanmi ou Chili a se Chilyen oswa li gen Rezidans Definitif, epi ou se mari/madanm oswa patnè sivil, papa/manman, pitit minè, pitit ak andikap, pitit selibatè mwens pase 24 an k ap etidye, oswa minè anba swen li. Li mande nan pòtal SERMIG la, depi deyò oswa depi anndan si ou te antre regilyèman. Si fanmi ou a gen sèlman Rezidans Tanporè, chemen an se «depandan» titilè a (mari/madanm/konpayon ak pitit nan ka lalwa prevwa), epi li depann de validite titilè a. Prepare paspò, dosye penal, foto ak sètifika ki pwouve lyen an, legalize/apostiye ak tradiksyon ofisyèl si sa nesesè."
};

const chileWorkStudyStep: TravelGuideStep = {
  title: "Travay oswa etid: kontra oswa enskripsyon reyèl anvan",
  body: "Travay: demann lan fèt depi deyò Chili, ak kontra travay (patwon ak domisil Chili, siyen devan notè chilyen epi pa ou devan konsila a), kontra sèvis, oswa òf fòmèl ou aksepte (pèmi 90 jou; lè w antre, 45 jou pou prezante kontra definitif la). Yo mande dosye fiskal patwon an oswa prèv likidite. San patwon/kontra/òf reyèl, pa gen chemen travay. Etid: enskripsyon nan yon etablisman Leta rekonèt ak mwayen pou w viv; demann lan fèt depi deyò nan SERMIG. Pa antre kòm vizitè pou w «chanje an etidyan» anndan."
};

const chileRefugeStep: TravelGuideStep = {
  title: "Refij: sèlman anndan Chili, nan 7 jou ouvrab",
  body: "Refij la pa mande nan anbasad ni konsila deyò Chili. Li mande anndan teritwa chilyen an, an pèsòn devan Depatman Refij SERMIG nan Santiago oswa Direksyon Rejyonal la, nan 7 jou ouvrab apre antre a. Se pwoteksyon pou moun ki pèsekite oswa ki kouri vyolans jeneralize, se pa yon rakousi migratwa. Demach la gratis. Pèsonn deyò Chili pa ka vann ou refij chilyen ni garanti rekonesans."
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
          "Zanmi, depi Ayiti gen yon bagay enpòtan anvan tout lòt: konsila Chili nan Pòtoprens sispann sèvis li yo. Men chemen reyèl yo, san w pa peye fwod.",
        steps: [
          {
            title: "Konsila Pòtoprens lan sispann: pa peye moun la",
            body: "Paj ofisyèl Seksyon Konsilè Chili nan Pòtoprens di sèvis konsilè yo sispann tanporèman epi y ap anonse relouvèti a. Pa peye okenn moun ki di li ka resevwa w la, vann ou randevou, oswa pale de «viza imanitè/reiyinyon OIM» ak lajan. Adrès ak telefòn istorik yo pa vle di gen sèvis kounye a. Kesyon: OIRS Ministè Relasyon Eksteryè Chili a, epi konfime relouvèti a sou consulado.gob.cl."
          },
          {
            ...chileVisitStep,
            body: `${chileVisitStep.body} Si sistèm nan oswa konsila a mande entèvyou oswa orijinal epi Pòtoprens toujou sispann, mande OIRS oswa imèl ofisyèl la ki kote etap sa a fèt anvan ou vwayaje nan yon lòt peyi oswa peye. Pa achte tikè ki pa ranbousab anvan viza a.`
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
          "Depi Sendomeng, konsila Chili a la, men premye règ la se estati ou nan Repiblik Dominikèn. Men etap yo.",
        steps: [
          {
            title: "Premye: estati ou nan Repiblik Dominikèn",
            body: "Pou viza vizit chilyen an mande depi Sendomeng ak paspò ayisyen, ou dwe pwouve rezidans oswa estati migratwa ou nan Repiblik Dominikèn; si ou pa rete la, rezon sejou ou ak prèv ou te antre legalman (so antre nan paspò a oswa lòt dokiman). Si ou iregilye la, demann lan fèb epi ou ekspoze ak kontwòl dominiken: regilarize w la anvan ak otorite dominiken yo."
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
            body: "Ou dwe pwouve rezidans oswa estati migratwa meksiken ou; si ou pa rete la, rezon sejou ou ak prèv antre legal. Yon demach oswa refij nan Meksik pa ba w viza chilyen otomatik: chak peyi deside pou kont li."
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
          "Depi Etazini, gen plizyè konsila Chili: chwazi sa ki responsab eta ou. Men etap yo.",
        steps: [
          {
            title: "Premye: estati ou Etazini ak bon konsila a",
            body: "Ou dwe pwouve rezidans oswa estati migratwa ameriken ou; si ou pa rete la, rezon sejou ou ak prèv antre legal. Gen viza oswa rezidans Etazini pa retire otomatikman viza chilyen an pou paspò ayisyen: verifye egzanpsyon yo nan seleksyon ofisyèl la, pa sipoze. Egzanp: Miami (800 Brickell Avenue, Suite 1200, +1 305 373 8623, miami@consulado.gob.cl) ak Nouyòk (600 Third Avenue, Suite 2808, +1 212 980 3706, nuevayork@consulado.gob.cl, ak randevou). Soti Etazini ka afekte yon estati oswa demach ameriken an kou: mande konsèy migratwa Etazini anvan ou vwayaje."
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
          "Depi Brezil, atansyon ak yon gwo manti: rete Brezil pa ba w rezidans chilyen ni Mercosur ak paspò ayisyen. Men chemen reyèl la.",
        steps: [
          {
            title: "Premye: estati ou Brezil, epi Mercosur pa aplike",
            body: "Ou dwe pwouve rezidans oswa estati migratwa brezilyen ou (rezidans, refij, selon ka ou) oswa prèv antre legal. Rezidans brezilyen pa bay rezidans chilyen: kategori Mercosur a se selon nasyonalite peyi akò yo, pa selon kote w ap viv. Ayiti pa ladan l."
          },
          {
            ...chileVisitStep,
            body: `${chileVisitStep.body} Konsila selon eta ou: São Paulo (Avenida Paulista N.º 1009, Conj. 1001, +55 11 3286 7600, saopaulo@consulado.gob.cl), Porto Alegre (Rua Padre Chagas 79, Conj. 602, +55 51 3346 4189, portoalegre@consulado.gob.cl), Brasília (brasilia@consulado.gob.cl) oswa Río de Janeiro (riodejaneiro@consulado.gob.cl). Randevou São Paulo a fèt sou platfòm ofisyèl la: pa achte lè a nan men moun.`
          },
          {
            ...chileResidenceStep,
            body: `${chileResidenceStep.body} Dokiman brezilyen an pòtigè bezwen tradiksyon ofisyèl (SERMIG eksepte sèlman espanyòl ak anglè) epi apostiy/legalizasyon.`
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
            body: "Permanencia Transitoria (vizit) pa pèmèt travay peye, sof pèmi eksepsyonèl SERMIG, epi an jeneral ou pa ka mande rezidans anndan Chili. Eksepsyon yo limite: lyen fanmi ak Chilyen oswa rezidan definitif, depandan yon titilè Rezidans Tanporè, rezon imanitè oswa lòt ka lalwa defini. Pa travay san otorizasyon: sa ka gate dosye ou."
          },
          chileFamilyStep,
          {
            title: "Apre rezidans lan: kat idantite, RUN/RUT, ClaveÚnica",
            body: "Lòd la se: pèmi rezidans SERMIG anvan, apre kat idantite etranje nan Registro Civil (mande randevou nan 30 jou apre rezidans lan kòmanse). Nimewo RUN ki sou kat la se menm nimewo RUT la pou taks. Avèk kat la ou ka jwenn ClaveÚnica, CuentaRUT, kontra fòmèl ak lokasyon fòmèl. Gade paj enfòmasyon Chili a pou dokiman, travay, kay, sante, biznis ak lekòl pitit ou."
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
          "Depi yon lòt peyi, règ yo menm: viza vizit anvan, rezidans SERMIG depi deyò si ou gen kategori. Men kijan pou w kòmanse pwòp.",
        steps: [
          {
            title: "Premye: konsila ki responsab la ak estati ou",
            body: "Chèche konsila chilyen ki responsab zòn ou nan anyè ofisyèl la. Si pa gen konsila nan peyi sa a, mande OIRS Ministè Relasyon Eksteryè a ki biwo ki responsab anvan ou peye oswa vwayaje. Ou dwe pwouve rezidans/estati nan peyi sa a oswa prèv ou te antre legalman la."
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
