---
title: Read a fluid amount from text
topic_id: core.server.fluid-parse-units
kind: guide
folders:
  - server_scripts
examples:
  - core.server.fluid-parse-units.example
section: Server scripts
related:
  - core.server.fluid-format-sized
  - core.server.fluid-format-string
  - core.server.fluid-holder
  - core.server.fluid-format-read
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click tuff with your main hand and check the server log.

## Syntax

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
	// Read the stack described by a string.
	const parse = s => Fluid.parseString(s).orThrow
	console.info('RESULT fluidread.units ' + ['250x ','0.25Bx ','0.25bx '].map(prefix => parse(prefix+'minecraft:water').getAmount()).join('/'))
	console.info('RESULT fluidread.empty ' + ['-','empty','minecraft:empty'].map(s => parse(s).empty).join('/'))
	console.info('RESULT fluidread.separator ' + Fluid.parseString('0.25B minecraft:water').success)
})
```

## What it does

The forms `250x`, `0.25Bx` and `0.25bx` each give 250 units of water. A dash, `empty` and `minecraft:empty` produce empty stacks. A bucket amount still needs the final `x`.
