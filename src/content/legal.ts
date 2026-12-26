import type { Locale } from "@/types/domain";

export const LEGAL_ENTITY = {
  name: "Vwayaj ayisyen",
  type: "Ltda.",
  country: "Brasil",
  publicAddress: "São Paulo, Brasil",
  email: {
    support: "support@vwayajayisyen.com",
    legal: "legal@vwayajayisyen.com"
  }
} as const;

export const LEGAL_VERSIONS = {
  terms: "terms-2026-09-04-v5",
  privacy: "privacy-2026-09-04-v5",
  cookies: "cookies-2026-09-04-v5",
  security: "security-2026-09-04-v1",
  payments: "payments-2026-09-04-v1"
} as const;

export const PUBLISHED_LEGAL_DOCUMENTS = [
  "terms",
  "privacy",
  "security",
  "payments",
  "cookies"
] as const;
export const LEGAL_NAV_DOCUMENTS = ["terms", "privacy", "security", "payments"] as const;
export type PublishedLegalDocument = (typeof PUBLISHED_LEGAL_DOCUMENTS)[number];
export type OfficialLegalLocale = "ht" | "es" | "pt";

export type LegalSection = {
  id: string;
  title: string;
  paragraphs: readonly string[];
  items?: readonly string[];
};

export type LegalDocumentContent = {
  title: string;
  kicker: string;
  summary: string;
  version: string;
  effectiveDate: string;
  updatedLabel: string;
  versionLabel: string;
  languageNotice: string;
  languageLabel: string;
  contactTitle: string;
  sections: readonly LegalSection[];
};

const sharedSpanish = {
  kicker: "Documento legal oficial",
  updatedLabel: "Vigente desde",
  versionLabel: "Versión",
  languageLabel: "Idiomas jurídicos oficiales",
  languageNotice:
    "Las versiones en español y portugués son oficiales y equivalentes. Las demás traducciones facilitan la lectura.",
  contactTitle: "Contacto legal y soporte",
  effectiveDate: "25 de agosto de 2026"
} as const;

const sharedPortuguese = {
  kicker: "Documento jurídico oficial",
  updatedLabel: "Em vigor desde",
  versionLabel: "Versão",
  languageLabel: "Idiomas jurídicos oficiais",
  languageNotice:
    "As versões em espanhol e português são oficiais e equivalentes. As demais traduções facilitam a leitura.",
  contactTitle: "Contato jurídico e suporte",
  effectiveDate: "25 de agosto de 2026"
} as const;

const spanishTerms: LegalDocumentContent = {
  ...sharedSpanish,
  title: "Condiciones de uso",
  summary:
    "Estas condiciones regulan el uso de las guías públicas de Vwayaj Ayisyen y sus enlaces a fuentes oficiales.",
  version: LEGAL_VERSIONS.terms,
  sections: [
    {
      id: "operator",
      title: "1. Operador",
      paragraphs: [
        `${LEGAL_ENTITY.name}, entidad de tipo ${LEGAL_ENTITY.type} en ${LEGAL_ENTITY.country}, opera este sitio desde ${LEGAL_ENTITY.publicAddress}.`,
        `Soporte: ${LEGAL_ENTITY.email.support}. Asuntos legales y de privacidad: ${LEGAL_ENTITY.email.legal}.`
      ]
    },
    {
      id: "service",
      title: "2. Servicio público de información",
      paragraphs: [
        "Vwayaj Ayisyen ofrece orientaciones generales y enlaces oficiales para ayudar a la comunidad haitiana a preparar un proyecto de viaje, residencia, trabajo, estudios o protección.",
        "El sitio no ofrece cuentas, pagos, carga de documentos, asesoría individual ni representación. No somos una embajada, consulado, oficina de inmigración u organismo gubernamental."
      ]
    },
    {
      id: "accuracy",
      title: "3. Fuentes y decisiones",
      paragraphs: [
        "Indicamos la fuente y la fecha de revisión de los enlaces, pero las autoridades pueden cambiar requisitos, disponibilidad, precios o procedimientos sin aviso a Vwayaj Ayisyen.",
        "Comprueba siempre la página oficial antes de solicitar, pagar, entregar documentos o viajar. El sitio no determina elegibilidad ni garantiza visas, permisos, empleo, admisión, plazos o resultados."
      ]
    },
    {
      id: "external",
      title: "4. Sitios externos y uso permitido",
      paragraphs: [
        "Los sitios externos aplican sus propias condiciones y políticas. Un enlace identifica una fuente útil; no crea una asociación ni una garantía.",
        "No uses el sitio para fraude, suplantación, extracción abusiva de contenido, interferencia con la seguridad o actividades que vulneren la ley o derechos de terceros."
      ]
    },
    {
      id: "changes",
      title: "5. Cambios y contacto",
      paragraphs: [
        "Podemos corregir, actualizar o retirar contenido para mantener las guías útiles y seguras. La versión y la fecha vigentes aparecen en esta página.",
        `Para preguntas generales, escribe a ${LEGAL_ENTITY.email.support}.`
      ]
    }
  ]
};

