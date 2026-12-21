---
title: Use fractions of a bucket
topic_id: core.server.fluid-fractions
kind: guide
folders:
  - server_scripts
examples:
  - core.server.fluid-fractions.example
section: Server scripts
related:
  - core.server.fluid-test
  - core.server.fluid-format-water-test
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
	// Parse a quantity followed by water.
	const read = amount => Fluid.parseString(amount + 'x minecraft:water')
	console.info('RESULT fluidlimits.fractions ' + ['1B/4','1b/3','7/2','0.001B'].map(s => read(s).orThrow.getAmount()).join('/'))
	console.info('RESULT fluidlimits.small ' + ['0','0.0005B','1/2','-1'].map(s => read(s).success).join('/'))
	// Inspect the result of a leading minus sign.
	const negative = read('-1').orThrow
	console.info('RESULT fluidlimits.negative ' + [negative.empty,negative.getAmount()].join('/'))
})
```

## What it does

A quarter bucket gives 250 units. A third gives 333, and seven units divided by two gives three. Positive fractions below one unit and zero fail to parse.

## Issues

> A leading minus sign means empty. Parsing `-1x minecraft:water` succeeds with an empty stack. Check the resulting amount before using it.
