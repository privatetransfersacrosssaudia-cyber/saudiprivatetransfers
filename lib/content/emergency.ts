import type { Bilingual } from "@/lib/i18n/config";

/**
 * Saudi Arabia's national emergency numbers, held in one place.
 *
 * ## Which numbers, and why only these
 *
 * These are the numbers the UK Foreign, Commonwealth & Development Office
 * states for Saudi Arabia. Several others circulate widely in travel
 * listings — 993, 940, 930, 937, 999, 997, 1966 — and are deliberately
 * absent, because the sources that list them contradict each other on what
 * each one reaches. A wrong number on an emergency page is worse than no
 * number at all: it costs a reader the seconds they can least afford.
 *
 * ## Why this file exists rather than three copies of the list
 *
 * The same three numbers now appear on the contact page and on the mountain
 * route pages, where a road closure or a car on a hard shoulder is the
 * realistic case. Three transcriptions of the same list is three chances for
 * one of them to go stale without anybody noticing. One list, imported.
 *
 * The Riyadh hub keeps its own copy for now because its surrounding prose is
 * city-specific and rewriting it is a separate change; if a fourth page needs
 * these, move that one here too rather than adding a fifth.
 *
 * ## What is never claimed alongside them
 *
 * No emergency service of our own, no roadside assistance, no medical
 * capability, no undertaking to relay a call. Every page that renders these
 * numbers also renders `emergencyDisclaimer`, which says in as many words
 * that a transfer company answering a message is not an ambulance.
 */

type B = Bilingual<string>;

export type EmergencyNumber = {
  number: string;
  label: B;
  detail: B;
};

export const emergencyNumbers: EmergencyNumber[] = [
  {
    number: "911",
    label: { en: "Ambulance, fire and police", ar: "الإسعاف والإطفاء والشرطة" },
    detail: {
      en: "One national number for all three, from any phone. This is the one to call first.",
      ar: "رقم وطني واحد للثلاثة جميعًا من أي هاتف، وهو أول ما تطلبه.",
    },
  },
  {
    number: "112",
    label: { en: "From a non-Saudi SIM", ar: "من شريحة غير سعودية" },
    detail: {
      en: "Dial this instead if there is no Saudi SIM card in your phone.",
      ar: "اطلب هذا الرقم بدلًا منه إن لم تكن في هاتفك شريحة سعودية.",
    },
  },
  {
    number: "998",
    label: { en: "Civil Defence", ar: "الدفاع المدني" },
    detail: {
      en: "Fires, flooding and rescue — including a vehicle stuck or stranded.",
      ar: "الحرائق والسيول وعمليات الإنقاذ، ويشمل ذلك مركبة عالقة أو متعطلة.",
    },
  },
];

/** Rendered wherever the numbers above are. Not optional. */
export const emergencyDisclaimer: B = {
  en: "These are national services published by the Saudi authorities, listed here only so you are not searching for them when you need them. They are not our numbers and we do not answer them. We are a transfer company, not an emergency service: if anyone is hurt or in danger, call the number above first, then tell us.",
  ar: "هذه خدمات وطنية تنشرها الجهات السعودية، وأُدرجت هنا كي لا تبحث عنها وقت الحاجة إليها. وهي ليست أرقامنا ولا نردّ عليها. ونحن شركة نقل لا جهة طوارئ: فإن أُصيب أحد أو كان في خطر فاتصل بالرقم أعلاه أولًا ثم أخبرنا.",
};
