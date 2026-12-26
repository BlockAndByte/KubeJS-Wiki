---
title: "Insert an item before a visible entry"
topic_id: core.startup.tab-visible-before
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.tab-visible-before.example1
---

Save this in `kubejs/startup_scripts/tab-visible-before.js`. Restart the server.

## Syntax

`event.addBefore(anchor, items, visibility)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `anchor` | `'minecraft:iron_hoe'` | Existing entry immediately after the new items. |
| `items` | `['minecraft:carrot']` | Items to add to the creative tab. |
| `visibility` | `'parent_tab_only'` | Controls where the creative entries are visible. |

`event.addBefore(anchor, items, visibility)` inserts the new entries before the anchor in the parent tab.

## Example

```javascript
// Choose the tools tab and handle its content event.
StartupEvents.modifyCreativeTab('minecraft:tools_and_utilities',event=>{
	// Use the iron hoe as the anchor and place a carrot before it in the parent tab only.
	event.addBefore('minecraft:iron_hoe',['minecraft:carrot'],'parent_tab_only')
})
```

## What it does

The carrot appeared directly before the iron hoe in the tools tab and was absent from its search list. The insertion callbacks kept the iron hoe as their anchor. The display and search removal callbacks received separate flags. Removing from both set both flags.
