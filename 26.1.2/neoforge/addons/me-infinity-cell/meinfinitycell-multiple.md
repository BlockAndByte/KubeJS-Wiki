---
title: Supply items and fluids from one cell
topic_id: addon.me-infinity-cell.meinfinitycell-multiple
kind: guide
addon_id: me-infinity-cell
folders:
  - startup_scripts
examples:
  - addon.me-infinity-cell.meinfinitycell-multiple.example
section: Addons
---

**Folder** [`kubejs/startup_scripts/`](../../startup/index.md)

Use a key list to choose what an infinity cell can supply. Restart Minecraft after saving.

## Syntax

`event.create(id, type).setKeys(keys).setName(name).texture(texture)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:supplies_cell'` | Registry name for the new entry. |
| `type` | `'meinfinitycell:infinities_cell'` | Selects the builder type. |
| `keys` | `keys` | Keys to include in the definition. |
| `name` | `Text.of('Supplies')` | Name used to identify the entry. |
| `texture` | `'minecraft:item/water_bucket'` | Resource location of the texture. |

Pass a `KeyList` of item and fluid keys to `.setKeys(keys)` on the `meinfinitycell:infinities_cell` builder. The plural builder accepts multiple keys.

## Example

```javascript
// Register one cell that supplies two resources.
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Add an item key and a fluid key.
	const keys = KeyList.create()
		.add(AEKeyHelper.item('minecraft:stick'))
		.add(AEKeyHelper.fluid('minecraft:water'))
	// Assign both keys to the cell.
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:supplies_cell', 'meinfinitycell:infinities_cell')
		.setKeys(keys)
		.setName(Text.of('Supplies'))
		.texture('minecraft:item/water_bucket')
})
```

For bold gold text with italics turned off, replace `Text.of('Supplies')` with `Text.of('Supplies').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

Simulated extraction returned seven units each for sticks and water and zero for lava. AE2 adds ME before the name and Infinity Cell after it.
