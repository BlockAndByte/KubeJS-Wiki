---
layout: wiki
title: "Handle a main-hand block click"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Use `BlockEvents.rightClicked` with a block ID and check the hand in the callback. Run this in a server script.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:crafting_table', event => {
	if (event.getLevel().isClientSide() || event.getHand().name() !== 'MAIN_HAND') return
	// Get entity using the values below.
	event.getEntity().getInventory().add(Item.of('minecraft:diamond_hoe'))
})
```

## What it does

A main-hand click on a crafting table gives one diamond hoe when the player has inventory space. Offhand clicks and clicks on stone do not grant the item.
