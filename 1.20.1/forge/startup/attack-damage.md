---
title: "Set an attack damage modifier"
topic_id: core.startup.attack-damage
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.attack-damage.example1
---

Save this in `kubejs/startup_scripts/attack-damage.js`. Restart the server.

## Syntax

`item.setAttackDamage(amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `amount` | `6` | Attack damage to assign. |

`item.setAttackDamage(amount)` changes the main-hand modifier. The reported amount is the modifier value.

## Example

```javascript
// Modify the registered tool.
ItemEvents.modification(event => {
	// Select a diamond hoe and change its main-hand modifier.
	event.modify('minecraft:diamond_hoe', item => {
		item.setAttackDamage(6)
	})
})
```

To combine settings for `minecraft:diamond_hoe`, add these lines at the start of the `item => { … }` callback.

- `item.setAttackSpeed(-2)`
- `item.maxDamage = 750`

## What it does

The main-hand modifier on the hoe reported six. The offhand collection was empty.

## Issues

> Assigning to `item.attackDamage` failed during startup on this hoe. The explicit setter worked.
