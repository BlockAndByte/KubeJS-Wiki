---
title: "Add a tagged item in JEI"
topic_id: core.client.jei-add-items
kind: guide
folders:
  - client_scripts
examples:
  - core.client.jei-add-items.example1
---

Requires Just Enough Items 15.75.0.244 and MezzConfig 0.7.5. Disable REI for this setup.

Save this in `kubejs/client_scripts/jei-add-items.js`. Restart Minecraft.

Install [the subtype script](jei-subtypes.md) alongside this file.

## Syntax

`event.add(stack)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `Item.of('minecraft:stick', {grade: 2})` | Item stack to use. |

`event.add(stack)` lists the tagged stack. The subtype script tells JEI to distinguish the two grades.

## Example

```javascript
// Add a stick variant to JEI.
JEIEvents.addItems(event => {
	// Give the base item followed by its NBT data.
	event.add(Item.of('minecraft:stick', {grade: 2}))
})
```

## What it does

JEI lists two sticks, one without a grade and one with `grade: 2`.
