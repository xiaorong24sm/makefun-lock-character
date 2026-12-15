# Paste the Face, Change the Weather — Mina Vale Stays Mina in Every Shot

[![make.fun bounty](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976)
[![rank](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/xiaorong24sm/makefun-lock-character/rank.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976)
[![reward](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/xiaorong24sm/makefun-lock-character/reward.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976)

A locked-character formula for AI video, written as one dense,
checkable entry (under 1,000 characters) that the program writes to
`entry.txt`.

The idea: one verbatim LOCK anchor block carries identity — face,
mole, scarred brow, bob, outfit, hex palette, proportions — and is
pasted unchanged into every shot. Only bracketed slots change:
action, place/time, shot size, lens, move, light, style. Around that
anchor sit numbered rules with concrete defaults for the reference sheet,
negative prompt, seed and LoRA/IP-Adapter weight, cut grammar, voice
profile and lip-sync timing, mix levels, upscale/export settings,
and a symptom-to-fix troubleshooting list.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

Writes UTF-8 `entry.txt` (1–1000 characters, gate-checked in code)
to `MAKEFUN_OUTPUT_DIR`, defaulting to `/output`.

## License

MIT
