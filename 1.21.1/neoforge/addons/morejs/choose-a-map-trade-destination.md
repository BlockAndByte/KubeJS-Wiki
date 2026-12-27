---
title: "Choose a map trade destination"
topic_id: addon.morejs.choose-a-map-trade-destination
kind: guide
addon_id: morejs
section: Addons
folders:
  - server_scripts
examples:
  - addon.morejs.choose-a-map-trade-destination.example1
---

Requires [MoreJS 1.21.1-0.16.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/morejs_choose-a-map-trade-destination.js`. Restart Minecraft.

## Syntax

`VillagerUtils.createCustomMapTrade(inputs, finder)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `inputs` | `[cost]` | Stacks the buyer must supply. |
| `finder` | `(level, merchant) => { … }` | Handles the finder callback. |

`trade.displayName(text).noPreview().scale(level).marker(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `text` | `Text.of('Camp')` | Name shown in game for the registered entry. |
| `level` | `1` | Zoom level of the map produced by the trade. |
| `id` | `'minecraft:blue_marker'` | Identifies the entry. |

`createCustomMapTrade(inputs, finder)` calls the finder when generating an offer. `marker(id)` sets the map decoration and `scale(level)` sets the map scale.

## Example

```javascript
// Build a map trade with a fixed destination.
ServerEvents.loaded(event => {
	// Use one emerald as payment.
	const cost = TradeItem.of('minecraft:emerald')
	// Supply the payment list and a destination callback that receives the level and merchant.
	const trade = VillagerUtils.createCustomMapTrade([cost], (level, merchant) => {
		// Set the destination’s X, Y and Z coordinates.
		return BlockPos(128, 64, 256)
	})
	trade.displayName(Text.of('Camp')).noPreview().scale(1).marker('minecraft:blue_marker')
	console.info('Map listing ready: ' + (trade != null))
})
```

For bold gold text with italics turned off, replace `Text.of('Camp')` with `Text.of('Camp').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

The generated offer contained a filled map named Camp at scale one. Its blue marker pointed to X 128 and Z 256. The example builds the listing without adding it to a profession.
