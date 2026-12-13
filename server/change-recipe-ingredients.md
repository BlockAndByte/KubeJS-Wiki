---
layout: wiki
title: "Change recipe ingredients and results"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

These setters change the recipe being built. Each example starts with a recipe and changes it before registration. Only the final version is added. Run each example independently.

## Shaped crafting
{: #shaped}

Replace the rows and symbol map together. The final recipe crafts a chestplate. The original pickaxe recipe stays in place.

```javascript
ServerEvents.recipes(event => {
    const id = 'minecraft:diamond_chestplate'
    event.remove({ id })
    event.shaped('minecraft:diamond_pickaxe', ['DDD', ' S ', ' S '], {
        D: '#minecraft:diamond_tool_materials', S: 'minecraft:stick'
    }).pattern(['D D', 'DDD', 'DDD'])
        .key({ D: 'minecraft:diamond' })
        .result('minecraft:diamond_chestplate').equipmentCategory().id(id)
})
```

### Recipe preview
{: data-recipes="diamond_chestplate"}

## Shapeless crafting
{: #shapeless}

Replace the entire ingredient list and include the count in the result.

```javascript
ServerEvents.recipes(event => {
    const id = 'minecraft:birch_planks'
    event.remove({ id })
    event.shapeless('4x minecraft:oak_planks', ['#minecraft:oak_logs'])
        .ingredients(['#minecraft:birch_logs']).result('4x minecraft:birch_planks')
        .buildingCategory().group('planks').id(id)
})
```

### Recipe preview
{: data-recipes="birch_planks"}

## Cooking
{: #cooking}

Set one ingredient and one output. This furnace recipe takes a potato and produces a baked potato.

```javascript
ServerEvents.recipes(event => {
    const id = 'minecraft:baked_potato'
    event.remove({ id })
    event.smelting('minecraft:glass', 'minecraft:sand')
        .ingredient('minecraft:potato').result('minecraft:baked_potato')
        .category('food').experience(0.35).time(200).id(id)
})
```

### Recipe preview
{: data-recipes="potato_furnace"}

## Stonecutting
{: #cutting}

Replace the input and output before registration. The finished recipe cuts stone into stone bricks.

```javascript
ServerEvents.recipes(event => {
    const id = 'minecraft:stone_bricks_from_stone_stonecutting'
    event.remove({ id })
    event.stonecutting('minecraft:cobblestone_stairs', 'minecraft:cobblestone')
        .ingredient('minecraft:stone').result('minecraft:stone_bricks').id(id)
})
```

### Recipe preview
{: data-recipes="stone_bricks_from_stone_stonecutting"}

## Smithing transforms
{: #smithing}

The template selects the upgrade, the base is the diamond hoe and the addition supplies the upgrade material.

```javascript
ServerEvents.recipes(event => {
    const id = 'minecraft:netherite_hoe_smithing'
    event.remove({ id })
    event.smithing('minecraft:netherite_pickaxe', 'minecraft:netherite_upgrade_smithing_template',
        'minecraft:diamond_pickaxe', '#minecraft:netherite_tool_materials')
        .template('minecraft:netherite_upgrade_smithing_template')
        .base('minecraft:diamond_hoe').addition('#minecraft:netherite_tool_materials')
        .result('minecraft:netherite_hoe').id(id)
})
```

### Recipe preview
{: data-recipes="netherite_hoe_smithing"}

## Smithing trims
{: #trim}

Keep the pattern in the recipe JSON. Set the template, armor and material on the recipe. The result is the original armor with the trim applied.

```javascript
ServerEvents.recipes(event => {
    const id = 'minecraft:sentry_armor_trim_smithing_template_smithing_trim'
    event.remove({ id })
    event.custom({
        type: 'minecraft:smithing_trim',
        pattern: 'minecraft:sentry',
        template: 'minecraft:sentry_armor_trim_smithing_template',
        base: 'minecraft:diamond_chestplate',
        addition: 'minecraft:gold_ingot'
    }).template('minecraft:sentry_armor_trim_smithing_template')
        .base('#minecraft:trimmable_armor')
        .addition('#minecraft:trim_materials')
        .id(id)
})
```

[Compare modifiers by recipe type](recipe-modifier-guide.md)
