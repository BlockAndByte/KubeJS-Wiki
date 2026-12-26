---
title: Identify a gateway timeout
topic_id: addon.gatewaysjs.gateways-hook-failed
kind: guide
addon_id: gatewaysjs
folders:
  - server_scripts
examples:
  - addon.gatewaysjs.gateways-hook-failed.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Log the gateway ID only when a wave runs out of time.

## Syntax

`GatewaysEvents.failed(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `GatewaysEvents.failed` fires. |

`GatewaysEvents.failed(callback)` Compare `event.failureReason` with `TIMER_ELAPSED` before logging the gateway ID.

## Example

```javascript
// Check the failure code before reporting a timeout.
GatewaysEvents.failed(event => {
	if (event.failureReason !== 'TIMER_ELAPSED') return
	console.info('Wave timeout ' + event.gatewayId)
})
```

## What it does

The failure event reported `TIMER_ELAPSED` when the wave timer expired with its pig still alive. The script prints the ID of whichever gateway timed out.
