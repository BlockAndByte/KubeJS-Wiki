---
title: "Repeat a random choice with a seed"
topic_id: core.server.seeded-choice
kind: guide
folders:
  - server_scripts
examples:
  - core.server.seeded-choice.example1
---

Save this in `kubejs/server_scripts/seeded-choice.js`. Start the server.

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`Utils.newRandom(seed)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `seed` | `42` | Initial seed for the random sequence. |

Runs when the server finishes loading.

`Utils.newRandom(42)` Reuse the same seed to repeat a sequence of choices.

## Example

```javascript
// Compare two generators when the server loads.
ServerEvents.loaded(event => {
	// Create a writable list of item IDs.
	const items = Utils.newList()
	items.add('minecraft:oak_log')
	items.add('minecraft:birch_log')
	// Reuse the same seed to repeat a sequence of choices.
	const first = Utils.newRandom(42)
	// Start a second generator with the same seed.
	const second = Utils.newRandom(42)
	// Use the generator to choose from the list of item IDs.
	const pick = random => Utils.randomOf(random, items)
	// Draw one item from each generator.
	const a = pick(first)
	// Use the second generator for comparison.
	const b = pick(second)
	console.info(a + ' / ' + b)
})
```

## What it does

Both generators started with seed 42 and selected birch from the same ordered list. Passing an empty list to `Utils.randomOf` returned null. Repeated calls to `Utils.getRandom()` returned the same generator.
