// Full English articles for person pages, the counterpart of the optional fields in lib/personDetails.
// Keys are the same: "eraId/<Japanese person slug>". People without an entry show the bio in lib/en/people instead.
//
// Each entry:
//   updatedAt   … date the English article was written or last revised
//   aliases     … other names (alternateName in the structured data)
//   lead        … opening summary, 2–4 sentences
//   profile     … [[label, value], …] for the "At a glance" table
//   sections    … [{ id, heading, body }]. Same ids in the same order as the Japanese sections; the links and images
//                 under each section are taken from there
//   verdict     … { heading, body } (optional)
//   faq         … [{ q, a }]. Written for English searches, so it need not match the Japanese questions
//   relations   … { personId: note } for "Closely Connected Figures", in display order
//   otherPeople … [{ name, role, text }] for related people without a page (optional)
import { PERSON_DETAILS } from "@/lib/personDetails";
import early from "./early";
import sanguo from "./sanguo";
import later from "./later";
import classical from "./classical";
import sanguoLords from "./sanguoLords";
import imperial from "./imperial";
import classical2 from "./classical2";
import hanToSong from "./hanToSong";
import modern from "./modern";
import shangToHan from "./shangToHan";
import sanguoOfficers from "./sanguoOfficers";
import jinToQing from "./jinToQing";
import shunToQin from "./shunToQin";
import hanToSanguo from "./hanToSanguo";
import jinToRoc from "./jinToRoc";
import xiaToHan from "./xiaToHan";
import sanguoToSui from "./sanguoToSui";
import tangToPrc from "./tangToPrc";
import xinToWudai from "./xinToWudai";
import northernSongLate from "./northernSongLate";
import yuanToPrc from "./yuanToPrc";
import laoziToKoxinga from "./laoziToKoxinga";
import caoZhiToGongsunZan from "./caoZhiToGongsunZan";
import caoRuiToCaiWenji from "./caoRuiToCaiWenji";

export const PERSON_DETAILS_EN = { ...early, ...sanguo, ...later, ...classical, ...sanguoLords, ...imperial, ...classical2, ...hanToSong, ...modern, ...shangToHan, ...sanguoOfficers, ...jinToQing, ...shunToQin, ...hanToSanguo, ...jinToRoc, ...xiaToHan, ...sanguoToSui, ...tangToPrc, ...xinToWudai, ...northernSongLate, ...yuanToPrc, ...laoziToKoxinga, ...caoZhiToGongsunZan, ...caoRuiToCaiWenji };

Object.entries(PERSON_DETAILS_EN).forEach(([key, en]) => {
  const ja = PERSON_DETAILS[key];
  if (!ja) throw new Error(`English person article matches no Japanese entry: ${key}`);
  const ids = (d) => (d.sections || []).map((s) => s.id).join(",");
  if (ids(en) !== ids(ja)) throw new Error(`English sections differ from lib/personDetails: ${key}\n  ja: ${ids(ja)}\n  en: ${ids(en)}`);
  ["updatedAt", "lead", "profile", "faq", "relations"].forEach((f) => {
    if (!en[f]) throw new Error(`English person article has no ${f}: ${key}`);
  });
});
