---
title: Read SAG Mill output options
topic_id: addon.kubejs-enderio.enderio-sag-flags
kind: guide
addon_id: kubejs-enderio
folders:
  - server_scripts
examples:
  - addon.kubejs-enderio.enderio-sag-flags.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Read the chance and optional flag separately.

## Syntax

`SagMillOutput.of(stack, chance, optional)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `Item.of('minecraft:bone_meal', 6)` | Item stack to use. |
| `chance` | `0.25` | Chance of producing this result, expressed as a fraction. |
| `optional` | `true` | Marks this mill output as optional. |

`SagMillOutput.of(stack, chance, optional)` Supply the result stack, chance as a fraction and optional flag.

## Example

```javascript
// Run once on the first player tick after the script loads.
let sagflagsChecked = false

// Read the chance and optional flag separately.
PlayerEvents.tick(event => {
	if (sagflagsChecked) return
	sagflagsChecked = true
	// Create an optional output with a one-in-four chance.
	// SagMillOutput.of: output, chance, optional output. Item.of: item, count.
	const output = SagMillOutput.of(Item.of('minecraft:bone_meal', 6), 0.25, true)
	console.info('Mill options ' + output.chance() + '/' + output.optional)
})
```

## What it does

The chance is 0.25 and the optional flag is true. This example inspects the output without adding a recipe.

## SAG mill outputs

A stack alone produced chance 1 and an optional flag of false. Passing 0.25 changed only the chance. Passing 0.5 and true set both. Read the flag with `isOptional()`.
