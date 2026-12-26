---
title: "Register a triangle"
topic_id: addon.render-js.triangle
kind: guide
addon_id: render-js
section: Addons
folders:
  - client_scripts
examples:
  - addon.render-js.triangle.example1
---

Requires [RenderJS (Forge) 1.0.5](https://modrinth.com/mod/render-js/version/v9j92B70).

`kubejs/client_scripts/render-js_triangle.js`

## Syntax

`RenderObjectManager.register(objects)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `objects` | <details class="argument-value"><summary>View object</summary><code>{&#10;  blue_marker: {&#10;    type: 'triangles',&#10;    r: 32, g: 96, b: 224, a: 255,&#10;    vertices: [0.0, 0.0, 0.0, 0.25, 0.0, 0.0, 0.0, 0.25, 0.0]&#10;  }&#10;}</code></details> | Objects to register together. |

`RenderObjectManager.register(objects)` associates `blue_marker` with a triangle. The color uses red, green, blue and alpha channels. Each group of three coordinates in `vertices` describes one point.

## Example

```javascript
// Register a triangle when the player enters a world.
ClientEvents.loggedIn(event => {
	RenderObjectManager.register({
		blue_marker: {
			type: 'triangles',
			r: 32, g: 96, b: 224, a: 255,
			// Each group of three numbers is one vertex in x, y, z order.
			vertices: [0.0, 0.0, 0.0, 0.25, 0.0, 0.0, 0.0, 0.25, 0.0]
		}
	})
})
```

## What it does

The client registers blue_marker. RenderObjectManager.get found the object before removal and returned no object afterward. This checks registration only.
