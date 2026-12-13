---
layout: wiki
title: "Add a smoking recipe"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Use `event.smoking` with the vanilla potato recipe. The script removes the existing entry and registers it again under the same vanilla recipe ID.

```javascript
ServerEvents.recipes(event => {
    const id = 'minecraft:baked_potato_from_smoking'
    event.remove({ id })
    event.smoking('minecraft:baked_potato', 'minecraft:potato').xp(0.35).cookingTime(100).id(id)
})
```

## Recipe preview
{: data-recipes="baked_potato_from_smoking"}

## What it does

Smokes one potato into one baked potato in 100 ticks.

## Modifiers

[Compare modifiers by recipe type](recipe-modifier-guide.md)

Append a method to the recipe call, for example `.id(id)`. Select a method below for a complete script.

{% include modifiers.md type="cooking" %}
