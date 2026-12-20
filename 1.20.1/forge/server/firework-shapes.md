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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/firework-shapes.js`

```javascript
// Choose firework explosion shapes.
ServerEvents.loaded(event => {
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
	const first = rocket.nbt.LifeTime
	rocket.setLifetimeKJS(70)
	const list = rocket.nbt.FireworksItem.tag.Fireworks.Explosions
	const star = list[0]
	console.info(
		'CORE1201 rocket ' +
			[
				first,
				rocket.nbt.LifeTime,
				rocket.isInvisible(),
				rocket.x,
				rocket.y,
				rocket.z
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 shapes ' +
			[star.Type, list[1].Type, list[2].Type, list[3].Type, list[4].Type].join('/') +
			' END'
	)
	console.info(
		'CORE1201 flags ' +
			[
				star.Trail,
				star.Flicker,
				star.Colors.length,
				star.FadeColors.length,
				list[4].Colors.length
			].join('/') +
			' END'
	)
})
```

## What it does

The stored type codes were 2 for star, 1 for large_ball, 3 for creeper and 4 for burst. The unknown name fell back to type 0, a small ball. The star kept its trail and flicker flags, one color after deduplication and one fade color. The shape names are `SMALL_BALL`, `LARGE_BALL`, `STAR`, `CREEPER` and `BURST`. All five names resolved to their original values.
