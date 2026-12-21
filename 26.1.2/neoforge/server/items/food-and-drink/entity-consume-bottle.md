---
title: Read the honey bottle use animation
topic_id: core.server.entity-consume-bottle
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-consume-bottle.example
section: Server scripts
related:
  - core.server.entity-consume-ordinary
  - core.server.entity-consume-empty
  - core.server.entity-consume-honey
  - core.server.entity-consume-duration
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

Read `stack.useAnimation` for the animation type without playing the animation.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the entity used by this example.
	// X, y, z.
	const mob = event.server.overworld().getBlock(0, 0, 0).createEntity('minecraft:chicken')
	// Create the item stack used below.
	const stack = Item.of('minecraft:honey_bottle')
	console.info('entity-consume-bottle ' + stack.useAnimation.toString())
})
```

## What it does

The stack reports the `DRINK` animation type. This reads the value on the server.
