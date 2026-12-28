---
title: "Log an infusion result at its matrix"
topic_id: addon.kubethaum.matrix-log
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.matrix-log.example1
---

Complete an infusion in a working altar. Compare the player, block and output reported by the callback with the item on the central pedestal.

Save this in `kubejs/server_scripts/matrix-log.js`. Open a test world to load it. Check `logs/kubejs/server.log` for the result.

## Syntax

`ThaumaturgeEvents.infusionCrafted(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

`event.getLevel().getBlock(hitPos)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `hitPos` | `event.getPos()` | Position reported by the infusion callback. |

## Example

```javascript
ThaumaturgeEvents.infusionCrafted(event => {
  let player = event.getPlayer()
  if (!player) return
  let matrix = event.getLevel().getBlock(event.getPos())
  let output = event.getResult()
  console.info('Infusion ' + player.name.string + ' ' + matrix.id + ' ' + output.id)
})
```

## What it does

The client used a wand to activate the matrix in Survival with all research granted. The test recipe required stone, one stick and one Terra. Without the stick, crafting did not start. After adding it, the player used the wand again. The log identified the player, `thaumaturge:infusion_matrix` and `minecraft:brick`. The stick disappeared and the brick replaced the stone on the central pedestal.
