---
title: "Register a screen"
topic_id: addon.guijs.register
kind: guide
addon_id: guijs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.guijs.register.example1
---

Requires [GuiJS 1.0](https://www.curseforge.com/minecraft/mc-mods/guijs/files/7894604).

`kubejs/startup_scripts/guijs_register.js`

## Syntax

`event.gui(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'example:orchard'` | Identifies the entry. |

Inside `GUIEvents.registerUI`, use `event.gui(id)` to register the ID that the client layout will use.

## Example

```javascript
// Register a named screen.
GUIEvents.registerUI(event => {
	// Reserve the orchard screen ID.
	event.gui('example:orchard')
})
```

## What it does

Restart Minecraft after registering the ID. Use the same ID in the client script on the [screen layout page](screen.md).
