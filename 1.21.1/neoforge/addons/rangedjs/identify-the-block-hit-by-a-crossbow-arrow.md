---
title: "Identify the block hit by a crossbow arrow"
topic_id: addon.rangedjs.identify-the-block-hit-by-a-crossbow-arrow
kind: guide
addon_id: rangedjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.rangedjs.identify-the-block-hit-by-a-crossbow-arrow.example1
---

Requires [RangedJS 1.3.1-neoforge-1.21.1](overview.md).

Save this in `kubejs/server_scripts/rangedjs_identify-the-block-hit-by-a-crossbow-arrow.js`. Restart Minecraft.

## Syntax

`properties.onArrowHit(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `hit => { … }` | Handles an arrow hitting a target. |

`hit.hitBlock(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Handles a projectile hitting a block. |

`onArrowHit(callback)` configures impacts. `hitBlock(callback)` receives the struck block.

## Example

```javascript
// Report the block a crossbow arrow strikes.
ServerEvents.loaded(event => {
	// Select the vanilla crossbow.
	const weapon = Item.of('minecraft:crossbow').item
	weapon.crossbow(properties => {
		properties.onArrowHit(hit => {
			hit.hitBlock(event => {
				console.info('Crossbow impact: ' + event.block.id)
			})
		})
	})
})
```

## What it does

The crossbow consumed one arrow and reported the gold block struck by the shot.
