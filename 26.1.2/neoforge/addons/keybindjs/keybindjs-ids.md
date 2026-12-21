---
title: List key mapping IDs
topic_id: addon.keybindjs.keybindjs-ids
kind: guide
addon_id: keybindjs
folders:
  - client_scripts
examples:
  - addon.keybindjs.keybindjs-ids.example
section: Addons
---

**Folder** [`kubejs/client_scripts/`](../../client/index.md)

Get the action IDs without the display labels.

## Syntax

Read `KeyBindUtil.allKeyMappings` and extract `mapping.name` to compare exact IDs without display labels.

## Example

```javascript
// List the IDs once for this script load.
let loggedIds = false

// Read the bindings after the player joins.
ClientEvents.tick(event => {
	if (loggedIds || !Client.player) return
	loggedIds = true
	// Read the name from each mapping.
	const ids = Array.from(KeyBindUtil.allKeyMappings).map(mapping => String(mapping.name))
	console.info('Mapping IDs ' + ids.join(', '))
	console.info('Has jump ID ' + ids.includes('key.jump'))
})
```

## What it does

The list contained the exact ID `key.jump`. Use this form when comparing IDs. The separate `getAllKeyName()` method includes a display label in each reported entry.
