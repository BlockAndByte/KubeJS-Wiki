---
layout: wiki
title: "Get the tag key of an ingredient"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  console.info('ingredient-key ' + (Ingredient.tagKeyOf(Ingredient.of('#minecraft:logs')).location()))
})
```

## What it does

Reads the tag key and logs its identifier without the leading `#`.
