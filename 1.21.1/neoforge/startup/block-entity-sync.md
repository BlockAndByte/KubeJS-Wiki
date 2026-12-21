---
title: "Sync block entity data"
topic_id: core.startup.block-entity-sync
kind: reference
folders:
  - startup_scripts
---

Call `enableSync()` on the block entity builder. In the integrated world, after the server changed the data value from 1 to 19 and called `save()` followed by `sync()`, the client read 19. This verifies the update in the current session. After a full restart with a copy of the saved world, the block entity still held 19 and its local event value was 43.

## Issues

> For a custom block with a handler for event 11, `sendEvent(11, 71)` at cycle 3 left the handler value at zero at cycle 30. The block state also returned false for event 11. Calling `triggerEvent(11, 43)` directly on the block entity ran the local handler and stored 43. This direct call alone does not establish delivery to another client.
