---
title: "Read numeric command arguments"
topic_id: core.server.command-number
kind: reference
folders:
  - server_scripts
---

Use `event.arguments.INTEGER`, `LONG`, `FLOAT` or `DOUBLE` with `create(event)` when building the argument. Use the same wrapper's `getResult` with the command context and argument name to retrieve it. The test retained a negative integer, a positive long and two fractional numbers.
