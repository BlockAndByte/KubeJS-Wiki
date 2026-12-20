---
title: "Count client ticks"
topic_id: core.client.tick
kind: guide
folders:
  - client_scripts
examples:
  - core.client.tick.example1
---

Load this client script before joining the test world.

`kubejs/client_scripts/tick.js`

```javascript
// Count client ticks.
let ticks = 0
ClientEvents.tick(event => {
	if (++ticks === 20) {
		console.info('client tick')
		const I18n = Java.loadClass('net.minecraft.client.resources.language.I18n')
		console.info('lang ' + I18n.get('test.forge.hello'))
		const ID = Java.loadClass('net.minecraft.resources.ResourceLocation')
		console.info(
			'assets ' +
				Client.resourceManager
					.getResource(new ID('kubejs:checks/probe.json'))
					.isPresent()
		)
	}
})
```

## What it does

The counter in `ClientEvents.tick` reached 20 while the local player was in the world. Use a counter or a condition to avoid doing work on every tick.
