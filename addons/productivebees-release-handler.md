---
layout: wiki
title: "Recognize honey delivery"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Log the bee ID when a hive reports a honey delivery.

```javascript
// Log the bee ID when a hive reports a honey delivery.
ProductiveBeesEvents.beeRelease(event => {
	if (!event.honeyDelivered) return
	console.info('Honey from ' + event.beeId)
})
```

## What it does

A manually posted honey delivery logged the full diamond bee ID. An ordinary release did not count as a honey delivery.
