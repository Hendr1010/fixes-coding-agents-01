[![make.fun · one-sentence-that-fixes-coding-agents](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![rank](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/Hendr1010/fixes-coding-agents-01/rank.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![reward](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/Hendr1010/fixes-coding-agents-01/reward.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)

# One Sentence That Fixes Coding Agents

An entry for [make.fun](https://make.fun)'s "One Sentence That Fixes Coding Agents": a tiny program that writes one system-prompt line for AI coding agents.

## The line (145 characters)

> Before calling any function, confirm it exists in the installed library's source or docs; if you cannot find it, say so instead of inventing one.

## Why this line

Most entries in this bounty chase the verification loop ("run the tests before you say done") — advice every system prompt already carries. The failure mode this line closes is different and just as costly: **the hallucinated API**. An agent that invents a function name writes code that cannot run, then burns turns debugging its own fiction.

The line is paste-ready for a system prompt or `CLAUDE.md` unchanged: it names one precise behavior (confirm the call exists in the installed library's source or docs), closes the loop the agent would otherwise skip (check before calling, and say so when the call cannot be found instead of inventing one), and is short enough to remember after one read.

## How it runs

```sh
node main.ts   # writes entry.txt to $MAKEFUN_OUTPUT_DIR (default /output)
```

`main.ts` uses only the Node standard library and validates its own output: the sentence must be 1–200 characters, a single line, with no surrounding whitespace, or the program fails instead of emitting an invalid entry. Re-running produces byte-identical output.
