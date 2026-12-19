---
title: "Drain a tagged fluid from a Forge tank"
topic_id: core.server.drain-forge-tank
kind: guide
folders:
  - server_scripts
examples:
  - core.server.drain-forge-tank.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/drain-forge-tank.js`

```javascript
// Drain a tagged fluid from a Forge tank.
ServerEvents.loaded(event => {
	const Tank = Java.loadClass('net.minecraftforge.fluids.capability.templates.FluidTank')
	const Action = Java.loadClass(
		'net.minecraftforge.fluids.capability.IFluidHandler$FluidAction'
	)
	const tank = new Tank(1000)
	// Pass the fluid and amount in millibuckets.
	const water = Fluid.of('minecraft:water', 750, { grade: 2 })
	// Drain a tagged fluid from a Forge tank.
	const sim = tank.fill(water, Action.SIMULATE)
	const before = tank.fluidAmount
	// Drain a tagged fluid from a Forge tank.
	const accepted = tank.fill(water, Action.EXECUTE)
	const state = tank.getFluid().copy()
	// Drain a tagged fluid from a Forge tank.
	const incompatible = tank.fill(Fluid.lava(100), Action.EXECUTE)
	// Drain a tagged fluid from a Forge tank.
	const plain = tank.fill(Fluid.water(100), Action.EXECUTE)
	// Drain a tagged fluid from a Forge tank.
	const remainder = tank.fill(water, Action.EXECUTE)
	const drained = tank[
		// Drain a tagged fluid from a Forge tank.
		'drain(int,net.minecraftforge.fluids.capability.IFluidHandler$FluidAction)'
	](300, Action.EXECUTE)
	console.info(
		'CORE1201 fill ' +
			[sim, before, accepted, state.amount, state.tag.getInt('grade')].join('/') +
			' END'
	)
	console.info(
		'CORE1201 filter ' + [incompatible, plain, remainder, water.amount].join('/') + ' END'
	)
	console.info(
		'CORE1201 drain ' +
			[drained.amount, drained.tag.getInt('grade'), tank.fluidAmount].join('/') +
			' END'
	)
})
```

## What it does

Draining 300 mB from the full tank returned 300 mB with the original grade tag and left 700 mB. The explicit signature used was `drain(int,net.minecraftforge.fluids.capability.IFluidHandler$FluidAction)`.
