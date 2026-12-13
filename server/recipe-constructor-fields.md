---
layout: wiki
title: "List the two-argument constructor fields"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.recipes(event => {
  const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
  console.info('recipe-constructor-fields ' + (recipe.getSchema().constructors().get(2).keys.toArray().map(k => k.name).join(', ')))
})
```

## What it does

The two-argument constructor lists `result` first and `ingredient` second.
