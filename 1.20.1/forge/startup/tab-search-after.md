---
title: "Insert an item after a search entry"
topic_id: core.startup.tab-search-after
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.tab-search-after.example1
---

Save this in `kubejs/startup_scripts/tab-search-after.js`. Restart the server.

## Syntax

`event.addAfter(anchor, items, visibility)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `anchor` | `'minecraft:iron_hoe'` | Existing entry immediately before the new items. |
| `items` | `['minecraft:potato']` | Items to add to the creative tab. |
| `visibility` | `'search_tab_only'` | Controls where the creative entries are visible. |

`event.addAfter(anchor, items, visibility)` inserts the new entries after the anchor in the search view.

## Example

```javascript
// Choose the tools tab and handle its content event.
StartupEvents.modifyCreativeTab('minecraft:tools_and_utilities',event=>{
	// Use the iron hoe as the anchor and place a potato after it in search only.
	event.addAfter('minecraft:iron_hoe',['minecraft:potato'],'search_tab_only')
})
```

## What it does

The potato followed the iron hoe in the tab's search entries and was absent from its displayed items.
