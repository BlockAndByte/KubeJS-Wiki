---
title: "Keep a creative item in its parent tab only"
topic_id: core.startup.tab-parent-only
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.tab-parent-only.example1
---

Save this in `kubejs/startup_scripts/tab-parent-only.js`. Restart the server.

## Syntax

`event.add(items, visibility)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `items` | `['minecraft:wooden_hoe']` | Items to add to the creative tab. |
| `visibility` | `'parent_tab_only'` | Controls where the creative entries are visible. |

`event.add(items, visibility)` adds the items to the selected view after the existing entry is removed.

## Example

```javascript
// Choose the tools and utilities tab and handle its content event.
StartupEvents.modifyCreativeTab('minecraft:tools_and_utilities',event=>{
	// Remove the wooden hoe from both lists.
	event.remove('minecraft:wooden_hoe')
	// Return the wooden hoe to the parent tab only.
	event.add(['minecraft:wooden_hoe'],'parent_tab_only')
})
```

## What it does

The wooden hoe appeared in the tools tab and was absent from that tab's search entries.

## Issues

> Calling `removeSearch('minecraft:stone_hoe')` alone left the stone hoe in both lists on Forge. Remove the entry first and then choose parent-only visibility.
