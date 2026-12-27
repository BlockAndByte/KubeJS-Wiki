---
title: "Read the projectile from a bow"
topic_id: addon.rangedjs.read-the-projectile-from-a-bow
kind: guide
addon_id: rangedjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.rangedjs.read-the-projectile-from-a-bow.example1
---

Tested with [RangedJS 1.3.2+1.21.1](overview.md).

Save this in `kubejs/server_scripts/rangedjs_read-the-projectile-from-a-bow.js`. Restart Minecraft.

## Syntax

`behavior.release(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `context => { … }` | Handles the player releasing the weapon. |

`release(callback)` receives the weapon context. `context.arrow` provides the projectile for this shot.

## Example

```javascript
// Listen for a projectile fired by the vanilla bow.
ServerEvents.loaded(event => {
	// Select the vanilla weapon.
	const weapon = Item.of('minecraft:bow').item
	weapon.bow(properties => {
		properties.onUse(behavior => {
			behavior.release(context => {
				console.info('Projectile: ' + context.arrow.type)
			})
		})
	})
})
```

## What it does

With Progressive Stages 3.2.0 in the test pack, the bow displayed `This item is locked!`. The draw hook could still report the selected arrow. Without that restriction, releasing the bow fired a vanilla arrow and the impact callback reported `minecraft:stone`.

The callback reported a vanilla arrow. In a separate draw the use callback ran during charging and the projectile callback fired once.
