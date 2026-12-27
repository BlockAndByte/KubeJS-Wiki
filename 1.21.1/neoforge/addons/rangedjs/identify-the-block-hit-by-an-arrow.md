---
title: "Identify the block hit by an arrow"
topic_id: addon.rangedjs.identify-the-block-hit-by-an-arrow
kind: guide
addon_id: rangedjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.rangedjs.identify-the-block-hit-by-an-arrow.example1
---

Tested with [RangedJS 1.3.2+1.21.1](overview.md).

Save this in `kubejs/server_scripts/rangedjs_identify-the-block-hit-by-an-arrow.js`. Restart Minecraft.

## Syntax

`properties.onArrowHit(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `hit => { … }` | Handles an arrow hitting a target. |

`hit.hitBlock(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Handles a projectile hitting a block. |

`onArrowHit(callback)` configures impact behavior. `hitBlock(callback)` receives the block impact.

## Example

```javascript
// Identify the block hit by an arrow.
ServerEvents.loaded(event => {
	// Select the vanilla bow.
	const bow = Item.of('minecraft:bow').item
	bow.bow(properties => {
		properties.onArrowHit(hit => {
			hit.hitBlock(event => {
				console.info('Arrow hit: ' + event.block.id)
			})
		})
	})
})
```

## What it does

With Progressive Stages 3.2.0 in the test pack, the bow displayed `This item is locked!`. The draw hook could still report the selected arrow. Without that restriction, releasing the bow fired a vanilla arrow and the impact callback reported `minecraft:stone`.

The arrow hit a gold block. A second test detected an iron golem and a post-hurt callback. Setting the impact damage to one left the iron golem with 99 health.
