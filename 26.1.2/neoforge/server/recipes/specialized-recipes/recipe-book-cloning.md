---
title: Clone a written book
topic_id: core.server.recipe-book-cloning
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-book-cloning.example
section: Server scripts
related:
  - core.server.recipe-firework-star-fade
  - core.server.recipe-decorated-pot
  - core.server.recipe-firework-star
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Recreate the vanilla `minecraft:crafting_special_bookcloning` recipe under its original ID.

## Syntax

`event.custom(json).merge(fields).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `json` | `{ type: 'minecraft:crafting_special_bookcloning' }` | JSON definition to register. |
| `fields` | `{ material: '#minecraft:book_cloning_target', result: { id: 'minecraft:written_book' }, source: 'minecraft:written_book' }` | Fields to add or replace while retaining other fields. |
| `id` | `id` | Sets the recipe identifier. |

`event.custom({ type: … })` selects the vanilla serializer. Supply its fields with `.merge(fields)` and set the recipe ID with `.id(id)`.

`source` selects the written book and `material` selects the copy target.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Store the identifier for reuse below.
	const id = 'minecraft:book_cloning'
	// Remove the entries matching this filter.
	event.remove({ id })
	// Add the recipe described by the JSON object below.
	event.custom(
		{
			type: 'minecraft:crafting_special_bookcloning'
		}
	).merge({
		material: '#minecraft:book_cloning_target',
		result: {
			id: 'minecraft:written_book'
		},
		source: 'minecraft:written_book'
	}).id(id)
})
```

## What it does

Uses a written book as the source and accepts a copy target from the `minecraft:book_cloning_target` tag.

## Modifiers

Use the field names in the example when changing this recipe.

{% include modifiers.md type="special" %}

Minecraft keeps this recipe in `misc` with an empty group. Calling `.category()` or `.group()` did not change those values.

[Compare modifiers by recipe type](../modifiers/recipe-modifier-guide.md)
