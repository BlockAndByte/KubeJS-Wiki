---
title: Supply one item with an infinity cell
topic_id: addon.me-infinity-cell.meinfinitycell-single
kind: guide
addon_id: me-infinity-cell
folders:
  - startup_scripts
examples:
  - addon.me-infinity-cell.meinfinitycell-single.example
section: Addons
---

**Folder** [`kubejs/startup_scripts/`](../../startup/index.md)

Use the single-key builder when the cell should supply only one item. Restart Minecraft after saving.

## Syntax

Use the `meinfinitycell:infinity_cell` builder and `.itemType(id)` for a single item.

## Example

```javascript
// Register a cell for a single item.
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Use a stick as the key and as the inventory icon.
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:stick_cell', 'meinfinitycell:infinity_cell')
		.itemType('minecraft:stick')
		.texture('minecraft:item/stick')
})
```

## What it does

A simulated AE2 extraction returned seven sticks. It returned zero for an unrelated item. The check used the storage API.
