---
layout: wiki
title: "Set firework flight duration"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the fireworks result in rocket.
	const rocket = Item.fireworks({ flight_duration: 2, explosions: [] })
	console.info('stack-rocket ' + rocket.flightDuration())
})
```

## What it does

Builds a fireworks component with flight duration 2 and no explosions. The log reads the duration back from the component.
