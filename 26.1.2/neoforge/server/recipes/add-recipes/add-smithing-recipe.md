---
title: Add a smithing transform
topic_id: core.server.add-smithing-recipe
kind: guide
folders:
  - server_scripts
examples:
  - core.server.add-smithing-recipe.example
section: Server scripts
related:
  - core.recipes.add-shaped
  - core.recipes.add-shapeless
  - core.server.add-a-smithing-trim
  - core.server.add-smoking-recipe
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Use `event.smithing` with the vanilla netherite hoe upgrade. The script removes the existing entry and registers it again under the same vanilla recipe ID.

## Syntax

`event.smithing(output, template, base, addition).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'minecraft:netherite_hoe'` | The item or stack produced by the recipe. |
| `template` | `'minecraft:netherite_upgrade_smithing_template'` | The smithing template. |
| `base` | `'minecraft:diamond_hoe'` | The item to upgrade. |
| `addition` | `'#minecraft:netherite_tool_materials'` | The material used for the upgrade. |
| `id` | `id` | Sets the recipe identifier. |

`.id(id)` — Sets the recipe ID.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Store the identifier for reuse below.
	const id = 'minecraft:netherite_hoe_smithing'
	// Remove the entries matching this filter.
	event.remove({ id })
	// Add the smithing recipe configured below.
	// Result, template, base, addition.
	event.smithing(
		'minecraft:netherite_hoe',
		'minecraft:netherite_upgrade_smithing_template',
		'minecraft:diamond_hoe',
		'#minecraft:netherite_tool_materials'
	).id(id)
})
```

## Recipe preview

{% include recipes.html ids="netherite_hoe_smithing" %}

## What it does

Upgrades a diamond hoe to a netherite hoe using the vanilla template and upgrade material.

## Modifiers

Replace the indicated ending in the original example. Try one row at a time. Each variant registered in game.

| Change | Original ending | Replacement |
| --- | --- | --- |
| Diamond hoe and netherite ingot | `.id(id)` | `.set('base', 'minecraft:diamond_hoe').set('addition', 'minecraft:netherite_ingot').id(id)` |

[Compare modifiers by recipe type](../modifiers/recipe-modifier-guide.md)

Choose a modifier below for its full script. Chain it after the recipe call, as in `.id(id)`.

{% include modifiers.md type="smithing" %}

Smithing recipes loaded with an empty group even when `.group()` supplied a name.
