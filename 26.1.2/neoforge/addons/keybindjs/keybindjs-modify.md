---
title: Change a registered key
topic_id: addon.keybindjs.keybindjs-modify
kind: guide
addon_id: keybindjs
folders:
  - client_scripts
examples:
  - addon.keybindjs.keybindjs-modify.example
section: Addons
---

**Folder** [`kubejs/client_scripts/`](../../client/index.md)

Give a custom KeyBindJS action a new default key, modifier and category.

## Syntax

`KeyBindUtil.ToKeyMapping(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'key.audit.a'` | Identifies the entry. |

Register the mapping before looking it up with `KeyBindUtil.ToKeyMapping(id)`. In the modify callback, supply that mapping first and the new key, modifier or category second.

## Example

```javascript
// Register the initial action
KeyBindJSEvents.register(event => {
	// Start with key code 290
	// ID, builder type.
	event.create('key.audit.a', 290)
})
// Update the mapping after registration
KeyBindJSEvents.modify(event => {
	// Find the action by its name
	const key = KeyBindUtil.ToKeyMapping('key.audit.a')
	// Set both the current and default key
	// Key mapping, key code.
	event.modifyKey(key, 298)
	// Require Control
	// Key mapping, key modifier.
	event.modifyModifier(key, KeyModifier.CONTROL)
	// Group this action with movement controls
	// Key mapping, category.
	event.modifyCategory(key, 'minecraft:movement')
})
```

## What it does

The mapping uses key code `298` with Control. Both the current and default key codes change.
