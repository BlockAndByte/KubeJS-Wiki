---
title: Make a tool unbreakable
topic_id: core.startup.item-modify-unbreakable
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-unbreakable.example
section: Startup scripts
related:
  - core.startup.item-modify-hide
  - core.startup.item-modify-dyed-tooltip
  - core.startup.item-modify-read
  - core.startup.item-modify-remove
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`ItemEvents.modification(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ItemEvents.modification` fires. |

`item.setUnbreakable()`

## Example

```javascript
// Change item defaults during startup.
ItemEvents.modification(event => {
	// Select minecraft:stone_hoe and apply the changes in the callback.
	event.modify('minecraft:stone_hoe', item => {
		item.setUnbreakable()
	})
})
```

To combine settings for `minecraft:stone_hoe`, add these lines at the start of the `item => { … }` callback.

- `item.glintOverride = true`
- `item.rarity = 'epic'`

## What it does

The stone hoe has an unbreakable component.