const portugueseTerms: LegalDocumentContent = {
  ...sharedPortuguese,
  title: "Termos de uso",
  summary:
    "Estes termos regulam o uso dos guias públicos Vwayaj Ayisyen e de seus links para fontes oficiais.",
  version: LEGAL_VERSIONS.terms,
  sections: [
    {
      id: "operator",
      title: "1. Operador",
      paragraphs: [
        `${LEGAL_ENTITY.name}, entidade do tipo ${LEGAL_ENTITY.type} no ${LEGAL_ENTITY.country}, opera este site a partir de ${LEGAL_ENTITY.publicAddress}.`,
        `Suporte: ${LEGAL_ENTITY.email.support}. Assuntos jurídicos e de privacidade: ${LEGAL_ENTITY.email.legal}.`
      ]
    },
    {
      id: "service",
      title: "2. Serviço público de informação",
      paragraphs: [
        "Vwayaj Ayisyen oferece orientações gerais e links oficiais para ajudar a comunidade haitiana a preparar um projeto de viagem, residência, trabalho, estudos ou proteção.",
        "O site não oferece contas, pagamentos, envio de documentos, orientação individual ou representação. Não somos embaixada, consulado, órgão de imigração ou entidade governamental."
      ]
    },
    {
      id: "accuracy",
      title: "3. Fontes e decisões",
      paragraphs: [
        "Indicamos a fonte e a data de revisão dos links, mas as autoridades podem alterar requisitos, disponibilidade, preços ou procedimentos sem aviso à Vwayaj Ayisyen.",
        "Confira sempre a página oficial antes de solicitar, pagar, entregar documentos ou viajar. O site não determina elegibilidade nem garante vistos, permissões, emprego, admissão, prazos ou resultados."
      ]
    },
    {
      id: "external",
      title: "4. Sites externos e uso permitido",
      paragraphs: [
        "Os sites externos aplicam seus próprios termos e políticas. Um link identifica uma fonte útil; não cria associação nem garantia.",
        "Não use o site para fraude, falsidade de identidade, extração abusiva de conteúdo, interferência na segurança ou atividades que violem a lei ou direitos de terceiros."
      ]
    },
    {
      id: "changes",
      title: "5. Alterações e contato",
      paragraphs: [
        "Podemos corrigir, atualizar ou retirar conteúdo para manter os guias úteis e seguros. A versão e a data vigentes aparecem nesta página.",
        `Para perguntas gerais, escreva para ${LEGAL_ENTITY.email.support}.`
      ]
    }
  ]
};

const spanishPrivacy: LegalDocumentContent = {
  ...sharedSpanish,
  title: "Política de privacidad",
  summary:
    "Vwayaj Ayisyen funciona como una guía pública sin cuentas, pagos, formularios ni carga de documentos.",
  version: LEGAL_VERSIONS.privacy,
  sections: [
    {
      id: "responsible",
      title: "1. Responsable",
      paragraphs: [
        `${LEGAL_ENTITY.name}, en ${LEGAL_ENTITY.publicAddress}, es responsable del tratamiento descrito en esta política.`,
        `Consultas de privacidad: ${LEGAL_ENTITY.email.legal}.`
      ]
    },
    {
      id: "site-data",
      title: "2. Datos al visitar el sitio",
      paragraphs: [
        "No creamos perfiles de usuario ni pedimos pasaportes, identificaciones, expedientes migratorios, datos bancarios o información médica.",
        "El servicio de alojamiento puede procesar información básica de una visita, como dirección de red, fecha, página solicitada y navegador, para entregar y proteger el sitio."
      ]
    },
    {
      id: "email",
      title: "3. Cuando nos escribes",
      paragraphs: [
        "Si envías un correo, recibimos la dirección, el asunto y el contenido que decidas incluir para responder a tu solicitud.",
        "No envíes documentos personales o expedientes migratorios por correo. Puedes solicitar información sobre tus datos o su eliminación mediante el contacto legal."
      ]
    },
    {
      id: "external",
      title: "4. Enlaces oficiales externos",
      paragraphs: [
        "Al abrir una fuente gubernamental, sales de Vwayaj Ayisyen. La autoridad externa aplica su propia política de privacidad y decide qué información necesita para su trámite."
      ]
    },
    {
      id: "updates",
      title: "5. Actualizaciones",
      paragraphs: [
        "Actualizaremos esta política antes de habilitar una función que cambie de forma relevante el tratamiento de datos. La fecha y versión vigentes aparecen arriba."
      ]
    }
  ]
};

