---
title: Read advancement display text
topic_id: core.server.server-advancement-text
kind: guide
folders:
  - server_scripts
examples:
  - core.server.server-advancement-text.example
section: Server scripts
related:
  - core.server.server-advancement-icon
  - core.server.player-advancement-cycle
  - core.server.server-advancement-description
  - core.server.server-advancement-parent
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`node.displayText.string` reads the formatted label as text. The lookup assumes that Stone Age is present in the server advancement tree.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Read the server advancement tree.
	const tree = event.server.advancements.tree()
	// Look up Stone Age by its resource identifier.
	const node = tree['get(net.minecraft.resources.Identifier)']('minecraft:story/mine_stone')
	console.info('server-advancement-text ' + node.displayText.string)
})
```

## What it does

The display text reads `[Stone Age]` in English. The explicit `get` signature selects the identifier overload.
