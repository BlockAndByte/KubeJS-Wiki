---
title: "Set a firework rocket's lifetime"
topic_id: core.server.rocket-lifetime
kind: guide
folders:
  - server_scripts
examples:
  - core.server.rocket-lifetime.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/rocket-lifetime.js`

## Syntax

`rocket.setLifetimeKJS(ticks)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `ticks` | `70` | Length of time in ticks. |

Set the lifetime on the constructed rocket and compare `LifeTime` before and after.

## Example

```javascript
// Set a firework rocket's lifetime.
ServerEvents.loaded(event => {
	// Configure the shapes and initial lifetime.
	const options = Item.fireworks({
		flight: 3,
		lifetime: 40,
		explosions: [
			{
				shape: 'star',
				trail: true,
				flicker: true,
				colors: [0xff0000, 0xff0000],
				fadeColors: [0x0000ff]
			},
			{ shape: 'large_ball' },
			{ shape: 'creeper' },
			{ shape: 'burst' },
			{ shape: 'unknown' }
		]
	})
	// Set a firework rocket's lifetime.
	const rocket = options.createFireworkRocket(event.server.overworld(), 2, 85, 3)
	// Read the lifetime before changing it.
	const first = rocket.nbt.LifeTime
	rocket.setLifetimeKJS(70)
	// Inspect the explosions stored in the rocket.
	const list = rocket.nbt.FireworksItem.tag.Fireworks.Explosions
	// Select the first explosion for its flags and colors.
	const star = list[0]
	console.info(
		'rocket ' +
			[
				first,
				rocket.nbt.LifeTime,
				rocket.isInvisible(),
				rocket.x,
				rocket.y,
				rocket.z
			].join('/')
	)
	console.info(
		'shapes ' +
			[star.Type, list[1].Type, list[2].Type, list[3].Type, list[4].Type].join('/')
	)
	console.info(
		'flags ' +
			[
				star.Trail,
				star.Flicker,
				star.Colors.length,
				star.FadeColors.length,
				list[4].Colors.length
			].join('/')
	)
})
```

## What it does

Calling `options.createFireworkRocket(level, 2, 85, 3)` created an invisible rocket at the supplied position. Its initial LifeTime of 40 became 70 after `rocket.setLifetimeKJS(70)`. Creating the object alone does not launch it.
