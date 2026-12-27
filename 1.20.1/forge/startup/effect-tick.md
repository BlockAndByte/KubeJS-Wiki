---
title: "Run a callback on each effect tick"
topic_id: core.startup.effect-tick
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.effect-tick.example1
---

Save this in `kubejs/startup_scripts/effect-tick.js`. Restart the server.

## Syntax

`event.create(id).category(category).effectTick(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'heart'` | Registry name for the new entry. |
| `category` | `'beneficial'` | Category assigned to the entry. |
| `callback` | `(mob,amplifier) => { … }` | Runs when the active status effect ticks. |

## Example

```javascript
// Choose the status effect registry and supply its callback.
StartupEvents.registry('mob_effect', event => {
	// Register a beneficial effect.
	event.create('heart').category('beneficial')
		// Receive the affected entity and the amplifier.
		.effectTick((mob,amplifier) => {
			// Store the incremented pulse count under pulses.
			mob.persistentData.putInt('pulses',mob.persistentData.getInt('pulses')+1)
			// Save the current strength under amplifier.
			mob.persistentData.putInt('amplifier',amplifier)
		})
})
```

### Example with optional settings

Replace `event.create('heart')` with the following expression. Keep the rest of the chain in place.

`event.create('heart').color(0x12ab34)`

- `.color(0x12ab34)` Uses the effect color #12AB34.

## What it does

A pig with this effect for eight ticks accumulated eight pulses. The callback received amplifier one on the tested effect. The registered effect kept the harmful category selected by its builder.
