---
title: Name a fluid stack
topic_id: core.server.fluid-data
kind: guide
folders:
  - server_scripts
examples:
  - core.server.fluid-data.example
section: Server scripts
related:
  - core.server.fluid-test
  - core.server.fluid-amounts
  - core.server.fluid-format-sized
  - core.server.fluid-format-string
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Fluid.of(id, components)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:water'` | Identifier of the fluid. |
| `components` | `data` | Components to add to the new stack. |

`Fluid.of(fluid, amount, data)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `fluid` | `'minecraft:water'` | Fluid to use. |
| `amount` | `500` | Volume of fluid in millibuckets. |
| `data` | `data` | Component data supplied alongside the item or fluid. |

`Fluid.of(id, components)` uses the default amount. To supply the amount, place it between the ID and the components.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Set the initial data value.
	const data = { 'minecraft:custom_name': 'Spring Water' }
	// Fluid ID, component values.
	const a = Fluid.of('minecraft:water', data)
	// Fluid ID, amount in mB, components.
	const b = Fluid.of('minecraft:water', 500, data)
	console.info(
		'fluid-data ' +
			(a.get('minecraft:custom_name').string +
				' ' +
				b.get('minecraft:custom_name').string +
				' ' +
				b.getAmount() +
				' ' +
				b.hoverName.string)
	)
})
```

## What it does

Both forms store **Spring Water** under `minecraft:custom_name`. The explicit amount is 500 mB. Reading the hover name still returned **Water**.
