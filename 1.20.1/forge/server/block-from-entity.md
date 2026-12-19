---
title: "Find a block from its block entity"
topic_id: core.server.block-from-entity
kind: reference
folders:
  - server_scripts
---

Use `level.getBlock(tile.blockPos)` to reach a chest from its block entity. The returned block pointed to the original chest. A diamond hoe inserted through this lookup was present in the same slot through coordinate lookup.

## Issues

`level.getBlock(tile)` was ambiguous for a chest. Neither `getBlock` nor `kjs$getBlock` exposed an explicit `BlockEntity` signature in this test.
