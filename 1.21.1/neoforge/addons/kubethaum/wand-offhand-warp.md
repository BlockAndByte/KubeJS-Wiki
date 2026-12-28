---
title: "Prevent casting with a warping offhand item"
topic_id: addon.kubethaum.wand-offhand-warp
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.wand-offhand-warp.example1
---

Cast Instant Self → Heal with an iron sword in the off hand. Swap to a void sword and then back to iron. The restriction checks only the offhand stack and applies to every spell reaching the callback.

Save this in `kubejs/server_scripts/wand-offhand-warp.js`. Open a test world to load it. Use a wand with vis in all six primal aspects and a tier 3 focus in Survival. Check `logs/kubejs/server.log` for messages.

## Syntax

`ThaumaturgeEvents.spellCast(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

`Warp.getFinalWarp(stack, player)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `stack` | Item stack to inspect or change. |
| `player` | `player` | Player whose state is read or changed. |

## Example

```javascript
ThaumaturgeEvents.spellCast(event => {
  let player = event.getEntity()
  let stack = player.getOffhandItem()
  // Check the warp contribution of the equipped stack.
  let amount = Warp.getFinalWarp(stack, player)
  if (amount <= 0) return
  console.info('Offhand warp ' + amount)
  event.cancel()
})
```

## What it does

The test used a prepared wand with all research granted and natural regeneration off. The void sword contributed one point and prevented healing and vis loss. Both iron sword attempts restored 2.5 health and spent vis.
