---
title: Hide the default tooltip
topic_id: core.startup.item-modify-hide
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-hide.example
section: Startup scripts
related:
  - core.startup.item-modify-repair
  - core.startup.item-modify-hidden
  - core.startup.item-modify-dyed-tooltip
  - core.startup.item-modify-unbreakable
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`ItemEvents.modification(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ItemEvents.modification` fires. |

`item.setTooltipHidden()`

## Example

```javascript
// Change item defaults during startup.
ItemEvents.modification(event => {
	// Select minecraft:kelp and apply the changes in the callback.
	event.modify('minecraft:kelp', item => {
		item.setTooltipHidden()
	})
})
```

To combine settings for `minecraft:kelp`, add these lines at the start of the `item => { … }` callback.

- `item.itemName = Text.of('Garden tool')`
- `item.lore = [Text.of('Garden')]`

## What it does

The kelp tooltip display component has its hide flag enabled.
