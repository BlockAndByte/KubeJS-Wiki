---
layout: wiki
title: "Hide recipe notifications"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Append `.noNotification()` or `.showNotification(false)` to a shaped recipe.

```javascript
ServerEvents.recipes(event => {
    const id = 'minecraft:diamond_hoe'
    event.remove({ id })
    event.shaped('minecraft:diamond_hoe', ['DD', ' S', ' S'], {
        D: '#minecraft:diamond_tool_materials',
        S: 'minecraft:stick'
    }).equipmentCategory().noNotification().id(id)
})
```

### Recipe preview
{: data-recipes="fixed_hoe"}

## What it does

Turns off the recipe unlock notification flag. The diamond hoe still crafts with two diamonds and two sticks.

## Modifiers

[Compare modifiers by recipe type](recipe-modifier-guide.md)

Append a method to the recipe call, for example `.id(id)`. Select a method below for a complete script.

{% include modifiers.md type="shaped" %}
