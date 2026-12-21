---
title: Check an aspect cost
topic_id: addon.kubejs-thaumaturge.thaum-aspect-afford
kind: guide
addon_id: kubejs-thaumaturge
folders:
  - server_scripts
examples:
  - addon.kubejs-thaumaturge.thaum-aspect-afford.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Tell the first player whether they can cover a two-aspect cost.

## Syntax

`AspectPools.canAfford(player, cost)` checks the player’s balance against the combined aspect list. It does not spend the aspects.

This runs once per script load for the first player whose tick reaches the callback.

## Example

```javascript
// Run once on the first player tick after the script loads.
let aspectaffordChecked = false

// Tell the first player whether they can cover a two-aspect cost.
PlayerEvents.tick(event => {
	if (aspectaffordChecked) return
	aspectaffordChecked = true
	// Get the aspect list from a temporary jar of Aer.
	// Stack, aspect, amount.
	const air = Essentia.itemContents(Essentia.fillItem(Item.of('thaumaturge:jar_normal'), 'thaumaturge:aer', 3).resultingStack())
	// Get a second list containing Ignis.
	// Stack, aspect, amount.
	const fire = Essentia.itemContents(Essentia.fillItem(Item.of('thaumaturge:jar_normal'), 'thaumaturge:ignis', 4).resultingStack())
	// Choose the overload that combines two aspect lists.
	const cost = air['add(com.leclowndu93150.thaumaturge.api.aspect.AspectList)'](fire)
	// Check the cost without taking any aspects.
	// Player, cost.
	const enough = AspectPools.canAfford(event.player, cost)
	event.player.tell(enough ? 'You have enough aspects.' : 'You need 3 Aer and 4 Ignis.')
	console.info('Cost checked ' + (typeof enough === 'boolean'))
})
```

## What it does

The player receives a message based on their current balance. Checking the cost leaves the balance unchanged.
