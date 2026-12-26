---
title: "Hide or remove a control"
topic_id: addon.keybindjs.hide-or-remove-a-control
kind: guide
addon_id: keybindjs
section: Addons
folders:
  - client_scripts
examples:
  - addon.keybindjs.hide-or-remove-a-control.example1
---

Requires [KeyBindJS 2101-1.0.1](overview.md).

Save this in `kubejs/client_scripts/keybindjs_hide-or-remove-a-control.js`. Restart Minecraft.

## Syntax

`event.addHideKey(name)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `name` | `'key.smoothCamera'` | Name used to identify the entry. |

`event.remove(name)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `name` | `'key.spectatorOutlines'` | Name used to identify the entry. |

`addHideKey(name)` hides a control from the list. `remove(name)` also clears its key assignment. Use the action’s translation key.

## Example

```javascript
// Change the actions listed in the controls menu.
KeyBindJSEvents.modify(event => {
	// Hide the cinematic camera entry.
	event.addHideKey('key.smoothCamera')
	// Unbind the spectator outlines action and remove its entry.
	event.remove('key.spectatorOutlines')
})
```

## What it does

The client omitted both actions from its controls list and kept sprint available. The spectator outlines control was unbound.
