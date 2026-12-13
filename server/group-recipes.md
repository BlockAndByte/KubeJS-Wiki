---
layout: wiki
title: "Group recipes"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Use the same `.group(name)` value on related recipes. The vanilla planks recipes use `planks`.

```javascript
ServerEvents.recipes(event => {
    const id = 'minecraft:birch_planks'
    event.remove({ id })
    event.shapeless('4x minecraft:birch_planks', ['#minecraft:birch_logs']).group('planks').id(id)
})
```

### Recipe preview
{: data-recipes="birch_planks"}

## What it does

Sets the recipe book group to `planks`. Each matching birch log still produces four birch planks. A group name is separate from the recipe ID and category.

## Modifiers

[Compare modifiers by recipe type](recipe-modifier-guide.md)

Append a method to the recipe call, for example `.id(id)`. Select a method below for a complete script.

{% include modifiers.md type="shapeless" %}
