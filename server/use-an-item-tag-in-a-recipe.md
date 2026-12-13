---
layout: wiki
title: "Use an item tag in a recipe"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Prefix a vanilla ingredient tag with `#`. The script removes the existing entry and registers it again under the same vanilla recipe ID.

```javascript
ServerEvents.recipes(event => {
    const id = 'minecraft:oak_planks'
    event.remove({ id })
    event.shapeless('4x minecraft:oak_planks', ['#minecraft:oak_logs']).group('planks').id(id)
})
```

## Recipe preview
{: data-recipes="oak_planks"}

## What it does

Crafts four oak planks from any item in the oak logs tag.

## Modifiers

[Compare modifiers by recipe type](recipe-modifier-guide.md)

Append a method to the recipe call, for example `.id(id)`. Select a method below for a complete script.

{% include modifiers.md type="shapeless" %}
