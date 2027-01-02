import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }, testInfo) => {
  if (testInfo.title.includes("mobile first visit")) {
    return;
  }
  await page.addInitScript(() => {
    window.localStorage.setItem("vwayaj-mobile-onboarding-v1", "done");
    window.localStorage.setItem("vwayaj-account-state", "guest");
    window.localStorage.setItem("vwayaj-pwa-installed", "true");
    window.sessionStorage.setItem("vwayaj-mobile-splash-v1", "shown");
  });
});

test("the agency home presents only Chile and Brazil", async ({ page }, testInfo) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/ht$/);
  if (testInfo.project.name !== "mobile") {
    const logo = page.locator(".brand-link .logo-symbol");
    await expect(logo).toBeVisible();
    await expect(logo).toHaveAttribute("src", /\/images\/brand\//);
    await expect(logo).toHaveJSProperty("naturalWidth", 640);
  }
  if (testInfo.project.name === "mobile") {
    // No top mobile bar (Wood, 2026-12-24): no logo bar covering the name.
    await expect(page.locator(".mobile-app-logo")).toHaveCount(0);
    await expect(page.locator(".mobile-app-airplane")).toHaveCount(0);
    await expect(page.locator(".simple-home")).toBeVisible();
    await expect(
      page.getByRole("heading", { level: 1, name: "Byenvini sou Vwayaj Ayisyen" })
    ).toBeVisible();
    await expect(page.locator(".simple-country-button")).toHaveCount(2);
    await expect(page.locator(".simple-home")).toContainText("BREZIL");
    await expect(page.locator(".simple-home")).toContainText("CHILI");
    await expect(page.getByRole("link", { name: /BREZIL/ })).toHaveAttribute(
      "href",
      "/ht/travel/brazil"
    );
    await expect(page.locator(".mobile-app-bar")).toHaveCount(0);
    await expect(page.locator(".simple-news-card")).toHaveCount(0);
    await expect(page.locator(".simple-video-card")).toHaveCount(0);
    await expect(page.locator('.mobile-bottom-navigation [data-nav-key="videos"]')).toHaveAttribute(
      "href",
      "/ht/videos"
    );
    await page.getByRole("link", { name: /CHILI/ }).click();
    await expect(page).toHaveURL(/\/ht\/travel\/chile$/);
    await expect(page.locator(".mobile-app-title-plane")).toHaveCount(0);
    await expect(
      page.getByRole("heading", { name: /Nan ki peyi ou ap viv kounye a\?/ })
    ).toBeVisible();
  } else {
    await expect(
      page.getByRole("heading", { level: 1, name: "Byenvini sou Vwayaj Ayisyen" })
    ).toBeVisible();
    await expect(page.locator(".desktop-destination-choice")).toHaveCount(2);
    await expect(page.locator(".desktop-agency-home")).not.toContainText(/Etazini|Meksik/);
  }
});

test("travel buttons select an origin before opening a tailored guide", async ({
  page
}, testInfo) => {
  test.skip(testInfo.project.name !== "mobile", "The guided journey begins in the mobile app.");
  await page.goto("/ht/travel/chile");
  await expect(
    page.getByRole("heading", { name: /Nan ki peyi ou ap viv kounye a\?/ })
  ).toBeVisible();
  await expect(page.locator(".travel-residence-grid a")).toHaveCount(6);
  await page.getByRole("link", { name: /Ayiti/ }).click();
  await expect(page).toHaveURL(/\/ht\/travel\/chile\/from\/haiti$/, { timeout: 15_000 });
  await expect(
    page.getByRole("heading", { level: 1, name: "Ale Chili pandan wap viv Ayiti" })
  ).toBeVisible();
  await expect(page.locator(".travel-step-list > li")).toHaveCount(6);
});

test("mobile first visit shows the home directly without onboarding", async ({
  page
}, testInfo) => {
  test.skip(testInfo.project.name !== "mobile", "The entry flow exists only in the mobile app.");
  await page.goto("/ht");
  await expect(
    page.getByRole("heading", { level: 1, name: "Byenvini sou Vwayaj Ayisyen" })
  ).toBeVisible({ timeout: 10_000 });
  await expect(page.locator(".simple-country-button")).toHaveCount(2);
  await expect(page.locator(".mobile-onboarding")).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Kontinye", exact: true })).toHaveCount(0);
});

