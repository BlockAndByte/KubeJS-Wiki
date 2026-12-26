---
title: Check the minimum loot weight and quality
topic_id: addon.lootjs.lootjs-weight-floor
kind: guide
addon_id: lootjs
folders:
  - server_scripts
examples:
  - addon.lootjs.lootjs-weight-floor.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Inspect the values LootJS stores on a diamond entry without changing a loot table.

## Syntax

`LootEntry.of(value).withWeight(value).withQuality(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `of.value` | `'minecraft:diamond'` | Item supplied by this loot entry. |
| `withWeight.value` | `0` | Base weight before luck adjustments. |
| `withQuality.value` | `-2` | Quality used when calculating the effect of luck. |

`.withWeight(value)` and `.withQuality(value)` set independent values. Read back `entry.weight` and `entry.quality` to see the enforced minimums.

## Example

```javascript
// Inspect the minimum weight and quality when modifiers load.
LootJS.modifiers(event => {
	// Request a zero weight and a negative quality.
	const entry = LootEntry.of('minecraft:diamond').withWeight(0).withQuality(-2)
	console.info('Weight ' + entry.weight + ', quality ' + entry.quality)
})
```

## What it does

The server log shows weight 1 and quality 0. A weight of zero does not disable an entry. Both the chained methods and the separate setters enforce these minimums.
