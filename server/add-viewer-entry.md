---
layout: wiki
title: "Add a recipe viewer entry"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
RecipeViewerEvents.addEntries('item', event => event.add(['minecraft:diamond_hoe']))
```

## What it does

Adds a diamond hoe stack to the list sent to the recipe viewer. The viewer decides how to handle an item already in its list.