const portuguesePrivacy: LegalDocumentContent = {
  ...sharedPortuguese,
  title: "Política de privacidade",
  summary:
    "Vwayaj Ayisyen funciona como um guia público sem contas, pagamentos, formulários ou envio de documentos.",
  version: LEGAL_VERSIONS.privacy,
  sections: [
    {
      id: "responsible",
      title: "1. Responsável",
      paragraphs: [
        `${LEGAL_ENTITY.name}, em ${LEGAL_ENTITY.publicAddress}, é responsável pelo tratamento descrito nesta política.`,
        `Consultas de privacidade: ${LEGAL_ENTITY.email.legal}.`
      ]
    },
    {
      id: "site-data",
      title: "2. Dados ao visitar o site",
      paragraphs: [
        "Não criamos perfis de usuário nem solicitamos passaportes, documentos de identidade, processos migratórios, dados bancários ou informações médicas.",
        "O serviço de hospedagem pode processar informações básicas de uma visita, como endereço de rede, data, página solicitada e navegador, para entregar e proteger o site."
      ]
    },
    {
      id: "email",
      title: "3. Quando você escreve",
      paragraphs: [
        "Se você envia um e-mail, recebemos o endereço, o assunto e o conteúdo que decidir incluir para responder à solicitação.",
        "Não envie documentos pessoais ou processos migratórios por e-mail. Você pode solicitar informações sobre seus dados ou sua eliminação pelo contato jurídico."
      ]
    },
    {
      id: "external",
      title: "4. Links oficiais externos",
      paragraphs: [
        "Ao abrir uma fonte governamental, você sai da Vwayaj Ayisyen. A autoridade externa aplica sua própria política de privacidade e decide quais informações precisa para o processo."
      ]
    },
    {
      id: "updates",
      title: "5. Atualizações",
      paragraphs: [
        "Atualizaremos esta política antes de habilitar uma função que altere de forma relevante o tratamento de dados. A data e a versão vigentes aparecem acima."
      ]
    }
  ]
};

const spanishCookies: LegalDocumentContent = {
  ...sharedSpanish,
  title: "Política de cookies y almacenamiento local",
  summary: "El sitio público no utiliza cookies de cuenta, publicidad o personalización.",
  version: LEGAL_VERSIONS.cookies,
  sections: [
    {
      id: "current-use",
      title: "1. Uso actual",
      paragraphs: [
        "Vwayaj Ayisyen no ofrece inicio de sesión y no utiliza cookies de cuenta, publicidad o seguimiento comercial.",
        "La preferencia de idioma forma parte de la dirección de la página y no necesita una cuenta."
      ]
    },
    {
      id: "pwa",
      title: "2. Aplicación instalable y uso sin conexión",
      paragraphs: [
        "Si instalas la aplicación o visitas páginas compatibles, el navegador puede guardar archivos del sitio en tu dispositivo para mejorar la carga y mostrar una pantalla sin conexión.",
        "Puedes borrar estos archivos desde la configuración del navegador o desinstalando la aplicación."
      ]
    },
    {
      id: "external",
      title: "3. Sitios externos",
      paragraphs: [
        "Las fuentes gubernamentales que abres desde las guías pueden utilizar sus propias cookies y aplican sus respectivas políticas."
      ]
    },
    {
      id: "changes",
      title: "4. Cambios",
      paragraphs: [
        "Esta política se actualizará antes de introducir cookies opcionales o finalidades nuevas."
      ]
    }
  ]
};

const portugueseCookies: LegalDocumentContent = {
  ...sharedPortuguese,
  title: "Política de cookies e armazenamento local",
  summary: "O site público não utiliza cookies de conta, publicidade ou personalização.",
  version: LEGAL_VERSIONS.cookies,
  sections: [
    {
      id: "current-use",
      title: "1. Uso atual",
      paragraphs: [
        "Vwayaj Ayisyen não oferece login e não utiliza cookies de conta, publicidade ou rastreamento comercial.",
        "A preferência de idioma faz parte do endereço da página e não exige uma conta."
      ]
    },
    {
      id: "pwa",
      title: "2. Aplicativo instalável e uso offline",
      paragraphs: [
        "Se você instalar o aplicativo ou visitar páginas compatíveis, o navegador pode guardar arquivos do site no dispositivo para melhorar o carregamento e mostrar uma tela offline.",
        "Você pode apagar esses arquivos nas configurações do navegador ou desinstalando o aplicativo."
      ]
    },
    {
      id: "external",
      title: "3. Sites externos",
      paragraphs: [
        "As fontes governamentais abertas a partir dos guias podem usar seus próprios cookies e aplicam as respectivas políticas."
      ]
    },
    {
      id: "changes",
      title: "4. Alterações",
      paragraphs: [
        "Esta política será atualizada antes da introdução de cookies opcionais ou novas finalidades."
      ]
    }
  ]
};

