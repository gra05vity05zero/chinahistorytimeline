import { ERAS, stripRuby, COLORS } from "@/lib/data";
import { SITE_NAME_EN, bilingualAlternates, findEventEn } from "@/lib/en";
import { buildOpenGraphEn, buildTwitterEn } from "@/lib/en/seo";
import { CHINA_OUTLINE, TAIWAN_OUTLINE } from "@/lib/chinaOutline";
import { FeaturePage, ItemCard, PointMap, Section, Paras } from "@/components/en/EnFeature";
import { HeritageGallery } from "@/components/HeritageGallery";
import { CASTLE_GALLERY } from "@/lib/castleGallery";

// A fuller account of each site, keyed like SITES by the Japanese heritage name
const DETAILS = {
  "城子崖": "Found in 1928 and excavated in earnest by Chinese archaeologists in 1930–31, Chengziya is often called the starting point of Chinese archaeology. The thin, glossy black pottery found here gave the Longshan culture its other name, the “black pottery culture.” Renewed digging around 1990 confirmed that its Longshan-period wall was built of rammed earth, showing that fortified settlements had appeared even before the first dynasties.",
  "鄭州商城": "The ruins of an early Shang capital, enclosed by a wall about 7 km around. The rammed-earth wall still survives like an embankment running through the streets of modern Zhengzhou, so a wall some 3,600 years old can be seen in the middle of the city. Scholars still debate whether it was Bo, the capital of King Tang, or Ao, to which the later king Zhong Ding moved the court.",
  "斉国故城": "The site of Linzi, capital of Qi, one of the great powers of the Spring and Autumn and Warring States periods. It consisted of two walled cities — a large outer city and, to its southwest, a smaller palace city — together about 20 km around. The Strategies of the Warring States says 70,000 households lived in Linzi, so crowded that people’s shoulders rubbed together. In the Warring States period the Jixia Academy here drew thinkers of the Hundred Schools, and nearby royal tombs have yielded pits holding the sacrificed horses of their lords.",
  "万里の長城": "The Great Wall is said to begin when the First Emperor, after unifying China, linked up the walls built by the Warring States to hold back the Xiongnu in the north. Most Qin walls, however, were of rammed earth; the familiar brick-faced wall was rebuilt in the Ming dynasty against the Mongols. A survey published by the Chinese government in 2012 put the combined length of all its historical walls at about 21,000 km.",
  "建康城遺跡": "From the time the Three Kingdoms state of Wu made it its capital as Jianye, this city — today’s Nanjing — served the Eastern Jin and the Southern dynasties of Song, Qi, Liang and Chen as the “capital of the Six Dynasties.” Under the Liang its population is said to have passed a million, and Buddhist temples crowded the city, as the Tang poet Du Mu recalled in his line on the “480 temples of the Southern Dynasties.” When the Sui conquered the Chen in 589, the city was razed and buried; the walls standing in Nanjing today were built later, in the Ming.",
  "紫禁城": "The palace city built by the Yongle Emperor when he moved the Ming capital to Beijing, completed in 1420. From then on it was home and seat of government for the emperors of the Ming and Qing. It is enclosed by a wall about 10 m high and a moat 52 m wide, and covers about 720,000 square meters. Even after the 1911 Revolution ended the Qing, the abdicated Puyi lived on in its inner palaces for a time; it opened as the Palace Museum in 1925.",
  "土木堡遺跡": "A small fortress (bao) about 100 km northwest of Beijing, outside the Juyong Pass. In 1449 the Ming Zhengtong Emperor, urged by the eunuch Wang Zhen to campaign against the Oirats, was cornered here on his retreat, surrounded in a place without water and crushingly defeated, and was himself taken prisoner. After this Tumu Crisis, Yu Qian and others enthroned a new emperor and held Beijing, but from then on the Ming turned to defending the north, which led to its great rebuilding of the Great Wall.",
  "山海関": "A pass built in 1381 by the Ming general Xu Da, blocking the narrow corridor between the Yan Mountains to the north and the Bohai Sea to the south. It is famous for the plaque “First Pass Under Heaven” over its east gate, and nearby is Old Dragon’s Head, where the Great Wall runs out into the sea. In 1644, when Li Zicheng’s army took Beijing, Wu Sangui, commanding the pass, opened it to the Qing and allied with them, opening the way for the Qing into China proper."
};

