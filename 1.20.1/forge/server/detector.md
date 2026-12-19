---
title: "Read detector transitions"
topic_id: core.server.detector
kind: reference
folders:
  - server_scripts
---

Register a block with `event.create('gate_detector', 'detector')` in the startup block registry. Listen for `'gate'` in server scripts. The suffix is stripped from the detector ID.

Placing stone alongside the detector caused no transition. A redstone block triggered `detectorChanged` and `detectorPowered` with `event.powered` true. Removing it triggered `detectorChanged` and `detectorUnpowered` with false.
