---
layout: wiki
title: "Add a shapeless recipe"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Use `event.shapeless` to recreate two vanilla recipes. Birch planks use one ingredient slot. Mushroom stew uses three separate slots, which can be arranged in any order. Each script preserves the original recipe ID.

## Birch planks

```javascript
ServerEvents.recipes(event => {
    const id = 'minecraft:birch_planks'
    event.remove({ id })
    event.shapeless('4x minecraft:birch_planks', ['#minecraft:birch_logs']).group('planks').id(id)
})
```

### Recipe preview
{: data-recipes="birch_planks"}

### What it does

Crafts four birch planks from any item in the birch logs tag.

## Mushroom stew

```javascript
ServerEvents.recipes(event => {
    const id = 'minecraft:mushroom_stew'
    event.remove({ id })
    event.shapeless('minecraft:mushroom_stew', [
        'minecraft:brown_mushroom',
        'minecraft:red_mushroom',
        'minecraft:bowl'
    ]).id(id)
})
```

### Recipe preview
{: data-recipes="mushroom_stew"}

### What it does

Crafts one mushroom stew from one brown mushroom, one red mushroom, and one bowl.

You can specify a repeated ingredient with a count, such as `'2x minecraft:red_dye'`. The recipe requires two occupied slots for that dye. A stack of two dye in a single slot does not satisfy both slots.

## Modifiers

[Compare modifiers by recipe type](recipe-modifier-guide.md)

Append a method to the recipe call, for example `.id(id)`. Select a method below for a complete script.

{% include modifiers.md type="shapeless" %}
