---
title: Count effects after a golden apple
topic_id: core.server.entity-consume-boost
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-consume-boost.example
section: Server scripts
related:
  - core.server.entity-consume-default
  - core.server.entity-consume-nonfood
  - core.server.entity-consume-dried-kelp
  - core.server.entity-consume-golden-apple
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
	const stack = Item.of('minecraft:golden_apple')
	// Finish using the stack in the Overworld with the chicken as the consumer.
	const left = stack.finishUsingItem(event.server.overworld(), mob)
	console.info('entity-consume-boost ' + mob.activeEffects.size())
})
```

## What it does

Directly finishes using a golden apple on an unspawned chicken. It has two active effects immediately afterward.
