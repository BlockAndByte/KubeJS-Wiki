---
title: Add a smithing trim
topic_id: core.server.add-a-smithing-trim
kind: guide
folders:
  - server_scripts
examples:
  - core.server.add-a-smithing-trim.example
section: Server scripts
related:
  - core.recipes.add-shapeless
  - core.server.add-smithing-recipe
  - core.server.add-smoking-recipe
  - core.server.add-stonecutting-recipe
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Use `event.custom()` with the vanilla smithing trim serializer to register a pattern, template, base, and addition.

## Syntax

`event.custom(recipe).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `recipe` | <details class="argument-value"><summary>View object</summary><code>{&#10;  type: 'minecraft:smithing_trim',&#10;  addition: '#minecraft:trim_materials',&#10;  base: '#minecraft:trimmable_armor',&#10;  pattern: 'minecraft:sentry',&#10;  template: 'minecraft:sentry_armor_trim_smithing_template'&#10;}</code></details> | Recipe definition to register, including its serializer type. |
| `id` | `id` | Sets the recipe identifier. |

`event.custom(recipe).merge(fields).set(name, value).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `recipe` | <details class="argument-value"><summary>View object</summary><code>{&#10;  type: 'minecraft:smithing_trim',&#10;  pattern: 'minecraft:sentry',&#10;  template: 'minecraft:sentry_armor_trim_smithing_template',&#10;  base: 'minecraft:iron_chestplate',&#10;  addition: 'minecraft:iron_ingot'&#10;}</code></details> | Recipe definition to register, including its serializer type. |
| `fields` | `{ addition: '#minecraft:trim_materials' }` | Fields to add or replace while retaining other fields. |
| `name` | `'base'` | Name used to identify the entry. |
| `value` | `'#minecraft:trimmable_armor'` | Replacement value to store. |
| `id` | `id` | Sets the recipe identifier. |

`recipe` — The recipe definition, including its type.

`.id(id)` — Sets the recipe ID.

In the second example, apply `.merge(fields)` before `.set(name, value)` so the base change survives.

## Examples

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Store the identifier for reuse below.
	const id = 'minecraft:sentry_armor_trim_smithing_template_smithing_trim'
	// Remove the entries matching this filter.
	event.remove({ id })
	// Add the recipe described by the JSON object below.
	event.custom(
		{
			type: 'minecraft:smithing_trim',
			addition: '#minecraft:trim_materials',
			base: '#minecraft:trimmable_armor',
			pattern: 'minecraft:sentry',
			template: 'minecraft:sentry_armor_trim_smithing_template'
		}
	).id(id)
})
```

## What it does

Recreates the vanilla Sentry trim recipe under its original ID. A Sentry template, diamond chestplate, and gold ingot produce a trimmed diamond chestplate.

## Modifiers

Replace the indicated ending in the original example. Try one row at a time. Each variant registered in game.

| Change | Original ending | Replacement |
| --- | --- | --- |
| Gold ingot in the second example | `.id(id)` | `.set('addition', 'minecraft:gold_ingot').id(id)` |
| Iron chestplate and iron ingot in the first example | `.id(id)` | `.set('base', 'minecraft:iron_chestplate').set('addition', 'minecraft:iron_ingot').id(id)` |

[Compare modifiers by recipe type](../modifiers/recipe-modifier-guide.md)

This example sets the pattern, template, base and addition in the trim JSON. The trim keeps the base item.

{% include modifiers.md type="trim" %}

## Change more than one trim field
{: #merge-first}

Use this alternative on its own. It starts with an iron chestplate and iron ingot, then restores the vanilla armor and material tags.

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Store the identifier for reuse below.
	const id = 'minecraft:sentry_armor_trim_smithing_template_smithing_trim'
	// Remove the entries matching this filter.
	event.remove({ id })
	// Add the recipe described by the JSON object below.
	event.custom(
		{
			type: 'minecraft:smithing_trim',
			pattern: 'minecraft:sentry',
			template: 'minecraft:sentry_armor_trim_smithing_template',
			base: 'minecraft:iron_chestplate',
			addition: 'minecraft:iron_ingot'
		}
	).merge({
		addition: '#minecraft:trim_materials'
	// Field name, new value.
	}).set('base', '#minecraft:trimmable_armor').id(id)
})
```

## Issues

> When `.set()` ran first, the later `.merge()` restored the original iron chestplate requirement. A diamond chestplate no longer matched. Merge first, then set the base, or use `.set()` for both fields.

Smithing recipes loaded with an empty group even when `.group()` supplied a name.
