---
title: "Attach a Ponder scene to a hoe"
topic_id: addon.ponder-kjs.hoe-scene
kind: guide
addon_id: ponder-kjs
section: Addons
folders:
  - client_scripts
examples:
  - addon.ponder-kjs.hoe-scene.example1
---

Requires [PonderJS 1.21.1-2.4.0+neoforge](overview.md).

Save this in `kubejs/client_scripts/ponder-kjs_hoe-scene.js`. Restart Minecraft.

## Syntax

`event.create(ingredient).scene(id, title, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `ingredient` | `'minecraft:diamond_hoe'` | Ingredient to match. |
| `id` | `'tilling'` | Identifier used to refer to the scene. |
| `title` | `'Tilling soil'` | Title displayed to the player. |
| `callback` | `(scene, util) => { … }` | Defines the steps shown in the scene. |

`create(ingredient)` selects the item. `scene(id, title, callback)` supplies the storyboard. The callback shows the base plate and waits 20 ticks.

## Example

```javascript
// Attach a scene to the diamond hoe.
Ponder.registry(event => {
	// Supply a scene ID, its title and the animation callback.
	event.create('minecraft:diamond_hoe').scene('tilling', 'Tilling soil', (scene, util) => {
		scene.showBasePlate()
		scene.idle(20)
	})
})
```

## What it does

The scene index contained a scene for the diamond hoe. The stone hoe had none. This check covered registration only.
