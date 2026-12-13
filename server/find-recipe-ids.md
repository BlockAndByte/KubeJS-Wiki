---
layout: wiki
title: "Find matching recipe IDs"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

`event.findRecipeIds(filter)` returns a Java collection of identifiers. Use `String()` to get a comparable text ID.

```javascript
ServerEvents.recipes(event => {
    const ids = event.findRecipeIds({ id: 'minecraft:glass' })
    if (!ids.isEmpty()) console.info(String(ids.iterator().next()))
})
```

## What it does

Writes the matching recipe ID to the server log as text. An unmatched filter returns an empty collection.
