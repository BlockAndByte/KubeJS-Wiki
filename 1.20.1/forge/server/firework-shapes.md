---
title: "Choose firework explosion shapes"
topic_id: core.server.firework-shapes
kind: guide
folders:
  - server_scripts
examples:
  - core.server.firework-shapes.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/firework-shapes.js`

## Syntax

`Item.fireworks(options)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `options` | <details class="argument-value"><summary>View object</summary><code>{&#10;  flight: 3,&#10;  lifetime: 40,&#10;  explosions: [&#10;    {&#10;      shape: 'star',&#10;      trail: true,&#10;      flicker: true,&#10;      colors: [0xff0000, 0xff0000],&#10;      fadeColors: [0x0000ff]&#10;    },&#10;    { shape: 'large_ball' },&#10;    { shape: 'creeper' },&#10;    { shape: 'burst' },&#10;    { shape: 'unknown' }&#10;  ]&#10;}</code></details> | Settings for the firework display. |

Supply a list of explosions. Each entry selects a shape and can specify trail, flicker and colors.

## Example

```javascript
// Choose firework explosion shapes.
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
	// Choose firework explosion shapes.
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

The stored type codes were 2 for star, 1 for large_ball, 3 for creeper and 4 for burst. The unknown name fell back to type 0, a small ball. The star kept its trail and flicker flags, one color after deduplication and one fade color. The shape names are `SMALL_BALL`, `LARGE_BALL`, `STAR`, `CREEPER` and `BURST`. All five names resolved to their original values.
