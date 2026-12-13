---
layout: wiki
title: "Resolve an item registry entry"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const items = Registry.of('minecraft:item')
  const hoe = items.get('minecraft:diamond_hoe')
  console.info('reg-entry ' + ([items.getId(hoe), items.getKey(hoe), items.contains('minecraft:diamond_hoe'), items.contains('minecraft:missing_example'), items.containsValue(hoe)].join(' / ')))
})
```

## What it does

Reads an item by ID and retrieves its identifier and registry key. The ID and value checks found the hoe. The made-up ID failed the membership check.
