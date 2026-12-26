---
title: Repair items by crafting
topic_id: core.server.recipe-repair-item
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-repair-item.example
section: Server scripts
related:
  - core.server.recipe-leather-boots-dyed
  - core.server.recipe-map-extending
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Recreate the vanilla `minecraft:crafting_special_repairitem` recipe under its original ID. Minecraft supplies the repair rules. The vanilla recipe contains only the type. It has no ingredient list or result stack to edit.

## Syntax

`event.custom(json).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `json` | `{ type: 'minecraft:crafting_special_repairitem' }` | JSON definition to register. |
| `id` | `id` | Sets the recipe identifier. |

`event.custom({ type: … }).id(id)` registers the built-in repair serializer. The definition needs no explicit ingredient list or fixed result.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Store the identifier for reuse below.
	const id = 'minecraft:repair_item'
	// Remove the entries matching this filter.
	event.remove({ id })
	// Add the recipe described by the JSON object below.
	event.custom(
		{
			type: 'minecraft:crafting_special_repairitem'
		}
	).id(id)
})
```

## What it does

Registers the built-in item repair rule under `minecraft:repair_item`. Minecraft determines the result from the input items.

## Modifiers

Only the recipe ID is configurable here.

{% include modifiers.md type="repair" %}

Minecraft keeps this recipe in `misc` with an empty group. Calling `.category()` or `.group()` did not change those values.

[Compare modifiers by recipe type](../modifiers/recipe-modifier-guide.md)
