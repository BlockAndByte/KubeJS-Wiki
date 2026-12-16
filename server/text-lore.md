---
layout: wiki
title: "Create item lore"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('text-lore ' + Text.lore(['Line one', 'Line two']).lines().size())
})
```

## What it does

Creates a lore object with two lines. This example leaves item stacks unchanged.
