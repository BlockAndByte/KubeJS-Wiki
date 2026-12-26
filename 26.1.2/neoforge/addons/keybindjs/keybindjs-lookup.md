---
title: Look up a key mapping
topic_id: addon.keybindjs.keybindjs-lookup
kind: guide
addon_id: keybindjs
folders:
  - client_scripts
examples:
  - addon.keybindjs.keybindjs-lookup.example
section: Addons
---

**Folder** [`kubejs/client_scripts/`](../../client/index.md)

Read the jump mapping once after joining a world.

## Syntax

`KeyBindUtil.getKeyMapping(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'key.jump'` | Key binding to look up. |

`KeyBindUtil.getKeyMapping(id)` expects the exact action ID. Check for a mapping before reading its category.

## Example

```javascript
// Avoid printing the mapping on every tick.
let checkedJump = false

// Check the binding once a player is available.
ClientEvents.tick(event => {
	if (checkedJump || !Client.player) return
	checkedJump = true
	// Look up the action by its exact name.
	const jump = KeyBindUtil.getKeyMapping('key.jump')
	if (jump) console.info('Jump category ' + jump.category.id())
})
```

## What it does

The jump action belonged to the movement category. Use the exact action name. The uppercase form returned no mapping.
