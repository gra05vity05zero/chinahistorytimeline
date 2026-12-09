// 中国料理ページ（日本語版・英語版）の名物料理に添える写真。
// どれも Wikimedia Commons の自由ライセンス画像で、クレジットは作者名とライセンスを表示する。
const FILE = "https://commons.wikimedia.org/wiki/Special:FilePath/";

export const DISH_IMAGES = {
  mapo: { imageUrl: `${FILE}Chen_Mapo_Tofu.jpg`, author: "ZhengZhou", license: "CC BY-SA 4.0" },
  pekingDuck: { imageUrl: `${FILE}Peking_Duck,_2014_(02).jpg`, author: "City Foodsters", license: "CC BY 2.0" },
  dongpo: { imageUrl: `${FILE}BCfood12.JPG`, author: "Archon6812", license: null },
  kungPao: { imageUrl: `${FILE}Kung-pao-shanghai.jpg`, author: "Steven G. Johnson", license: "CC BY-SA 3.0" },
  jiaozi: { imageUrl: `${FILE}台灣南投草屯水餃Nantou,_Taiwan_Caotun_dumplings.jpg`, author: "Yeepunchmen", license: "CC BY-SA 4.0" },
  mantou: { imageUrl: `${FILE}โต๊ะจีนหมั่นโถว.jpg`, author: "Aumrino970", license: "CC BY-SA 4.0" },
  youtiao: { imageUrl: `${FILE}Youtiao.jpg`, author: "Popo le Chien", license: "CC0" },
  tofu: { imageUrl: `${FILE}Japanese_SilkyTofu_(Kinugoshi_Tofu).JPG`, author: "DryPot", license: "CC BY-SA 3.0" },
};

// license が null の画像はパブリックドメイン
export function dishCredit(key, lang = "ja") {
  const img = DISH_IMAGES[key];
  if (!img) return null;
  const license = img.license ?? (lang === "ja" ? "パブリックドメイン" : "public domain");
  return `${lang === "ja" ? "写真" : "Photo"}: ${img.author} / Wikimedia Commons, ${license}`;
}
