---
title: Read the use duration of a honey bottle
topic_id: core.server.entity-consume-honey
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-consume-honey.example
section: Server scripts
related:
  - core.server.entity-consume-bottle
  - core.server.entity-consume-duration
  - core.server.entity-consume-fast
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`stack.getUseDuration(mob)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `mob` | `mob` | Entity using the item. |

`stack.getUseDuration(mob)` reads the use time in ticks for the supplied consumer.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the entity used by this example.
	// X, y, z.
	const mob = event.server.overworld().getBlock(0, 0, 0).createEntity('minecraft:chicken')
	// Create the item stack used below.
	const stack = Item.of('minecraft:honey_bottle')
	console.info('entity-consume-honey ' + stack.getUseDuration(mob))
})
```

## What it does

The use duration for the unspawned chicken is 40 ticks (2 seconds at 20 ticks per second).
