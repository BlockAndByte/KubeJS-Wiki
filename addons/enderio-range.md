---
layout: wiki
title: "Set an Ender IO range extender"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Assign a range value to a vanilla block.

```javascript
// Edit range extenders when server data loads.
EnderIOEvents.rangeExtenders(event => {
	// Set the value for a copper block.
	event.add('minecraft:copper_block', 19)
	console.info('Updated copper range')
})
```

## What it does

The range extender data map stored 19 for a copper block. This check reads the value directly. It does not measure a machine’s reach.
