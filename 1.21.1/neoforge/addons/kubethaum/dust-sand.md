---
title: "Transform a block from a tag with Salis Mundus"
topic_id: addon.kubethaum.dust-sand
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.dust-sand.example1
---

Place red sand on solid ground. Use Salis Mundus on the side of the block. Write the tag ID without a leading hash. Wait several seconds for the transformation to finish.

Save this in `kubejs/server_scripts/dust-sand.js`. Open a test world to load it.

## Syntax

`event.recipes.thaumaturge.dust_trigger_tag(newBlock, blockTag)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `newBlock` | `'minecraft:glass'` | Block placed after the transformation. |
| `blockTag` | `'minecraft:sand'` | Block tag ID without a leading hash. |

## Example

```javascript
ServerEvents.recipes(event => {
  // Match a placed block in the sand tag.
  event.recipes.thaumaturge.dust_trigger_tag('minecraft:glass', 'minecraft:sand')
    .id('kubejs:fuse_sand')
})
```

## What it does

Red sand turned into glass. The stone control remained unchanged. The Survival player had all research granted. Only the matching block consumed a dose. The client reported success even on stone, so check the block and the stack count.
