---
title: Log a gateway opening
topic_id: addon.gatewaysjs.gateways-hook-opened
kind: guide
addon_id: gatewaysjs
folders:
  - server_scripts
examples:
  - addon.gatewaysjs.gateways-hook-opened.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Print the gateway display name when it opens.

## Syntax

`GatewaysEvents.opened(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `GatewaysEvents.opened` fires. |

`GatewaysEvents.opened(callback)` Read `event.gatewayName` when the gateway opens.

## Example

```javascript
// Print the gateway display name when it opens.
GatewaysEvents.opened(event => {
	console.info('Gateway opened ' + event.gatewayName)
})
```

## What it does

A named gateway logged its display name before the first wave entity spawned.
