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

## Syntax

`node.getParent()` requires a non-root node for the following ID lookup. The lookup assumes that Stone Age is present in the server advancement tree.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Read the server advancement tree.
	const tree = event.server.advancements.tree()
	// Look up Stone Age by its resource identifier.
	const node = tree['get(net.minecraft.resources.Identifier)']('minecraft:story/mine_stone')
	console.info('server-advancement-parent ' + node.getParent().id)
})
```

## What it does

The parent of Stone Age is `minecraft:story/root`. The explicit `get` signature selects the identifier overload.
