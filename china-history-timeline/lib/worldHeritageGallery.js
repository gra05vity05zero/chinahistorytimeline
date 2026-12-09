// 中国の世界遺産まとめページ（日本語版・英語版）で、各遺産のカードに並べる追加写真。
// キーは両ページの SITES が使う heritage 名（ルビなし）。どれも Wikimedia Commons の自由ライセンス画像。
// author が null の画像は作者表記のないパブリックドメイン。
const FILE = "https://commons.wikimedia.org/wiki/Special:FilePath/";

const photo = (file, author, license) => ({ imageUrl: FILE + file.replace(/ /g, "_"), author, license });

export const WORLD_HERITAGE_GALLERY = {
  殷墟遺跡: [
    photo("Shang Chariot from Yinxu (Anyang) 01.jpg", "Gary Todd", "CC0"),
    photo("Yinxu World Heritage Site, Anyang (10197708543).jpg", "Gary Todd", "CC0"),
  ],
  曲阜: [
    photo("Kongzi (Confucius) Temple, Qufu (13035962625).jpg", "Gary Todd", "CC0"),
    photo("Kongzi (Confucius) Temple, Qufu (13036486044).jpg", "Gary Todd", "CC0"),
  ],
  秦始皇陵: [
    photo("Qin Shihuang Terracotta Army, Pit 1.jpg", null, null),
    photo("Qin Terracotta Army, Pit 1 04.jpg", "Gary Lee Todd", "CC0"),
  ],
  万里の長城: [
    photo("The Mutianyu section of the Great Wall of China.jpg", "Lloyd Tudor", "CC BY-SA 4.0"),
    photo("Great Wall of China July 2006.JPG", "Velatrix", "CC0"),
  ],
  張騫墓: [
    photo("張騫墓 Zhang Qian Tomb - 51132739183.jpg", "hanming_huang", "CC BY-SA 2.0"),
    photo("張騫墓 Zhang Qian Tomb - 51133640205.jpg", "hanming_huang", "CC BY-SA 2.0"),
  ],
  雲岡石窟: [
    photo("Yungang Grottoes 03.jpg", "Steve Cadman", "CC BY-SA 2.0"),
    photo("Datong Yungang Grottoes Buddha statue.jpg", "BabelStone", "CC BY-SA 3.0"),
  ],
  龍門石窟: [
    photo("Ancient Buddhist Grottoes at Longmen- Fengxian Temple Grand Buddha Niche.jpg", "Gary Todd", "CC0"),
    photo("Ancient Buddhist Grottoes at Longmen- Fengxian Temple, Vairocana Buddha.jpg", "Gary Todd", "CC0"),
  ],
  京杭大運河: [
    photo("镇江京杭大运河 - Beijing-Hangzhou Grand Canal - 2015.04 - panoramio.jpg", "rheins", "CC BY 3.0"),
    photo("The Beijing-Hangzhou Grand Canal in Chongfu Town 2014-06.jpg", "猫猫的日记本", "CC BY-SA 4.0"),
  ],
  大明宮: [
    photo("Daming Palace National Heritage Park - Danfeng Gate 01.jpg", "xiquinhosilva", "CC BY 2.0"),
    photo("Daming Palace National Heritage Park - Palace Model 02.jpg", "xiquinhosilva", "CC BY 2.0"),
  ],
  元上都: [
    photo("Xanadu (54565544254).jpg", "xiquinhosilva", "CC BY 2.0"),
    photo("Xanadu (54565367991).jpg", "xiquinhosilva", "CC BY 2.0"),
  ],
  明孝陵: [
    photo("Nanjing Ming Xiaoling 2017.11.11 08-10-27.jpg", "Zhangzhugang", "CC BY-SA 4.0"),
    photo("China-Nanjing (2024) Ming Xiaoling 明孝陵 - img 14.jpg", "Chainwit.", "CC BY 4.0"),
  ],
  紫禁城: [
    photo("The Forbidden City - View from Coal Hill.jpg", "Pixelflake", "CC BY-SA 3.0"),
    photo("Sunset of the Forbidden City 2006.JPG", "kallgan", "CC BY-SA 3.0"),
  ],
  避暑山荘: [
    photo("Chengde Mountain Resort, Pagoda.jpg", "Алексей Бондаренко", "CC BY-SA 3.0"),
    photo("Chengde Mountain Resort 3.jpg", "takwing.kwong", "CC BY-SA 2.0"),
  ],
};

export function galleryCredit(p, lang = "ja") {
  const label = lang === "ja" ? "写真" : "Photo";
  const license = p.license ?? (lang === "ja" ? "パブリックドメイン" : "public domain");
  return p.author ? `${label}: ${p.author} / Wikimedia Commons, ${license}` : `Wikimedia Commons, ${license}`;
}
