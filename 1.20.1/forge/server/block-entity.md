---
title: "Find a block entity"
topic_id: core.server.block-entity
kind: reference
folders:
  - server_scripts
---

On a chest, `block.entityId` returned `minecraft:chest`. An oak log gave `minecraft:air` and no entity data.

## Issues

Passing a chest entity directly into `level.getBlock` was ambiguous. The call `level.getBlock(block.entity.blockPos)` returned the chest at the expected position.
