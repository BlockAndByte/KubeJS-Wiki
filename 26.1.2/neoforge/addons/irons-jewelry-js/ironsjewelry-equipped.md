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

Read the first online player's jewelry after the world has had time to load. The script logs once each time it loads.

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
	const bonuses = IronsJewelry.getEquippedBonuses(event.player)
	console.info('Slots ' + slots.getSlotTypes(false).size() + ', jewelry ' + jewelry.size() + ', bonuses ' + bonuses.size())
})
```

## What it does

Both jewelry lists were empty after reload. Check the slot count before interpreting that result. In a separate fresh session, equipping one Gemset Ring returned one piece and a nonempty bonus list.

## Issues

> With Curios 15.0.0 and Minecraft 26.1.2 in the tested mod set, a server reload reduced the slot count from 13 to zero and removed access to the player’s Curios inventory. Empty jewelry lists then could not establish whether the player had equipped anything. A fresh game launch restored the slots.
