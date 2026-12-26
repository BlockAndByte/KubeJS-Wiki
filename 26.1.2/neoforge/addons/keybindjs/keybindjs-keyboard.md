---
title: Register a keyboard shortcut
topic_id: addon.keybindjs.register-key
kind: guide
addon_id: keybindjs
folders:
  - client_scripts
examples:
  - addon.keybindjs.register-key.example
section: Addons
---

**Folder** [`kubejs/client_scripts/`](../../client/index.md)

Register a Shift shortcut in the movement category with KeyBindJS.

## Syntax

`event.create(name, keyCode, category).addModifier(modifier)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `name` | `'key.audit.b'` | Name used to identify the entry. |
| `keyCode` | `300` | Key code assigned to this binding. |
| `category` | `'minecraft:movement'` | Category used to group this binding. |
| `modifier` | `KeyModifier.SHIFT` | Modifier to attach. |

`event.create(name, keyCode, category)` defines the mapping. Chain `.addModifier(KeyModifier.SHIFT)` to require Shift.

## Example

```javascript
// Add a keyboard mapping with the Shift modifier
KeyBindJSEvents.register(event => {
	// Assign key code 300 to the new action
	// Name, key code, category.
	event.create('key.audit.b', 300, 'minecraft:movement').addModifier(KeyModifier.SHIFT)
})
```

## What it does

The new keyboard mapping uses code `300` and requires Shift. Registration defines the shortcut. A separate callback supplies its action. In a separate test with an unmodified shortcut, `firstKeyPress` fired once while `keyPress` repeated as the mapping stayed down. Opening the creative inventory released the mapping and fired `keyRelease` once. This checks the in-game mapping state.

## Return to the game after Alt+Tab

An unmodified F8 mapping was up while another window had focus. After switching back, holding F8 again fired `firstKeyPress` once, `keyPress` repeatedly and `keyRelease` once on release. Minecraft was set to keep running in the background.
