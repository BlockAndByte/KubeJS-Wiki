---
title: Honey bottle leaves a glass bottle
topic_id: core.server.entity-consume-honey-bottle
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-consume-honey-bottle.example
section: Server scripts
related:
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

`stack.finishUsingItem(level, consumer)` immediately completes one use. The example passes the Overworld and an unspawned chicken. Inspect the returned stack to see what remains.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the entity used by this example.
	// X, y, z.
	const mob = event.server.overworld().getBlock(0, 0, 0).createEntity('minecraft:chicken')
	// Create the item stack used below.
	const stack = Item.of('minecraft:honey_bottle')
	// Finish using the stack in the Overworld with the chicken as the consumer.
	const left = stack.finishUsingItem(event.server.overworld(), mob)
	console.info('entity-consume-honey-bottle ' + (left.empty ? 'empty' : left.id))
})
```

## What it does

Finishes using one item on an unspawned chicken. The returned stack contains `minecraft:glass_bottle`. This direct call skips the normal use delay.
