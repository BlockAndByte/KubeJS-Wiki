---
title: Set block entity data
topic_id: core.startup.item-modify-block-data
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-block-data.example
section: Startup scripts
related:
  - core.startup.item-modify-instrument
  - core.startup.item-modify-note
  - core.startup.item-modify-styled-lore
  - core.startup.item-modify-bucket
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`item.setBlockEntityData(type, data)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `type` | `'minecraft:shulker_box'` | Block entity type associated with the supplied data. |
| `data` | `{ CustomName: 'Garden' }` | Fields to write to the block entity. |

`ItemEvents.modification(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ItemEvents.modification` fires. |

`item.setBlockEntityData(type, data)` takes the block entity ID and the fields to store. The item ID and block entity ID differ here.

`item.setBlockEntityData('minecraft:shulker_box', { CustomName: 'Garden' })` Type, data.

## Example

```javascript
// Change item defaults during startup.
ItemEvents.modification(event => {
	// Select minecraft:orange_shulker_box and apply the changes in the callback.
	event.modify('minecraft:orange_shulker_box', item => {
		// Type, data.
		item.setBlockEntityData('minecraft:shulker_box', { CustomName: 'Garden' })
	})
})
```

To combine settings for `minecraft:orange_shulker_box`, add these lines at the start of the `item => { … }` callback.

- `item.glintOverride = true`
- `item.rarity = 'epic'`

## What it does

The orange shulker box item’s block entity data includes the stored custom name `Garden`.
