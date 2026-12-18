---
title: Change a creative tab
topic_id: core.startup.creative-tab-contents
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.creative-tab-contents.example
section: Startup scripts
related:
  - core.server.util-tab
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

```javascript
// Handle StartupEvents.modifyCreativeTab with the callback below.
// ID, contents callback.
StartupEvents.modifyCreativeTab('minecraft:tools_and_utilities', event => {
	// Set display name using the values below.
	event.displayName = 'Workshop'
	// Set icon using the values below.
	event.icon = 'minecraft:diamond_hoe'
	// Add before using the values below.
	// Item, items.
	event.addBefore('minecraft:diamond_hoe', ['minecraft:stone'])
	// Add after using the values below.
	// Item, items.
	event.addAfter('minecraft:diamond_hoe', ['minecraft:dirt'])
	// Add the entries configured below.
	event.add(['minecraft:gravel'])
	// Remove from parent using the values below.
	event.removeFromParent('minecraft:diamond_shovel')
	// Remove from search using the values below.
	event.removeFromSearch('minecraft:diamond_axe')
	// Remove the entries matching this filter.
	event.remove('minecraft:diamond_pickaxe')
	// Load the CreativeModeTab$TabVisibility Java class.
	const visibility = Java.loadClass('net.minecraft.world.item.CreativeModeTab$TabVisibility')
	// Add before using the values below.
	// Item, items, visibility.
	event.addBefore('minecraft:diamond_hoe', ['minecraft:cobblestone'], visibility.PARENT_TAB_ONLY)
	// Add after using the values below.
	// Item, items, visibility.
	event.addAfter('minecraft:diamond_hoe', ['minecraft:emerald'], visibility.SEARCH_TAB_ONLY)
	// Add the entries configured below.
	// Items, visibility.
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
