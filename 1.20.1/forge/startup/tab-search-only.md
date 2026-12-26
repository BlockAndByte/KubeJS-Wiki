---
title: "Keep a creative item in search only"
topic_id: core.startup.tab-search-only
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.tab-search-only.example1
---

Save this in `kubejs/startup_scripts/tab-search-only.js`. Restart the server.

## Syntax

`event.add(items, visibility)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `items` | `['minecraft:golden_hoe']` | Items to add to the creative tab. |
| `visibility` | `'search_tab_only'` | Controls where the creative entries are visible. |

`event.add(items, visibility)` adds the items to the selected view after the existing entry is removed.

## Example

```javascript
// Choose the tools and utilities tab and handle its content event.
StartupEvents.modifyCreativeTab('minecraft:tools_and_utilities',event=>{
	// Remove the golden hoe from both lists.
	event.remove('minecraft:golden_hoe')
	// Put the golden hoe back with search-only visibility.
	event.add(['minecraft:golden_hoe'],'search_tab_only')
})
```

## What it does

Removing and re-adding the golden hoe placed it in the tab's search entries only.

## Issues

> Calling `removeDisplay('minecraft:diamond_hoe')` alone left the diamond hoe in both lists on Forge. Use explicit visibility when adding the item back.
