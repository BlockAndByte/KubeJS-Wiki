---
title: Log gateway completion
topic_id: addon.gatewaysjs.gateways-hook-completed
kind: guide
addon_id: gatewaysjs
folders:
  - server_scripts
examples:
  - addon.gatewaysjs.gateways-hook-completed.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Print the gateway name on completion.

## Syntax

`GatewaysEvents.completed(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `GatewaysEvents.completed` fires. |

`GatewaysEvents.completed(callback)` Read the gateway name after the final wave.

## Example

```javascript
// Print the gateway name on completion.
GatewaysEvents.completed(event => {
	console.info('Gateway complete ' + event.gatewayName)
})
```

## What it does

Completion followed the end of the only wave. The wave ended when a script removed its entity as a kill.
