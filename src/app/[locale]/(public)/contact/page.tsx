import { notFound } from "next/navigation";
import { ArrowRight, Mail, MessageCircle, ShieldCheck } from "lucide-react";
import { HelpMessageForm } from "@/components/public/help-message-form";
import { SUPPORT_EMAIL, whatsappLabel, whatsappUrl } from "@/content/agency";
import { isLocale } from "@/lib/i18n/config";
import type { Locale } from "@/types/domain";

const helpCopy = {
  ht: {
    title: "Ou bezwen èd?",
    intro:
      "Klike sou bouton peyi ou vle ale a. Ekri nou sou WhatsApp. N ap reponn ou an kreyòl. N ap pale senp epi klè.",
    supportTitle: "Oswa ekri nou yon imèl",
    warning: "Atansyon: nou pa vann viza.",
    warningBody:
      "Yon moun mande ou lajan pou papye garanti? Se fwod. Pa voye paspò ou pa imèl. Pa voye pyès idantite ou. Pa voye enfòmasyon bank ou tou. Nou bay enfòmasyon sèlman. Nou pa òganize vwayaj. Nou pa ka pwomèt ou viza.",
    form: {
      title: "Ekri mesaj ou la, n ap reponn ou",
      intro: "Ekri non ou. Ekri imèl ou. Ekri mesaj ou. Apre, klike la pou voye.",
      name: "1. Non ou",
      email: "2. Imèl ou",
      message: "3. Mesaj ou",
      send: "Klike la pou voye",
      sending: "Tann yon ti moman. Mesaj la ap ale…",
      sent: "Mesaj ou a ale! Mèsi. N ap reponn ou sou imèl ou a.",
      error: "Mesaj la pa ale. Eseye ankò. Oswa klike sou WhatsApp anwo a pou ekri nou.",
      hint: "Klike la pou voye. Mesaj la ap ale dirèk ba nou."
    }
  },
  fr: {
    title: "Besoin d’aide ?",
    intro: "Écrivez-nous. Nous répondons simplement.",
    supportTitle: "Question sur le Brésil ou le Chili",
    warning: "Attention : nous ne vendons pas de visas.",
    warningBody:
      "Si quelqu’un demande de l’argent pour des papiers garantis, c’est une fraude. N’envoyez ni passeport, ni pièce d’identité, ni informations bancaires par e-mail.",
    form: {
      title: "Écrivez votre message",
      intro: "Remplissez les trois cases, puis cliquez sur le bouton.",
      name: "Votre nom",
      email: "Votre e-mail",
      message: "Votre message",
      send: "Envoyer le message",
      sending: "Envoi du message…",
      sent: "Message envoyé ! Nous répondrons à votre e-mail.",
      error: "Le message n’est pas parti. Réessayez, ou écrivez-nous sur WhatsApp.",
      hint: "Cliquez sur le bouton, le message nous arrive directement."
    }
  },
  es: {
    title: "¿Necesitas ayuda?",
    intro: "Escríbenos. Te respondemos simple y claro.",
    supportTitle: "Pregunta sobre Brasil o Chile",
    warning: "Atención: no vendemos visas.",
    warningBody:
      "Si alguien te pide dinero por papeles garantizados, es fraude. No envíes pasaporte, identificación ni datos bancarios por correo.",
    form: {
      title: "Escribe tu mensaje",
      intro: "Llena las tres casillas y toca el botón.",
      name: "Tu nombre",
      email: "Tu correo",
      message: "Tu mensaje",
      send: "Enviar el mensaje",
      sending: "Enviando el mensaje…",
      sent: "¡Mensaje enviado! Te responderemos a tu correo.",
      error: "El mensaje no salió. Inténtalo otra vez o escríbenos por WhatsApp.",
      hint: "Toca el botón y el mensaje nos llega directo."
    }
  },
  pt: {
    title: "Precisa de ajuda?",
    intro: "Escreva para nós. Respondemos de forma simples e clara.",
    supportTitle: "Pergunta sobre Brasil ou Chile",
    warning: "Atenção: não vendemos vistos.",
    warningBody:
      "Se alguém pedir dinheiro por papéis garantidos, é fraude. Não envie passaporte, documento de identidade nem dados bancários por e-mail.",
    form: {
      title: "Escreva sua mensagem",
      intro: "Preencha os três campos e toque no botão.",
      name: "Seu nome",
      email: "Seu e-mail",
      message: "Sua mensagem",
      send: "Enviar a mensagem",
      sending: "Enviando a mensagem…",
      sent: "Mensagem enviada! Responderemos no seu e-mail.",
      error: "A mensagem não saiu. Tente de novo ou fale no WhatsApp.",
      hint: "Toque no botão e a mensagem chega direto para nós."
    }
  },
  en: {
    title: "Need help?",
    intro: "Write to us. We reply in simple, clear words.",
    supportTitle: "Question about Brazil or Chile",
    warning: "Warning: we do not sell visas.",
    warningBody:
      "If someone asks for money for guaranteed papers, it is fraud. Do not send a passport, ID or bank details by email.",
    form: {
      title: "Write your message",
      intro: "Fill in the three boxes, then tap the button.",
      name: "Your name",
      email: "Your email",
      message: "Your message",
      send: "Send the message",
      sending: "Sending your message…",
      sent: "Message sent! We will reply to your email.",
      error: "The message did not go through. Try again, or message us on WhatsApp.",
      hint: "Tap the button and your message comes straight to us."
    }
  }
} satisfies Record<Locale, Record<string, unknown>>;

type ContactPageProps = { params: Promise<{ locale: string }> };

export default async function ContactPage({ params }: ContactPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const help = helpCopy[locale] as (typeof helpCopy)["ht"];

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
            <small>Klike sou bouton peyi ou a. Apre, ekri mesaj ou a.</small>
          </span>
        </div>
        <a
          className="simple-whatsapp-button simple-whatsapp-brazil"
          href={whatsappUrl("brazil")}
          rel="noreferrer"
          target="_blank"
        >
          <span aria-hidden="true">🇧🇷</span> {whatsappLabel("brazil")}
          <span aria-hidden="true" className="travel-residence-arrow">
            <ArrowRight size={22} />
          </span>
        </a>
        <a
          className="simple-whatsapp-button simple-whatsapp-chile"
          href={whatsappUrl("chile")}
          rel="noreferrer"
          target="_blank"
        >
          <span aria-hidden="true">🇨🇱</span> {whatsappLabel("chile")}
          <span aria-hidden="true" className="travel-residence-arrow">
            <ArrowRight size={22} />
          </span>
        </a>
      </section>

      <div className="simple-contact-cards">
        <a href={`mailto:${SUPPORT_EMAIL}`}>
          <strong>
            <Mail aria-hidden="true" size={20} /> {help.supportTitle}
          </strong>
          <span>{SUPPORT_EMAIL}</span>
        </a>
      </div>

      <HelpMessageForm labels={help.form} />

      <aside className="simple-warning-card">
        <strong>
          <ShieldCheck aria-hidden="true" size={20} /> {help.warning}
        </strong>
        <p>{help.warningBody}</p>
      </aside>
    </main>
  );
}
