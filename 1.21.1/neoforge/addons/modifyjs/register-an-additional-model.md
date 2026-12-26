---
title: "Register an additional model"
topic_id: addon.modifyjs.register-an-additional-model
kind: guide
addon_id: modifyjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.modifyjs.register-an-additional-model.example1
---

Requires [ModifyJS 1.1.0.3-neoforge](overview.md).

Save this in `kubejs/startup_scripts/modifyjs_register-an-additional-model.js`. Restart Minecraft.

## Syntax

`event.register(namespace, path)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `namespace` | `'minecraft'` | Namespace that owns the entry. |
| `path` | `'item/apple'` | Location of the resource or file. |

`register(namespace, path)` loads a standalone model. With just a path the namespace defaults to `kubejs`.

## Example

```javascript
// Load a vanilla model for standalone rendering.
MJSRenderEvents.modelAdderRegister(event => {
	// Supply the model namespace and its path under models.
	event.register('minecraft', 'item/apple')
})
```

## What it does

The client found the vanilla apple model. A control with a local model in the kubejs namespace also resolved using only its path.
