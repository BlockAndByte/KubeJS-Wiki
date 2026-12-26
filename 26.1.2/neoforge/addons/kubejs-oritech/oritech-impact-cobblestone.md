---
title: Read the default cobblestone cost with runDefaultImpact()
impact_setup: true
check_scope: Accelerator impact
topic_id: addon.kubejs-oritech.oritech-impact-cobblestone
kind: guide
addon_id: kubejs-oritech
folders:
  - server_scripts
examples:
  - addon.kubejs-oritech.oritech-impact-cobblestone.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Read the ordinary impact cost for cobblestone.

## Syntax

`OritechEvents.particleImpact(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:cobblestone'` | Selects the target of the call. |
| `callback` | `event => { … }` | Runs when `OritechEvents.particleImpact` fires. |

`event.runDefaultImpact()`

`OritechEvents.particleImpact(target, callback)` selects the block that triggers the handler. `event.runDefaultImpact()` applies the normal impact and returns its result.

## Example

```javascript
// Read the ordinary impact cost for cobblestone.
// ID, impact handler.
OritechEvents.particleImpact('minecraft:cobblestone', event => {
	console.info('Impact on cobblestone')
	// Run the default collision and log the cost.
	console.info('Default impact ' + event.runDefaultImpact())
})
```

## What it does

At speed one, cobblestone costs two momentum. The apple remains active. Running the default impact can affect the block you hit.
