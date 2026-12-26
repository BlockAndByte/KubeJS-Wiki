---
title: "Select enchantment equipment slots"
topic_id: core.startup.enchant-slots
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.enchant-slots.example1
---

Save this in `kubejs/startup_scripts/enchant-slots.js`. Restart the server.

## Syntax

`event.create(id).breakable().slots(names)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'second_hand'` | Registry name for the new entry. |
| `names` | `['offhand']` | Equipment slots where the enchantment applies. |

`.slots(names)` limits the equipment slots considered by the enchantment.

## Example

```javascript
// Pass the enchantment registry and registration callback.
StartupEvents.registry('enchantment',event=>{
	// Limit this enchantment's slot lookup to the off hand.
	event.create('second_hand').breakable().slots(['offhand'])
})
```

## What it does

With both hands occupied, the enchantment returned only the stick in the off hand from its slot lookup.
