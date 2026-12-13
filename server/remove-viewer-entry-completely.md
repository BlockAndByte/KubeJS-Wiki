---
layout: wiki
title: "Request complete entry removal"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
RecipeViewerEvents.removeEntriesCompletely('item', event => event.remove('minecraft:gravel'))
```

## What it does

Puts gravel in the separate `completelyRemovedEntries` list. The effect on the interface depends on the viewer.

## Fluid example

```javascript
RecipeViewerEvents.removeEntriesCompletely('fluid', event => event.remove('minecraft:water'))
```

Records water in the complete removal list.
