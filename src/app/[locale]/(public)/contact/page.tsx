import { notFound } from "next/navigation";
import { ArrowRight, Link2, Mail, MessageCircle, Scale, ShieldCheck } from "lucide-react";
import { LEGAL_ENTITY } from "@/content/legal";
import { isLocale } from "@/lib/i18n/config";
import type { Locale } from "@/types/domain";

const contactCopy = {
  ht: {
    title: "Pale ak ekip la",
    body: "Rapòte yon lyen ki pa mache, yon fraz ki pa klè oswa yon koreksyon enpòtan.",
    support: "Koreksyon ak sipò",
    supportBody: "Voye non peyi a, tit paj la ak lyen ki bezwen verifye a.",
    legal: "Kesyon legal ak vi prive",
    legalBody: "Pou kestyon sou kondisyon, konfidansyalite oswa done yon imèl ou te voye.",
    notice: "Pa voye paspò, pyès idantite, dosye migrasyon, enfòmasyon bankè oswa medikal pa imèl."
  },
  fr: {
    title: "Parler à l’équipe",
    body: "Signalez un lien cassé, une phrase peu claire ou une correction importante.",
    support: "Corrections et assistance",
    supportBody: "Envoyez le pays, le titre de la page et le lien à vérifier.",
    legal: "Questions juridiques et confidentialité",
    legalBody:
      "Pour les questions sur les conditions, la confidentialité ou les données d’un e-mail envoyé.",
    notice:
      "N’envoyez aucun passeport, pièce d’identité, dossier migratoire, information bancaire ou médicale par e-mail."
  },
  es: {
    title: "Habla con el equipo",
    body: "Informa de un enlace roto, una frase poco clara o una corrección importante.",
    support: "Correcciones y soporte",
    supportBody: "Envía el país, el título de la página y el enlace que debemos verificar.",
    legal: "Preguntas legales y privacidad",
    legalBody: "Para consultas sobre términos, privacidad o datos de un correo que enviaste.",
    notice:
      "No envíes pasaportes, identificaciones, expedientes migratorios, datos bancarios ni información médica por correo."
  },
  pt: {
    title: "Fale com a equipe",
    body: "Avise sobre um link quebrado, uma frase pouco clara ou uma correção importante.",
    support: "Correções e suporte",
    supportBody: "Envie o país, o título da página e o link que precisa ser verificado.",
    legal: "Questões jurídicas e privacidade",
    legalBody: "Para dúvidas sobre termos, privacidade ou dados de um e-mail enviado.",
    notice:
      "Não envie passaportes, documentos de identidade, processos migratórios, dados bancários ou informações médicas por e-mail."
  },
  en: {
    title: "Talk to the team",
    body: "Report a broken link, unclear phrase or important correction.",
    support: "Corrections and support",
    supportBody: "Send the country, page title and link that needs to be checked.",
    legal: "Legal and privacy questions",
    legalBody: "For questions about terms, privacy or data in an email you sent.",
    notice:
      "Do not send passports, identity documents, immigration files, bank data or medical information by email."
  }
} satisfies Record<
  Locale,
  {
    title: string;
    body: string;
    support: string;
    supportBody: string;
    legal: string;
    legalBody: string;
    notice: string;
  }
>;

