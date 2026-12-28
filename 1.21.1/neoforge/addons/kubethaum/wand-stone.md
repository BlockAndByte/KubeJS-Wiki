---
title: "Identify the block hit by a breaking bolt"
topic_id: addon.kubethaum.wand-stone
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.wand-stone.example1
---

Aim an Instant Bolt → Break focus at a stone block. Use the hit position to look up the block before it breaks.

Save this in `kubejs/server_scripts/wand-stone.js`. Open a test world to load it. Use a wand with vis in all six primal aspects and a tier 3 focus in Survival. Check `logs/kubejs/server.log` for messages.

## Syntax

`ThaumaturgeEvents.spellEffect(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

`event.getLevel().getBlock(hitPos)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `hitPos` | `hit.getBlockPos()` | Position of the block struck by the spell. |

## Example

```javascript
ThaumaturgeEvents.spellEffect(event => {
  if (String(event.getPart()) !== 'thaumaturge:break') return
  let hit = event.getTarget()
  if (!hit.isBlock()) return
  let block = event.getLevel().getBlock(hit.getBlockPos())
  console.info('Break target ' + block.id + ' ' + hit.getFace())
})
```

## What it does

The test used a prepared wand with all research granted and natural regeneration off. The log identified the north face of the stone block. Air occupied that position after the cast.
