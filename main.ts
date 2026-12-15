// Paste the Face, Change the Weather: a locked-character formula for
// AI video. One verbatim LOCK anchor block carries identity; only the
// bracketed slots change per shot, so the same person survives every cut.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The anchor: paste verbatim into every shot prompt, edit [] slots only.
const lockAnchor =
  'LOCK (paste verbatim; edit []): "Mina Vale,28,168cm,1:7.5 head:body,' +
  "oval face,amber eyes,L-cheek mole,scarred R brow,black bob/teal " +
  "underlayer,rust jacket #B5502A,cream tee #F2E6D8,indigo jeans " +
  "#24365E,skin #C98A64,hair #14161C,accent #1FB6A6,photoreal,85mm," +
  'soft key"';

// Reference sheet: the identity source every generation points back to.
const referenceSheet =
  "1 SHEET: front/profile/3-4/full-body+expression/wardrobe/prop refs," +
  "flat light; reuse refs.";

// Shot template: fixed anchor plus changeable action/camera/light slots.
const shotTemplate =
  "2 SHOT: LOCK+[action]+[place/time]+[WS/MS/CU,lens,move]+[light]+" +
  "[style]. NEG: face drift,extra fingers,outfit/color change,text," +
  "watermark,morph,flicker.";

// Continuity locks: seed, adapter weight, wardrobe, and cut grammar.
const continuity =
  "3 CONT: seed 481516; LoRA/IP-Adapter .8; lock wardrobe/props/bg; " +
  "cut on action; match eyeline/dir; 8f dissolve=time jump only.";

// Sound: voice profile first, then lip-sync and mix levels in numbers.
const sound =
  "4 SOUND: alto 165Hz,150wpm; VO first; <=2.5s line/shot; phoneme " +
  "lip-sync; room -38dB; music -18dB under VO; SFX on contact.";

// Quality control and export defaults a checker can verify.
const qualityControl =
  "5 QC: 24fps 1920x1080; 2x upscale; no interp. on dialogue; " +
  "deflicker; inpaint hands/eyes; ProRes+H.264 16Mbps.";

// Failure fixes: symptom on the left, exact correction on the right.
const troubleshooting =
  "6 FIX: drift>adapter .85+profile; late lips>audio -2f; color " +
  "shift>relock seed/palette; flicker>motion .4+deflicker.";

const entry: string = [
  lockAnchor,
  referenceSheet,
  shotTemplate,
  continuity,
  sound,
  qualityControl,
  troubleshooting,
].join("\n");

function checkGate(text: string): void {
  const count = [...text].length;
  if (count < 1 || count > 1000) {
    throw new Error(`entry.txt must hold 1 to 1000 characters, got ${count}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry.txt must not be only white space");
  }
}

function main(): void {
  checkGate(entry);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
}

main();
