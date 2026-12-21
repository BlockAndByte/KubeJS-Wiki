---
title: "Check whether a block can take more water"
topic_id: core.startup.waterlogged-refill
kind: reference
folders:
  - startup_scripts
---

On a custom block with `BlockProperties.WATERLOGGED`, `canPlaceLiquid` accepted water even when the block was full. Check the current fluid state before filling.

## What it does

The first `placeLiquid` call filled the block. A second call returned `false`. Calling `pickupBlock` returned a water bucket and left the block dry.
