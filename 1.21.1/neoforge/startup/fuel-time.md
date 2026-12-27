---
title: "Set an item’s fuel time"
topic_id: core.startup.fuel-time
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.fuel-time.example1
---

Save this in `kubejs/startup_scripts/fuel-time.js`. Restart Minecraft and open a world.

## Syntax

`item.setBurnTime(ticks)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `ticks` | `1234` | Number of ticks the item burns as fuel. |

Pass the burn duration in ticks. The script changes the diamond item during startup.

## Example

```javascript
// Change how long a diamond burns as fuel.
ItemEvents.modification(event => {
	// Select the diamond and set its burn time in ticks.
	event.modify('minecraft:diamond', item => {
		item.setBurnTime(1234)
	})
})
```

To combine settings for `minecraft:diamond`, add this line at the start of the `item => { … }` callback.

- `item.setCraftingRemainder('minecraft:stick')`

## What it does

The diamond reported a fuel duration of 1,234 ticks. This check read the item’s fuel value.
