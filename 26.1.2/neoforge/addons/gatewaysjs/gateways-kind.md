---
title: Identify a normal gateway
topic_id: addon.gatewaysjs.gateways-kind
kind: guide
addon_id: gatewaysjs
folders:
  - server_scripts
examples:
  - addon.gatewaysjs.gateways-kind.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Inspect the first registered normal gateway without opening it.

## Syntax

`Gateway.getGatewayType(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `normalIds.get(0)` | Identifies the entry. |

Pass a registered gateway ID to `Gateway.getGatewayType(id)`. The example selects the first normal gateway after checking the list.

## Example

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

This check identified the gateway without opening it.
