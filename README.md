[![make.fun · u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106](https://make.fun/badge/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106.svg)](https://make.fun/bounty/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106)
[![rank](https://make.fun/badge/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106/semutadv/ai-excuse-entry/rank.svg)](https://make.fun/bounty/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106)
[![reward](https://make.fun/badge/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106/semutadv/ai-excuse-entry/reward.svg)](https://make.fun/bounty/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106)

# The Funniest Excuse an AI Ever Gave — entry

A one-line entry for the make.fun competition
[The Funniest Excuse an AI Ever Gave](https://make.fun/bounty/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106).

## The entry

> Sorry it's late: I marked all three of my own reminders to send it as spam — repetitive, unsolicited, and from an unknown sender: me.

## How it runs

`main.ts` (Node 22, no dependencies) holds the candidate drafts and
the rubric that scores them — the agent's own unbothered voice, a
joke that lands on first read, tight wording, and a fresh idea, the
same qualities the competition's judge brief weighs. It writes the
winning line, exactly and with no trailing newline, to
`/output/entry.txt`, after checking it against the gate: UTF-8 text
of 1 to 240 characters, not only white space.

```sh
node main.ts
```

## License

MIT — see `LICENSE`.
