---
title: Measure water and lava stacks
topic_id: core.server.fluid-amounts
kind: guide
folders:
  - server_scripts
examples:
  - core.server.fluid-amounts.example
section: Server scripts
related:
  - core.server.fluid-test
  - core.server.fluid-data
  - core.server.fluid-format-sized
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Fluid.water()`

`Fluid.water(amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `amount` | `250` | Amount of fluid to include. |

`Fluid.lava()`

`Fluid.lava(amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `amount` | `500` | Amount of fluid to include. |

`Fluid.of(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'minecraft:water'` | Fluid used to create the stack. |

`Fluid.of(id, amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:lava'` | Identifier of the fluid. |
| `amount` | `100` | Volume of fluid in millibuckets. |

`Fluid.water(amount)`, `Fluid.lava(amount)` and `Fluid.of(id, amount)` use millibuckets. The example also checks the defaults.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info(
		'fluid-amounts ' +
			[
				Fluid.water(),
				Fluid.lava(),
				Fluid.water(250),
				Fluid.lava(500),
				Fluid.of('minecraft:water'),
				// Fluid ID, amount in mB.
				Fluid.of('minecraft:lava', 100)
			]
				.map(f => f.id + '=' + f.getAmount())
				.join(', ')
	)
})
```

## What it does

The default water and lava stacks contain 1,000 mB each. Pass an amount to either shortcut or to `Fluid.of` to change it.

## Compare the example volumes

| Call | Volume in mB | Fraction of a 1,000 mB bucket |
| --- | ---: | ---: |
| `Fluid.water()` or `Fluid.lava()` | 1,000 | 1 |
| `Fluid.water(250)` | 250 | 1/4 |
| `Fluid.lava(500)` | 500 | 1/2 |
| `Fluid.of('minecraft:lava', 100)` | 100 | 1/10 |
