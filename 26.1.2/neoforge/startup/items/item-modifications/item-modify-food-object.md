---
title: Set food properties from an object
topic_id: core.startup.item-modify-food-object
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-food-object.example
section: Startup scripts
related:
  - core.startup.item-modify-potion-contents
  - core.startup.item-modify-tool
  - core.startup.item-modify-damage
  - core.startup.item-modify-entity
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.modify(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:sweet_berries'` | Selects the entries to modify. |
| `callback` | `item => { … }` | Receives the selected entry so its properties can be changed. |

Assign `item.food` an object with nutrition, saturation points and the full-hunger flag. Here `saturation: 3` means three points.

## Example

```javascript
// Change item defaults during startup.
ItemEvents.modification(event => {
	// Select minecraft:sweet_berries and apply the changes in the callback.
	event.modify('minecraft:sweet_berries', item => {
		item.food = { nutrition: 4, saturation: 3, canAlwaysEat: true }
	})
})
```

To combine settings for `minecraft:sweet_berries`, add these lines at the start of the `item => { … }` callback.

- `item.glintOverride = true`
- `item.rarity = 'epic'`

## What it does

Sweet berries now provide 4 nutrition and 3 saturation points. The food component allows eating at full hunger.

## Related tasks

- [Observe consumption](../../../server/items/item-events/eat-apple.md)
