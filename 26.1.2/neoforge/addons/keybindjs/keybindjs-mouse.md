---
title: Leave a mouse click available
topic_id: addon.keybindjs.keybindjs-mouse
kind: guide
addon_id: keybindjs
folders:
  - client_scripts
examples:
  - addon.keybindjs.keybindjs-mouse.example
section: Addons
---

**Folder** [`kubejs/client_scripts/`](../../client/index.md)

Register a mouse button with KeyBindJS and keep the click available to another handler.

## Syntax

`KeyBindJSEvents.register(callback)`

Runs when `KeyBindJSEvents.register` fires.

`event.createMouse('key.audit.actions', 5, 'minecraft:movement', false)` Name, mouse button, category, consume click.

## Example

```javascript
// Disable automatic click consumption for this mapping
KeyBindJSEvents.register(event => {
	// Bind mouse button index 5 in the movement category
	// Name, mouse button, category, consume click.
	event.createMouse('key.audit.actions', 5, 'minecraft:movement', false)
})
```

## What it does

The final `false` leaves the click pending. Press and release callbacks still fire, while the automatic `consumeClick` callback stays silent.
