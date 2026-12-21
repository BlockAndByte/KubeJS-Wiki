---
title: Read one fluid from a longer string
topic_id: core.server.fluid-read-token
kind: guide
folders:
  - server_scripts
examples:
  - core.server.fluid-read-token.example
section: Server scripts
related:
  - core.server.fluid-format-read
  - core.server.fluid-format-decode
  - core.server.fluid-threshold
  - core.server.fluid-codec
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click tuff with your main hand and check the server log.

## Syntax

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:tuff'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`Fluid.read(reader)` Consume only the fluid portion.

## Example

```javascript
// Run the example when a player right-clicks tuff.
// Match minecraft:tuff, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:tuff', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Load the command text reader.
	const Reader = Java.loadClass('com.mojang.brigadier.StringReader')
	// Put a second word after the fluid.
	const reader = new Reader('125x minecraft:lava next')
	// Consume only the fluid portion.
	const stack = Fluid.read(reader).orThrow
	console.info('RESULT fluidread.read ' + [stack.id,stack.getAmount(),reader.remaining.trim()].join('/'))
})
```

## What it does

The reader returns 125 units of lava. The next word remains available as `next`. This lets a command read more arguments after the fluid.