const sharedHaitian = {
  kicker: "Dokiman legal",
  updatedLabel: "Dat li kòmanse",
  versionLabel: "Vèsyon",
  languageLabel: "Lang dokiman an",
  languageNotice:
    "Vèsyon an kreyòl ayisyen se vèsyon sit la itilize. Li sèvi pou sèvis yo ak kont yo.",
  contactTitle: "Kontak legal ak èd",
  effectiveDate: "4 septanm 2026"
} as const;

const haitianTerms: LegalDocumentContent = {
  ...sharedHaitian,
  title: "Kondisyon itilizasyon",
  summary: "Kondisyon sa yo esplike règ yo. Règ yo se pou gid yo, kont yo ak èd nou bay la.",
  version: LEGAL_VERSIONS.terms,
  sections: [
    {
      id: "operator",
      title: "1. Kilès ki opere sèvis la",
      paragraphs: [
        `${LEGAL_ENTITY.name} se yon antite ${LEGAL_ENTITY.type} nan ${LEGAL_ENTITY.country}. Li opere sèvis la depi ${LEGAL_ENTITY.publicAddress}.`,
        `Pou èd, ekri ${LEGAL_ENTITY.email.support}. Pou kesyon legal oswa konfidansyalite, ekri ${LEGAL_ENTITY.email.legal}.`
      ]
    },
    {
      id: "service",
      title: "2. Sa sèvis la fè",
      paragraphs: [
        "Vwayaj Ayisyen bay enfòmasyon jeneral. Li ka ede ou konprann yon demach pou Chili oswa Brezil. Li ka ede ou prepare demach la tou. Sa fèt sèlman lè sèvis sa a aktive klè.",
        "Vwayaj Ayisyen pa òganize vwayaj nan okenn sikonstans. Nou pa achte tikè. Nou pa fè rezèvasyon. Nou pa chwazi wout vwayaj. Nou pa transpòte moun.",
        "Nou pa yon anbasad. Nou pa yon konsila. Nou pa yon biwo imigrasyon. Nou pa ka garanti viza, rezidans oswa travay. Nou pa ka garanti antre nan yon peyi, yon delè oswa yon rezilta."
      ]
    },
    {
      id: "acceptance",
      title: "3. Lè ou aksepte kondisyon yo",
      paragraphs: [
        "Ou itilize sit la? Ou kreye yon kont? Ou mande yon sèvis? Lè sa a, ou dakò suiv kondisyon sa yo. Ou pa dakò? Ou dwe sispann sèvi ak fonksyon ki konsène a.",
        "Gen yon kondisyon espesifik pou yon sèvis? Li ap parèt klè anvan sèvis la. Kondisyon sa a ka konplete kondisyon jeneral sa yo."
      ]
    },
    {
      id: "accounts",
      title: "4. Kont ou ak imèl ou",
      paragraphs: [
        "Lè enskripsyon aktive, kont la ka louvri touswit. Sa rann aksè a pi fasil. Ou dwe verifye imèl ou nan 24 èdtan. Klike sou lyen nou voye ba ou a.",
        "Ou dwe bay enfòmasyon ki kòrèk. Pwoteje modpas ou. Pa kite yon lòt moun sèvi ak kont ou san otorizasyon."
      ]
    },
    {
      id: "assistance",
      title: "5. Limit èd nou an",
      paragraphs: [
        "Lè èd viza disponib, nou ka ede ou òganize enfòmasyon dosye a. Nou ka ede ou òganize etap yo tou. Men se otorite konsilè oswa migratwa a sèlman ki deside.",
        "Nou pa garanti viza. Nou pa garanti randevou, delè, travay oswa admisyon. Nou pa garanti rezilta."
      ]
    },
    {
      id: "accuracy",
      title: "6. Enfòmasyon ak desizyon",
      paragraphs: [
        "Règ gouvènman yo ka chanje. Pri yo ka chanje. Pwosedi yo ka chanje tou. Verifye enfòmasyon aktyèl la ak otorite ki responsab la. Fè sa anvan ou peye, remèt papye oswa achte tikè.",
        "Ou klike sou yon bouton pou fè demach la poukont ou? Bouton an mennen ou nan yon sèvis ekstèn. Sit ekstèn nan gen pwòp kondisyon li. Li gen pwòp règ konfidansyalite li tou."
      ]
    },
    {
      id: "conduct",
      title: "7. Sa ou pa dwe fè",
      paragraphs: [
        "Pa sèvi ak sit la pou fwod. Pa vòlè idantite moun. Pa antre nan kont yon lòt moun. Pa voye kontni ilegal. Pa deranje sekirite sèvis la.",
        "Ou vyole règ sa yo? Nou ka limite kont ou. Nou ka fèmen li tou. Nou ap pran mezi ki bon pou pwoteje sèvis la ak itilizatè yo."
      ]
    },
    {
      id: "external-services",
      title: "8. Lyen ki mennen deyò sit la",
      paragraphs: [
        "Gen lyen pou anbasad ak konsila. Gen lyen pou sèvis gouvènman ak WhatsApp tou. Lyen sa yo mennen ou deyò Vwayaj Ayisyen. Chak sèvis ekstèn gen pwòp règ li. Li gen pwòp règ konfidansyalite li tou.",
        "Gen yon lyen sou sit la pa vle di nou kontwole sit sa a. Li pa vle di nou garanti enfòmasyon li yo. Li pa vle di nou garanti disponiblite oswa desizyon li yo tou."
      ]
    },
    {
      id: "availability",
      title: "9. Chanjman nan sèvis la",
      paragraphs: [
        "Nou ka korije yon fonksyon. Nou ka mete li ajou. Nou ka ajoute oswa retire yon fonksyon tou. Sa ka fèt pou sekirite, antretyen oswa amelyorasyon.",
        "Nou fè efò pou platfòm nan toujou disponib. Men nou pa pwomèt li pap janm gen pann. Nou pa pwomèt li pap janm gen reta teknik tou."
      ]
    },
    {
      id: "updates-contact",
      title: "10. Chanjman ak kontak",
      paragraphs: [
        "Nou ka mete kondisyon sa yo ajou. Sa fèt lè sèvis la chanje. Sa fèt lè obligasyon nou yo chanje tou. Dat ak nimewo vèsyon anlè paj la montre dokiman ki an vigè a.",
        `Ou gen kesyon sou kondisyon sa yo? Ekri ${LEGAL_ENTITY.email.legal}. Pou èd jeneral, ekri ${LEGAL_ENTITY.email.support}.`
      ]
    }
  ]
};

