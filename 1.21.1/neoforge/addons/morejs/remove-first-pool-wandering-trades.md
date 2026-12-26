---
title: "Remove first pool wandering trades"
topic_id: addon.morejs.remove-first-pool-wandering-trades
kind: guide
addon_id: morejs
section: Addons
folders:
  - server_scripts
examples:
  - addon.morejs.remove-first-pool-wandering-trades.example1
---

Requires [MoreJS 1.21.1-0.16.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/morejs_remove-first-pool-wandering-trades.js`. Restart Minecraft.

## Syntax

`event.removeVanillaTypedTrades(level)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `level` | `1` | Wandering trader offer pool to clear. |

`removeVanillaTypedTrades(level)` removes vanilla entries from the selected pool.

## Example

```javascript
// Remove vanilla trades from the first wandering trader pool.
MoreJS.wandererTrades(event => {
	event.removeVanillaTypedTrades(1)
})
```

## What it does

The first list was empty after the removal. The second list still contained offers.
