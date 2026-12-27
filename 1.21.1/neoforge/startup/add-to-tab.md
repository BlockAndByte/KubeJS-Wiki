---
title: "Add an item to a creative tab"
topic_id: core.startup.add-to-tab
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.add-to-tab.example1
---

Save this in `kubejs/startup_scripts/add-to-tab.js`. Restart Minecraft and open a world.

## Syntax

`StartupEvents.modifyCreativeTab(tab, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `tab` | `'minecraft:tools_and_utilities'` | The ID of the creative tab to change. |
| `callback` | `event => { … }` | Runs when the tab contents are built. |

## Example

```javascript
// Modify Tools & Utilities when Minecraft builds the creative tabs.
StartupEvents.modifyCreativeTab('minecraft:tools_and_utilities', event => {
	// Include coal in the tab and its search entries.
	event.add(['minecraft:coal'])
})
```

## What it does

The script adds coal to Tools & Utilities. The tab’s search entries include coal too. Pass the item IDs to `event.add` as a list.

## Issues

> On this build, `ItemBuilder.group()` logs an error even though it returns the builder. Use `StartupEvents.modifyCreativeTab` to place the item in a tab.

Adding an item to this tab also adds it to the tab’s search entries. To choose only one destination, change the two lists separately.

## Related tasks

- [Separate parent and search entries](creative-tab-visibility.md)
