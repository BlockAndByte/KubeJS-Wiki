---
title: Choose a time conversion
topic_id: core.compare-durations
kind: reference
folders:
  - server_scripts
section: Server scripts
---

A tick in these conversions is 50 milliseconds. Choose a duration when it already contains the count, or a unit when you want to supply a different count.

| Operation | Example result |
| --- | --- |
| [Add the entire 40-tick span](guide-clock-add.md) | 5,000 ms → 7,000 ms |
| [Add 10 units](guide-clock-add-unit.md) | 5,000 ms → 5,500 ms |
| [Subtract the 40-tick span](guide-clock-subtract.md) | 5,000 ms → 3,000 ms |
| [Count ticks between timestamps](guide-clock-between.md) | 5,000 ms to 6,000 ms gives 20 ticks |
| [Parse a duration string](guide-clock-parse-1m-5s.md) | `1m 5s` gives 65,000 ms |
| [Convert text to milliseconds](guide-clock-wrap.md) | `2s` gives 2,000 ms |
| [Create a temporal amount](guide-clock-temporal.md) | `2s` gives `PT2S` |
| [Format elapsed milliseconds](guide-clock-format-short.md) | 1,500 ms gives `1.500 s` |
