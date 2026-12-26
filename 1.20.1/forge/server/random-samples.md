---
title: "Print sample recipes"
topic_id: core.recipes.random-samples
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.random-samples.example1
---

Save this in `kubejs/server_scripts/random-samples.js`. Start the server.

## Syntax

`event.printExamples(type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `type` | `'minecraft:crafting_shaped'` | Recipe type to look up. |

Pass a recipe type to sample its recipes.

## Example

```javascript
// Inspect the recipes during loading.
ServerEvents.recipes(event=>{
	// Request examples of the shaped crafting type.
	event.printExamples('minecraft:crafting_shaped')
})
```

## What it does

This printed five randomly selected shaped recipe IDs and their JSON. The selection can change on the next load.
