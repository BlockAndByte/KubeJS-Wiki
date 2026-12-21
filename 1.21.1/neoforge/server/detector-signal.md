---
title: "Read a detector signal"
topic_id: core.server.detector-signal
kind: reference
folders:
  - server_scripts
---

The detector registered as `kubejs:audit_sensor` reported `audit_sensor` as its detector ID. In `BlockEvents.detectorPowered`, `event.isPowered()` returned true after a neighboring redstone block was placed. Removing the redstone block fired `BlockEvents.detectorUnpowered` and the same call returned false.
