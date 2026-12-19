---
title: "Check whether an item exists"
topic_id: core.server.item-exists
kind: reference
folders:
  - server_scripts
---

The registry check `Item.exists('minecraft:stick')` returned true and a missing ID returned false.

## Issues

On this build `Item.isItem` returned false for both a valid stick stack and its underlying item. Use `Item.exists` when testing a registry ID.
