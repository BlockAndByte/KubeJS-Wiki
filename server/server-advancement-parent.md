---
layout: wiki
title: "Read an advancement parent"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the tree result in tree.
	const tree = event.server.getAdvancements().tree()
	// Read node for use below.
	const node = tree['get(net.minecraft.resources.Identifier)']('minecraft:story/mine_stone')
	console.info('server-advancement-parent ' + node.getParent().getId())
})
```

## What it does

The parent of Stone Age is `minecraft:story/root`. The explicit `get` signature selects the identifier overload.
