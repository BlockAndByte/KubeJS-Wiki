---
title: "Remove one farmer trade by output"
topic_id: addon.morejs.remove-one-farmer-trade-by-output
kind: guide
addon_id: morejs
section: Addons
folders:
  - server_scripts
examples:
  - addon.morejs.remove-one-farmer-trade-by-output.example1
---

Requires [MoreJS 1.21.1-0.16.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/morejs_remove-one-farmer-trade-by-output.js`. Restart Minecraft.

## Syntax

`event.removeTrades(filter)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `filter` | `{ professions: ['minecraft:farmer'], level: 1, output: 'minecraft:bread' }` | Limits which entries the call affects. |

`removeTrades(filter)` accepts profession IDs, a trade level and an output ingredient. All supplied conditions must match.

## Example

```javascript
// Remove the novice farmer trade that sells bread.
MoreJS.villagerTrades(event => {
	event.removeTrades({
		professions: ['minecraft:farmer'],
		level: 1,
		output: 'minecraft:bread'
	})
})
```

## What it does

One novice farmer offer was removed. The next farmer level and the novice librarian list kept their original counts.
