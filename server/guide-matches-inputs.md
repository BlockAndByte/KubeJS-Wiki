---
layout: wiki
title: "Count recipe input fields"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log. The example assumes the vanilla recipe is present. The example assumes the vanilla recipe is present.

```javascript
ServerEvents.recipes(event => {
  var recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
  console.info('Count recipe input fields (inputs) = ' + (recipe.inputValues().length))
})

ServerEvents.recipes(event => {
  var recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
  console.info('Count recipe input fields (sinputs) = ' + (recipe.getSchema().inputCount()))
})
```

## What it does

Both the glass recipe and its schema report two input fields. The ingredient and cooking time each count as one field.
