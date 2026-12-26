---
title: "Read the projectile from a crossbow"
topic_id: addon.rangedjs.read-the-projectile-from-a-crossbow
kind: guide
addon_id: rangedjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.rangedjs.read-the-projectile-from-a-crossbow.example1
---

Requires [RangedJS 1.3.1-neoforge-1.21.1](overview.md).

Save this in `kubejs/server_scripts/rangedjs_read-the-projectile-from-a-crossbow.js`. Restart Minecraft.

## Syntax

`behavior.shoot(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `context => { … }` | Handles firing the projectile. |

`shoot(callback)` receives the weapon context. `context.arrow` provides the projectile for this shot.

## Example

```javascript
// Listen for a projectile fired by the vanilla crossbow.
ServerEvents.loaded(event => {
	// Select the vanilla weapon.
	const weapon = Item.of('minecraft:crossbow').item
	weapon.crossbow(properties => {
		properties.onUse(behavior => {
			behavior.shoot(context => {
				console.info('Projectile: ' + context.arrow.type)
			})
		})
	})
})
```

## What it does

The callback reported a vanilla arrow. In a separate draw the use callback ran during charging and the projectile callback fired once.