test("each destination exposes practical guidance", async ({ page }, testInfo) => {
  for (const country of ["chile", "brazil"]) {
    await page.goto(`/ht/countries/${country}`);
    if (testInfo.project.name === "mobile") {
      await expect(page.locator(".mobile-country-experience")).toBeVisible();
      await expect(page.locator(".mobile-country-accordions details")).toHaveCount(11);
      await expect(page.locator(".desktop-country-experience")).toBeHidden();
    } else {
      await expect(page.locator(".guide-verdict")).toBeVisible();
      await expect(page.locator(".guide-pathway-grid article")).toHaveCount(5);
      await expect(page.locator(".official-source-grid-complete article")).toHaveCount(12);
    }
  }
});

test("removed destinations and private staff routes do not exist", async ({ page, request }) => {
  for (const path of ["/ht/countries/usa", "/ht/countries/mexico"]) {
    await page.goto(path);
    await expect(page.getByRole("heading", { name: "Paj sa a pa disponib." })).toBeVisible();
  }
  for (const path of [
    "/ht/portal",
    "/ht/admin",
    "/ht/advisor",
    "/ht/professional",
    "/api/health",
    "/api/search",
    "/api/stripe/checkout"
  ]) {
    const response = await request.get(path);
    expect(response.status(), path).toBe(404);
  }
  expect((await request.get("/ht/auth/sign-in")).status()).toBe(200);
  expect((await request.get("/ht/auth/sign-up")).status()).toBe(200);
});

test("account features stay non-blocking and profile support pages remain public", async ({
  page
}) => {
  await page.goto("/ht/profile");
  await expect(page.getByText("Kreyasyon kont poko disponib")).toBeVisible();
  await expect(page.getByText("Espas pèsonèl ou ap vini byento.")).toBeVisible();
  await expect(page.locator(".mobile-profile-options button:disabled")).toHaveCount(3);

  await page.goto("/ht/auth/sign-in");
  await expect(page.getByText("Sèvis kont lan pa disponib pou kounye a")).toBeVisible();
  await expect(page.getByRole("button", { name: "Kontinye ak Google" })).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Kontinye san kont" })).toHaveAttribute(
    "href",
    "/ht"
  );
  await expect(page.locator('input[type="password"]')).toHaveCount(0);
  await expect(page.locator("body")).not.toContainText(/Firebase|konfigirasyon/i);
  await expect(page.getByRole("link", { name: "Retounen" })).toHaveAttribute("href", "/ht/profile");

  for (const path of ["faq", "saved", "contact"]) {
    await page.goto(`/ht/profile/${path}`);
    await expect(page.getByRole("link", { name: "Retounen nan pwofil" })).toHaveAttribute(
      "href",
      "/ht/profile"
    );
  }
});

test("news lists visual stories for the countries the journal covers", async ({
  page
}, testInfo) => {
  await page.goto("/ht/news");
  await expect(page.getByRole("heading", { level: 1, name: "Nouvèl enpòtan" })).toBeVisible();
  const cards = page.locator(".news-card");
  await expect(cards.first()).toBeVisible();
  expect(await cards.count()).toBeGreaterThan(10);
  await expect(page.locator(".news-card-image img")).toHaveCount(await cards.count());

  if (testInfo.project.name === "mobile") {
    await expect(page.locator(".news-mobile-header")).toBeVisible();
    await expect(page.locator(".news-index-header")).toBeHidden();
    await expect(page.getByText("Jwenn nouvèl sou Ayisyen ki nan peyi etranje.")).toBeVisible();
    await expect(page.locator(".news-country-filters")).toBeHidden();
    await page.locator(".news-country-select summary").click();
    await page.locator(".news-country-select").getByRole("link", { name: "Chili" }).click();
    await expect(page).toHaveURL(/country=chile/);
    await expect(page.getByRole("heading", { name: "Nouvèl Chili yo" })).toBeVisible();
    await expect(page.locator(".news-country-select-value")).toContainText("Chili");
  } else {
    await expect(page.locator(".news-index-header")).toBeVisible();
    await expect(page.locator(".news-mobile-header")).toBeHidden();
    await expect(page.getByText("Pou Ayisyen nan peyi yo ye anpil la")).toBeVisible();
    await expect(page.getByText("Jounal Vwayaj Ayisyen")).toBeVisible();
    await expect(
      page.getByText(
        "Men sa k ap pase ak Ayisyen nan Chili, Brezil, Meksik, Etazini, Kanada, Frans ak Repiblik Dominikèn."
      )
    ).toBeVisible();
    await expect(
      page.locator(".news-country-filters").getByRole("link", { name: "Tout" })
    ).toBeVisible();
    await expect(
      page.locator(".news-country-filters").getByRole("link", { name: "Repiblik Dominikèn" })
    ).toBeVisible();
  }
});

