---
layout: wiki
title: "Log a gateway opening"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Print the gateway display name when it opens.

```javascript
// Print the gateway display name when it opens.
GatewaysEvents.opened(event => {
	console.info('Gateway opened ' + event.gatewayName)
})
```

## What it does

A named gateway logged its display name before the first wave entity spawned.
