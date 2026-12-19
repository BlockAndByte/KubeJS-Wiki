---
title: "Choose a named command argument"
topic_id: core.server.command-argument-lookup
kind: reference
folders:
  - server_scripts
---

In `ServerEvents.commandRegistry`, use `event.arguments.INTEGER.create(event)` for an integer or `event.arguments.BOOLEAN.create(event)` for a boolean. The two parsers read `27` and `true` respectively.

## Issues

`event.arguments.byName("brigadier:integer")` and `event.arguments.printAll()` both threw `NullPointerException` in this build. The lookup code tries to populate its cache before assigning it.
