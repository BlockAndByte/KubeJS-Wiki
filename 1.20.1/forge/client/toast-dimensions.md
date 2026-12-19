---
title: "Measure a notification"
topic_id: core.client.toast-dimensions
kind: guide
folders:
  - client_scripts
examples:
  - core.client.toast-dimensions.example1
---

Load this client script before joining the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/client_scripts/toast-dimensions.js`

```javascript
// Measure a notification.
let ticks = 0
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
		// Measure a notification.
		var tiny = new Toast(Client, icon)
		icon.text = Text.of('One\nTwo\nThree')
		// Measure a notification.
		var full = new Toast(Client, icon)
		console.info(
			'CORE1201 defaults ' +
				[base.iconSize, base.duration.toMillis(), base.textShadow].join('/') +
				' END'
		)
		console.info(
			'CORE1201 style ' +
				[
					icon.iconSize,
					icon.duration.toMillis(),
					icon.textShadow,
					icon.backgroundColor === Color.DARK_BLUE,
					icon.borderColor === Color.YELLOW,
					icon.outlineColor === Color.BLACK
				].join('/') +
				' END'
		)
		console.info(
			'CORE1201 layout ' +
				[tiny.width(), tiny.height(), full.width() > 36, full.height()].join('/') +
				' END'
		)
	}
})
```

## What it does

A diamond hoe notification without text measured 28 by 28 pixels. Adding three short lines of text increased the height to 42 and the width to more than 36.
