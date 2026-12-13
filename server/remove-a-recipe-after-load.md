---
layout: wiki
title: "Remove a recipe after loading"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.afterRecipes(event => {
    event.remove({ id: 'minecraft:melon_seeds' })
})
```

## What it does

Removes the vanilla melon seed recipe after the recipe manager loads. The pumpkin seed recipe remains available.
