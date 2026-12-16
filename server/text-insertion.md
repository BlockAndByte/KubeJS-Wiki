---
layout: wiki
title: "Set shift-click insertion text"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info(
		'text-insertion ' + Text.of('Item').insertion('minecraft:diamond').getStyle().getInsertion()
	)
})
```

## What it does

Stores `minecraft:diamond` as the insertion text on the label `Item`.
