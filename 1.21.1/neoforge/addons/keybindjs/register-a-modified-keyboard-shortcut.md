---
title: "Register a modified keyboard shortcut"
topic_id: addon.keybindjs.register-a-modified-keyboard-shortcut
kind: guide
addon_id: keybindjs
section: Addons
folders:
  - client_scripts
examples:
  - addon.keybindjs.register-a-modified-keyboard-shortcut.example1
---

Requires [KeyBindJS 2101-1.0.1](overview.md).

Save this in `kubejs/client_scripts/keybindjs_register-a-modified-keyboard-shortcut.js`. Restart Minecraft.

## Syntax

`event.create(name, label, key, category)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `name` | `'sample'` | Name used to identify the entry. |
| `label` | `'key.example.sample'` | Label displayed for the entry. |
| `key` | `GLFW.GLFW_KEY_K` | Key to look up or store. |
| `category` | `'key.categories.misc'` | Category used to group this binding. |

`binding.addModifier(modifier)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `modifier` | `KeyModifier.SHIFT` | Modifier to attach. |

`create(name, label, key, category)` creates a key mapping. `addModifier(modifier)` adds a key such as Shift.

## Example

```javascript
// Register a new action for the controls menu.
KeyBindJSEvents.register(event => {
	// Pass the lookup name, translation key, keyboard key and controls category.
	const binding = event.create('sample', 'key.example.sample', GLFW.GLFW_KEY_K, 'key.categories.misc')
	binding.addModifier(KeyModifier.SHIFT)
	console.info('Mapping ready: ' + (binding.buildKeyMapping != null))
})
```

## What it does

The client registered the action with Shift and found the sample mapping by name. The example registers the shortcut without assigning an action to a key press.
