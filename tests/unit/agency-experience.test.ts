import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import {
  NEWS_ARTICLES,
  RESIDENCE_COUNTRIES,
  SUPPORT_EMAIL,
  WHATSAPP_BY_DESTINATION,
  getConsularHelp,
  getNewsArticle,
  whatsappUrl
} from "@/content/agency";
import { DESTINATION_INFO } from "@/content/destination-info";
import { PROFILE_FAQ } from "@/content/profile-faq";
import { isFirebaseAccountsReady } from "@/lib/config/runtime";

describe("agency experience", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("offers the six known residence countries and an explicit fallback", () => {
    expect(RESIDENCE_COUNTRIES.map(({ code }) => code)).toEqual([
      "dominican-republic",
      "haiti",
      "mexico",
      "usa",
      "chile",
      "brazil",
      "other"
    ]);
  });

  it("routes Haiti to the destination embassy and other residences to a consular directory", () => {
    expect(getConsularHelp("chile", "haiti").url).toContain("consulado.gob.cl");
    expect(getConsularHelp("chile", "haiti").body).toContain("sispann");
    expect(getConsularHelp("brazil", "haiti").url).toContain("embaixada-porto-principe");
    expect(getConsularHelp("chile", "mexico").title).toContain("Meksik");
    expect(getConsularHelp("brazil", "chile").body).toContain("visa.santiago@itamaraty.gov.br");
  });

  it("publishes substantial Haitian Creole news articles about Haitians in the seven countries", () => {
    expect(NEWS_ARTICLES.length).toBeGreaterThanOrEqual(10);
    expect(new Set(NEWS_ARTICLES.map(({ slug }) => slug)).size).toBe(NEWS_ARTICLES.length);
    for (const article of NEWS_ARTICLES) {
      expect(article.paragraphs.length).toBeGreaterThanOrEqual(3);
      expect(article.sourceUrl).toMatch(/^https:\/\//);
      expect(article.image).toContain("/images/editorial/news-");
    }
    expect(new Set(NEWS_ARTICLES.map(({ image }) => image)).size).toBe(10);
    // Accented slugs break article links (percent-encoded params never
    // match), so every slug must stay plain ASCII.
    for (const article of NEWS_ARTICLES) {
      expect(article.slug).toMatch(/^[a-z0-9-]+$/);
      expect(getNewsArticle(article.slug)?.slug).toBe(article.slug);
    }
    // Old accented/percent-encoded links still resolve.
    expect(getNewsArticle("chili-kou-sipr%C3%A8m-anile-ekspilsyon-ayisyen-2026")?.slug).toBe(
      "chili-kou-siprem-anile-ekspilsyon-ayisyen-2026"
    );
  });

  it("uses the WhatsApp number of each destination and only the support email", () => {
    expect(WHATSAPP_BY_DESTINATION.brazil).toBe("5512997329737");
    expect(WHATSAPP_BY_DESTINATION.chile).toBe("56995089849");
    expect(whatsappUrl("brazil")).toContain("https://wa.me/5512997329737");
    expect(whatsappUrl("chile")).toContain("https://wa.me/56995089849");
    expect(SUPPORT_EMAIL).toBe("support@vwayajayisyen.com");
  });

  it("publishes complete destination information with images and sources", () => {
    for (const country of ["brazil", "chile"] as const) {
      const topics = DESTINATION_INFO[country];
      expect(topics.map(({ id }) => id)).toEqual([
        "documents",
        "work",
        "housing",
        "health",
        "business",
        "children",
        "safety",
        "community",
        "study",
        "bank",
        "transport"
      ]);
      for (const topic of topics) {
        expect(topic.image).toContain("/images/editorial/");
        expect(topic.items.length).toBeGreaterThanOrEqual(2);
        expect(topic.sourceUrl).toMatch(/^https:\/\//);
      }
    }
    const brazilText = JSON.stringify(DESTINATION_INFO.brazil);
    expect(brazilText).toContain("MEI");
    expect(brazilText).toContain("QuintoAndar");
    expect(brazilText).toContain("190");
    const chileText = JSON.stringify(DESTINATION_INFO.chile);
    expect(chileText).toContain("Empresa en un Día");
    expect(chileText).toContain("133");
    expect(chileText).toContain("CuentaRUT");
  });

  it("publishes ten account help questions with answers", () => {
    expect(PROFILE_FAQ).toHaveLength(10);
    PROFILE_FAQ.forEach(({ answer, question }) => {
      expect(question.length).toBeGreaterThan(10);
      expect(answer.length).toBeGreaterThan(40);
    });
  });

  it("enables Google accounts only when public and admin Firebase projects match", () => {
    vi.stubEnv("ACCOUNTS_ENABLED", "true");
    vi.stubEnv("NEXT_PUBLIC_FIREBASE_API_KEY", "firebase-browser-key-value");
    vi.stubEnv("NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN", "vwayaj.test.firebaseapp.com");
    vi.stubEnv("NEXT_PUBLIC_FIREBASE_PROJECT_ID", "vwayaj-test");
    vi.stubEnv("NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET", "vwayaj-test.firebasestorage.app");
    vi.stubEnv("NEXT_PUBLIC_FIREBASE_APP_ID", "1:123:web:firebase-test");
    vi.stubEnv("FIREBASE_ADMIN_PROJECT_ID", "another-project");
    vi.stubEnv("FIREBASE_ADMIN_CLIENT_EMAIL", "firebase-admin@example.com");
    vi.stubEnv("FIREBASE_ADMIN_PRIVATE_KEY", "TEST PRIVATE KEY - NOT A REAL CREDENTIAL");
    expect(isFirebaseAccountsReady()).toBe(false);
    vi.stubEnv("FIREBASE_ADMIN_PROJECT_ID", "vwayaj-test");
    vi.stubEnv("ACCOUNTS_ENABLED", "false");
    expect(isFirebaseAccountsReady()).toBe(false);
    vi.stubEnv("ACCOUNTS_ENABLED", "true");
    expect(isFirebaseAccountsReady()).toBe(true);
    vi.stubEnv("ACCOUNTS_ENABLED", undefined);
    expect(isFirebaseAccountsReady()).toBe(false);
    vi.stubEnv("ACCOUNTS_ENABLED", "true");
    vi.stubEnv("FIREBASE_ADMIN_PRIVATE_KEY", "");
    expect(isFirebaseAccountsReady()).toBe(false);
  });
});