const haitianSecurity: LegalDocumentContent = {
  ...sharedHaitian,
  title: "Sekirite",
  summary:
    "Gid sa a esplike kijan pou pwoteje kont ou. Li esplike kijan pou pwoteje papye ou, lajan ou ak mesaj ou tou.",
  version: LEGAL_VERSIONS.security,
  sections: [
    {
      id: "responsibility",
      title: "1. Sekirite se responsabilite tout moun",
      paragraphs: [
        "Vwayaj Ayisyen itilize mezi teknik ak òganizasyonèl pou pwoteje sèvis la. Ou dwe pran bon abitid tou. Pwoteje aparèy ou, kont ou ak enfòmasyon ou.",
        "Okenn sistèm pa retire tout risk. Rete vijilan. Atansyon lè yon mesaj mande ou aji rapid. Atansyon lè li mande lajan oswa papye prive."
      ]
    },
    {
      id: "passwords",
      title: "2. Modpas ou ak kont ou",
      paragraphs: [
        "Chwazi yon modpas long. Pa sèvi ak menm modpas la sou lòt sèvis. Pa bay pèsonn modpas ou. Pa bay li menm si moun nan di li travay pou Vwayaj Ayisyen.",
        "Dekonekte sou aparèy piblik. Dekonekte sou aparèy ou pataje tou. Ou panse yon lòt moun antre nan kont ou? Chanje modpas la touswit."
      ]
    },
    {
      id: "verification",
      title: "3. Imèl ak kòd verifikasyon",
      paragraphs: [
        "Pa pataje kòd ou. Pa pataje lyen koneksyon oswa lyen verifikasyon imèl. Ekip nou an pap mande ou voye yon kòd prive nan WhatsApp.",
        "Anvan ou klike sou yon lyen, verifye de bagay. Gade adrès moun ki voye mesaj la. Gade adrès sit la tou."
      ]
    },
    {
      id: "documents",
      title: "4. Papye pèsonèl ou",
      paragraphs: [
        "Pa voye paspò ou nan yon gwoup. Pa voye kat idantite, dosye migrasyon oswa enfòmasyon medikal. Pa voye done bank ou nan yon mesaj ki pa pwoteje.",
        "Yon sèvis mande ou yon papye? Verifye poukisa li bezwen li. Verifye kiyès k ap resevwa li. Verifye si mwayen an sekirize."
      ]
    },
    {
      id: "messages",
      title: "5. WhatsApp ak rezo sosyal",
      paragraphs: [
        "Yon foto pwofil pa pwouve yon kont ofisyèl. Yon logo pa pwouve li tou. Sèvi sèlman ak nimewo ak lyen ki sou platfòm Vwayaj Ayisyen an.",
        "Pa kwè mesaj ki garanti viza oswa travay. Pa kwè mesaj ki garanti papye oswa randevou pou yon peman rapid."
      ]
    },
    {
      id: "phishing",
      title: "6. Fo sit ak fo lyen",
      paragraphs: [
        "Li adrès entènèt la anvan ou antre enfòmasyon. Yon ti chanjman nan non domèn nan ka mennen ou sou yon fo sit.",
        "Pa telechaje yon fichye yon moun enkoni voye ba ou. Pa telechaje yon aplikasyon li voye ba ou pou fini yon demach."
      ]
    },
    {
      id: "money",
      title: "7. Pwoteje lajan ou",
      paragraphs: [
        "Pa fè peman sou yon kont pèsonèl. Pa sèvi ak yon metòd ki pa nan enstriksyon ofisyèl sèvis la. Mande yon resi. Resi a dwe di ki sèvis ou peye.",
        "Ou peye pou èd pa vle di ou achte yon viza. Peman an pa ka fòse yon otorite deside."
      ]
    },
    {
      id: "devices",
      title: "8. Telefòn, òdinatè ak rezo",
      paragraphs: [
        "Mete sistèm ou ajou. Mete navigatè ou ajou tou. Sèvi ak yon kòd pou fèmen ekran an. Pa antre done sansib sou yon rezo piblik ou pa fè konfyans.",
        "Pa kite foto papye ou san pwoteksyon. Pa kite yo nan galri yon aparèy lòt moun ka itilize."
      ]
    },
    {
      id: "report",
      title: "9. Si yon moun twonpe ou",
      paragraphs: [
        `Yon moun sèvi ak non Vwayaj Ayisyen pou twonpe ou? Sove prèv la. Pa pataje li piblikman. Ekri ${LEGAL_ENTITY.email.support}.`,
        "Gen vòl lajan, menas oswa vòl idantite? Kontakte sèvis lokal ki responsab la tou."
      ]
    },
    {
      id: "emergency",
      title: "10. Lè gen yon ijans",
      paragraphs: [
        "Vwayaj Ayisyen pa yon sèvis ijans. Lavi, sante oswa sekirite yon moun an danje? Kontakte sèvis ijans kote moun nan ye a. Oswa kontakte otorite lokal la.",
        "Pa tann yon repons sou sit la pou yon ijans. Pa tann yon repons sou WhatsApp tou."
      ]
    }
  ]
};

