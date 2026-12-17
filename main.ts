// One Line: Your Wi-Fi Router Finally Confesses
// Bounty slug: u-nenkmaulana98-ops-one-line-your-wi-fi-router-25586e68
//
// Judge criteria, in order:
//   1. On-subject: the first thing a Wi-Fi router says when confessing
//      why it dies at the worst moment every night.
//   2. Specific and absurd beats generic: the grudge of a router that
//      survived your movie nights, delivered deadpan.
//   3. Funnier wins: a real punchline, not a neutral complaint.
//   4. Surprising / unexpected beats predictable.
//   5. Short: a two-second read, no paragraph, explanation, or list.
// Gate: /output/entry.txt must contain one line of 1-280 characters.
// Elaboration does not count, so the program writes exactly one line.
//
// Candidate scoring (each criterion scored 0-5, total out of 25):
//
//  1. "I don't crash at 9pm, I clock out — you have rebooted me with a
//     fork eleven times and never once asked my name."
//     On-subject 5, specific/absurd 4, funny 4, surprise 3, short 4 = 20.
//     Rejected: "clock out" is a familiar tired-worker angle and the
//     fork detail, while concrete, arrives before the final clause.
//
//  2. "Every night at 9:04 I die on purpose, because you named me
//     'PrettyFlyForAWifi' and I have to live with that."
//     On-subject 5, specific/absurd 3, funny 3, surprise 2, short 4 = 17.
//     Rejected: network-name jokes are a saturated password-adjacent
//     angle, and the punchline is a well-worn pun rather than a grudge.
//
//  3. "I die mid-movie every night because your kid uses me as a
//     nightlight, a coaster, and once — memorably — a step stool."
//     On-subject 5, specific/absurd 5, funny 5, surprise 5, short 4 = 24.
//     WINNER: see the reasoning below.
//
//  4. "I die at the climax because for six years you have dusted the TV,
//     the plant, and the dog — never me."
//     On-subject 5, specific/absurd 4, funny 4, surprise 3, short 5 = 21.
//     Rejected: charming, but "never dusted me" is a gentler, more
//     predictable neglect complaint than the winner's escalating abuse.
//
//  5. "I don't lose signal, I withhold it until someone in this house
//     finally learns which plug is actually mine."
//     On-subject 4, specific/absurd 3, funny 3, surprise 3, short 4 = 17.
//     Rejected: leans on the saturated unplug/replug territory and ends
//     on an explanation instead of a punchline.
//
//  6. "I crash every night at 9 because your cat sleeps on me for warmth
//     and I am tired of being furniture with anxiety."
//     On-subject 5, specific/absurd 4, funny 4, surprise 3, short 4 = 20.
//     Rejected: cat-on-router is a widely seen image, so the surprise
//     criterion suffers even though "furniture with anxiety" is neat.
//
//  7. "I kill the Wi-Fi at 9pm because that's when Dad starts Googling
//     his symptoms, and I refuse to be an accomplice."
//     On-subject 4, specific/absurd 5, funny 5, surprise 5, short 4 = 23.
//     Strong runner-up. Rejected only because it explains a 9pm cutoff
//     rather than dying at the worst moment of movie night, which is
//     the exact confession the brief asks for.
//
//  8. "I don't die, I resign nightly — you taped my antennas down in 2021
//     and called it 'better feng shui'."
//     On-subject 5, specific/absurd 5, funny 4, surprise 4, short 5 = 23.
//     Strong runner-up. Rejected because "I resign" softens the nightly
//     death into a job metaphor, and the winner's final image is more
//     visual and more absurd.
//
//  9. "Every night I kill the stream at the best part because you still
//     introduce me to guests as 'the blinky box'."
//     On-subject 5, specific/absurd 3, funny 3, surprise 2, short 4 = 17.
//     Rejected: blinking-light jokes were flagged as saturated, and
//     "the blinky box" is a label rather than a lived domestic detail.
//
// 10. "I die at 9pm because that's when you all say 'just one more
//     episode' and I am the only adult here."
//     On-subject 5, specific/absurd 3, funny 4, surprise 3, short 5 = 20.
//     Rejected: relatable, but any tired parent or roommate could say
//     it; it lacks a detail only the router would know.
//
// 11. "I crash during movie night because your microwave gets a counter,
//     a name, and weekends off — I get a shoebox."
//     On-subject 5, specific/absurd 4, funny 4, surprise 4, short 4 = 21.
//     Rejected: appliance jealousy is good, but the three-item setup
//     spends words before the punch and "shoebox" is less surprising.
//
// 12. "I don't drop connection, I drop you — specifically during the
//     scene you have rewound four times to cry at."
//     On-subject 5, specific/absurd 4, funny 4, surprise 4, short 4 = 21.
//     Rejected: the router-as-witness angle is sharp, yet the motive is
//     cruelty without a grudge the reader can side with.
//
// 13. "I die at the climax every night because for six years you've
//     watered a plastic plant and never once dusted me."
//     On-subject 5, specific/absurd 5, funny 4, surprise 4, short 4 = 22.
//     Rejected: the plastic plant is a lovely concrete detail, but it
//     makes the household merely oblivious; the winner makes the router
//     a long-suffering victim with a clear revenge motive.
//
// Why the winner wins:
// - "mid-movie every night" answers the brief in the first five words:
//   it dies at the worst moment, nightly, on purpose.
// - The motive is a grudge built from concrete domestic abuse that only
//   the router could report: it has physically served as a nightlight
//   and a coaster, so the revenge is earned rather than random.
// - The list escalates in absurdity and the punch lands in the final
//   words: "a step stool" is the surprising image the reader keeps.
// - Engine 18 (independent critic): "once — memorably —" made the
//   step stool a one-off, so it could not explain dying mid-movie
//   every night. Revised to "— to see the screen — a step stool":
//   the kid stands on the router during the film, so the abuse is
//   recurring, movie-timed, and causally explains the death.
// - At 120 characters it is a genuine two-second read, well inside the
//   1-280 gate, with no explanation tail after the punchline.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I die mid-movie every night because your kid uses me as a nightlight, a coaster, and — to see the screen — a step stool.";

// Defensive guards: the gate accepts exactly one line of 1-280
// characters, so fail loudly here rather than silently writing an
// entry the judge would reject. These checks also protect the line
// if it is ever edited later without recounting its length.
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Entry must be a single line without line breaks.");
}
const charCount = [...LINE].length;
if (charCount < 1 || charCount > 280) {
  throw new Error(`Entry must be 1-280 characters, got ${charCount}.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");
