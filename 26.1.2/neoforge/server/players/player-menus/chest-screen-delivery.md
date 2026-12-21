---
title: Open a nine-slot chest menu on login
topic_id: core.planned.chest-screen-delivery
kind: guide
folders:
  - server_scripts
examples:
  - core.planned.chest-screen-delivery.example
section: Server scripts
script_folder: server
related:
  - core.server.player-menu-shift-right-clicked
  - core.server.player-menu-thrown
  - core.server.player-chest
  - core.server.player-menu-rows
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Use a test world. This example opens a menu on every login and puts a real diamond hoe in it.

## Syntax

`player.openChestGUI(gui => …)` configures a menu in a callback. Supply the container with `gui.setInventory(chest)`.

`PlayerEvents.loggedIn(callback)`

Receives the login event for the player who joined.

The example reads `event.player` from the callback parameter.

## Example

```javascript
// Wait until the player has joined
PlayerEvents.loggedIn(event => {
	// Keep the player for the delayed action
	const player = event.player
	// Give the client time to enter the world
	// Ticks, callback.
	event.server.scheduleInTicks(25, () => {
		// Load the vanilla container class
		const Container = Java.loadClass('net.minecraft.world.SimpleContainer')
		// Choose the constructor that takes a slot count
		const chest = new Container['(int)'](9)
		// Index, stack.
		chest.setItem(4, Item.of('minecraft:diamond_hoe'))
		// Send the title and inventory together
		player.openChestGUI(gui => {
			gui.title = Text.of('Garden tools')
			gui.setInventory(chest)
		})
	})
})
```

## What it does

The client displays Garden tools with a diamond hoe in the fifth slot. The nine menu slots and 36 player inventory slots make 45 in total.
