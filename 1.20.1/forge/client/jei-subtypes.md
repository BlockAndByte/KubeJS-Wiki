---
title: "Distinguish JEI items by NBT"
topic_id: core.client.jei-subtypes
kind: guide
folders:
  - client_scripts
examples:
  - core.client.jei-subtypes.example1
---

Requires Just Enough Items 15.75.0.244 and MezzConfig 0.7.5. Disable REI for this setup.

Save this in `kubejs/client_scripts/jei-subtypes.js`. Restart Minecraft.

## Syntax

`event.useNBTKey(item, key)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:stick'` | Item or stack to use. |
| `key` | `'grade'` | NBT field used to distinguish entries. |

`event.useNBTKey(item, key)` tells JEI which NBT field distinguishes stacks of this item.

## Example

```javascript
// Choose how JEI distinguishes variants.
JEIEvents.subtypes(event => {
	// Distinguish sticks by the value of the grade tag.
	event.useNBTKey('minecraft:stick', 'grade')
})
```

## What it does

JEI uses the `grade` tag to distinguish stick variants. Pair this with [the tagged stick example](jei-add-items.md). The ordinary stick and a stick with grade 2 appeared as separate entries. Defining a subtype alone does not add a stack.
