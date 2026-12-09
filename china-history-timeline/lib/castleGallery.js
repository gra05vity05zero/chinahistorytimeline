// 中国の城まとめページ（日本語版・英語版）で、各城のカードに並べる追加写真。
// キーは両ページの SITES が使う heritage 名（ルビなし）。どれも Wikimedia Commons の自由ライセンス画像。
// 遺構そのものの写真がない土木堡は、周辺の地形の写真1枚だけにしている。
const FILE = "https://commons.wikimedia.org/wiki/Special:FilePath/";

const photo = (file, author, license, ja, en) => ({ imageUrl: FILE + file.replace(/ /g, "_"), author, license, caption: { ja, en } });

export const CASTLE_GALLERY = {
  城子崖: [
    photo("Chengziya marker 2009 03 08.jpg", "Rolfmueller", "CC BY-SA 3.0", "遺跡の石碑", "The site marker"),
    photo("Chengziya museum 2009 03 08.jpg", "Rolfmueller", "CC BY-SA 3.0", "城子崖遺跡の博物館", "The Chengziya site museum"),
  ],
  鄭州商城: [
    photo("Shang Dynasty City Wall, Zhengzhou 05.jpg", "Gary Todd", "CC0", "版築で突き固めた城壁", "The rammed-earth wall"),
    photo("Shang Dynasty City Wall, Zhengzhou 04.jpg", "Gary Todd", "CC0", "市街地に残る城壁", "The wall in today’s city"),
  ],
  斉国故城: [
    photo("Linzi model 2010 06 06.jpg", "Rolfmueller", "CC BY-SA 3.0", "臨淄の都の復元模型", "A model of the Qi capital, Linzi"),
    photo("后李殉葬车马坑.jpg", "Zanhe", "CC BY-SA 4.0", "臨淄の后李（こうり）車馬坑", "The Houli chariot-and-horse pit at Linzi"),
  ],
  万里の長城: [
    photo("The Great Wall of China at Jinshanling-edit.jpg", "Severin.stalder", "CC BY-SA 3.0", "金山嶺の長城（明代）", "Jinshanling, a Ming-era section"),
    photo("Great Wall of China at Jinshanling in September 2026 08.jpg", "Renek78", "CC0", "尾根づたいに続く金山嶺の長城", "The wall along the ridges at Jinshanling"),
  ],
  建康城遺跡: [
    photo("蒋王庙失考石刻.jpg", "Remixia", "CC0", "南京に残る南朝陵墓の石獣", "A stone beast from a Southern Dynasties tomb, Nanjing"),
    photo("东善桥失考石刻.jpg", "Remixia", "CC0", "南朝陵墓の石柱（南京・東善橋）", "A Southern Dynasties tomb pillar, Dongshanqiao, Nanjing"),
  ],
  紫禁城: [
    photo("Meridian Gate in snow (20220213153145).jpg", "N509FZ", "CC BY-SA 4.0", "正門の午門", "The Meridian Gate, the main entrance"),
    photo("View of Meridian Gate at the Forbidden City 01.jpg", "Dquai", "CC BY-SA 4.0", "午門の楼閣", "The towers of the Meridian Gate"),
  ],
  土木堡遺跡: [
    photo("Guanting-Sangyuan plain west of Guanting Reservoir IMG 4166 Huailai county, Zhangjiakou, Hebei.jpg", "Bjoertvedt", "CC BY-SA 4.0", "土木堡のある懐来盆地の平野", "The Huailai basin, where Tumu lies"),
  ],
  山海関: [
    photo("Great Wall of Shanhaiguan 20090809.jpg", "颐园新居", "CC BY-SA 3.0", "山海関の城門と城楼", "The gate tower of Shanhai Pass"),
    photo("Old Dragon's Head of Great Wall.jpg", "Prince Roy", "CC BY 2.0", "長城が海に突き出す老龍頭", "Old Dragon’s Head, where the wall meets the sea"),
  ],
};
