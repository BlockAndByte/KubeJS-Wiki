---
title: Compute a name from a stack
topic_id: core.startup.item-custom-name
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-custom-name.example
section: Startup scripts
related:
  - core.startup.item-jukebox
  - core.startup.item-rarity
  - core.startup.item-repair
  - core.startup.item-glow
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).name(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:item_custom_name'` | Registry name for the new entry. |
| `callback` | `stack => { … }` | Calculates the name shown for the current stack. |

`stack.getCount()`

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:item_custom_name with the settings below.
	event.create('kubejs:item_custom_name').name(stack => Text.of('Harvest ' + stack.getCount()))
})
```

### Example with optional settings

Replace `event.create('kubejs:item_custom_name')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:item_custom_name').rarity('rare').fireResistant(true).glow(true).maxStackSize(8)`

- `.rarity('rare')` Uses the rare item name color.
- `.fireResistant(true)` Protects the dropped item from fire.
- `.glow(true)` Adds an enchantment glint.
- `.maxStackSize(8)` Limits a stack to eight items.

## What it does

The callback reads the stack count. One item returns the name `Harvest 1`.
