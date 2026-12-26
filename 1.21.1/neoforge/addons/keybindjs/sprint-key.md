---
title: "Set the default sprint key to H"
topic_id: addon.keybindjs.sprint-key
kind: guide
addon_id: keybindjs
section: Addons
folders:
  - client_scripts
examples:
  - addon.keybindjs.sprint-key.example1
---

Requires [KeyBindJS 2101-1.0.1](overview.md).

Save this in `kubejs/client_scripts/keybindjs_sprint-key.js`. Restart Minecraft.

## Syntax

`event.modifyKey(translationKey, keyCode)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `translationKey` | `'key.sprint'` | Translation key used for the binding’s name. |
| `keyCode` | `GLFW.GLFW_KEY_H` | Key code assigned to the binding. |

`modifyKey(translationKey, keyCode)` changes the default key. Use Reset on the sprint control to apply it to an existing binding.

## Example

```javascript
// Change a control on the client.
KeyBindJSEvents.modify(event => {
	// Select the sprint action and assign the H key.
	event.modifyKey('key.sprint', GLFW.GLFW_KEY_H)
})
```

## What it does

The default changed to H (72). The active binding stayed on Left Ctrl (341) until reset, then became H. Jump’s default remained Space.
