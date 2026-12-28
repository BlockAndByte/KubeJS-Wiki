---
title: "Protect stone from the Break spell"
topic_id: addon.kubethaum.wand-guard
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.wand-guard.example1
---

Aim an Instant Bolt → Break focus at stone and then at dirt. This rule covers the Break effect on stone in every dimension.

Save this in `kubejs/server_scripts/wand-guard.js`. Open a test world to load it. Use a wand with vis in all six primal aspects and a tier 3 focus in Survival. Check `logs/kubejs/server.log` for messages.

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
  if (block.id !== 'minecraft:stone') return
  console.info('Protected stone')
  event.cancel()
})
```

## What it does

The test used a prepared wand with all research granted and natural regeneration off. Stone survived and dirt broke. The wand spent vis on both casts. Canceling the effect occurs after payment.
