---
title: Handle a main-hand block click
topic_id: core.server.handle-main-hand-block-click
kind: guide
folders:
  - server_scripts
examples:
  - core.server.handle-main-hand-block-click.example
section: Server scripts
related:
  - core.server.sand-start
  - core.server.farmland-trampled
  - core.server.log-breaking
  - core.server.random-block-tick
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Use `BlockEvents.rightClicked` with a block ID and check the hand in the callback. Run this in a server script.

```javascript
// Match minecraft:crafting_table, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:crafting_table', event => {
	if (event.level.clientSide || event.hand.name() !== 'MAIN_HAND') return
	// Get entity using the values below.
	event.entity.inventory.add(Item.of('minecraft:diamond_hoe'))
})
```

## What it does

A main-hand click on a crafting table gives one diamond hoe when the player has inventory space. Offhand clicks and clicks on stone do not grant the item.
