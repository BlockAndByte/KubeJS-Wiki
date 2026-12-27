---
title: "Change armor protection"
topic_id: core.startup.armor-protection
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.armor-protection.example1
---

Save this in `kubejs/startup_scripts/armor-protection.js`. Restart the server.

## Syntax

`item.setArmorProtection(points)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `points` | `11` | Armor protection points to assign. |

`item.setArmorProtection(points)` sets the armor points for the chest slot.

## Example

```javascript
// Change an existing armor item.
ItemEvents.modification(event => {
	// Select a diamond chestplate and set its protection.
	event.modify('minecraft:diamond_chestplate', item => {
		item.setArmorProtection(11)
	})
})
```

To combine settings for `minecraft:diamond_chestplate`, add these lines at the start of the `item => { … }` callback.

- `item.setArmorToughness(4)`
- `item.setArmorKnockbackResistance(0.25)`

## What it does

The equipped chest-slot modifier reported 11 armor points.
