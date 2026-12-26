---
title: "Print sample recipes"
topic_id: core.server.print-recipe-samples
kind: guide
folders:
  - server_scripts
examples:
  - core.server.print-recipe-samples.example1
---

Save this in `kubejs/server_scripts/print-recipe-samples.js`. Restart Minecraft and open a world.

## Syntax

`event.printExamples(type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `type` | `'minecraft:crafting_shaped'` | Recipe type to look up. |

Pass the recipe type ID. Here `minecraft:crafting_shaped` selects shaped crafting recipes.

## Example

```javascript
// Look up sample recipes while the server loads recipes.
ServerEvents.recipes(event => {
	// Print examples for the vanilla shaped crafting type.
	event.printExamples('minecraft:crafting_shaped')
})
```

## What it does

The server log showed five randomly selected recipes and their JSON. Your selection can differ.
