---
layout: wiki
title: "Add recipe viewer information"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
RecipeViewerEvents.addInformation('item', event => event.add('minecraft:emerald', ['Used in trading']))
```

## What it does

Attaches one line of information to the emerald filter. Pass the lines in an array.
