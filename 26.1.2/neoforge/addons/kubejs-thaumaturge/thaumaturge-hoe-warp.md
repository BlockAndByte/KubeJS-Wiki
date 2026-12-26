---
title: Set the warp value of a diamond hoe
topic_id: addon.kubejs-thaumaturge.thaumaturge-hoe-warp
kind: guide
addon_id: kubejs-thaumaturge
folders:
  - server_scripts
examples:
  - addon.kubejs-thaumaturge.thaumaturge-hoe-warp.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Give diamond hoes a warp value in Thaumaturge’s item data.

## Syntax

`ThaumaturgeData.itemWarp(event, values)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `event` | `event` | Provides the current event. |
| `values` | `{ 'minecraft:diamond_hoe': 2 }` | Item identifiers paired with the warp each item supplies. |

`ThaumaturgeData.itemWarp(event, values)` takes the data event and a map of item IDs to warp values.

## Example

```javascript
// Load this change after the installed mods supply their data.
// Phase, generation callback.
ServerEvents.generateData('after_mods', event => {
	// Give the diamond hoe a warp value of two.
	// Event, entries.
	ThaumaturgeData.itemWarp(event, { 'minecraft:diamond_hoe': 2 })
})
```

## What it does

The loaded item data reports a warp value of two for a diamond hoe. This changes the item definition. It does not directly assign warp to a player.
