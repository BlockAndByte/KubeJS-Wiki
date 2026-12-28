---
title: "Fire a clay block with Salis Mundus"
topic_id: addon.kubethaum.dust-clay
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.dust-clay.example1
---

Place a clay block and a stone block. Use Salis Mundus on the stone and then the clay. Install only the triggers you want in your pack. Wait several seconds for the transformation to finish.

Save this in `kubejs/server_scripts/dust-clay.js`. Open a test world to load it.

## Syntax

`event.recipes.thaumaturge.dust_trigger_simple(newBlock, oldBlock)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `newBlock` | `'minecraft:terracotta'` | Block placed after the transformation. |
| `oldBlock` | `'minecraft:clay'` | Placed block to transform. |

## Example

```javascript
ServerEvents.recipes(event => {
  // Give the result first and the placed block second.
  event.recipes.thaumaturge.dust_trigger_simple('minecraft:terracotta', 'minecraft:clay')
    .id('kubejs:fire_clay')
})
```

## What it does

The clay changed to terracotta. The stone remained unchanged. The Survival player had all research granted. Only the matching block consumed a dose. The client reported success even on stone, so check the block and the stack count.
