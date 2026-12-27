---
title: "Change armor toughness"
topic_id: core.startup.armor-toughness
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.armor-toughness.example1
---

Save this in `kubejs/startup_scripts/armor-toughness.js`. Restart the server.

## Syntax

`item.setArmorToughness(points)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `points` | `4` | Armor toughness points to assign. |

`item.setArmorToughness(points)` sets toughness independently of armor points.

## Example

```javascript
// Change an existing armor item.
ItemEvents.modification(event => {
	// Select a diamond chestplate and set its toughness.
	event.modify('minecraft:diamond_chestplate', item => {
		item.setArmorToughness(4)
	})
})
```

To combine settings for `minecraft:diamond_chestplate`, add these lines at the start of the `item => { … }` callback.

- `item.setArmorProtection(11)`
- `item.setArmorKnockbackResistance(0.25)`

## What it does

The chest-slot modifier reported four toughness points.
