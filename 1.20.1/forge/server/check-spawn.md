---
title: "Check spawn cancellation"
topic_id: core.server.check-spawn
kind: reference
folders:
  - server_scripts
---

The Forge finalization check delivered a pig and spawn type `NATURAL` to `EntityEvents.checkSpawn`. The test explicitly called the Forge hook, then tried to add the pig to the level.

## Issues

In this build with Architectury 9.2.14, letting the callback return normally and calling `event.cancel()` both allowed insertion. Calling `event.success()` set the spawn cancellation flag and blocked insertion. This check covers the Forge finalization path only.
