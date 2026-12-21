---
title: Read an advancement description
topic_id: core.server.server-advancement-description
kind: guide
folders:
  - server_scripts
examples:
  - core.server.server-advancement-description.example
section: Server scripts
related:
  - core.server.player-advancement-cycle
  - core.server.server-advancement-text
  - core.server.server-advancement-parent
  - core.server.server-advancement-title
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`node.description.string` reads the description as plain text. The lookup assumes that Stone Age is present in the server advancement tree.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Read the server advancement tree.
	const tree = event.server.advancements.tree()
	// Look up Stone Age by its resource identifier.
	const node = tree['get(net.minecraft.resources.Identifier)']('minecraft:story/mine_stone')
	console.info('server-advancement-description ' + node.description.string)
})
```

## What it does

The English description reads `Mine Stone with your new Pickaxe`. The explicit `get` signature selects the identifier overload.
