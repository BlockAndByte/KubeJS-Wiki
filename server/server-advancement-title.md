---
layout: wiki
title: "Read an advancement title"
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
	console.info('server-advancement-title ' + node.getTitle().getString())
})
```

## What it does

The English title reads `Stone Age`. The explicit `get` signature selects the identifier overload.
