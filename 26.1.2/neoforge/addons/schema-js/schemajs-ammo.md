---
title: Register Matter Cannon ammunition
topic_id: addon.schema-js.schemajs-ammo
kind: guide
addon_id: schema-js
folders:
  - server_scripts
examples:
  - addon.schema-js.schemajs-ammo.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Rebuild the AE2 matter ball recipe using its original ID and weight.

## Syntax

`event.recipes.ae2.matter_cannon(item, weight).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'ae2:matter_ball'` | Item or stack to use. |
| `weight` | `32` | Projectile weight supplied to the matter cannon. |
| `id` | `id` | Recipe ID used to look up or replace this recipe. |

`event.recipes.ae2.matter_cannon(item, weight)` takes the ammunition ID and weight. Set the original recipe ID on the replacement.

## Example

```javascript
// Recreate the existing ammunition recipe.
ServerEvents.recipes(event => {
	// Keep the original recipe ID.
	const id = 'ae2:matter_cannon/matter_ball'

	// Remove the original entry before adding its replacement.
	event.remove({ id: id })

	// Register the matter ball with its original weight.
	// Ammunition, weight.
	event.recipes.ae2.matter_cannon('ae2:matter_ball', 32).id(id)
})
```

## What it does

The registered recipe accepts a matter ball and has a weight of 32. This example preserves the original balance.
