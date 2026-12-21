---
title: Read the apple use animation
topic_id: core.server.entity-consume-ordinary
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-consume-ordinary.example
section: Server scripts
related:
  - core.server.entity-consume-goldfull
  - core.server.entity-consume-plainfull
  - core.server.entity-consume-empty
  - core.server.entity-consume-bottle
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
	const stack = Item.of('minecraft:apple')
	console.info('entity-consume-ordinary ' + stack.useAnimation.toString())
})
```

## What it does

The stack reports the `EAT` animation type. This reads the value on the server.
