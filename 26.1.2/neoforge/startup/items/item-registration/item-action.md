---
title: Check an item ability
topic_id: core.startup.item-action
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-action.example
section: Startup scripts
related:
  - core.startup.item-gaze-check
  - core.startup.item-piglin-check
  - core.startup.item-snow
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).canPerformAction(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:item_action'` | Registry name for the new entry. |
| `callback` | `(stack, ability) => { … }` | Determines whether the stack supports the requested action. |

`.canPerformAction(callback)` passes the stack and ability. Return `true` only when the ability name is `hoe_till`. This check queries the ability without tilling a block.

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:item_action with the settings below.
	event
		.create('kubejs:item_action')
		.canPerformAction((stack, ability) => ability.name() === 'hoe_till')
})
```

### Example with optional settings

Replace `event.create('kubejs:item_action')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:item_action').rarity('rare').fireResistant(true).glow(true).maxStackSize(8)`

- `.rarity('rare')` Uses the rare item name color.
- `.fireResistant(true)` Protects the dropped item from fire.
- `.glow(true)` Adds an enchantment glint.
- `.maxStackSize(8)` Limits a stack to eight items.

## What it does

The item ability check accepts `hoe_till` and rejects `axe_strip`.
