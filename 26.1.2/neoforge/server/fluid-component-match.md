---
title: Match fluid components exactly
topic_id: core.server.fluid-component-match
kind: guide
folders:
  - server_scripts
examples:
  - core.server.fluid-component-match.example
section: Server scripts
related:
  - core.server.fluid-types
  - core.server.fluid-filter
  - core.server.fluid-amounts
  - core.server.fluid-data
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click tuff with your main hand and check the server log.

```javascript
// Run the example when a player right-clicks tuff.
BlockEvents.rightClicked('minecraft:tuff', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Require the name Spring.
	const data = {'minecraft:custom_name':'Spring'}
	// Allow additional components.
	const normal = Fluid.ingredientOf(['minecraft:water'],data,false)
	// Require an exact component match.
	const strict = Fluid.ingredientOf(['minecraft:water'],data,true)
	// Give the named water a repair cost as well.
	const extra = Fluid.of('minecraft:water',250,{'minecraft:custom_name':'Spring','minecraft:repair_cost':2})
	// Compare plain water, named water, extra data and named lava.
	const samples = [Fluid.water(250),Fluid.of('minecraft:water',250,data),extra,Fluid.of('minecraft:lava',250,data)]
	console.info('RESULT fluidlimits.partial ' + samples.map(s => normal.test(s)).join('/'))
	console.info('RESULT fluidlimits.strict ' + samples.map(s => strict.test(s)).join('/'))
	console.info('RESULT fluidlimits.components ' + [extra.get('minecraft:custom_name').string,extra.get('minecraft:repair_cost')].join('/'))
})
```

## What it does

Both filters reject plain water and named lava. Both accept water with just the required name. Only the non-strict filter accepts the extra repair cost.
