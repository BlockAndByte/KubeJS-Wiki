---
title: "Set a crafting remainder on an item"
topic_id: core.startup.crafting-remainder
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.crafting-remainder.example1
---

Save this in `kubejs/startup_scripts/crafting-remainder.js`. Restart the server.

## Syntax

`.containerItem(id)` sets the remainder on the item definition.

## Example

```javascript
// Choose the item registry and supply the registration callback.
StartupEvents.registry('item', event => {
	// Give the token a stack limit, fire resistance, rarity, a tag and a stick as its remainder.
	event.create('token').maxStackSize(8).fireResistant().rarity('rare').tag('kubejs:tokens').containerItem('minecraft:stick')
})
```

## What it does

The registered token reported a stick as its crafting remainder. It also reported the rare item tier, fire resistance, a maximum stack size of eight and membership in the tokens tag. This checks item properties. A custom recipe can handle its own remainders.
