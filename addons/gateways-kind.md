---
layout: wiki
title: "Identify a normal gateway"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Inspect the first registered normal gateway without opening it.

```javascript
// Wait until a player has entered the world.
PlayerEvents.loggedIn(event => {
	// Read the available normal gateway IDs.
	const normalIds = Gateway.normalGatewayIds
	if (!normalIds.empty) {
		console.info('First gateway type ' + Gateway.getGatewayType(normalIds.get(0)))
	}
})
```

## What it does

With a normal gateway registered, the server logs normal. The guard skips the lookup when the list is empty.
