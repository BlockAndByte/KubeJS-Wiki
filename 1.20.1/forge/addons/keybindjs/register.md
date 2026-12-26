---
title: "Register a shortcut"
topic_id: addon.keybindjs.register
kind: guide
addon_id: keybindjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.keybindjs.register.example1
---

Requires [KeyBindJS 2.2.3](https://modrinth.com/mod/keybindjs/version/Qwt5yk9k).

`kubejs/startup_scripts/keybindjs_register.js`

## Syntax

`KeyBindEvents.register(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `KeyBindEvents.register` fires. |

`event.create(name, label, key, category)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `name` | `'inspect'` | Name used to identify the entry. |
| `label` | `'Inspect block'` | Label displayed for the entry. |
| `key` | `297` | Key to look up or store. |
| `category` | `'key.categories.misc'` | Category used to group this binding. |

`event.create('inspect', 'Inspect block', 297, 'key.categories.misc')` Set the shortcut ID, label, F8 key code and Controls category.

## Example

Install on the client.

```javascript
// Register a shortcut when the client starts.
KeyBindEvents.register(event => {
	// Set the shortcut ID, label, F8 key code and Controls category.
	event.create('inspect', 'Inspect block', 297, 'key.categories.misc')
})
```

## What it does

The shortcut uses F8 in the Miscellaneous category. Registering a key does not attach an action.