// Background sections after the list: what a Chinese “castle” is and how walls were built
const GUIDE = [
  {
    "title": "A Chinese “city” is a city wall",
    "body": [
      "In Japan or Europe a “castle” suggests a lord’s fortified residence, but the Chinese word cheng originally meant the wall around a town, or the walled town itself. Capitals and towns with government offices were walled on all four sides, and their gates were closed at night.",
      "The modern word for city, chengshi, and the cheng of the Great Wall (changcheng, “long wall”) both refer to such walls. What these walls protected was a whole town where ordinary people lived — the key difference from a castle built as a warrior’s stronghold."
    ]
  },
  {
    "title": "Walls of rammed earth",
    "body": [
      "Most early Chinese walls were built by the rammed-earth method (hangtu): earth was poured into a frame of boards and pounded hard with rammers, layer upon layer. The walls of Neolithic Chengziya and the Shang city at Zhengzhou were made this way, and their cross-sections still show thin bands of compacted earth.",
      "Massive walls faced with brick became widespread mainly in the Ming dynasty. Most of the city walls of Beijing and Nanjing and the brick Great Wall that we see today date from that era."
    ]
  },
  {
    "title": "Walls for capitals, walls for frontiers",
    "body": [
      "Chinese fortifications fall into two broad kinds: walls that protected capitals and towns, and long walls and passes that guarded frontiers and strategic routes. A capital’s walls were also a symbol of dynastic authority, and when a dynasty fell its capital could be destroyed outright, as the Sui razed Jiankang, capital of the Six Dynasties.",
      "The Great Wall and the passes, by contrast, were the front line against the nomads of the north. Events there — the capture of a Ming emperor at Tumu, the Qing army marching in through Shanhai Pass — at times decided the fate of a dynasty."
    ]
  }
];

const title = "Walled Cities, Passes and Fortresses of Chinese History";
const description =
  "Chengziya, the Great Wall, the Forbidden City, Shanhai Pass and more: the walled cities, fortresses and passes that appear on this timeline, with the era each was built in and the events they witnessed.";

export const metadata = {
  title,
  description,
  alternates: bilingualAlternates("/china-castles", "en"),
  openGraph: buildOpenGraphEn({ title: `${title} | ${SITE_NAME_EN}`, description, path: "/en/china-castles", image: { title: "Walled Cities and Fortresses of China", seal: "塁" } }),
  twitter: buildTwitterEn({ title: `${title} | ${SITE_NAME_EN}`, description }),
};

// Same selection as the Japanese page: [eraId, event title (ja, partial), heritage name (ja, partial), location, x, y]
const SITES = [
  ["neolithic", "竜山", "城子崖", "Zhangqiu, Shandong", 348, 175],
  ["shang", "殷の建国", "鄭州商城", "Zhengzhou, Henan", 319, 193],
  ["chunqiu", "覇者となる", "斉国故城", "Linzi District, Zibo, Shandong", 354, 174],
  ["qin", "万里の長城の修築", "万里の長城", "Beijing (Badaling) and elsewhere", 327, 132],
  ["nanbei", "劉宋の建国", "建康城遺跡", "Nanjing, Jiangsu", 358, 218],
  ["ming", "北京遷都", "紫禁城", "Beijing", 340, 145],
  ["ming", "土木の変", "土木堡遺跡", "Huailai County, Hebei", 333, 141],
  ["qing", "清の北京入城", "山海関", "Qinhuangdao, Hebei", 365, 144],
];

function resolve([eraId, evTitle, hName, location, x, y]) {
  const ev = ERAS.find((e) => e.id === eraId)?.events.find((e) => stripRuby(e.title).includes(evTitle));
  const idx = ev?.heritage?.findIndex((h) => stripRuby(h.name).includes(hName)) ?? -1;
  if (!ev || idx < 0) return null;
  const en = findEventEn(ev.slug);
  const item = en?.event.heritage[idx];
  return item ? { ...item, era: en.era, eventSlug: ev.slug, location, x, y, detail: DETAILS[hName], gallery: CASTLE_GALLERY[hName] } : null;
}

const RESOLVED = SITES.map(resolve).filter(Boolean);

export default function EnglishChinaCastlesPage() {
  return (
    <FeaturePage
      title="Walled Cities and Fortresses of China"
      jaPath="/china-castles"
      intro="Chinese history is full of fortifications: walls guarding capitals, the Great Wall dividing the frontier, passes commanding strategic routes. Here are the walled cities, fortresses and passes that appear on this timeline, with the era each one comes from."
      related={[
        { href: "/en/great-wall", label: "The Great Wall" },
        { href: "/en/china-capitals", label: "Capitals of China" },
        { href: "/en/world-heritage", label: "World Heritage in China" },
      ]}
    >
      <PointMap outline={CHINA_OUTLINE} taiwan={TAIWAN_OUTLINE} points={RESOLVED} note="A map based on China’s real coastline. The numbers match the list below." />
      <div className="flex flex-col gap-4">
        {RESOLVED.map((s, i) => (
          <ItemCard key={s.name} index={i + 1} title={s.name} subtitle={s.era.name} meta={s.location} imageUrl={s.imageUrl} imageType={s.type} credit={s.credit} footer={<><p className="px-3 pb-3" style={{ fontSize: 13.5, lineHeight: 1.75, color: COLORS.inkSoft }}>{s.detail}</p><HeritageGallery photos={s.gallery} name={s.name} lang="en" /></>} links={[{ href: `/en/events/${s.eventSlug}`, label: "Read the related event" }]}>
            {s.description}
          </ItemCard>
        ))}
      </div>
      {GUIDE.map((g) => (
        <Section key={g.title} title={g.title}>
          <Paras items={g.body} />
        </Section>
      ))}
    </FeaturePage>
  );
}
