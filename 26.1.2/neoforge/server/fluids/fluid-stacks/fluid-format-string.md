---
title: Parse a water ingredient
topic_id: core.server.fluid-format-string
kind: guide
folders:
  - server_scripts
examples:
  - core.server.fluid-format-string.example
section: Server scripts
related:
  - core.server.fluid-data
  - core.server.fluid-format-sized
  - core.server.fluid-parse-units
  - core.server.fluid-holder
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`Fluid.ingredientOfString(ingredientOfString)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `ingredientOfString` | `'minecraft:water'` | Ingredient expression to parse. |

Runs when the server finishes loading.

`Fluid.ingredientOfString('minecraft:water')` Store the ingredient of string result in parsed.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the ingredient of string result in parsed.
	const parsed = Fluid.ingredientOfString('minecraft:water')
	console.info('fluid-format-string ' + parsed.success)
})
```

## What it does

Parses the water ID and checks that the result succeeded.