const whatsappCopy = {
  ht: {
    title: "Ou bezwen èd?",
    intro: "Ekri nou. N ap reponn ou an kreyòl, senp.",
    button: "Ekri sou WhatsApp",
    hint: "Klike bouton an, ekri mesaj ou a.",
    soon: "Nimewo WhatsApp la ap parèt isit la byento. Pou kounye a, ekri nou pa imèl.",
    question: "Kesyon sou Brezil oswa Chili",
    questionBody: "Di nou peyi w ye a ak sa w vle fè.",
    broken: "Yon lyen pa mache",
    brokenBody: "Voye nou non paj la, n ap korije l.",
    warning: "Atansyon: nou pa vann viza.",
    warningBody: "Si yon moun mande w lajan pou papye garanti, se fwod."
  },
  fr: {
    title: "Besoin d’aide ?",
    intro: "Écrivez-nous. Nous répondons simplement.",
    button: "Écrire sur WhatsApp",
    hint: "Cliquez sur le bouton et écrivez votre message.",
    soon: "Le numéro WhatsApp apparaîtra ici bientôt. Pour l’instant, écrivez-nous par e-mail.",
    question: "Question sur le Brésil ou le Chili",
    questionBody: "Dites-nous où vous vivez et ce que vous voulez faire.",
    broken: "Un lien ne fonctionne pas",
    brokenBody: "Envoyez-nous le nom de la page, nous le corrigerons.",
    warning: "Attention : nous ne vendons pas de visas.",
    warningBody: "Si quelqu’un demande de l’argent pour des papiers garantis, c’est une fraude."
  },
  es: {
    title: "¿Necesitas ayuda?",
    intro: "Escríbenos. Te respondemos simple.",
    button: "Escribir por WhatsApp",
    hint: "Toca el botón y escribe tu mensaje.",
    soon: "El número de WhatsApp aparecerá aquí pronto. Por ahora, escríbenos por correo.",
    question: "Pregunta sobre Brasil o Chile",
    questionBody: "Dinos en qué país estás y qué quieres hacer.",
    broken: "Un enlace no funciona",
    brokenBody: "Envíanos el nombre de la página y lo corregimos.",
    warning: "Atención: no vendemos visas.",
    warningBody: "Si alguien te pide dinero por papeles garantizados, es fraude."
  },
  pt: {
    title: "Precisa de ajuda?",
    intro: "Escreva para nós. Respondemos de forma simples.",
    button: "Escrever no WhatsApp",
    hint: "Toque no botão e escreva sua mensagem.",
    soon: "O número de WhatsApp aparecerá aqui em breve. Por enquanto, escreva por e-mail.",
    question: "Pergunta sobre Brasil ou Chile",
    questionBody: "Diga em que país você está e o que quer fazer.",
    broken: "Um link não funciona",
    brokenBody: "Envie o nome da página e corrigimos.",
    warning: "Atenção: não vendemos vistos.",
    warningBody: "Se alguém pedir dinheiro por papéis garantidos, é fraude."
  },
  en: {
    title: "Need help?",
    intro: "Write to us. We reply in simple words.",
    button: "Write on WhatsApp",
    hint: "Tap the button and write your message.",
    soon: "The WhatsApp number will appear here soon. For now, email us.",
    question: "Question about Brazil or Chile",
    questionBody: "Tell us which country you are in and what you want to do.",
    broken: "A link does not work",
    brokenBody: "Send us the page name and we will fix it.",
    warning: "Warning: we do not sell visas.",
    warningBody: "If someone asks for money for guaranteed papers, it is fraud."
  }
} satisfies Record<Locale, Record<string, string>>;

type ContactPageProps = { params: Promise<{ locale: string }> };

export default async function ContactPage({ params }: ContactPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const page = contactCopy[locale];

  const help = whatsappCopy[locale];
  const whatsappValue = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "") ?? "";
  const whatsappUrl = /^\d{8,15}$/.test(whatsappValue)
    ? `https://wa.me/${whatsappValue}?text=${encodeURIComponent("Bonjou, mwen bezwen èd Vwayaj Ayisyen.")}`
    : null;

  return (
    <main className="simple-page simple-contact">
      <h1>{help.title}</h1>
      <p className="simple-page-intro">{help.intro}</p>

      <section className="simple-whatsapp-card" aria-label="WhatsApp">
        <div className="simple-whatsapp-head">
          <span aria-hidden="true" className="simple-whatsapp-icon">
            <MessageCircle size={30} />
          </span>
          <span>
            <strong>WhatsApp</strong>
            <small>{help.hint}</small>
          </span>
        </div>
        {whatsappUrl ? (
          <a className="simple-whatsapp-button" href={whatsappUrl} rel="noreferrer" target="_blank">
            {help.button}
            <span aria-hidden="true" className="travel-residence-arrow">
              <ArrowRight size={22} />
            </span>
          </a>
        ) : (
          <a className="simple-whatsapp-button" href={`mailto:${LEGAL_ENTITY.email.support}`}>
            {help.button}
            <span aria-hidden="true" className="travel-residence-arrow">
              <ArrowRight size={22} />
            </span>
          </a>
        )}
        {whatsappUrl ? null : <p className="simple-whatsapp-soon">{help.soon}</p>}
      </section>

      <div className="simple-contact-cards">
        <a href={`mailto:${LEGAL_ENTITY.email.support}`}>
          <strong>{help.question}</strong>
          <p>{help.questionBody}</p>
        </a>
        <a href={`mailto:${LEGAL_ENTITY.email.support}`}>
          <strong>{help.broken}</strong>
          <p>{help.brokenBody}</p>
        </a>
        <a href={`mailto:${LEGAL_ENTITY.email.support}`}>
          <strong>
            <Mail aria-hidden="true" size={18} /> Imèl
          </strong>
          <p>{LEGAL_ENTITY.email.support}</p>
        </a>
        <a href={`mailto:${LEGAL_ENTITY.email.legal}`}>
          <strong>
            <Scale aria-hidden="true" size={18} /> {page.legal}
          </strong>
          <p>{page.legalBody}</p>
          <span>{LEGAL_ENTITY.email.legal}</span>
        </a>
      </div>

      <aside className="simple-warning-card">
        <strong>{help.warning}</strong>
        <p>{help.warningBody}</p>
        <p>
          <ShieldCheck aria-hidden="true" size={17} /> {page.notice}
        </p>
      </aside>
      <p className="simple-contact-note">
        <Link2 aria-hidden="true" size={16} /> {page.body}
      </p>
    </main>
  );
}
