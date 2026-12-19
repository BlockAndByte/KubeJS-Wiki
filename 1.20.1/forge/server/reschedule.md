---
title: "Change a pending delay"
topic_id: core.server.reschedule
kind: reference
folders:
  - server_scripts
---

Calling `reschedule(12)` before a one-tick timer fired delayed its callback. Calling `reschedule()` from inside a one-shot callback did not cause a second call.
