---
layout: wiki
title: "Register a recipe mapping"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.recipeMappingRegistry(event => {
    event.register('kubejs:audit_smelting', 'minecraft:smelting')
})

ServerEvents.recipes(event => {
    event.getRecipeFunction('kubejs:audit_smelting')('minecraft:glass', 'minecraft:sand').id('kubejs:audit_mapped_glass')
})
```

## What it does

Creates a namespaced alias for the smelting helper. The resulting furnace recipe smelts sand into glass and rejects dirt.

## Modifiers

[Compare modifiers by recipe type](recipe-modifier-guide.md)

Append a method to the recipe call, for example `.id(id)`. Select a method below for a complete script.

{% include modifiers.md type="cooking" %}
