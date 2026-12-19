---
title: "Repeat work in ticks"
topic_id: core.server.repeat
kind: reference
folders:
  - server_scripts
---

The handle passed into `scheduleRepeatingInTicks` can stop repetition. Calling `clear()` on its third invocation prevented further calls during the test.

## Issues

The duration-based `scheduleRepeating` ran only once with a ten-millisecond duration. Its implementation passes false for the repeating flag. Use `scheduleRepeatingInTicks` for repeating work on this build.
