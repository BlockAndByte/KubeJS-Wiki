---
title: Check an apple’s stack and effect count
topic_id: core.server.entity-consume-default
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-consume-default.example
section: Server scripts
related:
  - core.server.entity-consume-apple
  - core.server.entity-consume-beetroot-soup
  - core.server.entity-consume-nonfood
  - core.server.entity-consume-boost
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`stack.finishUsingItem(level, consumer)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `level` | `event.server.overworld()` | World where the operation takes place. |
| `consumer` | `mob` | Living entity that finishes consuming the item. |

`mob.activeEffects.size()`

`stack.finishUsingItem(level, consumer)` immediately completes one use. The example passes the Overworld and an unspawned chicken. Read `mob.activeEffects.size()` for the number of active effects.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the entity used by this example.
	// X, y, z.
	const mob = event.server.overworld().getBlock(0, 0, 0).createEntity('minecraft:chicken')
	// Create the item stack used below.
	const stack = Item.of('minecraft:apple')
	console.info(
		'entity-consume-default ' +
			// Finish using the stack in the Overworld with the chicken as the consumer.
			(stack.finishUsingItem(event.server.overworld(), mob).empty +
				' / ' +
				mob.activeEffects.size())
	)
})
```

## What it does

Finishing one apple on an unspawned chicken leaves an empty stack and zero active effects. The log shows `true / 0`.
