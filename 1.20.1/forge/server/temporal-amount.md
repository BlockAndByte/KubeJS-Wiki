---
title: "Read durations with explicit units"
topic_id: core.server.temporal-amount
kind: reference
folders:
  - server_scripts
---

On the Java class `dev.latvian.mods.kubejs.util.UtilsJS`, `getTemporalAmount('1m 3s').toMillis()` returned 63000. The tick-duration helper returned 1260 for the same string. The numeric argument 50 to `getTemporalAmount()` meant 50 milliseconds. The string `8t` returned a duration of eight ticks.
