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

`event.shaped(output, pattern, key).pattern(rows).key(mapping).result(stack).equipmentCategory().id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'minecraft:diamond_pickaxe'` | Initial output before applying `.result(...)`. |
| `pattern` | `['DDD', ' S ', ' S ']` | Rows from top to bottom. Each space leaves a slot empty. |
| `key` | `{ D: '#minecraft:diamond_tool_materials', S: 'minecraft:stick' }` | Maps each letter in the pattern to an ingredient. |
| `rows` | `['D D', 'DDD', 'DDD']` | New rows of the crafting grid, from top to bottom. |
| `mapping` | `{ D: 'minecraft:diamond' }` | Maps each symbol in the crafting pattern to an ingredient. |
| `stack` | `'minecraft:diamond_chestplate'` | Item stack to use. |
| `id` | `id` | Sets the recipe identifier. |

`event.shapeless(output, ingredients).ingredients(text).result(stack).buildingCategory().group(group).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'4x minecraft:oak_planks'` | Initial output before applying `.result(...)`. |
| `ingredients` | `[ '#minecraft:oak_logs' ]` | The ingredients to consume. Their order in the grid does not matter. |
| `text` | `[ '#minecraft:birch_logs' ]` | Replaces the original shapeless inputs with this ingredient list. |
| `stack` | `'4x minecraft:birch_planks'` | Item stack to use. |
| `group` | `'planks'` | Recipe book group for related recipes. |
| `id` | `id` | Sets the recipe identifier. |

`event.smelting(output, input).ingredient(ingredient).result(stack).category(category).experience(points).time(time).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'minecraft:glass'` | Initial output before applying `.result(...)`. |
| `input` | `'minecraft:sand'` | The ingredient to process. |
| `ingredient` | `'minecraft:potato'` | Ingredient to match. |
| `stack` | `'minecraft:baked_potato'` | Item stack to use. |
| `category` | `'food'` | Category assigned to the entry. |
| `points` | `0.35` | Experience points awarded. |
| `time` | `200` | Name and scaling settings for the time component. |
| `id` | `id` | Sets the recipe identifier. |

`event.stonecutting(output, input).ingredient(ingredient).result(stack).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'minecraft:cobblestone_stairs'` | Initial output before applying `.result(...)`. |
| `input` | `'minecraft:cobblestone'` | The ingredient to process. |
| `ingredient` | `'minecraft:stone'` | Ingredient to match. |
| `stack` | `'minecraft:stone_bricks'` | Item stack to use. |
| `id` | `id` | Sets the recipe identifier. |

`event.smithing(output, template, base, addition).template(item).base(item).addition(item).result(stack).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'minecraft:netherite_pickaxe'` | Initial output before applying `.result(...)`. |
| `template` | `'minecraft:netherite_upgrade_smithing_template'` | The smithing template. |
| `base` | `'minecraft:diamond_pickaxe'` | The item to upgrade. |
| `addition` | `'#minecraft:netherite_tool_materials'` | The material used for the upgrade. |
| `template.item` | `'minecraft:netherite_upgrade_smithing_template'` | Item or stack to use. |
| `base.item` | `'minecraft:diamond_hoe'` | Item or stack to use. |
| `addition.item` | `'#minecraft:netherite_tool_materials'` | Item or stack to use. |
| `stack` | `'minecraft:netherite_hoe'` | Item stack to use. |
| `id` | `id` | Sets the recipe identifier. |

`event.custom(recipe).template(item).base(item).addition(item).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `recipe` | <details class="argument-value"><summary>View object</summary><code>{&#10;  type: 'minecraft:smithing_trim',&#10;  pattern: 'minecraft:sentry',&#10;  template: 'minecraft:sentry_armor_trim_smithing_template',&#10;  base: 'minecraft:diamond_chestplate',&#10;  addition: 'minecraft:gold_ingot'&#10;}</code></details> | Recipe definition to register, including its serializer type. |
| `template.item` | `'minecraft:sentry_armor_trim_smithing_template'` | Item or stack to use. |
| `base.item` | `'#minecraft:trimmable_armor'` | Item or stack to use. |
| `addition.item` | `'#minecraft:trim_materials'` | Item or stack to use. |
| `id` | `id` | Sets the recipe identifier. |

The tables show the starting arguments and the changes made by each chained call. The previews show the final recipes.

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
