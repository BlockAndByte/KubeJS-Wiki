---
title: "Fill a Forge tank with a KubeJS fluid"
topic_id: core.server.fill-forge-tank
kind: guide
folders:
  - server_scripts
examples:
  - core.server.fill-forge-tank.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/fill-forge-tank.js`

## Syntax

`tank.fill(stack, action)` returns the accepted amount in millibuckets. `SIMULATE` previews the transfer and `EXECUTE` applies it.

## Example

```javascript
// Fill a Forge tank with a KubeJS fluid.
ServerEvents.loaded(event => {
	// Load the Forge tank type.
	const Tank = Java.loadClass('net.minecraftforge.fluids.capability.templates.FluidTank')
	// Load simulation and execution modes.
	const Action = Java.loadClass(
		'net.minecraftforge.fluids.capability.IFluidHandler$FluidAction'
	)
	// Allocate space for one bucket.
	const tank = new Tank(1000)
	// Pass the fluid and amount in millibuckets.
	const water = Fluid.of('minecraft:water', 750, { grade: 2 })
	// Fill a Forge tank with a KubeJS fluid.
	const sim = tank.fill(water, Action.SIMULATE)
	// Read the amount after simulation.
	const before = tank.fluidAmount
	// Fill a Forge tank with a KubeJS fluid.
	const accepted = tank.fill(water, Action.EXECUTE)
	// Copy the contents after filling.
	const state = tank.getFluid().copy()
	// Fill a Forge tank with a KubeJS fluid.
	const incompatible = tank.fill(Fluid.lava(100), Action.EXECUTE)
	// Fill a Forge tank with a KubeJS fluid.
	const plain = tank.fill(Fluid.water(100), Action.EXECUTE)
	// Fill a Forge tank with a KubeJS fluid.
	const remainder = tank.fill(water, Action.EXECUTE)
	// Drain 300 mB and keep the returned stack.
	const drained = tank[
		// Fill a Forge tank with a KubeJS fluid.
		'drain(int,net.minecraftforge.fluids.capability.IFluidHandler$FluidAction)'
	](300, Action.EXECUTE)
	console.info(
		'fill ' +
			[sim, before, accepted, state.amount, state.tag.getInt('grade')].join('/')
	)
	console.info(
		'filter ' + [incompatible, plain, remainder, water.amount].join('/')
	)
	console.info(
		'drain ' +
			[drained.amount, drained.tag.getInt('grade'), tank.fluidAmount].join('/')
	)
})
```

## What it does

A 1,000 mB tank reported room for 750 mB in simulation and stayed empty. Executing the fill added 750 mB of tagged water. The tank rejected lava and water without the tag. A second identical fill added only the remaining 250 mB.
