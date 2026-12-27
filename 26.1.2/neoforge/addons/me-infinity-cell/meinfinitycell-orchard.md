---
title: Supply apples and water from one cell
topic_id: addon.me-infinity-cell.meinfinitycell-orchard
kind: guide
addon_id: me-infinity-cell
folders:
  - startup_scripts
examples:
  - addon.me-infinity-cell.meinfinitycell-orchard.example
section: Addons
---

**Folder** [`kubejs/startup_scripts/`](../../startup/index.md)

Register a cell that supplies two resources. Restart Minecraft after saving the script.

## Syntax

`event.create(id, type).texture(texture).setName(name).setKeys(keys).setNeedTip(enabled)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:orchard_cell'` | Registry name for the new entry. |
| `type` | `'meinfinitycell:infinities_cell'` | Selects the builder type. |
| `texture` | `'minecraft:item/apple'` | Resource location of the texture. |
| `name` | `Text.of('Orchard')` | Name used to identify the entry. |
| `keys` | `KeyList.create().add(AEKeyHelper.item('minecraft:apple')).add(AEKeyHelper.fluid('minecraft:water'))` | Keys to include in the definition. |
| `enabled` | `true` | Controls whether the item shows its information tip. |

Pass the apple and water keys to `.setKeys(keys)` on the `meinfinitycell:infinities_cell` builder. Use `.setNeedTip(true)` for the tooltip check.

## Example

```javascript
// Register a cell that supplies an item and a fluid.
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:orchard_cell', 'meinfinitycell:infinities_cell')
		.texture('minecraft:item/apple')
		.setName(Text.of('Orchard'))
		.setKeys(KeyList.create().add(AEKeyHelper.item('minecraft:apple')).add(AEKeyHelper.fluid('minecraft:water')))
		.setNeedTip(true)
})
```

For bold gold text with italics turned off, replace `Text.of('Orchard')` with `Text.of('Orchard').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

A simulated request for 13 units returned 13 for apples, 13 for water and zero for sticks. With JEI installed, the information layout has one input for the cell and two outputs for the apple and water. With `setNeedTip(true)`, the apple and water bucket tooltips mention Orchard. Hold Shift and use the cell to list both resources in chat.
