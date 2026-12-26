import type { AgencyDestination } from "@/content/agency";

/**
 * Información concreta de destino (Chile/Brasil) en criollo simple.
 * Fuente: investigación verificada el 25-12-2026 (fuentes oficiales).
 * Lo no verificado no se publica como cifra: se manda a verificar.
 */
export type DestinationTopic = {
  id: string;
  title: string;
  image: string;
  imageAlt: string;
  intro: string;
  items: readonly { title: string; body: string }[];
  sourceLabel: string;
  sourceUrl: string;
};

export const DESTINATION_INFO: Record<AgencyDestination, readonly DestinationTopic[]> = {
  brazil: [
    {
      id: "documents",
      title: "Dokiman nan Brezil",
      image: "/images/editorial/news-brazil-residency-online.webp",
      imageAlt: "Yon moun k ap prepare demach rezidans sou entènèt",
      intro:
        "Gen twa non ou dwe sonje. CPF se nimewo ou bezwen pou prèske tout bagay. CRNM se kat rezidan an. Pwotokòl la se papye pwovizwa a, pandan dosye ou ap trete. Youn pa ranplase lòt la.",
      items: [
        {
          title: "CPF: premye nimewo pou w fè",
          body: "CPF se nimewo pèsonèl ou nan Brezil. Li pou Brezilyen ak pou etranje. Li pou rezidan ak pou moun ki pa rezidan tou. Enskripsyon an gratis. Nan biwo tankou Correios, Banco do Brasil, Caixa oswa cartório, li koute 7 real. Pote yon dokiman idantite ak foto ou. Si non paran ou pa parèt nan dokiman an, pote batistè ou oswa ak maryaj ou tou. San CPF, bank la bloke. Pix la bloke. Travay fòmèl la bloke. MEI a bloke. Anpil lokasyon bloke tou. Atansyon: CPF pa ba ou rezidans."
        },
        {
          title: "CRNM ak pwotokòl la",
          body: "CRNM vle di Carteira de Registro Nacional Migratório. Se kat idantite rezidan an. DPRNM oswa pwotokòl la se dokiman pwovizwa a. Ou kenbe l pandan kat la poko soti. Kenbe dokiman sa yo ak paspò ou. Pran foto tout dokiman ou yo. Kenbe foto yo nan telefòn ou."
        },
        {
          title: "Lè ou fèk rive: fè bagay yo nan lòd sa a",
          body: "Etap 1: Konfime chemen migratwa reyèl ou. Mande oryantasyon gratis anvan ou peye yon entèmedyè. Etap 2: Fè CPF ou. Etap 3: Kreye kont gov.br ou. Kont sa a sèvi pou travay, pou MEI ak pou sèvis piblik. Etap 4: Ale nan UBS katye ou a. UBS se sant sante katye a. La w ap fè Kat SUS ou. Etap 5: Si ou gen pitit, enskri yo nan lekòl piblik. Pa tann rezidans lan pou sa. Etap 6: Ak CPF ou ak dokiman migratwa ou oswa pwotokòl ou, fè Carteira de Trabalho Digital ou. Se kat travay dijital la. Apre sa, louvri kont bank ou."
        },
        {
          title: "Viza imanitè a chanje an 2026",
          body: "Ansyen viza imanitè espesyal pou Ayisyen an fini. Li revoke. Kounye a, Portaria 60/2025 mande yon òganizasyon otorize pou resevwa moun nan. ACNUR di poko gen òganizasyon otorize pou Ayisyen. Si ou te deja nan Brezil anvan 31 desanm 2025, ou ka mande rezidans pa akèy imanitè. Ou mande l nan Polícia Federal. Rezidans sa a dire 2 an. Reyinyon fanmi elektwonik gratis la se sèlman pou ka yo te deja mande anvan. Li valab jiska 31 desanm 2026."
        }
      ],
      sourceLabel: "CPF sou gov.br (gratis)",
      sourceUrl: "https://www.gov.br/pt-br/servicos/inscrever-no-cpf"
    },
    {
      id: "work",
      title: "Travay nan Brezil",
      image: "/images/editorial/news-brazil-contributions.webp",
      imageAlt: "Moun k ap travay ansanm nan yon pwojè kominotè",
      intro:
        "Travay fòmèl pwoteje ou. Yo rele l «carteira assinada». Sa vle di kontra ou anrejistre. Ou gen salè minimòm. Ou gen vakans. Ou gen 13yèm salè. Ou gen FGTS tou. Men sa pou w verifye anvan ou aksepte yon travay.",
      items: [
        {
          title: "Carteira de Trabalho Digital (gratis)",
          body: "Carteira de Trabalho Digital se kat travay dijital la. Li gratis. Ou bezwen CPF ou ak kont gov.br ou. Ou ka fè l sou aplikasyon CTPS Digital la. Ou ka fè l sou entènèt tou. Etranje tanporè ka genyen l. Etranje pèmanan ka genyen l. Refijye ka genyen l. Moun k ap mande refij ka genyen l tou. Ou ka genyen l depi ou gen 14 an."
        },
        {
          title: "Salè ak dwa debaz (CLT)",
          body: "CLT se lwa travay Brezil la. Salè minimòm 2026 la se 1 621 real pa mwa. Semèn travay jeneral la se 44 èdtan. Èdtan siplemantè yo peye plis. Vakans yo se 30 jou. Ou resevwa yon tyè salè anplis pou vakans yo. 13yèm salè a se yon salè anplis pa ane. Yo peye l an vèsman. FGTS se yon lajan patwon an mete apa pou ou. Patwon an depoze 8% salè ou sou yon kont pou ou. INSS se kotizasyon sekirite sosyal la. Li sèvi pou retrèt ak pou konje. Gen vale-transporte tou, selon règ yo. Se èd pou transpò a. Kenbe kontra ou. Kenbe fich peman ou yo. Yo rele yo holerites. Kenbe mesaj yo ak orè yo tou. Papye sa yo ap sèvi ou si ou bezwen reklame."
        },
        {
          title: "Anvan ou aksepte yon travay",
          body: "Mande tout bagay alekri. Mande salè a. Mande orè a. Mande jou peman an. Mande si travay la ap anrejistre nan carteira a. Mande si gen vale-transporte. Mande si gen vale-alimentação, èd pou manje a. Pa peye moun pou «jwenn travay» pou ou. Pa kite okenn moun kenbe paspò ou."
        }
      ],
      sourceLabel: "Carteira de Trabalho sou gov.br",
      sourceUrl: "https://www.gov.br/pt-br/servicos/obter-a-carteira-de-trabalho"
    },
    {
      id: "housing",
      title: "Kay nan Brezil: lwe san w pa pèdi lajan",
      image: "/images/editorial/onboarding-preparation.webp",
      imageAlt: "Yon fanmi k ap prepare nouvo lavi yo",
      intro:
        "Sonje règ sa a. Premye, pran yon lojman tanporè. Apre sa, chèche lokasyon fòmèl la. Vizite kay la an pèsòn. Siyen yon kontra alekri. Pa janm transfere depo san w pa wè kay la.",
      items: [
        {
          title: "Premye semèn yo: Airbnb oswa lojman tanporè",
          body: "Lwe yon kote tanporè pou kèk jou oswa kèk semèn. Sa ka Airbnb. Sa ka otèl oswa lòt lojman. Konnen katye a anvan. Konnen transpò a. Konnen pri reyèl yo. Pa peye depo bay moun ou pa konnen. Sitou pa peye depi lwen."
        },
        {
          title: "Kote pou chèche apre",
          body: "Ou ka chèche sou QuintoAndar. Ou ka chèche sou ZAP Imóveis ak VivaReal. Ou ka chèche sou Facebook Marketplace ak nan gwoup Facebook. Ou ka ale nan imobilye lokal yo. Ou ka gade afich nan katye a tou. Vizite kay la an pèsòn. Verifye adrès la. Verifye mèt kay la oswa imobilye a. Mande yon kontra alekri. Si pri a twò ba, fè atansyon. Si yo fè presyon sou ou, fè atansyon tou. «Peye jodi a oswa w pèdi l» se yon siy fwod."
        },
        {
          title: "Sa QuintoAndar mande (pratik platfòm nan)",
          body: "Pou etranje, QuintoAndar mande RNM ou. RNM se nimewo rejis migratwa ou. Yo mande l olye RG oswa CNH, dokiman Brezilyen yo. Yo mande CPF ou tou. Yo mande prèv revni 3 dènye mwa yo. Revni an dwe soti Brezil. Si ou travay pou deyò epi lajan an pa pase Brezil, platfòm nan di li pa apwouve kredi a. Si ou gen kontra CLT, pote 3 dènye holerites ou yo ak carteira ou. Si ou endepandan, pote relve bankè 90 jou. Ou ka mete revni jiska 4 moun ansanm. Revni brit chak mwa a dwe 2,5 fwa pakè total la. Pakè total la se lwaye a, plis condomínio a, plis IPTU a, plis asirans dife a. Condomínio se depans bilding nan. IPTU se taks kay la. Modèl sa a pa mande fiador. Fiador se yon moun ki reponn si ou pa peye. Yo fè yon analiz kredi pito."
        },
        {
          title: "Garanti yo (lwa lokasyon 8.245/1991)",
          body: "Yon kontra ka gen yon sèl garanti. Si yo mande de garanti, sa nil. Garanti legal yo se twa. Premye a se caução. Se yon depo. Li pa ka depase 3 mwa lwaye. Yo mete l nan poupança, yon kont epay. Dezyèm nan se fiador a. Se moun ki reponn si ou pa peye. Twazyèm nan se seguro fiança. Ou peye asirans sa a. Yo pa remèt ou lajan an. Verifye kontra a byen. Verifye kiyès ki peye condomínio a. Verifye kiyès ki peye IPTU a, dlo a, kouran an, gaz la ak asirans dife a. Verifye amann si ou kase kontra a. Verifye endèks reajisteman an. Se règ ki di kijan lwaye a monte. Verifye dire kontra a. Fè envantè a ak foto date. Foto eta kay la ak kontè yo."
        }
      ],
      sourceLabel: "QuintoAndar: dokiman pou lwe",
      sourceUrl:
        "https://www.quintoandar.com.br/guias/como-alugar/documentos-pra-alugar-pelo-quintoandar/"
    },
    {
      id: "health",
      title: "Sante nan Brezil: SUS gratis",
      image: "/images/editorial/onboarding-support.webp",
      imageAlt: "Yon moun k ap resevwa sipò ak oryantasyon",
      intro:
        "SUS se sistèm sante piblik Brezil la. Li pou tout moun. Li gratis. Li gratis pou migran ak refijye tou. Pòt antre a se UBS katye ou a. UBS se sant sante katye a.",
      items: [
        {
          title: "UBS katye a ak Kat SUS la",
          body: "Ale nan UBS ki toupre kay ou a. UBS vle di Unidade Básica de Saúde. La ou enskri. La ou fè konsiltasyon. La ou pran vaksen. La yo kontwole timoun ak fanm ansent. Si ou bezwen espesyalis, yo voye ou ba li. Kat Nasyonal Sante a se Kat SUS la. Li valab nan tout Brezil. Pote dokiman idantite ou. Pote CPF ou si ou genyen. Pote prèv adrès si ou genyen. Si ou pa gen dokiman, yo pa dwe refize swen ou. Si ou pa gen prèv adrès, yo pa dwe refize swen ou nonplis. Paspò ou valab pou idantifikasyon. Dokiman peyi orijin ou valab tou."
        },
        {
          title: "Ijans",
          body: "Pou anbilans, rele SAMU nan 192. Pou ijans, ale nan UPA oswa nan lopital. UPA se sant ijans la. Pote kanè vaksen ou. Pote preskripsyon ou yo. Pote dokiman pitit ou yo. Aplikasyon Meu SUS Digital la ka ede ou. La ou ka wè vaksen ou ak done ou."
        }
      ],
      sourceLabel: "SUS / UBS (enfòmasyon ofisyèl)",
      sourceUrl: "https://saude.df.gov.br/unidades-basicas"
    },
    {
      id: "business",
      title: "Biznis nan Brezil: MEI gratis, CNPJ menm jou a",
      image: "/images/editorial/news-brazil-policy.webp",
      imageAlt: "Moun k ap resevwa eksplikasyon sou dokiman biznis",
      intro:
        "Chemen senp la se MEI. MEI se ti biznis yon sèl moun. Ouvèti a gratis sou gov.br. CNPJ a soti menm moman an. CNPJ se nimewo biznis la. Pa peye sit ki chaje ou pou ouvri MEI.",
      items: [
        {
          title: "MEI: kiyès ki ka, sa w bezwen",
          body: "MEI vle di Microempreendedor Individual. Se ti antreprenè endividyèl la. Li ouvri gratis sèlman nan Portal do Empreendedor, sou gov.br. Etranje ka fòmalize tou. Ou bezwen kont gov.br nivo bwonz. Bwonz se premye nivo kont la. Ou bezwen CPF ou. Ou bezwen peyi nasyonalite ou, jan li ye nan CPF la. Ou bezwen done idantite sivil ou, jan Polícia Federal genyen yo. Ou bezwen CRNM ou, oswa dokiman pwovizwa ou, oswa pwotokòl refij ou. Aktivite ou dwe nan lis otorize a. Pwofesyon reglemante yo anjeneral pa antre nan MEI. Pa egzanp: medsen, avoka, enjenyè. Limit faktirasyon 2026 la se 81 000 real pa ane. Si ou ouvri nan mitan ane, limit la pwopòsyonèl."
        },
        {
          title: "Etap pa etap",
          body: "Etap 1: Verifye aktivite ou nan lis MEI a. Etap 2: Verifye prefeitura a. Prefeitura se meri a. Li dwe pèmèt aktivite a nan adrès la. Etap 3: Kreye kont gov.br ou. Oswa antre nan kont ou si ou deja genyen. Etap 4: Ale nan Portal do Empreendedor. Klike «Quero ser MEI». Apre sa, klike «Formalize-se». Etap 5: Konfime done pèsonèl ou yo. Konfime adrès kay ou ak adrès biznis ou. Etap 6: Chwazi okipasyon prensipal la. Ou ka chwazi jiska 15 okipasyon segondè. Etap 7: Di kijan w ap travay. Sa ka lokal fiks, entènèt, oswa adomisil. Etap 8: Aksepte deklarasyon yo. Fini pwosesis la. Etap 9: Telechaje CCMEI a. CCMEI se sètifika MEI a. Li pote CNPJ biznis ou a."
        },
        {
          title: "Obligasyon MEI yo",
          body: "Peye DAS la chak mwa. DAS se bòdwo taks chak mwa MEI a. Peye l jiska jou 20. Peye l menm si ou pa faktire anyen. DAS 2026 yo se: komès ak endistri, 82,05 real. Sèvis, 86,05 real. Komès plis sèvis, 87,05 real. Konfime montan mwa a nan PGMEI anvan ou peye. PGMEI se sit kote ou pran bòdwo a. Bay nota fiscal lè sa mande. Nota fiscal se resi ofisyèl vant la. Sitou lè ou vann bay antrepriz oswa bay gouvènman. Prezante deklarasyon anyèl DASN-SIMEI a jiska 31 me. Kenbe prèv achte ak prèv vann ou yo. An jeneral, ou ka gen maksimòm yon anplwaye."
        },
        {
          title: "Si aktivite a pa antre nan MEI",
          body: "Pafwa aktivite a pa otorize nan MEI. Pafwa faktirasyon an depase limit la. Lè sa a, gen lòt fòm. Empresário Individual se antreprenè endividyèl la. SLU se yon sèl moun, epi lajan biznis la separe ak lajan pèsonèl ou. LTDA se ak asosye. Pwosesis la pase pa viabilite prefeitura a ak Junta Comercial la. Junta Comercial se rejis komès la. Apre sa, DBE nan Receita Federal. Receita Federal se administrasyon taks la. Apre sa, kontra sosyal la. Apre sa, anrejistreman Junta Comercial la, ki bay NIRE a. Apre sa, CNPJ a. Apre sa, enskripsyon eta ak minisipal. Apre sa, alvará a, pèmi fonksyone a. Apre sa, lisans yo, selon aktivite a. An jeneral, se yon kontab ki mennen pwosesis sa a. Mande bidjè alekri. Verifye anrejistreman CRC kontab la. CRC se konsèy kontab yo. Pa bay modpas gov.br ou bay pèsonn. Siyen pèsonèlman."
        }
      ],
      sourceLabel: "MEI sou gov.br (gratis)",
      sourceUrl: "https://www.gov.br/pt-br/perfil_usuario/empreendedor/mei"
    },
    {
      id: "children",
      title: "Pitit ak lekòl nan Brezil",
      image: "/images/editorial/news-brazil-community.webp",
      imageAlt: "Yon fanmi ayisyen reyini nan yon katye",
      intro:
        "Pitit ou gen dwa lekòl piblik touswit. Menm san rezidans. Pa tann papye yo fini pou w enskri yo.",
      items: [
        {
          title: "Enskripsyon imedya, san baryè papye",
          body: "Rezolisyon CNE/CEB 1/2020 la pwoteje timoun migran yo. Timoun ak adolesan migran gen dwa enskripsyon imedya. Refijye ak moun k ap mande refij gen dwa sa a tou. Se nan edikasyon debaz piblik la. Creche a, gadri a, depann de plas ki genyen. Yo pa ka anpeche enskripsyon an pou rezon sa yo: ou pa gen tradiksyon jire. Ou pa gen RNM. Sitiyasyon migratwa ou iregilye. Dokiman ou ekspire. Ou pa gen prèv lekòl anvan. Si ou pa gen istorik lekòl, lekòl la evalye timoun nan. Yo klase l selon devlopman li ak laj li. Edikasyon obligatwa soti 4 an rive 17 an."
        },
        {
          title: "Sa pou w pote, epi si yo refize",
          body: "Pote sa ou genyen. Pote dokiman timoun nan ak dokiman responsab la. Pote batistè a. Pote prèv adrès. Pote kanè vaksen an. Pote istorik oswa bilten si ou genyen. Si lekòl la refize, mande rezon an alekri. Apre sa, ale nan Secretaria Municipal oswa Estadual de Educação. Se biwo edikasyon vil la oswa eta a. Ou ka ale nan Conselho Tutelar tou. Se konsèy ki pwoteje timoun yo. Ou ka ale nan Defensoria oswa Ministério Público tou. Paran yo gen obligasyon tou. Enskri pitit ou yo. Veye prezans yo. Kenbe vaksen ak kontwòl sante yo ajou. Pwoteje yo kont travay timoun ak vyolans. Si yo vyole dwa yon timoun, ale nan Conselho Tutelar. Oswa rele Disque 100."
        }
      ],
      sourceLabel: "Rezolisyon CNE/CEB 1/2020 (lekòl migran)",
      sourceUrl:
        "https://promocaodedireitoshumanos.dpu.def.br/wp-content/uploads/2021/06/pdfResolucaoMEC012020.pdf"
    },
    {
      id: "safety",
      title: "Sekirite nan Brezil: nimewo ak denonsyasyon",
      image: "/images/editorial/onboarding-guidance.webp",
      imageAlt: "Yon moun k ap resevwa gid ak konsèy",
      intro: "Kenbe nimewo sa yo nan telefòn ou. Nan ijans, sekirite ou anvan tout bagay.",
      items: [
        {
          title: "Nimewo ijans ak èd",
          body: "190: Polícia Militar. Se pou ijans, krim k ap fèt, danje. 192: SAMU, anbilans la. 193: ponpye. 194: Polícia Federal. 197: Polícia Civil, nan anpil eta. 180: Central de Atendimento à Mulher. Se èd pou fanm. Li gratis, 24 èdtan. 100: Disque Direitos Humanos. Se èd dwa moun. Li gratis, 24 èdtan. Ou ka rete anonim. Li pou diskriminasyon, vyolans kont migran, travay esklav, trafik moun. WhatsApp li se (61) 99611-0100. 181: Disque Denúncia anonim, nan anpil eta. 153: Guarda Municipal, kote genyen."
        },
        {
          title: "Denonse an pèsòn",
          body: "Ale nan delegacia Polícia Civil ki toupre a. Delegacia se komisarya polis la. La ou fè boletim de ocorrência a. Yo rele l BO. Se rapò polis la. Pou vyolans sèks, ale nan Delegacia da Mulher. Se komisarya fanm yo. Gen delegacia sou entènèt eta a tou. Li pou ka yo pèmèt yo. Pa egzanp: vòl san vyolans, pèt dokiman, selon eta a. Kenbe pwotokòl la oswa BO a. Kenbe foto, mesaj, non, dat, lè ak kote. Defensoria Pública estadual la ede gratis. Li pou ka eta, fanmi, lojman, konsomatè. Li pou defans penal si ou pa ka peye avoka. Defensoria Pública da União a, DPU a, se pou ka federal. Li pou migrasyon, refij, benefis federal."
        },
        {
          title: "Si gen rasis oswa diskriminasyon",
          body: "Kenbe prèv yo. Kenbe videyo, mesaj, non temwen yo. Fè BO a. Denonse tou nan Disque 100. Mande nimewo pwotokòl la. Konsève l byen."
        }
      ],
      sourceLabel: "Disque 100 (gov.br)",
      sourceUrl:
        "https://www.gov.br/mdh/pt-br/assuntos/noticias/2026/defeso-eleitoral/agosto/disque-100-a-denuncia-pode-ser-anonima-tire-suas-principais-duvidas"
    },
    {
      id: "community",
      title: "Ayisyen ak èd gratis nan Brezil",
      image: "/images/editorial/hero-community.png",
      imageAlt: "Kominote ayisyèn k ap reyini ansanm",
      intro:
        "Gen èd gratis reyèl. Gen sant migran minisipal. Gen òganizasyon. Gen Defensoria. Pa peye moun pou demach ki gratis: CPF, refij, MEI, SUS, lekòl.",
      items: [
        {
          title: "Egzanp São Paulo: CRAI Oriana Jara",
          body: "CRAI se Centro de Referência e Atendimento para Imigrantes. Se sant referans pou imigran yo. Adrès la: Rua Major Diogo, 834, Bela Vista, São Paulo. Telefòn: (11) 2361-3780 ak (11) 2361-5069. Imèl: crai@sefras.org.br. Atansyon an gratis, nan plizyè lang. Yo oryante ou sou regilarizasyon. Yo oryante ou sou dwa sosyal. Yo bay oryantasyon jiridik. Yo resevwa denonsyasyon. Verifye orè ki ajou a anvan ou ale."
        },
        {
          title: "Lòt òganizasyon konnen",
          body: "Missão Paz, nan São Paulo: akèy, èd jiridik gratis, dokiman, sante, travay, kou pòtigè. Cáritas São Paulo. Cáritas RJ ak PARES, nan Rio de Janeiro. IMDH, nan Brasília ak Boa Vista. Verifye adrès ak orè sou sit òganizasyon an anvan ou ale. Chèche biwo migran prefeitura vil ou a tou. Chèche kominote ak legliz ayisyèn lokal la. Men pa peye enkoni pou «demach» ki gratis."
        },
        {
          title: "Reprezantasyon Ayiti nan Brezil",
          body: "Anbasad la nan Brasília: SHIS QI 15, Chácara 27, Lago Sul, Brasília-DF, CEP 71600-750. Telefòn yo site: +55 61 3248-6860 ak +55 61 3248-1337. Konsila São Paulo a, selon sous segondè: Avenida Paulista, 1499, 1ye etaj. Telefòn: +55 11 3073-1501. Konfime adrès ak orè pa telefòn anvan ou vwayaje. Done konsilè yo chanje."
        }
      ],
      sourceLabel: "CRAI São Paulo (prefeitura)",
      sourceUrl: "https://prefeitura.sp.gov.br/web/direitos_humanos/w/noticias/306467"
    },
    {
      id: "study",
      title: "Etidye nan Brezil ak valide diplòm ou",
      image: "/images/editorial/onboarding-news.webp",
      imageAlt: "Yon moun k ap li nouvèl ak enfòmasyon",
      intro:
        "Gen kou gratis pou travay ak pou pòtigè. Gen yon chemen ofisyèl pou revalide diplòm inivèsite etranje ou tou.",
      items: [
        {
          title: "Revalide diplòm inivèsite: Plataforma Carolina Bori",
          body: "Chemen ofisyèl la se Plataforma Carolina Bori. Se platfòm MEC la. MEC se ministè edikasyon an. Pou gradyasyon, yo rele l «revalidasyon». Pou metriz ak doktora, yo rele l «rekonesans». Prepare diplòm ou. Li dwe otantifye, apostiye oswa legalize. Prepare istorik konplè ou. Prepare plan etid ou. Prepare pwogram matyè yo. Prepare tradiksyon pòtigè si sa nesesè. Etap 1: Enskri sou platfòm nan. Ou ka enskri ak CPF oswa san CPF. Etap 2: Chwazi yon inivèsite piblik. Kou a dwe sanblab ak kou ou a. Etap 3: Voye dokiman yo. Etap 4: Peye frè inivèsite a si li chaje. Montan an varye anpil. Pa jeneralize. Delè yo site: jiska 6 mwa an jeneral. Si tramitasyon senplifye a aplike, 60 jou pou gradyasyon. 90 jou pou posgrad. Pou medsin: Revalida oswa Carolina Bori, selon ka a."
        },
        {
          title: "Kou gratis oswa bon mache",
          body: "SENAI: endistri ak teknoloji. Plas yo depann de eta a ak edital la. Edital se avi ofisyèl ki louvri plas yo. SENAC, ak Programa de Gratuidade a. SEBRAE, pou antreprann. Kou pòtigè pou imigran. Pa egzanp «Portas Abertas» nan São Paulo. CRAI ka oryante ou. Institutos Federais yo. ETEC ak lekòl teknik eta yo. Platfòm Aprenda Mais la, nan MEC. Pote CPF ou. Pote dokiman ou. Pote prèv adrès. Pote prèv lekolarite ou."
        }
      ],
      sourceLabel: "Revalidasyon diplòm (gov.br)",
      sourceUrl:
        "https://www.gov.br/pt-br/servicos/reconhecer-ou-revalidar-diploma-de-curso-superior-obtido-no-exterior"
    },
    {
      id: "bank",
      title: "Bank ak Pix nan Brezil",
      image: "/images/editorial/news-brazil-humanitarian.webp",
      imageAlt: "Moun k ap resevwa oryantasyon nan yon sant akèy",
      intro:
        "Ak CPF ou ak dokiman migratwa ou, ou ka louvri kont. Ou ka itilize Pix tou. Pix se peman enstantane tout Brezil itilize a.",
      items: [
        {
          title: "Louvri kont",
          body: "Etranje rezidan ka louvri kont komen. An pratik, bank yo mande CPF ak CRNM oswa RNM. Kèk bank aksepte dokiman pwovizwa oswa pwotokòl refij. Yo mande prèv adrès. Yo ka mande prèv revni, selon bank la ak pwodwi a. San CPF, ouvèti dijital la bloke anjeneral. Bank dijital yo site pou imigran: Inter, Nubank, PicPay, C6, Mercado Pago, PagBank. Apwobasyon an pa garanti. Kont salè a, patwon an ka louvri l. Mande pakè sèvis esansyèl gratis la si li aplike. Mande tarif yo anvan ou siyen."
        },
        {
          title: "Pix",
          body: "Pix aktive sou kont ou ak CPF ou. Se peman enstantane yo itilize tout kote nan Brezil. Verifye non moun k ap resevwa a anvan ou konfime. Pa pataje modpas ou ak okenn moun. Pa pataje kòd ou nonplis."
        }
      ],
      sourceLabel: "Kont dijital pou imigran (Serasa)",
      sourceUrl: "https://www.serasa.com.br/blog/conta-digital-para-imigrantes/"
    },
    {
      id: "transport",
      title: "Transpò nan Brezil (egzanp São Paulo)",
      image: "/images/editorial/country-brazil.png",
      imageAlt: "Vil Brezil ak mòn yo",
      intro:
        "Transpò a se minisipal. Kat la ak tarif la chanje selon vil la. Men egzanp São Paulo 2026 la, pou w konprann sistèm nan.",
      items: [
        {
          title: "São Paulo: Bilhete Único",
          body: "Bilhete Único a se kat transpò São Paulo a. SPTrans jere l. Li pou bis yo. Pou metro ak tren, ou peye ak kat oswa peman pwoksimite, selon estasyon an. Tarif 2026 yo: bis minisipal, 5,30 real. Metro ak tren, 5,40 real. Entegrasyon bis plis metro oswa tren, 9,38 real. Dimanch, bis minisipal yo gratis nan São Paulo. Premye Bilhete Único komen an gratis, selon sous yo."
        },
        {
          title: "Lòt vil yo",
          body: "Mande kat lokal la nan tèminal la oswa nan prefeitura a. Mande tarif la tou. Sèvi ak aplikasyon ofisyèl lokal la. Nan Uber ak 99, verifye plak la anvan ou monte. Verifye chofè a tou."
        }
      ],
      sourceLabel: "Tarif São Paulo 2026 (diario oficial)",
      sourceUrl:
        "https://diariooficial.prefeitura.sp.gov.br/md_epubli_visualizar.php?iXQUOtSXdIwQCaUZtD7JIYLshP0xhni1JZ3TJUczgXH3cysqdRAzU43PqRLzduZKY6zlwILxyOoW39jFFSxdBXT-0Aue2jBwXJtP1-wYoY-6pG7J3H6ZTUNdTQRSp4M4"
    }
  ],
  chile: [
    {
      id: "documents",
      title: "Dokiman nan Chili",
      image: "/images/editorial/news-chile-identity-card.webp",
      imageAlt: "Yon moun nan yon sèvis kat idantite nan Santiago",
      intro:
        "Lòd la enpòtan. Premye, rezidans SERMIG la. SERMIG se sèvis migrasyon Chili a. Apre sa, kat idantite a ak RUN oswa RUT la. Apre sa, ClaveÚnica a. Kat la pa kreye rezidans lan.",
      items: [
        {
          title: "Antre ak rezidans",
          body: "Paspò ayisyen bezwen viza konsilè anvan. Menm pou vizit. Yo rele vizit la Permanencia Transitoria. Kòm vizitè, ou pa ka travay peye. An jeneral, ou pa ka mande rezidans anndan Chili nonplis. Eksepsyon: reyinyon fanmi ak lòt ka lalwa defini. Rezidans Tanporè a dire jiska 2 an. Ou mande l nan Pòtal Demach Dijital SERMIG la. An jeneral, ou mande l depi deyò Chili. Ou dwe antre nan yon kategori reyèl: reyinyon fanmi, travay, etidyan, rezon imanitè, elatriye. Dokiman yo: paspò valab omwen 1 an. Dosye penal resan, 60 jou maksimòm. Foto fon blan. Dokiman kategori a, apostiye oswa legalize. Si dokiman yo pa an espanyòl oswa anglè, tradiksyon ofisyèl."
        },
        {
          title: "RUN, RUT ak kat idantite etranje a",
          body: "RUN se nimewo Registro Civil bay la. Registro Civil se biwo eta sivil la. Nimewo a sou kat idantite etranje a. Pou moun fizik ak kat chilyen oswa etranje, RUT la se menm nimewo ak RUN nan. RUT se nimewo taks la. Pa mande RUT apa nan SII. SII se administrasyon taks la. Mande randevou kat la nan 30 jou apre rezidans lan kòmanse. Se art. 43, Lwa 21.325. Pote Estampado Electrónico a oswa rezolisyon an. Pote paspò ou. Gen RUN pwovizwa a tou, art. 44. Yon enstitisyon sante, previzyon oswa edikasyon ka mande l pou atend ou. RUN pwovizwa a pa regilarize migrasyon ou. Li pa ba ou kat. Li pa ba ou ClaveÚnica. ClaveÚnica se kle dijital ou pou demach Leta. Ou bezwen l pou Empresa en un Día ak anpil demach. Ou jwenn li ak kat valab, anjeneral nan Registro Civil."
        },
        {
          title: "Lè ou fèk rive: fè bagay yo nan lòd sa a",
          body: "Etap 1: Antre ak viza oswa pèmi ki kòrèk la. Kenbe paspò ou ak kopi dijital yo. Etap 2: Rezidans SERMIG anvan. Apre sa, kat la ak RUN oswa RUT nan Registro Civil. Apre sa, ClaveÚnica. Etap 3: Enskri nan sante, nan FONASA oswa konsiltwa a. Enskri pitit ou yo lekòl tou. Si yo poko gen RUN, ak IPE a. Etap 4: Ak kat la, louvri CuentaRUT ou. Siyen kontra travay fòmèl. Fè lokasyon fòmèl. Etap 5: Pou biznis: Empresa en un Día anvan. Apre sa, kòmansman aktivite nan SII. Apre sa, patente minisipal la."
        },
        {
          title: "Timoun: rezidans imanitè",
          body: "Gen Rezidans Tanporè pa rezon imanitè pou timoun ak adolesan. Li gratis. Pa gen amann. Pa gen otodenonsyasyon pou antre pa pas ki pa otorize. Se gid SERMIG la ki di sa. Dokiman timoun nan: batistè, foto, paspò oswa dokiman, oswa konstan konsilè. Prèv lavi Chili: kontwòl sante, vaksen, lekòl. Dokiman adilt responsab la: dokiman li, ak deklarasyon swen ak depans devan notè. Deklarasyon an ak siyati elektwonik avanse. Oswa gad timoun nan."
        }
      ],
      sourceLabel: "SERMIG: Rezidans Tanporè",
      sourceUrl: "https://serviciomigraciones.cl/residencia-temporal/"
    },
    {
      id: "work",
      title: "Travay nan Chili",
      image: "/images/editorial/news-chile-work-health.webp",
      imageAlt: "Pwofesyonèl k ap resevwa konsèy sou travay nan Santiago",
      intro:
        "Si ou travay legalman, ou gen menm dwa travay ak yon Chilyen. Men chif 2026 yo. Men sa pou w verifye nan kontra a tou.",
      items: [
        {
          title: "Dwa ou",
          body: "Dirección del Trabajo di travayè migran yo gen menm dwa ak Chilyen. Dirección del Trabajo se enspeksyon travay la. Dwa yo: kontra alekri. Peman chak mwa maksimòm. Jounen maksimòm. Èdtan siplemantè. Kotizasyon previzyonèl. Sante ak sekirite. Sekirite sosyal. Matènite. Asirans aksidan. Sendika. Telefòn Dirección del Trabajo: +56 600 450 4000. Kontra a dwe ekri nan 15 jou. Oswa nan 5 jou, si se pa travay presi oswa mwens pase 30 jou."
        },
        {
          title: "Chif 2026 yo",
          body: "Jounen òdinè maksimòm: 42 èdtan pa semèn, depi 26 avril 2026. Se Lwa 21.561. Li pral desann 40 èdtan 26 avril 2028. Revni minimòm mansyèl, depi 1ye me 2026: 553 553 peso. Se pou 18 a 65 an. Se Lwa 21.830. Kotizasyon yo: AFP, sante, asirans chomaj, selon kontra a. AFP se fon retrèt la. Sante a se 7% si se FONASA. Verifye fich peman ou chak mwa. Yo rele l liquidación."
        },
        {
          title: "Atansyon",
          body: "Pa travay kòm vizitè san otorizasyon. Denonse nan Inspección del Trabajo oswa Dirección del Trabajo si pa gen kontra. Denonse si yo pa peye kotizasyon yo. Denonse si jounen an twò long. Denonse si revokasyon an iregilye. Kenbe liquidaciones ou yo. Kenbe kontra a, mesaj yo ak prèv yo."
        }
      ],
      sourceLabel: "Dirección del Trabajo: migran",
      sourceUrl: "https://www.dt.gob.cl/portal/1626/w3-propertyvalue-168776.html"
    },
    {
      id: "housing",
      title: "Kay nan Chili: lwe san w pa pèdi lajan",
      image: "/images/editorial/news-chile-documents.webp",
      imageAlt: "Yon moun k ap resevwa konsèy sou rezidans nan Santiago",
      intro:
        "Lokasyon fòmèl Chili mande papye. Li mande yon antre lajan enpòtan tou. Prepare ou. Vizite anvan. Pa transfere rezèv san kontra.",
      items: [
        {
          title: "Sa mèt kay ak corredora yo mande anjeneral",
          body: "Corredora se ajans lokasyon an. Sa ki swiv la se pratik mache a. Se pa yon lis legal inik. Yo mande kat idantite etranje valab. Yo mande 3 dènye liquidaciones salè yo. Liquidación se fich peman an. Si ou endepandan, boletas honorarios oswa dosye fiskal. Boleta honorarios se resi sèvis endepandan an. Yo mande sètifika kotizasyon AFP 12 dènye mwa yo. Yo mande kontra travay ak ansyènte a. Yo mande rapò komèsyal la, DICOM oswa Equifax. Se rapò dèt yo. Revni likid la dwe anviwon 3 fwa lwaye a. Si revni an pa sifi, yo mande aval oswa codeudor solidè. Se moun ki reponn pou ou. Yo mande l tou si ou etidyan oswa san istorik. Aval la prezante dokiman sanblab."
        },
        {
          title: "Peman antre tipik yo",
          body: "Ou peye premye mwa lwaye a. Ou peye mwa garanti a. Anjeneral se 1 mwa. Ou peye komisyon corredora a tou. Li anviwon 50% a 100% yon mwa, plis IVA, selon pratik la. IVA se taks sou vant la. Pafwa se mèt kay la ki peye komisyon an. Egzanp: lwaye 450 000, plis garanti 450 000, plis komisyon 50%, 225 000. Total antre a: 1 125 000 peso. Egzanp la san IVA. Prepare bidjè sa a anvan ou chèche."
        },
        {
          title: "Kontra ak prekosyon",
          body: "Kontra a alekri. Siyati yo otorize devan notè. Fè envantè a ak foto date. Note eta kontè yo. Verifye depans komen yo, gastos comunes yo. Verifye kont yo. Verifye reajisteman an, règ ki monte lwaye a. Verifye dire a. Verifye fen kontra a ak retou garanti a. Pa transfere rezèv san w pa vizite. Verifye idantite corredora a oswa mèt kay la. Verifye kontra a. Pòtay tipik yo: Portal Inmobiliario, Yapo, Facebook Marketplace ak gwoup, corredora lokal."
        }
      ],
      sourceLabel: "Pratik lokasyon Chili (sous segondè, verifye kontra a)",
      sourceUrl: "https://howvida.com/cl/como-arrendar-una-casa-o-departamento-en-chile/"
    },
    {
      id: "health",
      title: "Sante nan Chili: FONASA ak konsiltwa",
      image: "/images/editorial/news-chile-public-health.webp",
      imageAlt: "Yon moun k ap resevwa oryantasyon nan yon sant sante Santiago",
      intro:
        "FONASA se sante piblik la. Menm san dokiman ni resous, gen yon chemen. Se Tramo A, nan konsiltwa a. Konsiltwa se sant sante katye a.",
      items: [
        {
          title: "Afilyasyon FONASA",
          body: "FONASA se pou depandan, endepandan, retrète, oswa moun san resous. Si ou travay, kotizasyon an se 7% salè enpozab la. Si ou pa gen revni, pwouve kondisyon an. Ou fè l nan konsiltwa domisil ou oswa sou sit FONASA. Kanal yo: sit FONASA, sikisal FONASA oswa ChileAtiende, videoatansyon. Etranje ka afilye. Kondisyon yo depann de revni ou ak sitiyasyon migratwa ou."
        },
        {
          title: "Migran san dokiman ni resous: Tramo A",
          body: "Etap 1: Ale nan konsiltwa APS oswa CESFAM la, oswa nan lopital. CESFAM se sant sante fanmi an. Etap 2: Nan admisyon oswa SOME, yo voye ou bay Calificador de Derechos la. SOME se biwo randevou a. Calificador a se moun ki verifye dwa ou. Etap 3: Entèvyou a, ak fòm mank resous la siyen. Pote kopi paspò oswa DNI, menm si l ekspire. Pote prèv domisil si ou genyen. Si ou pa gen idantite, travayè sosyal la evalye ou. Li fè yon rapò sosyal. FONASA ba ou yon nimewo idantifikasyon pwovizwa sante. Li sanblab ak RUN. Avèk li, ou ka enskri nan konsiltwa a. Ou ka resevwa swen nan lopital rezo piblik la. Ou ka aksede GES oswa AUGE. Se pwogram garanti sante a. Kalifikasyon an dire 1 an. Renouvle l."
        },
        {
          title: "Enskripsyon nan konsiltwa oswa CESFAM",
          body: "Enskri nan etablisman ki toupre kay ou oswa travay ou. Si ou rezidan: kat la, kredansyèl FONASA a, prèv domisil. Prèv domisil la ka sètifika junta de vecinos oswa kont sèvis. Junta de vecinos se asosyasyon katye a. Si ou travayè: kat la, kredansyèl la, kontra a, 3 dènye peman kotizasyon yo. Prezante ou nan admisyon ak done fanmi an. Yo kreye dosye klinik la. Salud Responde: 600 360 7777. Ijans: 131, SAMU. Oswa ale dirèk nan ijans lopital la."
        }
      ],
      sourceLabel: "MINSAL: migran san dokiman (Tramo A)",
      sourceUrl:
        "https://www.minsal.cl/migrante-carente-de-recursos-sin-documentos-yo-permisos-de-residencia/"
    },
    {
      id: "business",
      title: "Biznis nan Chili: Empresa en un Día, SII, patente",
      image: "/images/editorial/news-chile-temporary-residence.webp",
      imageAlt: "Yon moun k ap prepare dokiman biznis",
      intro:
        "Gen twa etap, nan lòd. Etap 1: kreye antrepriz la gratis. Etap 2: deklare aktivite a nan SII. SII se administrasyon taks la. Etap 3: patente minisipal la nan komin nan. Patente se pèmi biznis meri a.",
      items: [
        {
          title: "1) Empresa en un Día (gratis, ak ClaveÚnica)",
          body: "Platfòm nan se Registro de Empresas y Sociedades. Yo rele l «Tu Empresa en un Día» tou. Pou yon Ayisyen poukont li, opsyon tipik yo se EIRL oswa SpA yon sèl moun. EIRL se antrepriz endividyèl responsablite limite. SpA se sosyete pa aksyon. Ltda. se 2 a 50 asosye. Kreyasyon an gratis. Notè a ka koute si ou pa gen Firma Electrónica Avanzada. Se siyati elektwonik avanse a. Etap 1: Kat etranje valab ak ClaveÚnica. ClaveÚnica se kle dijital ou pou demach Leta. Etap 2: Defini tip sosyete a, non an, aktivite a (giro), domisil la, kapital la, administrasyon an ak reprezantan legal la. Etap 3: Antre ak ClaveÚnica depi fich ChileAtiende la. Evite fo sit yo. Etap 4: Ranpli fòm nan. Etap 5: Siyen. Ou ka siyen ak Firma Electrónica Avanzada an liy, ak eToken, oswa devan notè. Etap 6: Telechaje estati yo, sètifika validite a ak anotasyon yo. Etap 7: Jwenn RUT antrepriz la oswa e-RUT la, selon pwosesis SII a. RUT se nimewo taks la."
        },
        {
          title: "2) Kòmansman aktivite nan SII",
          body: "Kòmansman aktivite a se yon deklarasyon jire devan SII. Li fèt nan 2 mwa apre aktivite a kòmanse. Si ou moun fizik etranje ak rezidans: kat etranje, ak viza oswa rezidans ki pèmèt aktivite. Demach la sou entènèt nan sii.cl, ak RUT ak Clave Tributaria. Clave Tributaria se modpas taks ou. Nan kèk ka, petisyon «Inicio de 1ra Categoría PN extranjera», ak kat, viza ak Fòm 4415-PN. Premye Kategori a se komès ak sèvis ak IVA. IVA se taks sou vant la. Yo itilize facturador electrónico a, sistèm fakti elektwonik la. Enfòme rejim fiskal la nan 2 mwa. Pou domisil fiskal la, pwouve pwopriyete, lokasyon oswa sesyon. Gen altènatif lakay la: Microempresa Familiar, MEF. Enskripsyon minisipal anvan. Aktivite a nan kay la. Maksimòm 5 travayè deyò fanmi an. Kapital inisyal jiska 1 000 UF, san konte kay la. UF se inite lajan ki monte ak enflasyon an. Apre sa, kòmansman aktivite SII nan biwo."
        },
        {
          title: "3) Patente minisipal",
          body: "Pa gen yon sèl patente nasyonal. Ou mande l nan minisipalite komin kote biznis la ap fonksyone. Etranje otorize si rezidans oswa kategori li pèmèt aktivite peye. Oswa ak sètifika rezidans an kou, nan yon kategori ki pèmèt li. Kondisyon tipik yo, verifye pa komin: kòmansman aktivite SII. Kat oswa RUT antrepriz. Kontra lokasyon oswa tit domisil. Sètifika zonifikasyon. Resepsyon final lokal la. Rezolisyon sanitè SEREMI Salud si se manje oswa sante. SEREMI se biwo rejyonal ministè a. Pèmi ponpye ak sekirite, selon aktivite a. Patente alkòl apa, epi limite, si ou vann alkòl. Pri a: lwa a fikse patente anyèl la ant 2,5 ak 5 pou mil kapital pwòp la. Minimòm lan se 1 UTM. UTM se inite taks chak mwa a. To egzak la, se chak komin ki fikse l. Peryòd la soti 1ye jiyè rive 30 jen. Anjeneral an 2 vèsman: jiyè ak janvye."
        }
      ],
      sourceLabel: "ChileAtiende: Empresa en un Día",
      sourceUrl: "https://www.chileatiende.gob.cl/fichas/21409"
    },
    {
      id: "children",
      title: "Pitit ak lekòl nan Chili",
      image: "/images/editorial/onboarding-preparation.webp",
      imageAlt: "Yon fanmi k ap prepare lekòl pitit yo",
      intro:
        "Pitit ou ka enskri lekòl san RUN ni rezidans regilarize. Se IPE a ki louvri pòt la. IPE se idantifyan pwovizwa lekòl la.",
      items: [
        {
          title: "IPE: idantifyan pwovizwa lekòl",
          body: "IPE vle di Identificador Provisorio Escolar. Se MINEDUC ki bay li. MINEDUC se ministè edikasyon an. Li pou timoun, jèn oswa adilt etranje san RUN oswa san regilarizasyon. Li pèmèt enskripsyon an. Selon ka a, li pèmèt TNE a, pas lekòl la. Li pèmèt tèks, asirans lekòl, alimantasyon ak òdinatè, Me Conecto para Aprender. IPE pa ranplase kat la. Li pa kontinye nan edikasyon siperyè. Paran etranje a ka bezwen IPA a. IPA se Identificador Provisorio Apoderado, idantifyan pwovizwa paran an."
        },
        {
          title: "Enskripsyon",
          body: "Elèv etranje a prezante IPE a. Li prezante kopi DNI, paspò oswa batistè. Paran an prezante IPA a ak dokiman idantite li. Yo pa dwe egzije sètifika pwomosyon oswa nòt pou enskri. Menm si yo ka mande l. Enskripsyon pwovizwa si sètifika kou anvan an manke. Pandan tan sa a, yo valide oswa rekonèt etid yo. San dokiman, kou a bay selon laj 31 mas. Oswa selon kritè sètifika oswa absans lekòl. Edikasyon debaz ak mwayen obligatwa nan Chili. Se 12 an lekolarite obligatwa, epi gratis."
        },
        {
          title: "Obligasyon paran",
          body: "Enskri pitit ou yo. Veye prezans yo. Kenbe vaksen ak kontwòl sante yo ajou. Pwoteje yo kont travay timoun ak vyolans. Pou vyolasyon dwa: Tribunal de Familia. Oswa Servicio de Protección Especializada, Mejor Niñez. Oswa Carabineros nan 133, selon ijans lan. Carabineros se polis Chili a."
        }
      ],
      sourceLabel: "MINEDUC: elèv etranje (IPE)",
      sourceUrl: "https://acceso.mineduc.cl/portal-para-estudiantes-extranjeras-y-extraneros/"
    },
    {
      id: "safety",
      title: "Sekirite nan Chili: nimewo ak denonsyasyon",
      image: "/images/editorial/onboarding-guidance.webp",
      imageAlt: "Yon moun k ap resevwa gid ak konsèy",
      intro: "Kenbe nimewo sa yo. Nan ijans, rele 133 anvan tout bagay.",
      items: [
        {
          title: "Nimewo ijans ak èd",
          body: "133: Carabineros, polis Chili a. Se pou ijans, krim k ap fèt, danje. 134: PDI, Policía de Investigaciones. Se polis envestigasyon an. 131: SAMU, anbilans la. 132: ponpye. 149: Fono Familia Carabineros. Se pou vyolans entrafamilyal, 24/7. 1455: SernamEG. Se oryantasyon vyolans kont fanm. WhatsApp yo site: +56 9 9700 7000. *4242: Denuncia Seguro, anonim. Se pou dwòg, zam, krim. Se pa ijans."
        },
        {
          title: "Fiscalía ak kote pou denonse",
          body: "Fiscalía a se Ministerio Público a. Se pwokirè a. Oryantasyon: 600 333 0000, lendi rive vandredi, 8:00–18:00. Depi deyò: +56 2 2712 0182. Sant apèl la pa resevwa denonsyasyon penal pa telefòn. Denonse nan Fiscalía Local la. Oswa nan Carabineros, PDI, tribinal penal, oswa Denuncia en Línea ofisyèl la. Comisaría Virtual la, ak ClaveÚnica: sèlman kèk krim san vyolans oswa risk, epi ki pa resan. Pa sèvi ak li nan ijans. Kenbe rapò a. Kenbe RUC la si yo ba ou li. RUC se nimewo dosye a. Kenbe foto, mesaj, temwen ak sètifika medikal. Mande rezèv idantite oswa mezi pwoteksyon si gen risk reprezay."
        }
      ],
      sourceLabel: "SERMIG: refij ak pwoteksyon",
      sourceUrl: "https://www-pre.serviciomigraciones.cl/refugio/"
    },
    {
      id: "community",
      title: "Ayisyen ak èd gratis nan Chili",
      image: "/images/editorial/hero-community.png",
      imageAlt: "Kominote ayisyèn k ap reyini ansanm",
      intro:
        "Gen òganizasyon ki oryante gratis. Pa peye enkoni pou demach gratis. Pa peye pou demach sèlman Leta fè nonplis.",
      items: [
        {
          title: "Servicio Jesuita a Migrantes (SJM)",
          body: "SJM se Servicio Jesuita a Migrantes. Santiago: Lord Cochrane 104, Santiago Centro. Telefòn: +56 2 2838 7560. Imèl yo site: santiago@sjmchile.org. Oryantasyon sosyal ak jiridik pou migran ak refijye. Lòt biwo yo site: Arica, Iquique ak Concepción. Orè ak plas chanje. Verifye anvan ou ale. Lòt chemen: biwo migran minisipalite komin ou a. INCAMI. Klinik jiridik inivèsite yo. ACNUR Chili ak òganizasyon patnè yo."
        },
        {
          title: "Reprezantasyon Ayiti nan Chili",
          body: "Telefòn yo site regilyèman: +56 2 2231 3364 ak +56 2 2231 1776. Imèl yo site: pembajada@embajadahaiti.cl. Sous yo montre adrès diferan pou anbasad la ak seksyon konsilè a. Konfime adrès la anvan ou ale. Sonje: rezidans ak viza etranje nan Chili, se SERMIG ki trete yo. Se pa konsila ayisyen an."
        }
      ],
      sourceLabel: "Servicio Jesuita a Migrantes",
      sourceUrl: "https://sjmchile.org/"
    },
    {
      id: "study",
      title: "Etidye nan Chili ak valide diplòm ou",
      image: "/images/editorial/onboarding-news.webp",
      imageAlt: "Yon moun k ap li enfòmasyon sou etid",
      intro:
        "Gen kou SENCE gratis. SENCE se sèvis fòmasyon travay la. Gen chemen ofisyèl pou revalide tit inivèsite ayisyen an tou, nan Universidad de Chile.",
      items: [
        {
          title: "Tit inivèsite: revalidasyon nan Universidad de Chile",
          body: "MINEDUC, ministè edikasyon an, rekonèt dirèkteman sèlman akò ak Ajantin, Espay ak Wayòm Ini oswa Irland dinò. Pou Ayiti, chemen jeneral la se revalidasyon oswa rekonesans nan Universidad de Chile. Dokiman yo: diplòm orijinal legalize konsilè oswa apostiye. Sètifikasyon nòt orijinal legalize oswa apostiye, ak echèl la. Plan etid orijinal legalize oswa apostiye, ak chaj èdtan oswa kredi. Pwogram konplè matyè yo. Kat chilyen oswa paspò. Abilitasyon pwofesyonèl orijinal legalize oswa apostiye. Tradiksyon ofisyèl oswa sètifye si lang lan etranje. Pwosesis la dijital, pa Ucampus. Dire minimòm yo site: 6 mwa. Verifye frè ki ajou yo anvan ou kòmanse."
        },
        {
          title: "Etid lekòl ak kou SENCE",
          body: "Etid lekòl: rekonesans si peyi a gen akò epi dokiman yo apostiye oswa legalize. Validasyon pa egzamen si pa gen akò, etid yo pa t regilye, oswa dokiman manke. Pa sipoze chemen egzak pou Ayiti san verifye lis akò ki ajou a. Ayuda Mineduc: 600 600 2626. Kou SENCE gratis, an pèsòn oswa sou entènèt, selon pwogram ak rejyon. Postilasyon nan sence.cl oswa Elige Mejor, ak ClaveÚnica nan anpil pwogram. Kondisyon yo varye: Registro Social de Hogares, chomaj, laj, lekolarite. Registro Social de Hogares se rejis sosyal kay la. Nan kèk pwogram, imigran ak kat valab oswa an kou ka antre. Telefòn SENCE: 600 712 0028 oswa *8088 depi mobil."
        }
      ],
      sourceLabel: "Universidad de Chile: revalidasyon tit",
      sourceUrl:
        "https://portaluchile.uchile.cl/presentacion/relaciones-internacionales/revalidacion-de-titulos-extranjeros/revalidacion-y-reconocimiento-de-titulos"
    },
    {
      id: "bank",
      title: "Bank nan Chili: CuentaRUT",
      image: "/images/editorial/news-chile-identity-card.webp",
      imageAlt: "Yon moun ak kat idantite li",
      intro:
        "Ak kat etranje valab, CuentaRUT BancoEstado a se chemen senp la. San prèv revni. CuentaRUT se kont debaz BancoEstado a.",
      items: [
        {
          title: "CuentaRUT BancoEstado",
          body: "CuentaRUT la pou Chilyen oswa etranje ak kat idantite nasyonal valab. Depi 12 an. San pwouve revni. San antecedan komèsyal. San pri ouvèti oswa antretyen, selon BancoEstado. Kèk tranzaksyon ka gen pri, selon kanal la. Li sèvi pou resevwa salè ak benefis. Li sèvi pou transfè, achte, retrè ak peman. Mande l nan sikisal BancoEstado oswa BancoEstado Express ak kat ou. Verifye si aplikasyon an pèmèt ouvèti selon ka ou."
        },
        {
          title: "San kat chilyen",
          body: "San kat chilyen, kont bank fòmèl difisil. Pa sèvi ak kont lòt moun pou salè oswa biznis. Risk fwod. Risk blokaj tou."
        }
      ],
      sourceLabel: "BancoEstado: CuentaRUT",
      sourceUrl:
        "https://www.bancoestado.cl/content/bancoestado-public/cl/es/home/home/productos-/cuentas/cuentarut.html#/"
    },
    {
      id: "transport",
      title: "Transpò nan Chili (egzanp Santiago)",
      image: "/images/editorial/country-chile.png",
      imageAlt: "Vil Chili ak mòn Andes yo",
      intro:
        "Deyò Santiago, transpò ak kat varye selon vil ak rejyon. Men egzanp Santiago a, pou w konprann sistèm nan.",
      items: [
        {
          title: "Santiago: Red Movilidad ak bip!",
          body: "Bis, Metro ak Tren Nos entegre. Yon pasaje pèmèt jiska 2 transfè nan 2 èdtan. Peman ak kat bip!. Peman ak bip!QR tou, nan aplikasyon Red oswa BancoEstado. Depi fevriye 2026, kat bankè Visa ak Mastercard nan Metro ak Tren Nos, selon Red. Bis yo pa ladan l okòmansman. Achte oswa chaje bip! nan giye Metro, Centros bip!, puntos bip!, aplikasyon oswa sit. Verifye tarif ki ajou a anvan ou vwayaje. Tarif yo chanje. Dale QR: maksimòm 39 000 peso pa mwa kalandriye peye ak QR adilt. Rès vwayaj mwa a gratis lè ou valide QR. Telefòn Red: 600 730 0073 ak 800 73 0073."
        },
        {
          title: "Lòt vil yo",
          body: "Mikwo yo ka peye an kach oswa ak kat lokal, selon sistèm nan. Mande kat lokal la nan tèminal la oswa minisipalite a. Mande tarif la tou."
        }
      ],
      sourceLabel: "Red Movilidad (Santiago)",
      sourceUrl: "https://www.red.cl/acerca-de-red/que-es-red/"
    }
  ]
};
