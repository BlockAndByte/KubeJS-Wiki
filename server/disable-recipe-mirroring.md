---
layout: wiki
title: "Disable recipe mirroring"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Use `.noMirror()` or `.kjsMirror(false)` on an asymmetric shaped recipe. A diamond hoe makes the difference visible. A pickaxe looks the same in either orientation.

```javascript
ServerEvents.recipes(event => {
    const id = 'minecraft:diamond_hoe'
    event.remove({ id })
    event.shaped('minecraft:diamond_hoe', ['DD', ' S', ' S'], {
        D: '#minecraft:diamond_tool_materials',
        S: 'minecraft:stick'
    }).noMirror().equipmentCategory().id(id)
})
```

### Recipe preview
{: data-recipes="fixed_hoe"}

## What it does

Place the two sticks below the right diamond. Placing them under the left diamond fails. The pattern can still move within the grid.

## Modifiers

[Compare modifiers by recipe type](recipe-modifier-guide.md)

Append a method to the recipe call, for example `.id(id)`. Select a method below for a complete script.

{% include modifiers.md type="shaped" %}

## Issues
{: #issues}

> Both `.noShrink()` and `.kjsShrink(false)` still trimmed a trailing blank column in KubeJS 26.1.2-8.0.8. For example, `['DS ']` loaded two columns wide. Do not rely on outer spaces to enforce a position in the crafting grid.
