---
title: "Inspect the arrow when drawing a bow"
topic_id: addon.rangedjs.inspect-the-arrow-when-drawing-a-bow
kind: guide
addon_id: rangedjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.rangedjs.inspect-the-arrow-when-drawing-a-bow.example1
---

Tested with [RangedJS 1.3.2+1.21.1](overview.md).

Save this in `kubejs/server_scripts/rangedjs_inspect-the-arrow-when-drawing-a-bow.js`. Restart Minecraft.

## Syntax

`properties.onUse(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `behavior => { … }` | Handles the player starting to use the item. |

`behavior.pull(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `context => { … }` | Handles drawing the weapon back. |

`onUse(callback)` configures the use behavior. `pull(callback)` receives the bow use context.

## Example

```javascript
// Check the ammunition when the player starts drawing a bow.
ServerEvents.loaded(event => {
	// Get the existing vanilla bow.
	const bow = Item.of('minecraft:bow').item
	bow.bow(properties => {
		properties.onUse(behavior => {
			behavior.pull(context => {
				console.info('Selected arrow: ' + context.arrowStack.id)
			})
		})
	})
})
```

## What it does

With Progressive Stages 3.2.0 in the test pack, the bow displayed `This item is locked!`. The draw hook could still report the selected arrow. Without that restriction, releasing the bow fired a vanilla arrow and the impact callback reported `minecraft:stone`.

The controlled draw selected the arrow in the off hand. The context identified the main-hand bow and the player.
