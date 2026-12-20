---
title: "Adjust firework settings before creating a rocket"
topic_id: core.server.rocket-fields
kind: guide
folders:
  - server_scripts
examples:
  - core.server.rocket-fields.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/rocket-fields.js`

```javascript
// Adjust firework settings before creating a rocket.
ServerEvents.loaded(event => {
	const fire = Item.fireworks({})
	const e = fire.explosions.get(0)
	const defaults = [
		fire.flight,
		fire.lifetime,
		fire.explosions.size(),
		e.shape.type,
		e.trail,
		e.flicker,
		e.colors.size(),
		e.fadeColors.size()
	].join('/')
	fire.flight = 1
	fire.lifetime = 26
	e.flicker = true
	e.trail = true
	// Adjust firework settings before creating a rocket.
	const entity = fire.createFireworkRocket(event.server.overworld(), 4, 80, 4)
	const data = entity.nbt.FireworksItem.tag.Fireworks
	console.info('CORE1201 defaults ' + [defaults].join('/') + ' END')
	console.info(
		'CORE1201 modified ' +
			[
				data.Flight,
				entity.nbt.LifeTime,
				data.Explosions[0].Trail,
				data.Explosions[0].Flicker
			].join('/') +
			' END'
	)
})
```

## What it does

`Item.fireworks({})` started with flight 2, lifetime -1 and a single small-ball explosion with one color. Changing flight to 1 and lifetime to 26 and enabling trail and flicker on the explosion changed all four values in the created rocket’s NBT. A directly constructed `FireworksJS` object started with no explosions. `Item.fireworks({})` supplied one. Parsing a single star with flight 1 produced one explosion of type 2. A flight value of 3 passed to `Item.fireworks()` was preserved.
