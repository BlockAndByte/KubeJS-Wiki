---
title: Read an advancement parent
topic_id: core.server.server-advancement-parent
kind: guide
folders:
  - server_scripts
examples:
  - core.server.server-advancement-parent.example
section: Server scripts
related:
  - core.server.server-advancement-text
  - core.server.server-advancement-description
  - core.server.server-advancement-title
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the tree result in tree.
	const tree = event.server.advancements.tree()
	// Read node for use below.
	const node = tree['get(net.minecraft.resources.Identifier)']('minecraft:story/mine_stone')
	console.info('server-advancement-parent ' + node.getParent().id)
})
```

## What it does

The parent of Stone Age is `minecraft:story/root`. The explicit `get` signature selects the identifier overload.
