---
title: "Use an atlas sprite for a toast"
topic_id: core.client.toast-atlas
kind: guide
folders:
  - client_scripts
examples:
  - core.client.toast-atlas.example1
---

> Use an isolated test world.

Load this client script before joining the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/client_scripts/toast-atlas.js`

```javascript
// Use an atlas sprite for a toast.
let ticks = 0
ClientEvents.tick(event => {
	ticks++
	if (ticks === 35) {
		var Builder = Java.loadClass('dev.latvian.mods.kubejs.util.NotificationBuilder')
		var Toast = Java.loadClass('dev.latvian.mods.kubejs.client.NotificationToast')
		var token = Java.loadClass(
			'net.minecraft.client.gui.components.toasts.Toast'
		).NO_TOKEN
		var width = () => {
			// Use an atlas sprite for a toast.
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
			'CORE1201 width ' + [base > 12, plain - base, atlas - base].join('/') + ' END'
		)
	}
})
```

## What it does

The client notification callback accepted `setAtlasIcon('minecraft:item/diamond')`. The queued notification was 24 pixels wider than its text-only counterpart.
