---
title: "Open a custom inventory menu"
topic_id: core.server.custom-menu
kind: guide
folders:
  - server_scripts
examples:
  - core.server.custom-menu.example1
---

> Use an isolated test world. Keep these message handlers off public servers. The examples assume trusted players. This can replace items in the inventory.

Load this server script before opening the test world.

After joining, send `Client.player.sendData('open')` once from a client tick handler. Use the same method for `close`, allowing each step to finish.

`kubejs/server_scripts/custom-menu.js`

## Syntax

`NetworkEvents.dataReceived(channel, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `channel` | `'open'` | The message name that the sender and receiver must share. |
| `callback` | `event => { … }` | Handles a message on the named channel. |

`event.player.closeMenu()` The channel selects which messages reach this function.

## Example

```javascript
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('open', event => {
	// Identify the sender.
	const p = event.player

	// Load the container class.
	const Slots = Java.loadClass('net.minecraft.world.SimpleContainer')
	// Open a custom inventory menu.
	const inv = new Slots(
		Item.empty,
		Item.empty,
		Item.empty,
		Item.empty,
		Item.empty,
		Item.empty,
		Item.empty,
		Item.empty,
		Item.empty
	)
	// Open a custom inventory menu.
	inv.setItem(0, Item.of('minecraft:diamond'))
	p.openGUI(gui => {
		gui.title = Text.of('Jewels')
		gui.setInventory(inv)
	})
})
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('close', event => event.player.closeMenu())
```

## What it does

The client received a one-row menu titled Jewels with nine container slots, 36 player slots and a diamond in the first slot. Supply nine explicit empty stacks for a blank row. The example listens for packets named open and close in a test world. Avoid granting items from unrestricted client packets on public servers. A menu serialized at 190 by 144 retained the player slot offsets of 8 and 104 after decoding.
