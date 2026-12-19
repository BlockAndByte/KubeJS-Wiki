---
title: "Read the five event result states"
topic_id: core.server.event-result-flags
kind: reference
folders:
  - server_scripts
---

For `EventResult`, only `PASS` reported `pass()` and left `override()` false. `ERROR` and the default, false and true interrupts each set their corresponding flag and reported an override. An explicit exit value survived in `result.value()` for each state. This describes the Java result object. Check the event’s own behavior before relying on cancellation.
