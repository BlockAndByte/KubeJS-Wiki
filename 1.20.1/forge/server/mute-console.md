---
title: "Mute a custom logger"
topic_id: core.server.mute-console
kind: reference
folders:
  - server_scripts
---

Calling `log.setMuted(true)` suppressed the next sample warning. While muted, `log.shouldPrintDebug()` returned false even with debugging enabled. After unmuting it returned true.
