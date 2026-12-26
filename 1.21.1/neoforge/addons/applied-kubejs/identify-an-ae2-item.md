---
title: "Identify an AE2 item"
topic_id: addon.applied-kubejs.identify-an-ae2-item
kind: guide
addon_id: applied-kubejs
section: Addons
folders:
  - server_scripts
examples:
  - addon.applied-kubejs.identify-an-ae2-item.example1
---

Requires [Applied KubeJS v1.0.0](overview.md).

Save this in `kubejs/server_scripts/applied-kubejs_identify-an-ae2-item.js`. Restart Minecraft.

## Syntax

`AE2Utils.isAe2Item(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'ae2:logic_processor'` | Identifies the entry. |

`AE2Utils.isAe2Item(id)` checks an item ID. Use `isAe2Block(id)` for a block ID.

## Example

```javascript
// Identify an Applied Energistics item after loading.
ServerEvents.loaded(event => {
	// Check the registry ID for a logic processor.
	const matches = AE2Utils.isAe2Item('ae2:logic_processor')
	console.info('AE2 processor: ' + matches)
})
```

## What it does

The item check accepted a logic processor and rejected a stick. The block check accepted the ME Controller and rejected stone. On the tested build the item, block and part ID maps were empty, even though direct registry lookups worked.
