/**
 * Videyo moun k ap pale sou Brezil, Chili ak migrasyon.
 *
 * Pou ajoute yon videyo, ajoute yon liy nan lis la anba a:
 *   { title: "Tit videyo a an kreyòl", country: "Brezil", language: "An kreyòl", url: "https://..." }
 * country ka "Brezil", "Chili" oswa "Tou de".
 * url se lyen reyèl videyo a (YouTube, TikTok, Facebook...).
 * Pa mete lyen ou pa verifye, ni videyo k ap vann viza oswa wout ilegal.
 * Videyo yo se oryantasyon sèlman: enfòmasyon ofisyèl la rete nan sous ofisyèl yo.
 */
export type CommunityVideo = {
  title: string;
  country: "Brezil" | "Chili" | "Tou de";
  language: string;
  url: string;
};

export const COMMUNITY_VIDEOS: readonly CommunityVideo[] = [
  {
    title: "Pran randevou pou rezidans Brezil: kijan pou w fè l",
    country: "Brezil",
    language: "An kreyòl",
    url: "https://www.youtube.com/watch?v=OCBaxe7if3c"
  },
  {
    title: "Fanmi ou ka vin jwenn ou Brezil? Men kondisyon yo",
    country: "Brezil",
    language: "An kreyòl",
    url: "https://www.youtube.com/watch?v=f55reMCD6kQ"
  },
  {
    title: "Lavi Ayisyen nan Brezil: travay ak nouvo lavi a",
    country: "Brezil",
    language: "An pòtigè",
    url: "https://www.youtube.com/watch?v=Cd9zIqEfDUk"
  },
  {
    title: "Yon koup ayisyen ap fè makèt nan Rio",
    country: "Brezil",
    language: "An kreyòl",
    url: "https://www.youtube.com/watch?v=K--nmoZ2Qnc"
  },
  {
    title: "Chili: chemen legal yo, san fo pwomès",
    country: "Chili",
    language: "An fransè",
    url: "https://www.youtube.com/watch?v=3Aah9GUMMiQ"
  },
  {
    title: "AFP ak FONASA: kisa lajan ou peye yo fè pou ou?",
    country: "Chili",
    language: "An kreyòl",
    url: "https://www.youtube.com/watch?v=g4RIH3IcdSg"
  },
  {
    title: "Didie Mekòp: yon Ayisyèn ki gen biznis nan Chili",
    country: "Chili",
    language: "An kreyòl",
    url: "https://www.youtube.com/watch?v=gl92M-NMtT4"
  },
  {
    title: "Atansyon: lajan yo mande pou papye nan Chili",
    country: "Chili",
    language: "An espayòl",
    url: "https://www.youtube.com/watch?v=GOtTf5lsdYE"
  }
];
