---
title: "Register and remove a Curios renderer"
topic_id: addon.kubejs-curios.register-and-remove-a-curios-renderer
kind: guide
addon_id: kubejs-curios
section: Addons
folders:
  - client_scripts
examples:
  - addon.kubejs-curios.register-and-remove-a-curios-renderer.example1
---

Requires [KubeJSCurios 2.0.0](overview.md).

Save this in `kubejs/client_scripts/kubejs-curios_register-and-remove-a-curios-renderer.js`. Restart Minecraft.

## Syntax

`event.register(item, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:diamond'` | Item or stack to use. |
| `callback` | `context => { … }` | Handles the selected entry when the registered hook runs. |

`event.remove(item)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:emerald'` | Item or stack to use. |

`register(item, callback)` installs a client renderer. `remove(item)` clears the entry.

## Example

```javascript
// Install a no-op renderer and remove another one.
CuriosJSEvents.registerRenderer(event => {
	if (!event.client) return
	// Supply the item ID and a callback that draws nothing.
	event.register('minecraft:diamond', context => {})
	// Supply a second item and an empty callback for comparison.
	event.register('minecraft:emerald', context => {})
	event.remove('minecraft:emerald')
})
```

## What it does

The client registry contained the diamond renderer and no emerald renderer. The empty callbacks draw nothing.
