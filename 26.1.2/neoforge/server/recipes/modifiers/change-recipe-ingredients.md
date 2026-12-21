---
title: Change recipe ingredients and results
topic_id: core.server.change-recipe-ingredients
kind: guide
folders:
  - server_scripts
examples:
  - core.server.change-recipe-ingredients.example
section: Server scripts
related:
  - core.server.consume-a-crafting-ingredient
  - core.server.customize-a-crafting-remainder
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

These setters change the recipe being built. Each example starts with a recipe and changes it before registration. Only the final version is added. Run each example independently.

## Syntax

The tables show the **starting arguments**. The previews show the **final recipe** after the chained calls.

| Recipe | Change the input | Change the output |
| --- | --- | --- |
| Shaped | `.pattern(rows)` and `.key(mapping)` | `.result(stack)` |
| Shapeless | `.ingredients(['#minecraft:birch_logs'])` | `.result(stack)` |
| Cooking | `.ingredient('minecraft:potato')` | `.result(stack)` |
| Stonecutting | `.ingredient('minecraft:stone')` | `.result(stack)` |
| Smithing transform | `.template(item)`, `.base(item)` and `.addition(item)` | `.result(stack)` |
| Smithing trim | `.template(item)`, `.base(item)` and `.addition(item)` | The trimmed armor |

### Starting arguments

`event.shaped(output, pattern, key)`

| Argument | Starting value | Purpose |
| --- | --- | --- |
| `output` | `'minecraft:diamond_pickaxe'` | Initial output before applying `.result(...)`. |
| `pattern` | `[ 'DDD', ' S ', ' S ' ]` | Rows from top to bottom. Each space leaves a slot empty. |
| `key` | `{ D: '#minecraft:diamond_tool_materials', S: 'minecraft:stick' }` | Maps each letter in the pattern to an ingredient. |

`event.shapeless(output, ingredients)`

| Argument | Starting value | Purpose |
| --- | --- | --- |
| `output` | `'4x minecraft:oak_planks'` | Initial output before applying `.result(...)`. |
| `ingredients` | `[ '#minecraft:oak_logs' ]` | The ingredients to consume. Their order in the grid does not matter. |

`event.smelting(output, input)`

| Argument | Starting value | Purpose |
| --- | --- | --- |
| `output` | `'minecraft:glass'` | Initial output before applying `.result(...)`. |
| `input` | `'minecraft:sand'` | The ingredient to process. |

`event.stonecutting(output, input)`

| Argument | Starting value | Purpose |
| --- | --- | --- |
| `output` | `'minecraft:cobblestone_stairs'` | Initial output before applying `.result(...)`. |
| `input` | `'minecraft:cobblestone'` | The ingredient to process. |

`event.smithing(output, template, base, addition)`

| Argument | Starting value | Purpose |
| --- | --- | --- |
| `output` | `'minecraft:netherite_pickaxe'` | Initial output before applying `.result(...)`. |
| `template` | `'minecraft:netherite_upgrade_smithing_template'` | The smithing template. |
| `base` | `'minecraft:diamond_pickaxe'` | The item to upgrade. |
| `addition` | `'#minecraft:netherite_tool_materials'` | The material used for the upgrade. |

`event.custom(recipe)`

`recipe` — The recipe definition, including its type.

## Shaped crafting
{: #shaped}

Replace the rows and symbol map together. The final recipe crafts a chestplate. The original pickaxe recipe stays in place.

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Store the identifier for reuse below.
	const id = 'minecraft:diamond_chestplate'
	// Remove the entries matching this filter.
	event.remove({ id })
	// Add a shaped recipe using the output, pattern and ingredient mapping below.
	// Result, crafting grid rows, ingredient for each letter.
	event.shaped(
		'minecraft:diamond_pickaxe',
		[
			'DDD', // Diamond tool materials | Diamond tool materials | Diamond tool materials
			' S ', // Empty | Stick | Empty
			' S ' // Empty | Stick | Empty
		],
		{
			D: '#minecraft:diamond_tool_materials',
			S: 'minecraft:stick'
		}
	).pattern(['D D', 'DDD', 'DDD']).key({
		D: 'minecraft:diamond'
	}).result('minecraft:diamond_chestplate').equipmentCategory().id(id)
})
```

### Recipe preview

{% include recipes.html ids="diamond_chestplate" %}

## Shapeless crafting
{: #shapeless}

Replace the entire ingredient list and include the count in the result.

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Store the identifier for reuse below.
	const id = 'minecraft:birch_planks'
	// Remove the entries matching this filter.
	event.remove({ id })
	// Add a shapeless recipe using the output and ingredients below.
	// Result, ingredients in any order.
	event.shapeless(
		'4x minecraft:oak_planks',
		[
			'#minecraft:oak_logs'
		]
	).ingredients([
		'#minecraft:birch_logs'
	]).result('4x minecraft:birch_planks').buildingCategory().group('planks').id(id)
})
```

### Recipe preview

{% include recipes.html ids="birch_planks" %}

## Cooking
{: #cooking}

Set one ingredient and one output. This furnace recipe takes a potato and produces a baked potato.

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Store the identifier for reuse below.
	const id = 'minecraft:baked_potato'
	// Remove the entries matching this filter.
	event.remove({ id })
	// Add the furnace smelting recipe configured below.
	// Output, input.
	event.smelting(
		'minecraft:glass',
		'minecraft:sand'
	).ingredient('minecraft:potato').result('minecraft:baked_potato').category('food').experience(0.35).time(200).id(id)
})
```

### Recipe preview

{% include recipes.html ids="potato_furnace" %}

## Stonecutting
{: #cutting}

Replace the input and output before registration. The finished recipe cuts stone into stone bricks.

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Store the identifier for reuse below.
	const id = 'minecraft:stone_bricks_from_stone_stonecutting'
	// Remove the entries matching this filter.
	event.remove({ id })
	// Add the stonecutter recipe configured below.
	// Output, input.
	event.stonecutting(
		'minecraft:cobblestone_stairs',
		'minecraft:cobblestone'
	).ingredient('minecraft:stone').result('minecraft:stone_bricks').id(id)
})
```

### Recipe preview

{% include recipes.html ids="stone_bricks_from_stone_stonecutting" %}

## Smithing transforms
{: #smithing}

The template selects the upgrade, the base is the diamond hoe and the addition supplies the upgrade material.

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
		'minecraft:netherite_pickaxe',
		'minecraft:netherite_upgrade_smithing_template',
		'minecraft:diamond_pickaxe',
		'#minecraft:netherite_tool_materials'
	).template('minecraft:netherite_upgrade_smithing_template').base('minecraft:diamond_hoe').addition('#minecraft:netherite_tool_materials').result('minecraft:netherite_hoe').id(id)
})
```

### Recipe preview

{% include recipes.html ids="netherite_hoe_smithing" %}

## Smithing trims
{: #trim}

Keep the pattern in the recipe JSON. Set the template, armor and material on the recipe. The result is the original armor with the trim applied.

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
			base: 'minecraft:diamond_chestplate',
			addition: 'minecraft:gold_ingot'
		}
	).template('minecraft:sentry_armor_trim_smithing_template').base('#minecraft:trimmable_armor').addition('#minecraft:trim_materials').id(id)
})
```

## What it does

Only the final inputs and output are registered under each replacement ID. For example, the shaped recipe produces a diamond chestplate even though the initial builder call names a pickaxe. The trim keeps the armor and adds the sentry pattern.

[Compare modifiers by recipe type](recipe-modifier-guide.md)
