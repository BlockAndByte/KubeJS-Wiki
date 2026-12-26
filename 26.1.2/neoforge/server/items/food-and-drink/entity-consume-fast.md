---
title: Read the use duration of dried kelp
topic_id: core.server.entity-consume-fast
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-consume-fast.example
section: Server scripts
related:
  - core.server.entity-consume-honey
  - core.server.entity-consume-duration
  - core.server.entity-consume-suspicious-stew
  - core.server.entity-consume-stack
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
	const stack = Item.of('minecraft:dried_kelp')
	console.info('entity-consume-fast ' + stack.getUseDuration(mob))
})
```

## What it does

The use duration for the unspawned chicken is 16 ticks (0.8 seconds at 20 ticks per second).
