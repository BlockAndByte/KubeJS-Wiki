---
layout: wiki
title: "Read an advancement description"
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
	console.info('server-advancement-description ' + node.getDescription().getString())
})
```

## What it does

The English description reads `Mine Stone with your new Pickaxe`. The explicit `get` signature selects the identifier overload.
