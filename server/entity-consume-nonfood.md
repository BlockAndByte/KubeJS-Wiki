---
layout: wiki
title: "Check for a missing food component"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const food = Item.of('minecraft:stick').get('minecraft:food')
	console.info('entity-consume-nonfood ' + (food == null))
})
```

## What it does

A stick has no `minecraft:food` component. The null check returns `true`.
