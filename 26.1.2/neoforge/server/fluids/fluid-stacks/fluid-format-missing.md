---
title: Detect an unknown fluid ID
topic_id: core.server.fluid-format-missing
kind: guide
folders:
  - server_scripts
examples:
  - core.server.fluid-format-missing.example
section: Server scripts
related:
  - core.server.fluid-copy
  - core.server.fluid-copy-amount
  - core.server.fluid-registry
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
| `ingredientOfString` | `'minecraft:missing_fluid'` | Ingredient expression to parse. |

Runs when the server finishes loading.

`Fluid.ingredientOfString('minecraft:missing_fluid')` Store the ingredient of string result in parsed.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the ingredient of string result in parsed.
	const parsed = Fluid.ingredientOfString('minecraft:missing_fluid')
	console.info('fluid-format-missing ' + parsed.success)
})
```

## What it does

Parsing an unregistered fluid ID returns an unsuccessful result. Check `.success` before reading `.orThrow`.
