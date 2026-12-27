---
title: "Set a tool's mining speed"
topic_id: core.startup.tool-speed
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.tool-speed.example1
---

Save this in `kubejs/startup_scripts/tool-speed.js`. Restart the server.

## Syntax

`event.create(id, type).tier(tier).attackDamageBaseline(attackDamageBaseline).attackDamageBonus(attackDamageBonus).speedBaseline(speedBaseline).speed(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'trial_a'` | Registry name for the new entry. |
| `type` | `'pickaxe'` | Selects the builder type. |
| `tier` | `'iron'` | Material tier to use. |
| `attackDamageBaseline` | `4` | Starting attack damage before bonuses. |
| `attackDamageBonus` | `5` | Additional attack damage supplied by the material. |
| `speedBaseline` | `-2` | Starting speed before modifiers. |
| `value` | `7` | Rate at which the operation runs. |

`.speed(value)` sets mining speed. The example keeps the attack speed baseline separate.

## Example

```javascript
// Choose the item registry and provide its callback.
StartupEvents.registry('item', event => {
	// Register the first pickaxe ID and type with an iron tier.
	event.create('trial_a','pickaxe').tier('iron')
		.attackDamageBaseline(4).attackDamageBonus(5).speedBaseline(-2).speed(7)
	// Register the second pickaxe ID and type with an iron tier.
	event.create('trial_b','pickaxe').tier('iron')
		.attackDamageBaseline(4).attackDamageBonus(5).speedBaseline(-2).speed(13)
})
```

### Example with optional settings

Replace `event.create('trial_a','pickaxe')` with the following expression. Keep the rest of the chain in place.

`event.create('trial_a','pickaxe').rarity('rare').fireResistant().glow(true)`

- `.rarity('rare')` Uses the rare item name color.
- `.fireResistant()` Protects the dropped item from fire.
- `.glow(true)` Adds an enchantment glint.

## What it does

The two iron pickaxes reported mining speeds of 7 and 13. Both reported an attack speed modifier of minus two from `speedBaseline(-2)`. Both also had an attack damage modifier of nine from the baseline of four plus a tier bonus of five.
