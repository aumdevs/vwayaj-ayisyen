import { notFound } from "next/navigation";
import Image from "next/image";
import { publicCopy } from "@/content/public-copy";
import { isLocale } from "@/lib/i18n/config";
import type { Locale } from "@/types/domain";

const faqCopy = {
  ht: {
    title: "Kesyon moun poze souvan",
    body: "Men repons kout yo. Yo ede ou konprann gid yo. Yo ede ou deside ak prekosyon.",
    items: [
      [
        "Kisa Vwayaj Ayisyen ye?",
        "Vwayaj Ayisyen se yon paj enfòmasyon pou Ayisyen k ap prepare pou ale Brezil oswa Chili. Nou bay enfòmasyon sèlman. Nou esplike etap legal yo. Nou pa òganize vwayaj. Nou pa vann tikè. Nou pa ka pwomèt ou viza."
      ],
      [
        "Ki moun ki kreye Vwayaj Ayisyen?",
        "Bendjy kreye Vwayaj Ayisyen. Li la pou ede Ayisyen konprann, an kreyòl senp, kijan pou prepare vwayaj yo pou Brezil oswa Chili."
      ],
      [
        "Èske Vwayaj Ayisyen ka fè m jwenn viza?",
        "Non. Nou pa fè viza. Nou pa òganize vwayaj. Nou pa pwomèt anyen. Se anbasad oswa konsila a sèlman ki deside si ou jwenn viza."
      ],
      [
        "Èske sit la se yon anbasad? Èske li ranplase yon avoka?",
        "Non. Sit la montre ou ki otorite ki responsab. Klike sou lyen ofisyèl yo pou ale kote ki bon an. Ka ou a pèsonèl? Pale ak yon pwofesyonèl otorize nan peyi ki konsène a."
      ],
      [
        "Èske enfòmasyon yo toujou nouvo?",
        "Nou montre dat nou te verifye lyen yo. Men règ yo ka chanje. Anvan ou aji, gade paj ofisyèl la ankò."
      ],
      [
        "Poukisa nou pa esplike wout ilegal yo?",
        "Nou esplike danje wout sa yo. Men nou pa bay kontak. Nou pa bay transpò. Nou pa bay kote pou travèse. Nou pa esplike kijan pou evite kontwòl. Detay sa yo ka mete lavi ou an danje."
      ],
      [
        "Èske Vwayaj Ayisyen vann randevou oswa viza?",
        "Non. Nou pa vann viza. Nou pa vann randevou gouvènman. Nou pa bay garanti. Nou ka ede ou konprann etap yo. Men se otorite a sèlman ki deside."
      ]
    ]
  },
  fr: {
    title: "Questions que vous pouvez vous poser",
    body: "Des réponses brèves pour comprendre les guides et décider avec davantage de prudence.",
    items: [
      [
        "Qu’est-ce que Vwayaj Ayisyen?",
        "Un guide public qui explique comment une personne haïtienne peut se préparer à vivre, travailler ou étudier aux États-Unis, au Chili, au Brésil ou au Mexique selon les règles de 2026."
      ],
      [
        "Le site remplace-t-il une ambassade ou un conseil juridique?",
        "Non. Le site vous dirige vers l’autorité responsable. Pour un cas personnel, consultez un professionnel autorisé dans la juridiction concernée."
      ],
      [
        "Les informations sont-elles toujours à jour?",
        "Nous indiquons la date de dernière vérification des liens. Les règles peuvent changer; vérifiez la page officielle avant d’agir."
      ],
      [
        "Pourquoi ne donnez-vous pas d’instructions pour les passages irréguliers?",
        "Nous expliquons les corridors connus et leurs dangers, mais ne donnons ni contacts, ni transports, ni points de passage, ni méthodes pour éviter les contrôles. Ces détails peuvent mettre des vies en danger."
      ],
      [
        "Vwayaj Ayisyen vend-il des rendez-vous ou des visas?",
        "Non. Nous ne vendons ni rendez-vous, ni visa, ni garantie. Utilisez uniquement le canal indiqué par l’autorité."
      ]
    ]
  },
  es: {
    title: "Preguntas que puedes tener",
    body: "Respuestas breves para entender las guías y decidir con mayor cuidado.",
    items: [
      [
        "¿Qué es Vwayaj Ayisyen?",
        "Una guía pública que explica cómo una persona haitiana puede prepararse para vivir, trabajar o estudiar en Estados Unidos, Chile, Brasil o México según las reglas de 2026."
      ],
      [
        "¿El sitio sustituye a una embajada o a un asesor legal?",
        "No. El sitio te lleva a la autoridad responsable. Para un caso personal, consulta a un profesional autorizado en la jurisdicción correspondiente."
      ],
      [
        "¿La información está siempre actualizada?",
        "Mostramos la fecha de la última verificación de los enlaces. Las reglas pueden cambiar; revisa la página oficial antes de actuar."
      ],
      [
        "¿Por qué no dan instrucciones para cruces irregulares?",
        "Explicamos los corredores conocidos y sus peligros, pero no damos contactos, transportes, puntos de cruce ni formas de evitar controles. Esos detalles pueden poner vidas en riesgo."
      ],
      [
        "¿Vwayaj Ayisyen vende citas o visas?",
        "No. No vendemos citas, visas ni garantías. Utiliza únicamente el canal indicado por la autoridad."
      ]
    ]
  },
  pt: {
    title: "Perguntas que você pode ter",
    body: "Respostas breves para entender os guias e decidir com mais cuidado.",
    items: [
      [
        "O que é Vwayaj Ayisyen?",
        "Um guia público que explica como uma pessoa haitiana pode se preparar para viver, trabalhar ou estudar nos Estados Unidos, Chile, Brasil ou México conforme as regras de 2026."
      ],
      [
        "O site substitui uma embaixada ou orientação jurídica?",
        "Não. O site leva você à autoridade responsável. Para um caso pessoal, consulte um profissional autorizado na jurisdição correspondente."
      ],
      [
        "As informações estão sempre atualizadas?",
        "Mostramos a data da última verificação dos links. As regras podem mudar; confira a página oficial antes de agir."
      ],
      [
        "Por que vocês não dão instruções para travessias irregulares?",
        "Explicamos os corredores conhecidos e seus perigos, mas não damos contatos, transportes, pontos de travessia nem formas de evitar controles. Esses detalhes podem colocar vidas em risco."
      ],
      [
        "Vwayaj Ayisyen vende agendamentos ou vistos?",
        "Não. Não vendemos agendamentos, vistos nem garantias. Use somente o canal indicado pela autoridade."
      ]
    ]
  },
  en: {
    title: "Questions you may have",
    body: "Short answers to understand the guides and make decisions more carefully.",
    items: [
      [
        "What is Vwayaj Ayisyen?",
        "A public guide explaining how a Haitian person can prepare to live, work or study in the United States, Chile, Brazil or Mexico under 2026 rules."
      ],
      [
        "Does the site replace an embassy or legal adviser?",
        "No. The site takes you to the responsible authority. For an individual case, consult an authorized professional in the relevant jurisdiction."
      ],
      [
        "Is the information always current?",
        "We show when links were last checked. Rules can change, so check the official page before acting."
      ],
      [
        "Why do you not give instructions for irregular crossings?",
        "We explain known corridors and their dangers, but do not provide contacts, transport, crossing points or ways to avoid controls. Those details can put lives at risk."
      ],
      [
        "Does Vwayaj Ayisyen sell appointments or visas?",
        "No. We do not sell appointments, visas or guarantees. Use only the channel identified by the authority."
      ]
    ]
  }
} satisfies Record<
  Locale,
  { title: string; body: string; items: readonly (readonly [string, string])[] }
>;

type FaqPageProps = { params: Promise<{ locale: string }> };

export default async function FaqPage({ params }: FaqPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const page = faqCopy[locale];
  const copy = publicCopy[locale];

  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: page.items.map(([question, answer]) => ({
              "@type": "Question",
              name: question,
              acceptedAnswer: { "@type": "Answer", text: answer }
            }))
          })
        }}
        type="application/ld+json"
      />
      <header className="atelier-masthead faq-masthead">
        <Image
          alt=""
          className="atelier-masthead-image"
          fill
          priority
          sizes="100vw"
          src="/images/editorial/onboarding-preparation.webp"
        />
        <span aria-hidden="true" className="atelier-masthead-shade" />
        <div className="shell atelier-masthead-copy">
          <p className="eyebrow">{copy.navigation.faq}</p>
          <h1>{page.title}</h1>
          <p className="page-lede">{page.body}</p>
        </div>
      </header>
      <section className="section section-white">
        <div className="narrow-shell public-faq-list">
          {page.items.map(([question, answer], index) => (
            <details key={question} open>
              <summary>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {question}
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
