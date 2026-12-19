---
title: "Repeat a client callback in ticks"
topic_id: core.client.repeat-ticks
kind: reference
folders:
  - client_scripts
---

`Client.scheduleRepeatingInTicks(2, callback)` ran three times before the callback stopped it with `clear()`. Clearing a scheduled duration before it fired prevented the call.

## Issues

`Client.scheduleRepeating(Duration.ofMillis(50), callback)` ran just once. Use the tick-based method for repetition on this build.
