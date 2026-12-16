---
layout: wiki
title: "Count item types"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('lists ' + Item.getTypeList().size() + ' ' + Item.getEmpty().isEmpty())
})
```

## What it does

Prints the number of item types and confirms that the empty stack is empty.

## Issues

> `Item.getList()` raised `Item must be non-empty` in this installation. `Item.getTypeList()` returned the list of IDs.
