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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/client_scripts/tick.js`

```javascript
// Count client ticks.
let ticks = 0
ClientEvents.tick(event => {
	if (++ticks === 20) {
		console.info('CORE1201 client tick END')
		const I18n = Java.loadClass('net.minecraft.client.resources.language.I18n')
		console.info('CORE1201 lang ' + I18n.get('test.forge.hello') + ' END')
		const ID = Java.loadClass('net.minecraft.resources.ResourceLocation')
		console.info(
			'CORE1201 assets ' +
				Client.resourceManager
					.getResource(new ID('kubejs:checks/probe.json'))
					.isPresent() +
				' END'
		)
	}
})
```

## What it does

The counter in `ClientEvents.tick` reached 20 while the local player was in the world. Use a counter or a condition to avoid doing work on every tick.
