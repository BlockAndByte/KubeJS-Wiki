---
title: Show the unbreakable property
topic_id: core.startup.item-modify-unbreakable-tooltip
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-unbreakable-tooltip.example
section: Startup scripts
related:
  - core.startup.item-modify-entity
  - core.startup.item-modify-potion-id
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`ItemEvents.modification(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ItemEvents.modification` fires. |

`item.setUnbreakableWithTooltip()`

## Example

```javascript
// Change item defaults during startup.
ItemEvents.modification(event => {
	// Select minecraft:iron_hoe and apply the changes in the callback.
	event.modify('minecraft:iron_hoe', item => {
		item.setUnbreakableWithTooltip()
	})
})
```

To combine settings for `minecraft:iron_hoe`, add these lines at the start of the `item => { … }` callback.

- `item.glintOverride = true`
- `item.rarity = 'epic'`

## What it does

The iron hoe has the unbreakable component. Only the component’s presence was checked.
