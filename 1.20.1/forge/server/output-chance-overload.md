---
title: "Set an output chance"
topic_id: core.server.output-chance-overload
kind: guide
folders:
  - server_scripts
examples:
  - core.server.output-chance-overload.example1
---

Save this in `kubejs/server_scripts/output-chance-overload.js` and start the server or reopen the world.

## Syntax

`Item.of(stack)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `'minecraft:diamond_hoe'` | Item stack to use. |

`OutputItem.of(stack)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `hoe` | Item stack to use. |

`OutputItem.of(stack, chance)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `hoe` | Item stack to use. |
| `chance` | `0.5` | Chance of producing this result, expressed as a fraction. |

`OutputItem.of(stack)` wraps a stack. `OutputItem.of(stack, chance)` also stores a probability. A recipe must support chance outputs to use it.

## Example

```javascript
// Set an output chance.
ServerEvents.loaded(event => {
	// Choose the output stack.
	const hoe = Item.of('minecraft:diamond_hoe')
	// Keep the default output.
	const basic = OutputItem.of(hoe)
	// Pass the output stack and a 50% chance.
	const bonus = OutputItem.of(hoe, 0.5)
	console.info('Output: ' + basic.item.id)
	console.info('Chance: ' + bonus.chance)
})
```

## What it does

The first output kept the diamond hoe. The second stored a chance of `0.5`.
