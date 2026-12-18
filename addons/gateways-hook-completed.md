---
layout: wiki
title: "Log gateway completion"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Print the gateway name on completion.

```javascript
// Print the gateway name on completion.
GatewaysEvents.completed(event => {
	console.info('Gateway complete ' + event.gatewayName)
})
```

## What it does

Completion followed the end of the only wave. The test used a scripted kill removal for the wave entity.
