---
title: "Register an item conduit"
topic_id: addon.kubejs-enderio.register-an-item-conduit
kind: guide
addon_id: kubejs-enderio
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-enderio.register-an-item-conduit.example1
---

Requires [KubeJS Ender IO 1.21.1-0.14.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/kubejs-enderio_register-an-item-conduit.js`. Restart Minecraft.

## Syntax

`event.registerItemConduit(id, name, items, ticks)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'sample_item'` | Identifier for the new conduit type. |
| `name` | `'Sample Item Conduit'` | Name used to identify the entry. |
| `items` | `8` | Maximum number of items moved per transfer. |
| `ticks` | `20` | Number of ticks between item transfers. |

`registerItemConduit(id, name, items, ticks)` takes an ID without a namespace or spaces. The last two arguments set the transfer limit and the interval in ticks.

## Example

```javascript
// Register a new Ender IO item conduit.
EnderIOEvents.conduits(event => {
	// Set the local ID, display name, items per cycle and ticks per cycle.
	event.registerItemConduit('sample_item', 'Sample Item Conduit', 8, 20)
})
```

## What it does

The registration stored eight items per 20 ticks. This example covers the conduit definition. Textures and connected networks were outside this check.
