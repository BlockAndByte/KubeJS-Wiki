---
title: "Register an item"
topic_id: core.startup.register-item
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.register-item.example1
---

Save this in `kubejs/startup_scripts/register-item.js`. Restart Minecraft and open a world.

## Syntax

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'item'` | Selects the item registry. |
| `callback` | `event => { … }` | Runs while the registry accepts new entries. |

`event.create(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'copper_token'` | Registry name for the new entry. |

## Example

```javascript
// Choose the item registry and run the callback during registration.
StartupEvents.registry('item', event => {
	// Register the item as kubejs:copper_token.
	event.create('copper_token')
})
```

### Example with optional settings

Replace `event.create('copper_token')` with the following expression. Keep the rest of the chain in place.

`event.create('copper_token').rarity('rare').fireResistant(true).glow(true).maxStackSize(8)`

- `.rarity('rare')` Uses the rare item name color.
- `.fireResistant(true)` Protects the dropped item from fire.
- `.glow(true)` Adds an enchantment glint.
- `.maxStackSize(8)` Limits a stack to eight items.

## What it does

Calling `event.create('copper_token')` registers `kubejs:copper_token`. No custom texture is included.

## Related tasks

- [Make an edible item](register-food.md)
- [Set texture layers](item-texture-layers.md)
- [Create a tool tier](farming-tier.md)
