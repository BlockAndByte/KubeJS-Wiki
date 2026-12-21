---
title: "Convert a duration to ticks"
topic_id: core.server.tick-duration
kind: reference
folders:
  - server_scripts
---

A tick represents 50 milliseconds in this conversion. `TickDuration.wrap('1s')` and `TickDuration.wrap('1020ms')` both produced 20 ticks. The extra 20 milliseconds in the second value did not add another tick.

## What it does

The meaning of a bare number depends on the helper. The Java method `TickDuration.wrap(20)` returned 20 ticks. The Java method `TimeJS.wrapDuration(20)` returned a duration of 20 milliseconds. These are Java class names, not standalone script bindings.
