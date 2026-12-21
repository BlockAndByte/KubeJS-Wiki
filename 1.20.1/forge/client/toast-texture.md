---
title: "Use a texture for a toast icon"
topic_id: core.client.toast-texture
kind: guide
folders:
  - client_scripts
examples:
  - core.client.toast-texture.example1
---

> Use an isolated test world.

Load this client script before joining the test world.

`kubejs/client_scripts/toast-texture.js`

Use a loaded client player. The width check clears the toast queue between measurements.

## Syntax

`n.setIcon(texture)`

Supply the PNG resource path and call `show()` on the notification.

## Example

```javascript
// Use a texture for a toast icon.
let ticks = 0
// Run the drawing check at the specified client tick.
ClientEvents.tick(event => {
	ticks++
	if (ticks === 35) {
		var Builder = Java.loadClass('dev.latvian.mods.kubejs.util.NotificationBuilder')
		var Toast = Java.loadClass('dev.latvian.mods.kubejs.client.NotificationToast')
		var token = Java.loadClass(
			'net.minecraft.client.gui.components.toasts.Toast'
		).NO_TOKEN
		var width = () => {
			// Use a texture for a toast icon.
			var n = Client.toasts.getToast(Toast, token).width()
			Client.toasts.clear()
			return n
		}
		Client.player.notify('Diamond')
		var base = width()
		var single = Builder.make(n => {
			n.text = Text.of('Diamond')
			n.setIcon('minecraft:textures/item/diamond.png')
		})
		single.show()
		var plain = width()
		Client.player.notify(n => {
			n.text = Text.of('Diamond')
			n.setAtlasIcon('minecraft:item/diamond')
		})
		var atlas = width()
		console.info(
			'width ' + [base > 12, plain - base, atlas - base].join('/')
		)
	}
})
```

## What it does

The builder accepted `setIcon('minecraft:textures/item/diamond.png')`. Calling `show()` placed the notification in the queue with 24 pixels of additional width compared with the same text alone.
