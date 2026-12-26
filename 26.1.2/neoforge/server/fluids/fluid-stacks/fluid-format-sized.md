---
title: Parse a fluid amount
topic_id: core.server.fluid-format-sized
kind: guide
folders:
  - server_scripts
examples:
  - core.server.fluid-format-sized.example
section: Server scripts
related:
  - core.server.fluid-amounts
  - core.server.fluid-data
  - core.server.fluid-format-string
  - core.server.fluid-parse-units
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`Fluid.sizedIngredientOfString(sizedIngredientOfString)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `sizedIngredientOfString` | `'500x minecraft:water'` | Fluid expression including the required quantity. |

Runs when the server finishes loading.

`Fluid.sizedIngredientOfString('500x minecraft:water')` Store the sized ingredient of string result in parsed.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the sized ingredient of string result in parsed.
	const parsed = Fluid.sizedIngredientOfString('500x minecraft:water')
	console.info('fluid-format-sized ' + parsed.success)
})
```

## What it does

Parses `500x minecraft:water` successfully. The quantity is in millibuckets.
