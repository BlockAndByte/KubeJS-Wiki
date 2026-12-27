---
title: "Edit a creative tab"
topic_id: core.startup.edit-creative-tab
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.edit-creative-tab.example1
---

Save this in `kubejs/startup_scripts/edit-creative-tab.js`. Restart the server.

## Syntax

`StartupEvents.modifyCreativeTab(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:tools_and_utilities'` | Creative tab whose entries should change. |
| `callback` | `event => { … }` | Runs when `StartupEvents.modifyCreativeTab` fires. |

`event.add(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `['minecraft:apple']` | Entry to add to the current collection. |

`event.add(['minecraft:apple'])` Add an apple.

## Example

```javascript
// Select the Tools and Utilities tab and provide its callback.
StartupEvents.modifyCreativeTab('minecraft:tools_and_utilities', event => {
	// Add an apple.
	event.add(['minecraft:apple'])
	// Remove the diamond hoe.
	event.remove('minecraft:diamond_hoe')
	// Give the anchor item and the items to insert before it.
	event.addBefore('minecraft:iron_hoe',['minecraft:carrot'])
	// Give the anchor item and the items to insert after it.
	event.addAfter('minecraft:iron_hoe',['minecraft:potato'])
})
```

## What it does

The Tools and Utilities tab gained an apple and lost the diamond hoe. A carrot and potato appeared immediately before and after the iron hoe. The Food and Drinks tab kept its apple.

## Issues

> Using the old `.group()` method on an item builder stopped the server during startup. Use `StartupEvents.modifyCreativeTab` as shown above. This restriction concerns item registration. Recipe grouping is a separate operation.

To keep an item in only one list, remove it from both lists first and add it back with explicit visibility. In the Forge check, the wooden hoe appeared only in the parent tab and the diamond hoe only in search. Calling `removeSearch` alone left the stone hoe in both lists.

## Related tasks

- [Keep an entry only in the tab](tab-parent-only.md)
- [Keep an entry only in search](tab-search-only.md)
