---
title: List the available key names
topic_id: addon.keybindjs.keybindjs-list
kind: guide
addon_id: keybindjs
folders:
  - client_scripts
examples:
  - addon.keybindjs.keybindjs-list.example
section: Addons
---

**Folder** [`kubejs/client_scripts/`](../../client/index.md)

Inspect the action names available to a client script.

## Syntax

`KeyBindUtil.allKeyName` returns display labels paired with IDs. For exact IDs, use [the mapping list](keybindjs-ids.md).

## Example

```javascript
// Print the list once during this script load.
let listedKeys = false

// Wait until the player joins the world.
ClientEvents.tick(event => {
	if (listedKeys || !Client.player) return
	listedKeys = true
	// Read the names registered in this client.
	const names = KeyBindUtil.allKeyName
	console.info('Key names ' + Array.from(names).join(', '))
	console.info('Includes jump ' + Array.from(names).includes('key.jump'))
})
```

## What it does

Each entry paired a display label with an action ID. The jump action was present, but `includes('key.jump')` returned false because it compares the entire entry. Use `KeyBindUtil.allKeyMappings` and `mapping.name` to compare bare IDs.
