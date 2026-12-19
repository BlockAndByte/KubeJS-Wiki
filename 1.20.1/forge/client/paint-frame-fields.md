---
title: "Access the current drawing context"
topic_id: core.client.paint-frame-fields
kind: guide
folders:
  - client_scripts
examples:
  - core.client.paint-frame-fields.example1
---

Load this client script before joining the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/client_scripts/paint-frame-fields.js`

```javascript
// Access the current drawing context.
let tick = 0,
	checked = false
ClientEvents.paintScreen(event => {
	if (tick < 30 || event.inventory || checked) return
	checked = true
	console.info(
		'CORE1201 paint ' +
			[
				event.mc === Client,
				event.font === Client.font,
				event.matrices === event.graphics.pose(),
				event.buffer === event.tesselator.getBuilder(),
				event.painter === Painter
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 frame ' +
			[event.delta >= 0, event.delta <= 1, event.screen === Client.screen].join('/') +
			' END'
	)
})
```

## What it does

In `ClientEvents.paintScreen`, `event.mc` matched `Client` and `event.font` matched its font. The graphics pose matched `event.matrices`, and `event.tesselator.getBuilder()` matched `event.buffer`. The same frame exposed `Painter`, the current screen and a delta between zero and one.