const haitianPayments: LegalDocumentContent = {
  ...sharedHaitian,
  title: "Peman",
  summary:
    "Règ sa yo esplike sa pou verifye. Verifye anvan ou peye. Verifye pandan ou ap peye. Verifye apre ou fin peye tou.",
  version: LEGAL_VERSIONS.payments,
  sections: [
    {
      id: "current-status",
      title: "1. Peman sou sit la kounye a",
      paragraphs: [
        "Vwayaj Ayisyen pa resevwa peman dirèkteman sou sit la kounye a. Li pa trete peman sou sit la tou. Yon ekran mande kat oswa transfè sou sit la? Pa konsidere li aktif. Tann yon avi klè nan men nou.",
        "Nou pa vann tikè avyon. Nou pa vann rezèvasyon vwayaj. Nou pa vann viza oswa randevou gouvènman."
      ]
    },
    {
      id: "service-scope",
      title: "2. Sa yon sèvis peye dwe esplike",
      paragraphs: [
        "Anvan ou peye, ou dwe wè non sèvis la. Ou dwe wè sa li gen ladan l. Ou dwe wè sa li pa gen ladan l tou. Ou dwe wè pri a ak etap ki vin apre yo.",
        "Pa peye sou yon pwomès oral sèlman. Pwomès la dwe mache ak deskripsyon sèvis la."
      ]
    },
    {
      id: "government-fees",
      title: "3. Frè gouvènman ak frè sèvis",
      paragraphs: [
        "Frè konsila oswa anbasad se yon bagay. Frè èd Vwayaj Ayisyen se yon lòt bagay. Chak peman dwe di kiyès k ap resevwa li. Li dwe di rezon peman an tou.",
        "Pri yon otorite ka chanje. Metòd peman li ka chanje tou. Verifye yo sou paj otorite a anvan ou peye."
      ]
    },
    {
      id: "authorized-methods",
      title: "4. Kijan ou ka peye",
      paragraphs: [
        "Si peman aktive, sèvi sèlman ak metòd ki nan òf ofisyèl la. Oswa sèvi ak metòd ki nan fakti ofisyèl la. Yon moun voye ou yon kont nan yon mesaj? Pa transfere lajan san verifye.",
        "Non moun k ap resevwa lajan an dwe mache ak enstriksyon peman an. Non antite a dwe mache tou."
      ]
    },
    {
      id: "receipts",
      title: "5. Resi ak prèv peman",
      paragraphs: [
        "Kenbe fakti a ak resi a. Kenbe dat la, kantite lajan an ak referans tranzaksyon an. Pa pibliye prèv ki montre done bank ou. Pa pibliye enfòmasyon pèsonèl ou tou.",
        "Resi a dwe di ki sèvis ou te peye. Men resi a pa pwouve yo ap apwouve viza ou."
      ]
    },
    {
      id: "no-guarantee",
      title: "6. Peman pa garanti rezilta",
      paragraphs: [
        "Okenn peman pa garanti viza. Li pa garanti rezidans, travay, randevou oswa admisyon. Li pa garanti delè oswa yon desizyon favorab tou.",
        "Se otorite ki responsab la ki analize dosye a. Se li ki pran desizyon final la."
      ]
    },
    {
      id: "cancellation-refund",
      title: "7. Anilasyon ak ranbousman",
      paragraphs: [
        "Lè yon sèvis peye aktive, kondisyon anilasyon yo dwe parèt anvan peman an. Kondisyon ranbousman yo dwe parèt anvan tou. Li yo byen. Yon pwen pa klè? Poze kesyon.",
        "Ou te peye yon otorite ekstèn? Frè sa a ka suiv règ ranbousman otorite sa a."
      ]
    },
    {
      id: "disputes",
      title: "8. Si gen erè nan yon peman",
      paragraphs: [
        `Ou remake yon erè? Pa voye done kat ou pa imèl oswa WhatsApp. Ekri ${LEGAL_ENTITY.email.support}. Bay referans ki pa sansib la sèlman.`,
        "Pa fè menm peman an plizyè fwa. Tann konfimasyon an anvan."
      ]
    },
    {
      id: "fraud",
      title: "9. Fo demann peman",
      paragraphs: [
        "Yon moun mete presyon sou ou? Sispann. Li mande yon kòd sekrè? Sispann. Li pwomèt yon rezilta garanti? Sispann. Verifye demann lan ak kontak ki sou sit la.",
        "Vwayaj Ayisyen pap mande modpas bank ou. Li pap mande kòd verifikasyon kont finansye ou tou."
      ]
    },
    {
      id: "updates",
      title: "10. Chanjman ki vin apre",
      paragraphs: [
        "N ap mete paj sa a ajou anvan nou aktive peman sou platfòm nan. Nimewo vèsyon ak dat ki anlè a ap montre règ ki an vigè yo.",
        `Ou gen kesyon sou yon sèvis oswa yon peman? Ekri ${LEGAL_ENTITY.email.support}.`
      ]
    }
  ]
};

