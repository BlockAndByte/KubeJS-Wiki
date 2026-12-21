---
title: "Style a notification"
topic_id: core.client.toast-style
kind: guide
folders:
  - client_scripts
examples:
  - core.client.toast-style.example1
---

Load this client script before joining the test world.

`kubejs/client_scripts/toast-style.js`

## Syntax

`Notification.make(callback)`

Set the icon size, duration, shadow and colors in the callback. The script measures the toast without displaying it.

## Example

```javascript
// Style a notification.
let ticks = 0
// Run the drawing check at the specified client tick.
ClientEvents.tick(event => {
	if (++ticks === 35) {
		var Toast = Java.loadClass('dev.latvian.mods.kubejs.client.NotificationToast')
		var base = Notification.make(n => {})
		var icon = Notification.make(n => {
			n.setItemIcon('minecraft:diamond_hoe')
			n.iconSize = 24
			n.duration = Duration.ofMillis(1500)
			n.textShadow = false
			n.backgroundColor = Color.DARK_BLUE
			n.borderColor = Color.YELLOW
			n.outlineColor = Color.BLACK
		})
		// Style a notification.
		var tiny = new Toast(Client, icon)
		icon.text = Text.of('One\nTwo\nThree')
		// Style a notification.
		var full = new Toast(Client, icon)
		console.info(
			'defaults ' +
				[base.iconSize, base.duration.toMillis(), base.textShadow].join('/')
		)
		console.info(
			'style ' +
				[
					icon.iconSize,
					icon.duration.toMillis(),
					icon.textShadow,
					icon.backgroundColor === Color.DARK_BLUE,
					icon.borderColor === Color.YELLOW,
					icon.outlineColor === Color.BLACK
				].join('/')
		)
		console.info(
			'layout ' +
				[tiny.width(), tiny.height(), full.width() > 36, full.height()].join('/')
		)
	}
})
```

## What it does

A notification started with a 16-pixel icon size, a five-second duration and text shadow enabled. The builder retained a size of 24, a 1.5-second duration, disabled shadow, dark blue background, yellow border and black outline. This check read the settings on the builder.
