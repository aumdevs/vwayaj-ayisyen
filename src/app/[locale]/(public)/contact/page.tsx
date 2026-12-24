import { notFound } from "next/navigation";
import { ArrowRight, Mail, MessageCircle, Scale, ShieldCheck } from "lucide-react";
import { HelpMessageForm } from "@/components/public/help-message-form";
import { LEGAL_ENTITY } from "@/content/legal";
import { isLocale } from "@/lib/i18n/config";
import type { Locale } from "@/types/domain";

const helpCopy = {
  ht: {
    title: "Ou bezwen èd?",
    intro: "Ekri nou. N ap reponn ou an kreyòl, senp epi klè.",
    whatsapp: "Ekri sou WhatsApp",
    whatsappHint: "Klike bouton an, ekri mesaj ou a.",
    whatsappSoon:
      "Nimewo WhatsApp la ap parèt isit la byento. Pou kounye a, ekri nou pa imèl oswa ak fòm ki anba a.",
    supportTitle: "Kesyon sou Brezil oswa Chili",
    legalTitle: "Kesyon legal ak vi prive",
    warning: "Atansyon: nou pa vann viza.",
    warningBody:
      "Si yon moun mande w lajan pou papye garanti, se fwod. Pa voye paspò, pyès idantite oswa enfòmasyon bankè pa imèl.",
    form: {
      title: "Ekri mesaj ou a",
      intro: "Ranpli twa kaz yo, epi klike bouton an.",
      name: "Non ou",
      email: "Imèl ou",
      message: "Mesaj ou",
      send: "Voye mesaj la",
      hint: "Bouton an ap louvri aplikasyon imèl ou ak mesaj la tou pare. Ou ap jis klike voye."
    }
  },
  fr: {
    title: "Besoin d’aide ?",
    intro: "Écrivez-nous. Nous répondons simplement.",
    whatsapp: "Écrire sur WhatsApp",
    whatsappHint: "Cliquez sur le bouton et écrivez votre message.",
    whatsappSoon:
      "Le numéro WhatsApp apparaîtra ici bientôt. Pour l’instant, écrivez-nous par e-mail ou avec le formulaire ci-dessous.",
    supportTitle: "Question sur le Brésil ou le Chili",
    legalTitle: "Questions juridiques et confidentialité",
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
      hint: "Le bouton ouvre votre application e-mail avec le message prêt. Il ne reste qu’à l’envoyer."
    }
  },
  es: {
    title: "¿Necesitas ayuda?",
    intro: "Escríbenos. Te respondemos simple y claro.",
    whatsapp: "Escribir por WhatsApp",
    whatsappHint: "Toca el botón y escribe tu mensaje.",
    whatsappSoon:
      "El número de WhatsApp aparecerá aquí pronto. Por ahora, escríbenos por correo o con el formulario de abajo.",
    supportTitle: "Pregunta sobre Brasil o Chile",
    legalTitle: "Preguntas legales y privacidad",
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
      hint: "El botón abre tu aplicación de correo con el mensaje listo. Solo tienes que enviarlo."
    }
  },
  pt: {
    title: "Precisa de ajuda?",
    intro: "Escreva para nós. Respondemos de forma simples e clara.",
    whatsapp: "Escrever no WhatsApp",
    whatsappHint: "Toque no botão e escreva sua mensagem.",
    whatsappSoon:
      "O número de WhatsApp aparecerá aqui em breve. Por enquanto, escreva por e-mail ou pelo formulário abaixo.",
    supportTitle: "Pergunta sobre Brasil ou Chile",
    legalTitle: "Questões jurídicas e privacidade",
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
      hint: "O botão abre seu aplicativo de e-mail com a mensagem pronta. É só enviar."
    }
  },
  en: {
    title: "Need help?",
    intro: "Write to us. We reply in simple, clear words.",
    whatsapp: "Write on WhatsApp",
    whatsappHint: "Tap the button and write your message.",
    whatsappSoon:
      "The WhatsApp number will appear here soon. For now, email us or use the form below.",
    supportTitle: "Question about Brazil or Chile",
    legalTitle: "Legal and privacy questions",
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
      hint: "The button opens your email app with the message ready. You just tap send."
    }
  }
} satisfies Record<Locale, Record<string, unknown>>;

type ContactPageProps = { params: Promise<{ locale: string }> };

export default async function ContactPage({ params }: ContactPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const help = helpCopy[locale] as (typeof helpCopy)["ht"];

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
            <small>{help.whatsappHint}</small>
          </span>
        </div>
        {whatsappUrl ? (
          <a className="simple-whatsapp-button" href={whatsappUrl} rel="noreferrer" target="_blank">
            {help.whatsapp}
            <span aria-hidden="true" className="travel-residence-arrow">
              <ArrowRight size={22} />
            </span>
          </a>
        ) : null}
        {whatsappUrl ? null : <p className="simple-whatsapp-soon">{help.whatsappSoon}</p>}
      </section>

      <div className="simple-contact-cards">
        <a href={`mailto:${LEGAL_ENTITY.email.support}`}>
          <strong>
            <Mail aria-hidden="true" size={20} /> {help.supportTitle}
          </strong>
          <span>{LEGAL_ENTITY.email.support}</span>
        </a>
        <a href={`mailto:${LEGAL_ENTITY.email.legal}`}>
          <strong>
            <Scale aria-hidden="true" size={20} /> {help.legalTitle}
          </strong>
          <span>{LEGAL_ENTITY.email.legal}</span>
        </a>
      </div>

      <HelpMessageForm labels={help.form} supportEmail={LEGAL_ENTITY.email.support} />

      <aside className="simple-warning-card">
        <strong>
          <ShieldCheck aria-hidden="true" size={20} /> {help.warning}
        </strong>
        <p>{help.warningBody}</p>
      </aside>
    </main>
  );
}
