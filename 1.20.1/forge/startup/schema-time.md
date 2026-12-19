---
title: "Convert recipe time to ticks"
topic_id: core.startup.schema-time
kind: reference
folders:
  - startup_scripts
---

In `event.components`, the `ticks()`, `seconds()` and `minutes()` components read the number two as 2, 40 and 2400 ticks respectively. The ticks component also accepted `'3s'` as 60 ticks. A custom time component with a scale of two read five as ten ticks.
