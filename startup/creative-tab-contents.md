---
layout: wiki
title: "Change a creative tab"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

```javascript
StartupEvents.modifyCreativeTab('minecraft:tools_and_utilities', event => {
  event.setDisplayName('Workshop')
  event.setIcon('minecraft:diamond_hoe')
  event.addBefore('minecraft:diamond_hoe', ['minecraft:stone'])
  event.addAfter('minecraft:diamond_hoe', ['minecraft:dirt'])
  event.add(['minecraft:gravel'])
  event.removeFromParent('minecraft:diamond_shovel')
  event.removeFromSearch('minecraft:diamond_axe')
  event.remove('minecraft:diamond_pickaxe')
  const visibility = Java.loadClass('net.minecraft.world.item.CreativeModeTab$TabVisibility')
  event.addBefore('minecraft:diamond_hoe', ['minecraft:cobblestone'], visibility.PARENT_TAB_ONLY)
  event.addAfter('minecraft:diamond_hoe', ['minecraft:emerald'], visibility.SEARCH_TAB_ONLY)
  event.add(['minecraft:diamond'], visibility.PARENT_AND_SEARCH_TABS)
})
```

## What it does

Renames Tools & Utilities to **Workshop** and uses a diamond hoe as the icon. The script puts stone before the hoe, dirt after it and gravel at the end before the final diamond is added.

| Method | In the tab | In this tab’s search entries |
| --- | --- | --- |
| `removeFromParent` | Removes the shovel | Keeps it |
| `removeFromSearch` | Keeps the axe | Removes it |
| `remove` | Removes the pickaxe | Removes it |

The optional last argument of `addBefore`, `addAfter` and `add` controls visibility. Cobblestone goes immediately before the hoe in the tab only. Emerald goes immediately after it in search only. Diamond appears last in both lists. Another tab can contribute its own entries to search.
