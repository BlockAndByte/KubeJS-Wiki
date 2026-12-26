---
title: Set a matter cannon ammunition weight
topic_id: addon.appliedjs.appliedjs-matter-cannon
kind: guide
addon_id: appliedjs
folders:
  - server_scripts
examples:
  - addon.appliedjs.appliedjs-matter-cannon.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Assign the standard weight to a matter ball.

## Syntax

`event.recipes.ae2.matter_cannon(item, weight).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'ae2:matter_ball'` | Item or stack to use. |
| `weight` | `32` | Projectile weight supplied to the matter cannon. |
| `id` | `'kubejs:example_matter_cannon'` | Recipe ID used to look up or replace this recipe. |

`event.recipes.ae2.matter_cannon(item, weight)` registers the matter ball as ammunition with a weight of 32.

## Example

```javascript
// Replace the existing AE2 recipe without duplicating it.
ServerEvents.recipes(event => {
	// Remove the original by its exact ID.
	event.remove({ id: 'ae2:matter_cannon/matter_ball' })
	// Assign the standard weight to a matter ball.
	// Ammunition, weight.
	event.recipes.ae2.matter_cannon('ae2:matter_ball', 32).id('kubejs:example_matter_cannon')
})
```

## What it does

The replacement ammunition entry reports a weight of 32. The matter ball keeps its original weight under the new recipe ID.
