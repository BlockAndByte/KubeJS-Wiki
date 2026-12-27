---
title: "Check a JEI drawing decorator"
topic_id: addon.kubejs-additions.check-a-jei-drawing-decorator
kind: guide
addon_id: kubejs-additions
section: Addons
folders:
  - client_scripts
examples:
  - addon.kubejs-additions.check-a-jei-drawing-decorator.example1
---

Requires [KubeJS Additions kubejsadditions-neoforge-6.0.0](overview.md).

Save this in `kubejs/client_scripts/kubejs-additions_check-a-jei-drawing-decorator.js`. Restart Minecraft.

Install JEI on the client before starting Minecraft. Without JEI, the script failed because `JEIAddedEvents` was undefined. The check used JEI 19.76.1.484.

## Syntax

`event.categoryDecorator(draw)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `draw` | `(recipe, category, slots, graphics, x, y) => { … }` | Handles the draw callback. |

`categoryDecorator(draw)` builds a decorator. The callback receives the recipe, category, slots, graphics and two mouse coordinates.

## Example

```javascript
// Construct a JEI decorator and check the draw callback.
JEIAddedEvents.registerAdvanced(event => {
	let drew = false
	// Receive the recipe, category, slots, graphics and mouse coordinates.
	const decorator = event.categoryDecorator((recipe, category, slots, graphics, x, y) => {
		drew = x == 4 && y == 8
	})
	// Pass empty recipe and drawing inputs with test coordinates for this callback.
	decorator.draw(null, null, null, null, 4, 8)
	console.info('Draw callback: ' + drew)
})
```

## What it does

The callback received X four and Y eight. The test dispatches the callback directly without registering it on a live recipe or drawing any pixels.
