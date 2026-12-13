---
layout: wiki
title: "Check a recipe namespace"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.recipes(event => {
  console.info('recipe-namespace ' + (event.getRecipes().containsKey('minecraft')))
})
```

## What it does

The recipe namespace map contains `minecraft`.
