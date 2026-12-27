---
title: "Register an edible item"
topic_id: core.startup.register-food
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.register-food.example1
---

Make a pear with four hunger points.

Save this in `kubejs/startup_scripts/register-food.js`. Restart Minecraft and open a world.

## Syntax

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'item'` | Selects the item registry. |
| `callback` | `event => { … }` | Receives the registry event during startup. |

`event.create(id).food(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'pear'` | Registers the item as kubejs:pear. |
| `callback` | `food => { … }` | Configures the food builder at registration. |

`food.nutrition(nutrition).saturation(modifier)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `nutrition` | `4` | Sets hunger points. |
| `modifier` | `0.5` | Multiplies twice the nutrition to determine saturation. |

## Example

```javascript
// Choose the registry and supply the creation callback.
StartupEvents.registry('item', event => {
  event.create('pear').food(food => food.nutrition(4).saturation(0.5))
})
```

### Example with optional settings

Replace `event.create('pear')` with the following expression. Keep the rest of the chain in place.

`event.create('pear').rarity('rare').fireResistant(true).glow(true).maxStackSize(8)`

- `.rarity('rare')` Uses the rare item name color.
- `.fireResistant(true)` Protects the dropped item from fire.
- `.glow(true)` Adds an enchantment glint.
- `.maxStackSize(8)` Limits a stack to eight items.

## What it does

The pear’s food component reported 4 nutrition and 4 saturation points.

## Related tasks

- [Observe apple consumption](../server/food-eaten.md)
- [Change an existing food](modify-food.md)
