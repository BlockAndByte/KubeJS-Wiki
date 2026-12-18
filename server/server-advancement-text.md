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
	const tree = event.server.advancements.tree()
	// Read node for use below.
	const node = tree['get(net.minecraft.resources.Identifier)']('minecraft:story/mine_stone')
	console.info('server-advancement-text ' + node.displayText.string)
})
```

## What it does

The display text reads `[Stone Age]` in English. The explicit `get` signature selects the identifier overload.
