---
title: Filter fluids by namespace or name
topic_id: core.server.fluid-pattern
kind: guide
folders:
  - server_scripts
examples:
  - core.server.fluid-pattern.example
section: Server scripts
related:
  - core.server.fluid-copy-amount
  - core.server.fluid-format-missing
  - core.server.fluid-registry
  - core.server.fluid-types
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click deepslate bricks with your main hand and check the server log.

## Syntax

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:deepslate_bricks'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`event.hand.name()`

## Example

```javascript
// Run the example when a player right-clicks deepslate bricks.
// Match minecraft:deepslate_bricks, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:deepslate_bricks', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Load the namespace filter.
	const Namespace = Java.loadClass('dev.latvian.mods.kubejs.fluid.NamespaceFluidIngredient')
	// Load the regular expression filter.
	const Regex = Java.loadClass('dev.latvian.mods.kubejs.fluid.RegExFluidIngredient')
	// Load the pattern compiler.
	const Pattern = Java.loadClass('java.util.regex.Pattern')
	// Select the Minecraft namespace.
	const vanilla = new Namespace('minecraft')
	// Use a missing namespace as a comparison.
	const missing = new Namespace('absent_test_namespace')
	// Match names ending in water.
	const water = new Regex(Pattern.compile('water$'))
	// Compare two amounts of water with lava.
	const samples = [Fluid.water(1), Fluid.water(1000), Fluid.lava(50)]
	console.info('RESULT fluidpatterns.simple ' + [vanilla.simple,water.simple].join('/'))
	console.info('RESULT fluidpatterns.namespaces ' + samples.map(v => vanilla.test(v) && !missing.test(v)).join('/'))
	console.info('RESULT fluidpatterns.regex ' + samples.map(v => water.test(v)).join('/'))
})
```

## What it does

Both filters report that they are simple. All three samples belong to the Minecraft namespace. The name pattern accepts both water samples and excludes lava.
