---
layout: wiki
title: "Parse an ingredient from a reader"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const Reader = Java.loadClass('com.mojang.brigadier.StringReader')
  console.info('ingredient-read ' + (Ingredient.read(new Reader('minecraft:stick')).getOrThrow().test(Item.of('minecraft:stick'))))
})
```

## What it does

Reads a stick ingredient and checks that a stick stack matches it.
