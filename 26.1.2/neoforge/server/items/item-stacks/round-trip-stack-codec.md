---
title: Rebuild a diamond hoe with a stack codec
topic_id: core.server.round-trip-stack-codec
kind: guide
folders:
  - server_scripts
examples:
  - core.server.round-trip-stack-codec.example
section: Server scripts
related:
  - core.server.stack-first
  - core.server.stack-identity
  - core.server.stack-ability
  - core.server.stack-loot-seed
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click tuff with your main hand and check the server log.

## Syntax

`codec.encodeStart(ops, stack)` writes the stack. `codec.parse(ops, data)` reads it back using the same registry context.

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:tuff'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`event.hand.name()`

## Example

```javascript
// Run the example when a player right-clicks tuff.
// Match minecraft:tuff, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:tuff', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Use the current registry context.
	const aware = Java.loadClass('dev.latvian.mods.kubejs.util.RegistryAccessContainer').of()
	// Create a diamond hoe.
	const hoe = Item.of('minecraft:diamond_hoe')
	// Get the stack codec.
	const codec = hoe.codec
	// Encode the stack as a Java value.
	// Operations, value.
	const data = codec.encodeStart(aware.java(),hoe).orThrow
	// Operations, value.
	console.info('RESULT opsbridge.stack ' + codec.parse(aware.java(),data).orThrow.id)
})
```

## What it does

Decoding the saved value returns a stack with the diamond hoe ID. The example uses an unmodified item and leaves the inventory alone.
