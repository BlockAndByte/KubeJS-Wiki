---
title: "Register two Ponder scenes"
topic_id: addon.ponder-kjs.register-two-ponder-scenes
kind: guide
addon_id: ponder-kjs
section: Addons
folders:
  - client_scripts
examples:
  - addon.ponder-kjs.register-two-ponder-scenes.example1
---

Requires [PonderJS 1.21.1-2.4.0+neoforge](overview.md).

Save this in `kubejs/client_scripts/ponder-kjs_register-two-ponder-scenes.js`. Restart Minecraft.

## Syntax

`event.create(item).tag(tag)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:diamond_hoe'` | Item or stack to use. |
| `tag` | `'kubejs:farm_tools'` | Identifies the tag. |

`tools.scene(id, title, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'soil'` | Identifier used to refer to the scene. |
| `title` | `'Prepare soil'` | Title displayed to the player. |
| `callback` | `scene => { … }` | Defines the steps shown in the scene. |

`tools.scene(id, title, structure, callback, location)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'farm'` | Identifier used to refer to the scene. |
| `title` | `'Farm tools'` | Title displayed to the player. |
| `structure` | `'ponderjs:basic'` | Structure to load for the scene. |
| `callback` | `scene => { … }` | Defines the steps shown in the scene. |
| `location` | `'kubejs:farm_tools'` | Tag under which the scene is listed. |

`create(item)` selects the item. `scene(id, title, callback)` uses the default structure. The longer form accepts a structure ID before the callback and tag IDs after it.

## Example

```javascript
// Group two farm tool scenes.
Ponder.tags(event => {
	// Supply the tag ID, icon, title, description and associated tool.
	event.createTag('farm_tools', 'minecraft:diamond_hoe', 'Farm tools', 'Prepare soil', 'minecraft:iron_hoe')
})

// Attach two scenes to the diamond hoe.
Ponder.registry(event => {
	// Select the tool and the tag for its scenes.
	const tools = event.create('minecraft:diamond_hoe').tag('kubejs:farm_tools')
	// Supply the scene ID, title and scene callback.
	tools.scene('soil', 'Prepare soil', scene => {
		scene.showBasePlate()
	})
	// Supply the ID, title, structure, callback and highlighted tag.
	tools.scene('farm', 'Farm tools', 'ponderjs:basic', scene => {
		scene.showBasePlate()
	}, 'kubejs:farm_tools')
})
```

## What it does

The registry contained two diamond hoe scenes. A separate removal check cleared a temporary stick scene. This verifies registration only.