test("non-Creole locale routes redirect to Haitian Creole", async ({ request }) => {
  const response = await request.get("/es/countries/chile", { maxRedirects: 0 });
  expect(response.status()).toBe(307);
  expect(response.headers().location).toContain("/ht/countries/chile");
});

test("desktop and mobile navigation are public-only", async ({ page }, testInfo) => {
  await page.goto("/ht");
  const appBar = page.locator(".mobile-app-bar");
  const bottomNavigation = page.locator(".mobile-bottom-navigation");
  const desktopHeader = page.locator(".site-header");

  if (testInfo.project.name === "mobile") {
    await expect(appBar).toHaveCount(0);
    await expect(bottomNavigation).toBeVisible();
    await expect(desktopHeader).toBeHidden();
    await expect(bottomNavigation.getByRole("link")).toHaveCount(4);
    await expect(bottomNavigation).toContainText("Videyo");
    await expect(bottomNavigation).toContainText("Èd");
  } else {
    await expect(desktopHeader).toBeVisible();
    await expect(appBar).toBeHidden();
    await expect(bottomNavigation).toBeHidden();
    await expect(desktopHeader).not.toContainText("Konekte");
    await page.getByRole("button", { name: "Peyi yo" }).click();
    await expect(page.locator(".desktop-mega-menu")).toBeVisible();
    await expect(page.locator(".desktop-mega-menu").getByRole("link")).toHaveCount(3);
  }
});

test("the manifest is installable and contains only public shortcuts", async ({ request }) => {
  const response = await request.get("/manifest.webmanifest");
  expect(response.ok()).toBe(true);
  const manifest = (await response.json()) as {
    display?: string;
    shortcuts?: { short_name?: string; url?: string }[];
  };
  expect(manifest.display).toBe("standalone");
  expect(manifest.shortcuts).toHaveLength(3);
  expect(manifest.shortcuts?.map(({ short_name }) => short_name)).toEqual([
    "Chili",
    "Brezil",
    "Nouvèl"
  ]);
  expect(JSON.stringify(manifest.shortcuts)).not.toMatch(/portal|auth|account|kont mwen/i);
});

test("offline support remains useful", async ({ page }) => {
  await page.goto("/offline");
  await expect(page.getByRole("heading", { name: "Ou pa konekte kounye a" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Eseye ankò" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Ale nan paj dakèy" })).toHaveAttribute(
    "href",
    "/ht"
  );
});

test("representative public pages pass accessibility checks", async ({ page }) => {
  for (const path of ["/ht", "/ht/countries/chile", "/ht/countries/brazil", "/ht/news"]) {
    await page.goto(path);
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations, path).toEqual([]);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth
    );
    expect(overflow, path).toBe(false);
  }
});

test("no install-app prompt is shown on entry", async ({ browser }, testInfo) => {
  test.skip(testInfo.project.name !== "chromium", "One Android install simulation is sufficient.");
  const context = await browser.newContext({
    hasTouch: true,
    userAgent:
      "Mozilla/5.0 (Linux; Android 15; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/138.0.0.0 Mobile Safari/537.36",
    viewport: { width: 390, height: 844 }
  });
  const page = await context.newPage();
  await page.addInitScript(() => {
    window.localStorage.setItem("vwayaj-mobile-onboarding-v1", "done");
    window.localStorage.setItem("vwayaj-account-state", "guest");
    window.sessionStorage.setItem("vwayaj-mobile-splash-v1", "shown");
  });
  await page.goto("/ht");
  await page.evaluate(() => {
    window.dispatchEvent(new Event("beforeinstallprompt", { cancelable: true }));
  });
  await page.waitForTimeout(1500);
  await expect(page.getByRole("dialog", { name: "Enstale Vwayaj Ayisyen" })).toHaveCount(0);
  await expect(page.locator(".install-app-prompt")).toHaveCount(0);
  await context.close();
});
