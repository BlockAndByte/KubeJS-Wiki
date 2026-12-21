---
title: "Look up a block texture"
topic_id: core.client.texture-atlas
kind: reference
folders:
  - client_scripts
---

In a client script, `Client.blockTextureAtlas.apply('minecraft:block/stone')` returned a sprite while the world was open. Pass a sprite ID without the file extension.

## Issues

> `Client.getParticleTextureAtlas()` failed with a null atlas entry before any sprite ID was supplied. Changing the particle ID cannot fix this failure. The block atlas returned a stone sprite in the same client session.
