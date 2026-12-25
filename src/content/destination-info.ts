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
        "Twa non pou w sonje: CPF (nimewo pou prèske tout bagay), CRNM (kat rezidan an) ak pwotokòl (papye pwovizwa pandan dosye a ap trete). Youn pa ranplase lòt.",
      items: [
        {
          title: "CPF: premye nimewo pou w fè",
          body: "CPF se rejis moun fizik la, pou Brezilyen kou etranje, rezidan oswa non. Enskripsyon an gratis (7 real nan biwo konvansyone tankou Correios, Banco do Brasil, Caixa oswa cartório). Pote dokiman idantite ak foto, epi batistè/maryaj si filyasyon an pa parèt nan dokiman an. San CPF, bank, Pix, travay fòmèl, MEI ak anpil lokasyon bloke. CPF pa bay rezidans."
        },
        {
          title: "CRNM ak pwotokòl",
          body: "CRNM (Carteira de Registro Nacional Migratório) se kat idantite rezidan an. DPRNM oswa pwotokòl la se dokiman pwovizwa pandan kat la poko soti. Kenbe yo ak paspò ou, epi pran foto tout dokiman yo nan telefòn ou."
        },
        {
          title: "Lòd pratik lè ou rive",
          body: "1) Konfime chemen migratwa reyèl ou epi mande oryantasyon gratis anvan ou peye entèmedyè. 2) Fè CPF. 3) Kreye kont gov.br (li sèvi pou travay, MEI ak sèvis piblik). 4) Ale nan UBS katye a pou sante ak Kat SUS. 5) Si ou gen pitit, enskri yo lekòl piblik san w pa tann rezidans. 6) Ak CPF ak dokiman migratwa/pwotokòl, fè Carteira de Trabalho Digital ak kont bank."
        },
        {
          title: "Viza imanitè a chanje an 2026",
          body: "Ansyen viza imanitè espesyal pou Ayisyen an revoke: Portaria 60/2025 mande patwosinaj yon òganizasyon otorize, epi ACNUR di poko gen òganizasyon otorize pou Ayisyen. Si ou te deja Brezil anvan 31 desanm 2025, ou ka mande rezidans pa akèy imanitè nan Polícia Federal (2 an). Reyinyon fanmi elektwonik gratis la se sèlman pou ka yo te deja mande anvan, jiska 31 desanm 2026."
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
        "Travay fòmèl pwoteje w: kontra anrejistre («carteira assinada»), salè minimòm, vakans, 13yèm salè ak FGTS. Men sa pou w verifye anvan ou aksepte.",
      items: [
        {
          title: "Carteira de Trabalho Digital (gratis)",
          body: "Li gratis, ak CPF ak kont gov.br, sou aplikasyon CTPS Digital oswa sou entènèt. Etranje tanporè, pèmanan, refijye ak moun k ap mande refij ka genyen l depi 14 an."
        },
        {
          title: "Salè ak dwa debaz (CLT)",
          body: "Salè minimòm 2026: 1 621 real pa mwa. Semèn travay jeneral: 44 èdtan, èdtan siplemantè peye ak majorasyon. Vakans 30 jou + yon tyè salè anplis. 13yèm salè: yon salè anplis pa ane, an vèsman. FGTS: patwon an depoze 8% salè a sou yon kont pou ou. INSS: kotizasyon sekirite sosyal (retrèt, konje). Vale-transporte selon règ yo. Kenbe kontra, fich peman (holerites), mesaj ak orè yo: yo sèvi pou w reklame."
        },
        {
          title: "Anvan ou aksepte",
          body: "Mande alekri: salè, orè, jou peman, èske gen anrejistreman nan carteira, vale-transporte ak vale-alimentação. Pa peye moun pou «jwenn travay» epi pa kite okenn moun kenbe paspò ou."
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
        "Règ lò a: premye lojman tanporè, apre sa lokasyon fòmèl vizite an pèsòn ak kontra alekri. Pa janm transfere depo san w pa wè kay la.",
      items: [
        {
          title: "Premye semèn yo: Airbnb oswa lojman tanporè",
          body: "Lwe yon kote tanporè (Airbnb oswa otèl/lojman) kèk jou oswa semèn: konnen katye a, transpò a ak pri reyèl yo, epi pa peye depo bay moun ou pa konnen depi lwen."
        },
        {
          title: "Kote pou chèche apre",
          body: "QuintoAndar, ZAP Imóveis, VivaReal, Facebook Marketplace ak gwoup, imobilye lokal ak afich nan katye a. Vizite an pèsòn, verifye adrès la, mèt kay la oswa imobilye a, epi mande kontra alekri. Pri twò ba ak presyon «peye jodi a oswa w pèdi l» se siy fwod."
        },
        {
          title: "Sa QuintoAndar mande (pratik platfòm nan)",
          body: "Pou etranje: RNM olye RG/CNH, CPF ak prèv revni 3 dènye mwa yo. Revni an dwe Brezil: si w travay pou deyò epi lajan an pa pase Brezil, platfòm nan di li pa apwouve kredi a. Ak kontra CLT: 3 dènye holerites ak carteira. Endepandan: relve bankè 90 jou. Ou ka konpoze revni jiska 4 moun. Revni brit mansyèl la dwe 2,5 fwa pakè total la (lwaye + condomínio + IPTU + asirans dife). Modèl la san fiador, ak analiz kredi."
        },
        {
          title: "Garanti yo (lwa lokasyon 8.245/1991)",
          body: "Yon sèl garanti pa kontra: mande de garanti se nil. Garanti legal yo: caução (depo, maksimòm 3 mwa lwaye, nan poupança), fiador (moun ki reponn si w pa peye), seguro fiança (ou peye l, yo pa remèt li). Verifye nan kontra a: kiyès ki peye condomínio, IPTU, dlo, kouran, gaz ak asirans dife; amann rezilyasyon; endèks reajisteman; dire; epi envantè ak foto date eta kay la ak kontè yo."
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
        "SUS se sistèm sante piblik la: inivèsèl epi gratis, tou pou migran ak refijye. Pòt antre a se UBS katye ou a.",
      items: [
        {
          title: "UBS katye a ak Kat SUS",
          body: "Ale nan UBS (Unidade Básica de Saúde) ki toupre kay ou: enskripsyon, konsiltasyon, vaksen, kontwòl timoun ak fanm ansent, epi referans bay espesyalis. Kat Nasyonal Sante a (Kat SUS) valab nan tout Brezil. Pote dokiman idantite, CPF si ou genyen, ak prèv adrès si ou genyen: mank dokiman oswa prèv adrès pa dwe anpeche w resevwa swen; paspò ak dokiman peyi orijin valab pou idantifikasyon."
        },
        {
          title: "Ijans",
          body: "Anbilans SAMU: 192. Ijans: UPA oswa lopital. Pote kanè vaksen, preskripsyon ak dokiman pitit ou yo. Aplikasyon Meu SUS Digital la ka ede w wè vaksen ak done ou."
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
        "Chemen senp la se MEI: ouvèti gratis sou gov.br, CNPJ soti menm moman an. Pa peye sit ki chaje w pou ouvri MEI.",
      items: [
        {
          title: "MEI: kiyès ki ka, sa w bezwen",
          body: "MEI (Microempreendedor Individual) ouvri gratis sèlman nan Portal do Empreendedor / gov.br. Etranje ka fòmalize ak kont gov.br nivo bwonz. Ou bezwen CPF, peyi nasyonalite selon CPF la, done idantite sivil selon Polícia Federal, epi CRNM, dokiman pwovizwa oswa pwotokòl refij. Aktivite a dwe nan lis otorize a; pwofesyon reglemante (medsen, avoka, enjenyè) anjeneral pa antre nan MEI. Limit faktirasyon 2026: 81 000 real pa ane (pwopòsyonèl si w ouvri nan mitan ane)."
        },
        {
          title: "Etap pa etap",
          body: "1) Verifye aktivite a nan lis MEI a. 2) Verifye prefeitura a pèmèt aktivite a nan adrès la. 3) Kreye oswa antre nan kont gov.br. 4) Portal do Empreendedor → «Quero ser MEI» → «Formalize-se». 5) Konfime done pèsonèl, adrès kay ak adrès biznis. 6) Chwazi okipasyon prensipal la ak jiska 15 segondè. 7) Di fason w ap travay (lokal fiks, entènèt, adomisil). 8) Aksepte deklarasyon yo epi fini. 9) Telechaje CCMEI a: li pote CNPJ biznis ou a."
        },
        {
          title: "Obligasyon MEI yo",
          body: "Peye DAS la chak mwa jiska jou 20, menm si w pa faktire. DAS 2026: komès/endistri 82,05 real, sèvis 86,05 real, komès + sèvis 87,05 real (konfime montan mwa a nan PGMEI anvan ou peye). Bay nota fiscal lè sa mande, sitou lè w vann bay antrepriz oswa gouvènman. Prezante deklarasyon anyèl DASN-SIMEI jiska 31 me. Kenbe prèv achte ak vann. An jeneral, maksimòm yon anplwaye."
        },
        {
          title: "Si aktivite a pa antre nan MEI",
          body: "Si aktivite a pa otorize nan MEI oswa faktirasyon an depase limit la: Empresário Individual, SLU (yon sèl moun, separe patrimwàn) oswa LTDA (ak asosye). Pwosesis la pase pa viabilite prefeitura/Junta Comercial, DBE nan Receita Federal, kontra sosyal, anrejistreman Junta Comercial (NIRE), CNPJ, enskripsyon eta/minisipal, alvará ak lisans selon aktivite a. Yon kontab anjeneral mennen pwosesis la: mande bidjè alekri, verifye anrejistreman CRC kontab la, pa bay modpas gov.br ou, siyen pèsonèlman."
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
        "Pitit ou gen dwa lekòl piblik touswit, menm san rezidans. Pa tann papye yo fini pou w enskri yo.",
      items: [
        {
          title: "Enskripsyon imedya, san baryè papye",
          body: "Rezolisyon CNE/CEB 1/2020: timoun ak adolesan migran, refijye oswa k ap mande refij gen dwa enskripsyon imedya nan edikasyon debaz piblik (creche selon plas). Yo pa ka anpeche enskripsyon an poutèt: mank tradiksyon jire, absans RNM, sitiyasyon migratwa iregilye, dokiman ekspire, oswa mank prèv lekòl anvan. San istorik lekòl, lekòl la evalye epi klase timoun nan selon devlopman ak laj. Edikasyon obligatwa: 4 a 17 an."
        },
        {
          title: "Sa pou w pote, epi si yo refize",
          body: "Pote sa w genyen: dokiman timoun nan ak responsab la, batistè, prèv adrès, kanè vaksen, istorik/bilten si genyen. Si lekòl la refize, mande rezon an alekri epi ale nan Secretaria Municipal/Estadual de Educação, Conselho Tutelar, Defensoria oswa Ministério Público. Obligasyon paran: enskri pitit yo, veye prezans, vaksen ak kontwòl sante ajou, pwoteje yo kont travay timoun ak vyolans. Pou vyolasyon dwa timoun: Conselho Tutelar oswa Disque 100."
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
      intro: "Kenbe nimewo sa yo nan telefòn ou. Nan ijans, sekirite w anvan tout bagay.",
      items: [
        {
          title: "Nimewo ijans ak èd",
          body: "190: Polícia Militar (ijans, krim k ap fèt, danje). 192: SAMU anbilans. 193: ponpye. 194: Polícia Federal. 197: Polícia Civil nan anpil eta. 180: Central de Atendimento à Mulher, gratis, 24 èdtan. 100: Disque Direitos Humanos, gratis, 24 èdtan, ka anonim (diskriminasyon, vyolans kont migran, travay esklav, trafik moun); WhatsApp (61) 99611-0100. 181: Disque Denúncia anonim nan anpil eta. 153: Guarda Municipal kote genyen."
        },
        {
          title: "Denonse an pèsòn",
          body: "Ale nan delegacia Polícia Civil ki toupre a pou w fè boletim de ocorrência (BO). Delegacia da Mulher pou vyolans sèks. Delegacia sou entènèt eta a pou ka yo pèmèt (vòl san vyolans, pèt dokiman, selon eta a). Kenbe pwotokòl/BO, foto, mesaj, non, dat, lè ak kote. Defensoria Pública estadual: ka eta, fanmi, lojman, konsomatè, defans penal si w pa ka peye avoka. Defensoria Pública da União (DPU): ka federal, migrasyon/refij, benefis federal."
        },
        {
          title: "Si gen rasis oswa diskriminasyon",
          body: "Kenbe prèv yo (videyo, mesaj, temwen), fè BO epi denonse tou nan Disque 100. Mande nimewo pwotokòl la epi konsève l."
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
        "Gen èd gratis reyèl: sant migran minisipal, òganizasyon, Defensoria. Pa peye moun pou demach ki gratis (CPF, refij, MEI, SUS, lekòl).",
      items: [
        {
          title: "Egzanp São Paulo: CRAI Oriana Jara",
          body: "Centro de Referência e Atendimento para Imigrantes: Rua Major Diogo, 834, Bela Vista, São Paulo. Telefòn: (11) 2361-3780 ak (11) 2361-5069. Imèl: crai@sefras.org.br. Atansyon gratis nan plizyè lang: oryantasyon regilarizasyon, dwa sosyal, oryantasyon jiridik ak denonsyasyon. Verifye orè ki ajou a anvan ou ale."
        },
        {
          title: "Lòt òganizasyon konnen",
          body: "Missão Paz (São Paulo): akèy, jiridik gratis, dokiman, sante, travay, pòtigè. Cáritas São Paulo ak Cáritas RJ / PARES (Rio de Janeiro). IMDH (Brasília / Boa Vista). Verifye adrès ak orè sou sit òganizasyon an anvan ou ale. Chèche tou biwo migran prefeitura vil ou a ak kominote/legliz ayisyèn lokal la, men pa peye enkoni pou «demach» gratis."
        },
        {
          title: "Reprezantasyon Ayiti nan Brezil",
          body: "Anbasad nan Brasília: SHIS QI 15, Chácara 27, Lago Sul, Brasília-DF, CEP 71600-750; telefòn site: +55 61 3248-6860 ak +55 61 3248-1337. Konsila São Paulo site nan sous segondè: Avenida Paulista, 1499, 1ye etaj, telefòn +55 11 3073-1501. Konfime adrès ak orè pa telefòn anvan ou vwayaje, paske done konsilè yo chanje."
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
        "Gen kou gratis pou travay ak pòtigè, epi yon chemen ofisyèl pou revalide diplòm inivèsite etranje.",
      items: [
        {
          title: "Revalide diplòm inivèsite: Plataforma Carolina Bori",
          body: "Chemen ofisyèl la se Plataforma Carolina Bori (MEC): «revalidasyon» pou gradyasyon, «rekonesans» pou metriz/doktora. Prepare diplòm otantifye/apostiye oswa legalize, istorik konplè, plan etid, pwogram matyè yo, tradiksyon pòtigè lè sa nesesè. Enskri sou platfòm nan (ak oswa san CPF), chwazi yon inivèsite piblik ak kou sanblab, voye dokiman yo, epi peye frè inivèsite a si li chaje (montan an varye anpil: pa jeneralize). Delè site: jiska 6 mwa an jeneral; 60 jou gradyasyon / 90 jou posgrad si tramitasyon senplifye a aplike. Medsin: Revalida oswa Carolina Bori selon ka a."
        },
        {
          title: "Kou gratis oswa bon mache",
          body: "SENAI (endistri/teknoloji, plas pa eta/edital), SENAC Programa de Gratuidade, SEBRAE pou antreprann, pòtigè pou imigran (egzanp «Portas Abertas» São Paulo; CRAI oryante), Institutos Federais, ETEC/lekòl teknik eta, platfòm Aprenda Mais (MEC). Pote CPF, dokiman, prèv adrès ak lekolarite."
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
        "Ak CPF ak dokiman migratwa, ou ka louvri kont epi itilize Pix, peman enstantane tout Brezil itilize a.",
      items: [
        {
          title: "Louvri kont",
          body: "Etranje rezidan ka louvri kont komen. An pratik bank yo mande CPF + CRNM/RNM; kèk aksepte dokiman pwovizwa/pwotokòl refij; prèv adrès; prèv revni selon bank/pwodwi. San CPF, ouvèti dijital la bloke anjeneral. Bank dijital site pou imigran: Inter, Nubank, PicPay, C6, Mercado Pago, PagBank (apwobasyon pa garanti). Kont salè a, patwon an ka louvri l. Mande pakè sèvis esansyèl gratis la si li aplike epi mande tarif yo anvan ou siyen."
        },
        {
          title: "Pix",
          body: "Pix aktive sou kont la ak CPF ou: se peman enstantane yo itilize tout kote Brezil. Verifye non moun k ap resevwa a anvan ou konfime, epi pa pataje modpas oswa kòd ak okenn moun."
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
        "Transpò se minisipal: kat ak tarif chanje selon vil la. Men egzanp São Paulo 2026 la pou w konprann sistèm nan.",
      items: [
        {
          title: "São Paulo: Bilhete Único",
          body: "Bilhete Único (SPTrans) pou bis; metro/tren ak kat oswa peman pwoksimite selon estasyon an. Tarif 2026: bis minisipal 5,30 real; metro/tren 5,40 real; entegrasyon bis + metro/tren 9,38 real. Dimanch, bis minisipal yo gratis nan São Paulo. Premye Bilhete Único komen an gratis selon sous yo."
        },
        {
          title: "Lòt vil yo",
          body: "Mande nan tèminal la oswa prefeitura a kat lokal la ak tarif la; sèvi ak aplikasyon ofisyèl lokal la. Nan Uber/99, verifye plak la ak chofè a anvan ou monte."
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
        "Lòd la enpòtan: rezidans SERMIG anvan, apre kat idantite ak RUN/RUT, apre ClaveÚnica. Kat la pa kreye rezidans lan.",
      items: [
        {
          title: "Antre ak rezidans",
          body: "Paspò ayisyen bezwen viza konsilè anvan menm pou vizit (Permanencia Transitoria). Kòm vizitè ou pa ka travay peye ni, an jeneral, mande rezidans anndan Chili, sof reyinyon fanmi ak lòt eksepsyon lalwa defini. Rezidans Tanporè a (jiska 2 an) mande nan Pòtal Demach Dijital SERMIG la, an jeneral depi deyò Chili, nan kategori reyèl: reyinyon fanmi, travay, etidyan, rezon imanitè, elatriye. Dokiman: paspò valab omwen 1 an, dosye penal resan (60 jou maksimòm), foto fon blan, dokiman kategori a apostiye/legalize ak tradiksyon ofisyèl si yo pa an espanyòl/anglè."
        },
        {
          title: "RUN, RUT ak kat idantite etranje",
          body: "RUN se nimewo Registro Civil bay la, li sou kat idantite etranje a. Pou moun fizik ak kat chilyen/etranje, RUT la se menm nimewo ak RUN nan: pa mande RUT apa nan SII. Mande randevou kat la nan 30 jou apre rezidans lan kòmanse (art. 43, Lwa 21.325), ak Estampado Electrónico/rezolisyon an ak paspò ou. RUN pwovizwa (art. 44) yon enstitisyon sante, previzyon oswa edikasyon ka mande pou atend ou: li pa regilarize migrasyon, li pa bay kat ni ClaveÚnica. ClaveÚnica nesesè pou Empresa en un Día ak anpil demach Leta; li jwenn ak kat valab, anjeneral nan Registro Civil."
        },
        {
          title: "Lòd pratik lè ou rive",
          body: "1) Antre ak viza/pèmi ki kòrèk la; kenbe paspò ak kopi dijital yo. 2) Rezidans SERMIG → kat ak RUN/RUT nan Registro Civil → ClaveÚnica. 3) Enskri nan sante (FONASA/konsiltwa) epi enskri pitit yo lekòl (ak IPE si yo poko gen RUN). 4) Ak kat la: CuentaRUT, kontra travay fòmèl, lokasyon fòmèl. 5) Pou biznis: Empresa en un Día → kòmansman aktivite SII → patente minisipal."
        },
        {
          title: "Timoun: rezidans imanitè",
          body: "Rezidans Tanporè pa rezon imanitè pou timoun/adolesan: gratis, san amann ni otodenonsyasyon pou antre pa pas ki pa otorize, selon gid SERMIG la. Dokiman timoun nan: batistè, foto, paspò/dokiman oswa konstan konsilè, prèv lavi Chili (kontwòl sante, vaksen, lekòl). Adilt responsab la: dokiman ak deklarasyon swen/depans devan notè ak siyati elektwonik avanse, oswa gad."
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
        "Si w travay legalman, ou gen menm dwa travay ak yon Chilyen. Men chif 2026 yo ak sa pou w verifye nan kontra a.",
      items: [
        {
          title: "Dwa ou",
          body: "Dirección del Trabajo di travayè migran yo gen menm dwa ak Chilyen: kontra alekri, peman chak mwa maksimòm, jounen maksimòm, èdtan siplemantè, kotizasyon previzyonèl, sante/sekirite, sekirite sosyal, matènite, asirans aksidan, sendika. Telefòn DT: +56 600 450 4000. Kontra a dwe ekri nan 15 jou, oswa 5 jou si se pa travay presi oswa mwens pase 30 jou."
        },
        {
          title: "Chif 2026 yo",
          body: "Jounen òdinè maksimòm: 42 èdtan pa semèn depi 26 avril 2026 (Lwa 21.561); li pral desann 40 èdtan 26 avril 2028. Revni minimòm mansyèl depi 1ye me 2026: 553 553 peso pou 18 a 65 an (Lwa 21.830). Kotizasyon: AFP, sante (7% si se FONASA) ak asirans chomaj selon kontra a. Verifye fich peman (liquidación) ou chak mwa."
        },
        {
          title: "Atansyon",
          body: "Pa travay kòm vizitè san otorizasyon. Denonse nan Inspección del Trabajo/DT si pa gen kontra, yo pa peye kotizasyon, jounen an twò long oswa revokasyon an iregilye. Kenbe liquidaciones, kontra, mesaj ak prèv yo."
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
        "Lokasyon fòmèl Chili mande papye ak yon antre lajan enpòtan. Prepare w, vizite anvan, epi pa transfere rezèv san kontra.",
      items: [
        {
          title: "Sa mèt kay ak corredora yo mande anjeneral",
          body: "Sa se pratik mache a, pa yon lis legal inik: kat idantite etranje valab, 3 dènye liquidaciones salè (oswa boletas honorarios/dosye fiskal si w endepandan), sètifika kotizasyon AFP 12 dènye mwa yo, kontra travay/ansyènte, rapò komèsyal (DICOM/Equifax), revni likid anviwon 3 fwa lwaye a, epi aval/codeudor solidè si revni an pa sifi, si w etidyan oswa san istorik (aval la prezante dokiman sanblab)."
        },
        {
          title: "Peman antre tipik yo",
          body: "Premye mwa lwaye + mwa garanti (anjeneral 1 mwa) + komisyon corredora (anviwon 50% a 100% yon mwa + IVA selon pratik la; pafwa se mèt kay la ki peye l). Egzanp: lwaye 450 000 + garanti 450 000 + komisyon 50% 225 000 = 1 125 000 peso antre (san IVA nan egzanp la). Prepare bidjè sa a anvan ou chèche."
        },
        {
          title: "Kontra ak prekosyon",
          body: "Kontra alekri, siyati otorize devan notè. Envantè ak foto date, eta kontè yo, depans komen (gastos comunes), kont yo, reajisteman, dire, fen kontra ak retou garanti a. Pa transfere rezèv san w pa vizite epi san w pa verifye idantite corredora/mèt kay la ak kontra a. Pòtay tipik: Portal Inmobiliario, Yapo, Facebook Marketplace ak gwoup, corredora lokal."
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
        "FONASA se sante piblik la. Menm san dokiman ni resous, gen yon chemen: Tramo A nan konsiltwa a.",
      items: [
        {
          title: "Afilyasyon FONASA",
          body: "Pou depandan, endepandan, retrète oswa moun san resous. Si w travay, kotizasyon 7% salè enpozab la. San revni: pwouve kondisyon an nan konsiltwa domisil ou oswa sou sit FONASA. Kanal: sit FONASA, sikisal FONASA/ChileAtiende, videoatansyon. Etranje ka afilye; kondisyon yo depann de revni ak sitiyasyon migratwa."
        },
        {
          title: "Migran san dokiman ni resous: Tramo A",
          body: "Ale nan konsiltwa APS/CESFAM oswa lopital; nan admisyon/SOME yo voye w bay Calificador de Derechos la. Entèvyou ak fòm mank resous siyen, kopi paspò/DNI menm si l ekspire, prèv domisil si w genyen. San idantite: travayè sosyal evalye epi fè rapò sosyal. FONASA bay yon nimewo idantifikasyon pwovizwa sante, sanblab ak RUN. Avèk li ou ka enskri nan konsiltwa a, resevwa swen nan lopital rezo piblik la epi aksede GES/AUGE. Kalifikasyon an dire 1 an: renouvle l."
        },
        {
          title: "Enskripsyon nan konsiltwa/CESFAM",
          body: "Nan etablisman ki toupre kay ou oswa travay ou. Rezidan: kat, kredansyèl FONASA ak prèv domisil (sètifika junta de vecinos oswa kont sèvis). Travayè: kat, kredansyèl, kontra ak 3 dènye peman kotizasyon. Prezante w nan admisyon ak done fanmi an; yo kreye dosye klinik la. Salud Responde: 600 360 7777. Ijans: 131 SAMU oswa ale dirèk nan ijans lopital la."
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
        "Twa etap nan lòd: kreye antrepriz la gratis, deklare aktivite a nan SII, epi patente minisipal la nan komin nan.",
      items: [
        {
          title: "1) Empresa en un Día (gratis, ak ClaveÚnica)",
          body: "Platfòm Registro de Empresas y Sociedades («Tu Empresa en un Día»). Pou yon Ayisyen poukont li, opsyon tipik yo se EIRL oswa SpA yon sèl moun; Ltda. se 2 a 50 asosye. Kreyasyon an gratis; notè a ka koute si w pa gen Firma Electrónica Avanzada. Etap: kat etranje valab + ClaveÚnica; defini tip sosyete, non, aktivite (giro), domisil, kapital, administrasyon ak reprezantan legal; antre ak ClaveÚnica depi fich ChileAtiende la (evite fo sit); ranpli fòm nan; siyen ak Firma Electrónica Avanzada an liy, eToken, oswa siyati devan notè; telechaje estati, sètifika validite ak anotasyon; jwenn RUT antrepriz la / e-RUT selon pwosesis SII a."
        },
        {
          title: "2) Kòmansman aktivite nan SII",
          body: "Se yon deklarasyon jire devan SII; li fèt nan 2 mwa apre aktivite a kòmanse. Moun fizik etranje ak rezidans: kat etranje ak viza/rezidans ki pèmèt aktivite, demach sou entènèt nan sii.cl ak RUT ak Clave Tributaria; nan kèk ka petisyon «Inicio de 1ra Categoría PN extranjera» ak kat, viza ak Fòm 4415-PN. Premye Kategori (komès/sèvis ak IVA): yo itilize facturador electrónico. Enfòme rejim fiskal la nan 2 mwa. Domisil fiskal: pwouve pwopriyete, lokasyon oswa sesyon. Altènatif lakay: Microempresa Familiar (MEF): enskripsyon minisipal anvan, aktivite nan kay la, maksimòm 5 travayè deyò fanmi an, kapital inisyal jiska 1 000 UF san konte kay la; apre, kòmansman aktivite SII nan biwo."
        },
        {
          title: "3) Patente minisipal",
          body: "Pa gen yon sèl patente nasyonal: li mande nan minisipalite komin kote biznis la ap fonksyone. Etranje otorize si rezidans/kategori li pèmèt aktivite peye, oswa ak sètifika rezidans an kou nan yon kategori ki pèmèt li. Kondisyon tipik (verifye pa komin): kòmansman aktivite SII, kat/RUT antrepriz, kontra lokasyon oswa tit domisil, sètifika zonifikasyon, resepsyon final lokal la, rezolisyon sanitè SEREMI Salud si se manje/sante, pèmi ponpye/sekirite selon aktivite a, patente alkòl apa epi limite si w vann alkòl. Pri: lwa a fikse patente anyèl la ant 2,5 ak 5 pou mil kapital pwòp la, minimòm 1 UTM; to egzak la se chak komin ki fikse l. Peryòd la 1ye jiyè a 30 jen, anjeneral an 2 vèsman (jiyè ak janvye)."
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
      intro: "Pitit ou ka enskri lekòl san RUN ni rezidans regilarize: se IPE a ki louvri pòt la.",
      items: [
        {
          title: "IPE: idantifyan pwovizwa lekòl",
          body: "IPE (Identificador Provisorio Escolar, MINEDUC) se pou timoun, jèn oswa adilt etranje san RUN oswa san regilarizasyon. Li pèmèt enskripsyon epi, selon ka a, TNE (pas lekòl), tèks, asirans lekòl, alimantasyon ak òdinatè (Me Conecto para Aprender). IPE pa ranplase kat la epi li pa kontinye nan edikasyon siperyè. Paran etranje a ka bezwen IPA (Identificador Provisorio Apoderado)."
        },
        {
          title: "Enskripsyon",
          body: "Elèv etranje a prezante IPE ak kopi DNI/paspò/batistè; paran an prezante IPA ak dokiman idantite. Yo pa dwe egzije sètifika pwomosyon/nòt pou enskri, menm si yo ka mande l. Enskripsyon pwovizwa si sètifika kou anvan an manke, pandan yo valide/rekonèt etid yo. San dokiman, kou a bay selon laj 31 mas oswa kritè sètifika/absans lekòl. Edikasyon debaz ak mwayen obligatwa nan Chili: 12 an lekolarite obligatwa epi gratis."
        },
        {
          title: "Obligasyon paran",
          body: "Enskri pitit yo, veye prezans, vaksen ak kontwòl sante ajou, pwoteje yo kont travay timoun ak vyolans. Pou vyolasyon dwa: Tribunal de Familia, Servicio de Protección Especializada (Mejor Niñez) oswa Carabineros 133 selon ijans lan."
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
          body: "133: Carabineros (ijans, krim k ap fèt, danje). 134: PDI (Policía de Investigaciones). 131: SAMU anbilans. 132: ponpye. 149: Fono Familia Carabineros, vyolans entrafamilyal, 24/7. 1455: SernamEG, oryantasyon vyolans kont fanm; WhatsApp site +56 9 9700 7000. *4242: Denuncia Seguro, anonim (dwòg, zam, krim); se pa ijans."
        },
        {
          title: "Fiscalía ak kote pou denonse",
          body: "Fiscalía (Ministerio Público): oryantasyon 600 333 0000, lendi-vandredi 8:00–18:00; depi deyò +56 2 2712 0182. Sant apèl la pa resevwa denonsyasyon penal pa telefòn. Denonse nan Fiscalía Local, Carabineros, PDI, tribinal penal oswa Denuncia en Línea ofisyèl la. Comisaría Virtual ak ClaveÚnica: sèlman kèk krim san vyolans/risk epi ki pa resan; pa sèvi ak li nan ijans. Kenbe rapò a, RUC si yo ba w li, foto, mesaj, temwen ak sètifika medikal. Mande rezèv idantite/mezi pwoteksyon si gen risk reprezay."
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
        "Gen òganizasyon ki oryante gratis. Pa peye enkoni pou demach gratis oswa demach sèlman Leta fè.",
      items: [
        {
          title: "Servicio Jesuita a Migrantes (SJM)",
          body: "Santiago: Lord Cochrane 104, Santiago Centro. Telefòn: +56 2 2838 7560. Imèl site: santiago@sjmchile.org. Oryantasyon sosyal ak jiridik pou migran/refijye. Lòt biwo site: Arica, Iquique ak Concepción. Orè ak plas chanje: verifye anvan ou ale. Lòt chemen: biwo migran minisipalite komin ou a, INCAMI, klinik jiridik inivèsite, ACNUR Chili ak òganizasyon patnè."
        },
        {
          title: "Reprezantasyon Ayiti nan Chili",
          body: "Telefòn site regilyèman: +56 2 2231 3364 ak +56 2 2231 1776. Imèl site: pembajada@embajadahaiti.cl. Sous yo montre adrès diferan pou anbasad/seksyon konsilè a: konfime adrès la anvan ou ale. Sonje: rezidans ak viza etranje nan Chili se SERMIG ki trete yo, pa konsila ayisyen an."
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
        "Kou SENCE gratis, epi chemen ofisyèl pou revalide tit inivèsite ayisyen an nan Universidad de Chile.",
      items: [
        {
          title: "Tit inivèsite: revalidasyon nan Universidad de Chile",
          body: "MINEDUC rekonèt dirèkteman sèlman akò ak Ajantin, Espay ak Wayòm Ini/Irland dinò. Pou Ayiti, chemen jeneral la se revalidasyon/rekonesans nan Universidad de Chile. Dokiman: diplòm orijinal legalize konsilè/apostiye, sètifikasyon nòt orijinal legalize/apostiye ak echèl la, plan etid orijinal legalize/apostiye ak chaj èdtan/kredi, pwogram konplè matyè yo, kat chilyen oswa paspò, abilitasyon pwofesyonèl orijinal legalize/apostiye, tradiksyon ofisyèl/sètifye si lang lan etranje. Pwosesis dijital pa Ucampus; dire minimòm site: 6 mwa. Verifye frè ki ajou yo anvan ou kòmanse."
        },
        {
          title: "Etid lekòl ak kou SENCE",
          body: "Etid lekòl: rekonesans si peyi a gen akò epi dokiman yo apostiye/legalize; validasyon pa egzamen si pa gen akò, etid yo pa t regilye oswa dokiman manke. Pa sipoze chemen egzak pou Ayiti san verifye lis akò ki ajou a. Ayuda Mineduc: 600 600 2626. Kou SENCE gratis, an pèsòn oswa sou entènèt selon pwogram ak rejyon; postilasyon nan sence.cl / Elige Mejor, ak ClaveÚnica nan anpil pwogram. Kondisyon yo varye (Registro Social de Hogares, chomaj, laj, lekolarite); nan kèk pwogram, imigran ak kat valab oswa an kou. Telefòn SENCE: 600 712 0028 oswa *8088 depi mobil."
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
      intro: "Ak kat etranje valab, CuentaRUT BancoEstado a se chemen senp la, san prèv revni.",
      items: [
        {
          title: "CuentaRUT BancoEstado",
          body: "Pou Chilyen oswa etranje ak kat idantite nasyonal valab, depi 12 an. San pwouve revni ni antecedan komèsyal. San pri ouvèti/antretyen selon BancoEstado; kèk tranzaksyon ka gen pri selon kanal la. Li sèvi pou resevwa salè/benefis, transfè, achte, retrè ak peman. Mande l nan sikisal BancoEstado/BancoEstado Express ak kat ou; verifye si aplikasyon an pèmèt ouvèti selon ka ou."
        },
        {
          title: "San kat chilyen",
          body: "San kat chilyen, kont bank fòmèl difisil. Pa sèvi ak kont lòt moun pou salè oswa biznis: risk fwod ak blokaj."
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
        "Deyò Santiago, transpò ak kat varye selon vil/rejyon. Men egzanp Santiago a pou w konprann sistèm nan.",
      items: [
        {
          title: "Santiago: Red Movilidad ak bip!",
          body: "Bis, Metro ak Tren Nos entegre: yon pasaje pèmèt jiska 2 transfè nan 2 èdtan. Peman ak kat bip!, bip!QR (aplikasyon Red/BancoEstado) epi, depi fevriye 2026, kat bankè Visa/Mastercard nan Metro/Tren Nos selon Red (bis yo pa ladan l okòmansman). Achte/chaje bip! nan giye Metro, Centros bip!, puntos bip!, aplikasyon/sit. Verifye tarif ki ajou a anvan ou vwayaje, paske tarif yo chanje. Dale QR: maksimòm 39 000 peso pa mwa kalandriye peye ak QR adilt; rès vwayaj mwa a gratis lè w valide QR. Telefòn Red: 600 730 0073 ak 800 73 0073."
        },
        {
          title: "Lòt vil yo",
          body: "Mikwo yo ka peye an kach oswa ak kat lokal selon sistèm nan. Mande nan tèminal la oswa minisipalite a kat lokal la ak tarif la."
        }
      ],
      sourceLabel: "Red Movilidad (Santiago)",
      sourceUrl: "https://www.red.cl/acerca-de-red/que-es-red/"
    }
  ]
};
