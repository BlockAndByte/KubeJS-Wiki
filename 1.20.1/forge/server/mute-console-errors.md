---
title: "Mute a separate script console"
topic_id: core.server.mute-console-errors
kind: reference
folders:
  - server_scripts
---

A console created with Java.createConsole returned null for error and errorf while muted, including the forms that take an exception and a pattern. Calling setMuted(false) restored output on that console. The main console stayed unmuted.
