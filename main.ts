import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Fill [brackets], delete rest. SUBJECT:
1. [First name], [Company]'s [pain point]
2. [Similar company] cut [metric] [X%] — how
3. Saw [trigger] at [Company]
4. Quick fix for [team]'s [pain point]
5. [Result] in [timeframe], [First name]?

Hi [First name],

Saw [trigger: new hire / launch / funding / your post on topic] at [Company] — congrats. [Role]s then hit [pain point], quietly costing [hours or $ lost].

[Product] helps [type of team] [outcome] without [usual hassle]. [Similar company] got [concrete result] in [timeframe], with no [feared big change].

Reply "send it" and I'll share a one-page plan showing [result] for [Company] — no call needed. If it misses, tell me and I'll close the loop.

— [Your name], [Title]

FOLLOW-UP (send day 3, same thread):
[First name], one useful bit either way: [quick tip for pain point]. I mapped how [Company] could get [result] on one page — reply "send it" and it's yours. Wrong person? Point me right and I'll vanish. — [Your name]`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
