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

## Syntax

`ClientEvents.tick(callback)`

Increment a counter on each client tick and run the check at 20. The extra language and resource checks depend on separately installed assets.

## Example

```javascript
// Count client ticks.
let ticks = 0
// Print a message on the twentieth tick.
ClientEvents.tick(event => {
	if (++ticks === 20) {
		console.info('client tick')
		// Access the translation lookup.
		const I18n = Java.loadClass('net.minecraft.client.resources.language.I18n')
		console.info('lang ' + I18n.get('test.forge.hello'))
		// Load the resource ID class.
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
