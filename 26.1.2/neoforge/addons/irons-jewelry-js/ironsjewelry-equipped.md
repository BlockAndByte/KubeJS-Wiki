---
title: Check equipped jewelry and bonuses
topic_id: addon.irons-jewelry-js.ironsjewelry-equipped
kind: guide
addon_id: irons-jewelry-js
folders:
  - server_scripts
examples:
  - addon.irons-jewelry-js.ironsjewelry-equipped.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

The counter is shared by all players. The script logs the jewelry of the player whose tick brings the count to 200. In single-player, that takes about ten seconds at normal speed.

## Syntax

Pass the same player to `IronsJewelry.getEquippedJewelry(player)` and `IronsJewelry.getEquippedBonuses(player)`. The shared counter runs the check on the 200th player tick across all players.

## Example

```javascript
// Wait before checking the first available player.
let jewelryTicks = 0

// Report the slot count alongside the jewelry and bonus counts.
PlayerEvents.tick(event => {
	if (++jewelryTicks !== 200) return
	// Read the active Curios slot definitions.
	const slots = Java.loadClass('top.theillusivec4.curios.api.CuriosSlotTypes')
	// Count equipped pieces and their bonuses separately.
	const jewelry = IronsJewelry.getEquippedJewelry(event.player)
	// Read the bonuses separately from the equipped pieces.
	const bonuses = IronsJewelry.getEquippedBonuses(event.player)
	console.info('Slots ' + slots.getSlotTypes(false).size() + ', jewelry ' + jewelry.size() + ', bonuses ' + bonuses.size())
})
```

## What it does

Both jewelry lists were empty after reload. Check the slot count before interpreting that result. In a separate fresh session, equipping one Gemset Ring returned one piece and a nonempty bonus list.

## Issues

> With Curios 15.0.0 and Minecraft 26.1.2 in the tested mod set, a server reload reduced the slot count from 13 to zero and removed access to the player’s Curios inventory. Empty jewelry lists then could not establish whether the player had equipped anything. A fresh game launch restored the slots.
