---
title: "Allow an extra item to accept an enchantment"
topic_id: core.startup.additional-enchantable
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.additional-enchantable.example1
---

Save this in `kubejs/startup_scripts/additional-enchantable.js`. Restart the server.

Run one example per registry ID. Other articles reuse this ID with different callbacks.

## Syntax

`event.create(id).weapon().maxLevel(maxLevel).canEnchant(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'guard'` | Registry name for the new entry. |
| `maxLevel` | `3` | Highest permitted level. |
| `callback` | `stack => { … }` | Decides whether the item can receive this enchantment. |

`.canEnchant(callback)` checks an additional stack against the callback alongside the weapon category.

## Example

```javascript
// Select the enchantment registry and supply a callback.
StartupEvents.registry('enchantment', event => {
	// Create a weapon enchantment with three levels.
	event.create('guard').weapon().maxLevel(3)
		.canEnchant(stack => stack.id === 'minecraft:stick')
})
```

## What it does

The weapon category still accepts a diamond sword. The callback adds sticks to the accepted items. An apple remains ineligible.
