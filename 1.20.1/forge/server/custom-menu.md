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

The server listens for `open`, `close`. The matching sender must send these messages to trigger the callbacks.

`kubejs/server_scripts/custom-menu.js`

```javascript
// Pass the message channel and handler.
NetworkEvents.dataReceived('open', event => {
	const p = event.player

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
// Pass the message channel and handler.
NetworkEvents.dataReceived('close', event => event.player.closeMenu())
```

## What it does

The client received a one-row menu titled Jewels with nine container slots, 36 player slots and a diamond in the first slot. Supply nine explicit empty stacks for a blank row. The example listens for packets named open and close in a test world. Avoid granting items from unrestricted client packets on public servers. A menu serialized at 190 by 144 retained the player slot offsets of 8 and 104 after decoding.