const haitianPrivacy: LegalDocumentContent = {
  ...sharedHaitian,
  title: "Règleman konfidansyalite",
  summary:
    "Règleman sa a esplike done nou itilize. Done yo se pou kont, pwofil, sekirite ak kominikasyon.",
  version: LEGAL_VERSIONS.privacy,
  sections: [
    {
      id: "responsible",
      title: "1. Kiyès ki responsab done yo",
      paragraphs: [
        `${LEGAL_ENTITY.name} nan ${LEGAL_ENTITY.publicAddress} responsab done yo. Règleman sa a esplike tretman done yo.`,
        `Ou gen yon kesyon sou done ou? Ou gen yon demann? Ekri ${LEGAL_ENTITY.email.legal}.`
      ]
    },
    {
      id: "account-data",
      title: "2. Done kont ou ak pwofil ou",
      paragraphs: [
        "Pou konekte, Google voye nou idantifyan kont la. Li voye non ou, imèl verifye ou ak foto Google ou tou. Nou pa resevwa ni estoke modpas Google ou.",
        "Nan pwofil la, ou ka ajoute non ou. Ou ka modifye non ou, foto pwofil ou ak nimewo kontak ou. Ou ka mete peyi kote ou rete, dat nesans ak preferans notifikasyon tou. Imèl Google la rete sèlman pou lekti sou sit la. Nou kenbe lis nouvèl ou chwazi anrejistre yo tou.",
        "Pa mete paspò ou nan foto pwofil la. Pa mete nimewo idantite, dosye migrasyon oswa done medikal. Pa mete papye prive ladan l tou."
      ]
    },
    {
      id: "purpose",
      title: "3. Poukisa nou itilize done yo",
      paragraphs: [
        "Nou itilize done sa yo pou louvri kont la. Nou itilize yo pou pwoteje kont la tou. Yo ede nou montre pwofil la epi pèsonalize li. Yo ede nou kenbe preferans ou ak nouvèl ou anrejistre yo. Yo ede nou reponn èd epi anpeche abi.",
        "Nou pa vann done pwofil ou. Founisè koneksyon, imèl ak lojman ka trete done teknik. Done sa yo nesesè pou bay sèvis la epi pwoteje li."
      ]
    },
    {
      id: "whatsapp",
      title: "4. WhatsApp ak lòt sit",
      paragraphs: [
        "Ou peze yon bouton WhatsApp? Ou kite Vwayaj Ayisyen. Mesaj ki prepare a pa dwe gen non konplè ou. Li pa dwe gen paspò, estati migratwa oswa lòt done sansib.",
        "Pa voye papye pèsonèl sou WhatsApp. WhatsApp gen pwòp règ li. Paj gouvènman yo gen pwòp règ yo tou."
      ]
    },
    {
      id: "rights",
      title: "5. Chwa ak dwa ou",
      paragraphs: [
        "Ou ka mande aksè a done kont ou. Ou ka mande koreksyon oswa efasman tou. Fè demann lan ak kontak legal la. Nou ka bezwen verifye idantite ou. Nou pap mande plis done pase sa ki nesesè.",
        "N ap mete règleman sa a ajou anvan nou aktive yon fonksyon nouvo. Sa fèt si fonksyon an chanje fason nou trete done pèsonèl anpil."
      ]
    }
  ]
};

