---
title: "Set an attack speed modifier"
topic_id: core.startup.attack-speed
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.attack-speed.example1
---

Save this in `kubejs/startup_scripts/attack-speed.js`. Restart the server.

## Syntax

`item.setAttackSpeed(amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `amount` | `-2` | Attack speed to assign. |

`item.setAttackSpeed(amount)` sets the main-hand speed modifier. A negative modifier reduces speed.

## Example

```javascript
// Modify the registered tool.
ItemEvents.modification(event => {
	// Select the hoe and adjust the speed modifier.
	event.modify('minecraft:diamond_hoe', item => {
		item.setAttackSpeed(-2)
	})
})
```

To combine settings for `minecraft:diamond_hoe`, add these lines at the start of the `item => { … }` callback.

- `item.setAttackDamage(6)`
- `item.maxDamage = 750`

## What it does

The main-hand attack speed modifier reported minus two.
