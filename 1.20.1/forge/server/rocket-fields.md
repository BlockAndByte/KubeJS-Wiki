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

`kubejs/server_scripts/rocket-fields.js`

## Syntax

`fire.createFireworkRocket(level, x, y, z)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `level` | `event.server.overworld()` | World where the operation takes place. |
| `x` | `4` | X coordinate. |
| `y` | `80` | Y coordinate. |
| `z` | `4` | Z coordinate. |

Pass the Overworld and the position where the rocket is created. Read its NBT to check the settings.

## Example

```javascript
// Adjust firework settings before creating a rocket.
ServerEvents.loaded(event => {
	// Build the default firework settings.
	const fire = Item.fireworks({})
	// Select the first explosion.
	const e = fire.explosions.get(0)
	// Record the original settings.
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
	// Read the stored firework data.
	const data = entity.nbt.FireworksItem.tag.Fireworks
	console.info('defaults ' + [defaults].join('/'))
	console.info(
		'modified ' +
			[
				data.Flight,
				entity.nbt.LifeTime,
				data.Explosions[0].Trail,
				data.Explosions[0].Flicker
			].join('/')
	)
})
```

## What it does

`Item.fireworks({})` started with flight 2, lifetime -1 and a single small-ball explosion with one color. Changing flight to 1 and lifetime to 26 and enabling trail and flicker on the explosion changed all four values in the created rocket’s NBT. A directly constructed `FireworksJS` object started with no explosions. `Item.fireworks({})` supplied one. Parsing a single star with flight 1 produced one explosion of type 2. A flight value of 3 passed to `Item.fireworks()` was preserved.