const haitianCookies: LegalDocumentContent = {
  ...sharedHaitian,
  title: "Cookies ak depo sou aparèy ou",
  summary:
    "Aplikasyon entènèt la itilize depo ki nesesè. Depo a sèvi pou sesyon, sekirite, akèy ak preferans aparèy la.",
  version: LEGAL_VERSIONS.cookies,
  sections: [
    {
      id: "necessary",
      title: "1. Cookies ki nesesè",
      paragraphs: [
        "Ou konekte ak Google? Sèvis koneksyon an itilize cookies sekirize. Sit la itilize cookies sekirize tou. Yo nesesè pou kenbe sesyon an. Cookies sa yo pa sèvi pou piblisite sou Vwayaj Ayisyen.",
        "Nou itilize depo lokal sèlman pou sonje etap akèy aplikasyon an. Nou sonje si ou te kontinye kòm envite tou."
      ]
    },
    {
      id: "device-storage",
      title: "2. Depo sou aparèy la",
      paragraphs: [
        "Nou sonje si ou deja wè splash ak onboarding lan. Nou sonje si ou kontinye kòm envite. Nou sonje si envitasyon pou enstale aplikasyon an te parèt tou.",
        "Navigatè a ka kenbe dosye piblik yo. Konsa, aplikasyon an louvri pi vit. Li ka montre yon paj lè entènèt la koupe tou."
      ]
    },
    {
      id: "control",
      title: "3. Sa ou ka fè",
      paragraphs: [
        "Ou ka efase done sit la nan paramèt navigatè ou. Oswa ou ka dezinstale PWA a. Sa ka dekonekte kont la. Onboarding lan ka parèt ankò tou.",
        "Paj gouvènman ou louvri yo ka itilize pwòp cookies pa yo. WhatsApp ka itilize pwòp cookies pa li tou."
      ]
    }
  ]
};

const legalContent: Record<
  OfficialLegalLocale,
  Partial<Record<PublishedLegalDocument, LegalDocumentContent>>
> = {
  ht: {
    terms: haitianTerms,
    privacy: haitianPrivacy,
    security: haitianSecurity,
    payments: haitianPayments,
    cookies: haitianCookies
  },
  es: { terms: spanishTerms, privacy: spanishPrivacy, cookies: spanishCookies },
  pt: { terms: portugueseTerms, privacy: portuguesePrivacy, cookies: portugueseCookies }
};

export function isPublishedLegalDocument(value: string): value is PublishedLegalDocument {
  return PUBLISHED_LEGAL_DOCUMENTS.some((document) => document === value);
}

export function getOfficialLegalLocale(locale: Locale): OfficialLegalLocale {
  void locale;
  return "ht";
}

export function getLegalDocumentContent(
  document: PublishedLegalDocument,
  locale: Locale,
  version: string = LEGAL_VERSIONS[document]
): LegalDocumentContent | null {
  const content = legalContent[getOfficialLegalLocale(locale)][document];
  return content?.version === version ? content : null;
}
