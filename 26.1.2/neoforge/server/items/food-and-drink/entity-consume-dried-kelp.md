---
title: Dried kelp leaves nothing behind
topic_id: core.server.entity-consume-dried-kelp
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-consume-dried-kelp.example
section: Server scripts
related:
  - core.server.entity-consume-nonfood
  - core.server.entity-consume-boost
  - core.server.entity-consume-golden-apple
  - core.server.entity-consume-honey-bottle
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the entity used by this example.
	// X, y, z.
	const mob = event.server.overworld().getBlock(0, 0, 0).createEntity('minecraft:chicken')
	// Create the item stack used below.
	const stack = Item.of('minecraft:dried_kelp')
	// Level, consumer.
	const left = stack.finishUsingItem(event.server.overworld(), mob)
	console.info('entity-consume-dried-kelp ' + (left.empty ? 'empty' : left.id))
})
```

## What it does

Finishes using one item on an unspawned chicken. The returned stack is empty. This direct call skips the normal use delay.
