---
title: "Read a game rule by name"
topic_id: core.server.read-game-rule
kind: reference
folders:
  - server_scripts
---

Use `server.gameRules` in a server callback. Choose a getter that matches the rule’s type.

| Call on `server.gameRules` | Result |
| --- | --- |
| `kjs$getInt('randomTickSpeed')` | The numeric setting |
| `kjs$getBoolean('doDaylightCycle')` | Whether the daylight cycle is enabled |
| `kjs$getString('randomTickSpeed')` | The setting as text |

A mismatched numeric getter returned 0 and a mismatched boolean getter returned false. Use `get(name)` to check for an unknown rule. It returned `null` for a missing name.

## Issues

> With a string name, `getInt` and `getBoolean` failed to match a Java method and `getString` was unavailable. Keep the `kjs$` prefix on these three getters.
