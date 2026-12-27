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

`event.create(id).maxStackSize(count).fireResistant().rarity(rarity).tag(tag).containerItem(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `create.id` | `'token'` | Registry name for the new entry. |
| `count` | `8` | Largest number of items permitted in one stack. |
| `rarity` | `'rare'` | Rarity assigned to the entry. |
| `tag` | `'kubejs:tokens'` | Identifies the tag. |
| `containerItem.id` | `'minecraft:stick'` | Item identifier used by the builder. |

`.containerItem(id)` sets the remainder on the item definition.

## Example

```javascript
// Choose the item registry and supply the registration callback.
StartupEvents.registry('item', event => {
	// Give the token a stack limit, fire resistance, rarity, a tag and a stick as its remainder.
	event.create('token').maxStackSize(8).fireResistant().rarity('rare').tag('kubejs:tokens').containerItem('minecraft:stick')
})
```

### Example with optional settings

Replace `event.create('token')` with the following expression. Keep the rest of the chain in place.

`event.create('token').glow(true)`

- `.glow(true)` Adds an enchantment glint.

## What it does

The registered token reported a stick as its crafting remainder. It also reported the rare item tier, fire resistance, a maximum stack size of eight and membership in the tokens tag. This checks item properties. A custom recipe can handle its own remainders.
