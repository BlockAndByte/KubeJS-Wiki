---
layout: wiki
title: "Read advancement display text"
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
	console.info('server-advancement-text ' + node.getDisplayText().getString())
})
```

## What it does

The display text reads `[Stone Age]` in English. The explicit `get` signature selects the identifier overload.
