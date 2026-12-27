---
title: Hide additional item details
topic_id: core.startup.item-modify-hidden
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-hidden.example
section: Startup scripts
related:
  - core.startup.item-modify-clear-resistance
  - core.startup.item-modify-repair
  - core.startup.item-modify-hide
  - core.startup.item-modify-dyed-tooltip
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`ItemEvents.modification(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ItemEvents.modification` fires. |

`item.setAdditionalTooltipHidden()`

## Example

```javascript
// Change item defaults during startup.
ItemEvents.modification(event => {
	// Select minecraft:golden_boots and apply the changes in the callback.
	event.modify('minecraft:golden_boots', item => {
		item.setAdditionalTooltipHidden()
	})
})
```

To combine settings for `minecraft:golden_boots`, add these lines at the start of the `item => { … }` callback.

- `item.itemName = Text.of('Garden tool')`
- `item.lore = [Text.of('Garden')]`

## What it does

The tooltip display on golden boots lists five hidden components.
