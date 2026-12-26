---
title: Look up a gateway pearl
topic_id: addon.gatewaysjs.gateways-pearl
kind: guide
addon_id: gatewaysjs
folders:
  - server_scripts
examples:
  - addon.gatewaysjs.gateways-pearl.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Check for a normal gateway before creating a pearl stack.

## Syntax

`Gateway.createPearlItem(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `ids.get(0)` | Identifies the entry. |

`Gateway.createPearlItem(id)` builds a pearl for a registered gateway. Check that `Gateway.normalGatewayIds` contains an ID first.

## Example

```javascript
let pearlChecked = false

// Check once when a player is in the world.
PlayerEvents.tick(event => {
	if (pearlChecked) return
	pearlChecked = true

	// Get the registered normal gateways.
	const ids = Gateway.normalGatewayIds
	if (ids.empty) return

	// Create the pearl for the first gateway in the list.
	const pearl = Gateway.createPearlItem(ids.get(0))
	console.info('Gateway pearl available ' + !pearl.empty)
})
```

## What it does

The server logged true with normal gateways installed. The script leaves the player inventory unchanged. If no normal gateway is registered, the script returns before logging.
