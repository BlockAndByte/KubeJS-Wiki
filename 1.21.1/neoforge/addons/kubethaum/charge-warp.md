---
title: "Cap temporary warp from charged spells"
topic_id: addon.kubethaum.charge-warp
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.charge-warp.example1
---

Use a test player with no temporary warp. Equip Charged Self → Heal, tap Use for one tick and then make two full charges. This script adds temporary warp to a caster below the threshold and affects every charged spell.

Save this in `kubejs/server_scripts/charge-warp.js`. Open a test world to load it. Use a wand with vis in all six primal aspects and a tier 3 focus in Survival. Check `logs/kubejs/server.log` for messages.

## Syntax

`ThaumaturgeEvents.spellCasted(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

`Warp.getWarp(player)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |

`warp.get(warpType)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `warpType` | `'temporary'` | Kind of warp to read from the player’s warp data. |

`Warp.addWarp(player, amount, warpType)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |
| `amount` | `2 - current` | Points of warp to give. |
| `warpType` | `'temporary'` | Kind of warp to apply. |

## Example

```javascript
ThaumaturgeEvents.spellCasted(event => {
  if (event.getStyleName() !== 'charged') return
  let player = event.getEntity()
  let current = Warp.getWarp(player).get('temporary')
  if (current >= 2) return
  // Top up temporary warp to two without increasing it further.
  Warp.addWarp(player, 2 - current, 'temporary')
  console.info('Temporary warp applied')
})
```

## What it does

The test used a prepared wand with all research granted and natural regeneration off. The tap spent no vis and added no warp. Both full casts healed the player and spent vis. The first raised temporary warp to two and the second left it there. Normal warp stayed at zero.
