---
title: Add damage resistance
topic_id: core.startup.item-modify-add-resist
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-add-resist.example
section: Startup scripts
related:
  - core.startup.item-modify-name
  - core.startup.item-modify-glint
  - core.startup.item-modify-lore
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`ItemEvents.modification(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ItemEvents.modification` fires. |

`item.addDamageResistance(addDamageResistance)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `addDamageResistance` | `'#minecraft:is_fire'` | Damage type tag the item should resist. |

## Example

```javascript
// Change item defaults during startup.
ItemEvents.modification(event => {
	// Select minecraft:raw_gold and apply the changes in the callback.
	event.modify('minecraft:raw_gold', item => {
		item.addDamageResistance('#minecraft:is_fire')
	})
})
```

To combine settings for `minecraft:raw_gold`, add these lines at the start of the `item => { … }` callback.

- `item.maxStackSize = 8`
- `item.rarity = 'rare'`

## What it does

The resulting damage resistance on raw gold includes the `minecraft:is_fire` tag.
