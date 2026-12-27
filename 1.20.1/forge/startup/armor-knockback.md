---
title: "Change armor knockback resistance"
topic_id: core.startup.armor-knockback
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.armor-knockback.example1
---

Save this in `kubejs/startup_scripts/armor-knockback.js`. Restart the server.

## Syntax

`item.setArmorKnockbackResistance(amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `amount` | `0.25` | Amount of knockback resistance supplied by the armor. |

`item.setArmorKnockbackResistance(amount)` sets knockback resistance on the selected chestplate.

## Example

```javascript
// Change an existing armor item.
ItemEvents.modification(event => {
	// Select a diamond chestplate and set knockback resistance.
	event.modify('minecraft:diamond_chestplate', item => {
		item.setArmorKnockbackResistance(0.25)
	})
})
```

To combine settings for `minecraft:diamond_chestplate`, add these lines at the start of the `item => { … }` callback.

- `item.setArmorProtection(11)`
- `item.setArmorToughness(4)`

## What it does

The chest-slot knockback resistance modifier reported 0.25.
