/**
 * Videyo moun k ap pale sou Brezil, Chili ak migrasyon.
 *
 * Pou ajoute yon videyo, ajoute yon liy nan lis la anba a:
 *   { title: "Tit videyo a an kreyòl", country: "Brezil", url: "https://..." }
 * country ka "Brezil", "Chili" oswa "Tou de".
 * url se lyen reyèl videyo a (YouTube, TikTok, Facebook...).
 * Pa mete lyen ou pa verifye. Si lis la vid, paj la montre "Videyo yo ap vini".
 */
export type CommunityVideo = {
  title: string;
  country: "Brezil" | "Chili" | "Tou de";
  url: string;
};

export const COMMUNITY_VIDEOS: readonly CommunityVideo[] = [];
