---
title: Dye leather boots
topic_id: core.server.recipe-leather-boots-dyed
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-leather-boots-dyed.example
section: Server scripts
related:
  - core.server.recipe-black-banner-duplicate
  - core.server.recipe-black-bundle
  - core.server.recipe-map-extending
  - core.server.recipe-repair-item
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Recreate the vanilla `minecraft:crafting_dye` recipe under its original ID.

## Syntax

`event.custom(json).merge(fields).group(group).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `json` | `{ type: 'minecraft:crafting_dye' }` | JSON definition to register. |
| `fields` | `{ category: 'misc', dye: '#minecraft:dyes', result: { id: 'minecraft:leather_boots' }, target: 'minecraft:leather_boots' }` | Fields to add or replace while retaining other fields. |
| `group` | `'dyed_armor'` | Recipe book group for related recipes. |
| `id` | `id` | Sets the recipe identifier. |

`event.custom({ type: … })` selects the vanilla serializer. Supply its fields with `.merge(fields)` and set the recipe ID with `.id(id)`.

`target` selects the boots and `dye` allows items from the dye tag. `group` controls recipe book grouping.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Store the identifier for reuse below.
	const id = 'minecraft:leather_boots_dyed'
	// Remove the entries matching this filter.
	event.remove({ id })
	// Add the recipe described by the JSON object below.
	event.custom(
		{
			type: 'minecraft:crafting_dye'
		}
	).merge({
		category: 'misc',
		dye: '#minecraft:dyes',
		result: {
			id: 'minecraft:leather_boots'
		},
		target: 'minecraft:leather_boots'
	}).group('dyed_armor').id(id)
})
```

## What it does

Accepts leather boots and dyes. The result stays in the `dyed_armor` recipe book group.

## Modifiers

Replace the indicated ending in the original example. Try one row at a time. Each variant registered in game.

| Change | Original ending | Replacement |
| --- | --- | --- |
| Equipment category | `.id(id)` | `.merge({ category: 'equipment' }).id(id)` |

Use the field names in the example when changing this recipe.

{% include modifiers.md type="component" %}

Pass `category` through `.merge()`. This recipe has no KubeJS component named `category`, so `.set('category', …)` raises an error.

[Compare modifiers by recipe type](../modifiers/recipe-modifier-guide.md)
