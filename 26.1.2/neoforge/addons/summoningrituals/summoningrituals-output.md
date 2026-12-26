---
title: Prepare an altar item output
topic_id: addon.summoningrituals.summoningrituals-output
kind: guide
addon_id: summoningrituals
folders:
  - server_scripts
examples:
  - addon.summoningrituals.summoningrituals-output.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Prepare a stack of two diamonds for an altar recipe.

## Syntax

`SummoningItem.of(item, count)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:diamond'` | Item or stack to use. |
| `count` | `2` | Number of units in the resulting stack or ingredient. |

`SummoningItem.of(item, count)` builds the output stack. Supply an array of X, Y and Z offsets to `.offset`.

## Example

```javascript
// Prepare two diamonds as a single altar output.
// Item, count.
const diamonds = SummoningItem.of('minecraft:diamond', 2)

// Place the output two blocks above the altar.
diamonds.offset([0, 2, 0])
```

## What it does

The output contains two diamonds with a vertical offset of two blocks. Pass it to the output method of an altar recipe. This snippet alone registers no recipe.

## Altar recipe data

An altar definition retained a duration of 75 ticks, a zone width of four and a single combined condition. Its entity output kept a Z offset of three. This checks recipe data before a ritual runs.
