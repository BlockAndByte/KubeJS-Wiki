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

## Syntax

`StartupEvents.modifyCreativeTab(id, callback)` selects the tab. `addBefore(anchor, items)` and `addAfter(anchor, items)` place entries around an existing item. `add(items)` appends them. The optional final argument chooses whether they appear in the tab, search or both.

## Example

```javascript
// Handle StartupEvents.modifyCreativeTab with the callback below.
// ID, contents callback.
StartupEvents.modifyCreativeTab('minecraft:tools_and_utilities', event => {
	// Rename the tab to Workshop.
	event.displayName = 'Workshop'
	// Show a diamond hoe on the tab.
	event.icon = 'minecraft:diamond_hoe'
	// Use the hoe as the anchor and insert stone before it.
	event.addBefore('minecraft:diamond_hoe', ['minecraft:stone'])
	// Use the hoe as the anchor and insert dirt after it.
	event.addAfter('minecraft:diamond_hoe', ['minecraft:dirt'])
	// Add the entries configured below.
	event.add(['minecraft:gravel'])
	// Remove the shovel from the tab only.
	event.removeFromParent('minecraft:diamond_shovel')
	// Remove the axe from this tab’s search entries only.
	event.removeFromSearch('minecraft:diamond_axe')
	// Remove the entries matching this filter.
	event.remove('minecraft:diamond_pickaxe')
	// Load the CreativeModeTab$TabVisibility Java class.
	const visibility = Java.loadClass('net.minecraft.world.item.CreativeModeTab$TabVisibility')
	// Insert cobblestone before the hoe in the parent tab only.
	event.addBefore('minecraft:diamond_hoe', ['minecraft:cobblestone'], visibility.PARENT_TAB_ONLY)
	// Insert emerald after the hoe in search only.
	event.addAfter('minecraft:diamond_hoe', ['minecraft:emerald'], visibility.SEARCH_TAB_ONLY)
	// Append a diamond to both the tab and search.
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
