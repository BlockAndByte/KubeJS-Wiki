---
title: "Schedule work in ticks"
topic_id: core.server.delay
kind: reference
folders:
  - server_scripts
---

Use `server.scheduleInTicks(2, callback)` to run a callback once. Calling `clear()` on the pending handle prevented a second scheduled callback from firing.
