// 宦官ページ（日本語版・英語版）に添える画像。
// どれも Wikimedia Commons のパブリックドメイン画像（古い絵画・版画・写真）。
const FILE = "https://commons.wikimedia.org/wiki/Special:FilePath/";

// ページ冒頭の画像：唐の章懐太子墓（706年）の壁画に描かれた宦官たち
export const EUNUCH_HERO = {
  imageUrl: `${FILE}Prince_Zhanghuai's_tomb,_eunuchs.JPG`,
  captionJa: "唐の章懐太子墓（706年）の壁画に描かれた宦官たち",
  captionEn: "Eunuchs in a mural from the tomb of Prince Zhanghuai, Tang dynasty (706)",
};

// 人物ごとの肖像。キーは EUNUCHS の id
export const EUNUCH_PORTRAITS = {
  cailun: { imageUrl: `${FILE}Cai-lun.jpg`, ja: "蔡倫の画像（後世の作）", en: "Cai Lun (later depiction)" },
  gaolishi: { imageUrl: `${FILE}高力士.jpg`, ja: "高力士の画像（後世の作）", en: "Gao Lishi (later depiction)" },
  zhenghe: { imageUrl: `${FILE}Portrait_of_Zheng_He,_published_about_1600.jpg`, ja: "鄭和（1600年ごろの版画）", en: "Zheng He (woodblock print, c. 1600)" },
  wangzhen: { imageUrl: `${FILE}太监王振画像.jpg`, ja: "王振の画像（後世の作）", en: "Wang Zhen (later depiction)" },
  lilianying: { imageUrl: `${FILE}Li_Lianying.jpg`, ja: "李蓮英の写真", en: "Li Lianying (photograph)" },
};

export function eunuchCredit(lang = "ja") {
  return lang === "ja" ? "画像: Wikimedia Commons（パブリックドメイン）" : "Images: Wikimedia Commons (public domain)";
}
