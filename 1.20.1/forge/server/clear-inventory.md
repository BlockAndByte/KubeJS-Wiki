---
title: "Clear a chest inventory"
topic_id: core.server.clear-inventory
kind: reference
folders:
  - server_scripts
---

On a single chest, setting each valid slot to `Item.empty` left the inventory empty. Start at `inv.slots - 1` and include slot zero.

## Issues

Both `inv.clear()` and `inv.clear('minecraft:flint')` raised an out-of-bounds error. The loop in this build starts at slot 27 for a chest with slots 0 through 26.
