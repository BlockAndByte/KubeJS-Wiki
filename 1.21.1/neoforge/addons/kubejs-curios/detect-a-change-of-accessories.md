---
title: "Detect a change of accessories"
topic_id: addon.kubejs-curios.detect-a-change-of-accessories
kind: guide
addon_id: kubejs-curios
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-curios.detect-a-change-of-accessories.example1
---

Requires [KubeJSCurios 2.0.0](overview.md).

Save this in `kubejs/server_scripts/kubejs-curios_detect-a-change-of-accessories.js`. Restart Minecraft.

## Syntax

`CuriosJSEvents.change(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `CuriosJSEvents.change` fires. |

`change(callback)` runs when an equipped stack changes. `player` identifies a player wearing the accessory.

## Example

```javascript
// Report changes to equipped accessories.
CuriosJSEvents.change(event => {
	if (event.player && event.entity == event.player && event.level && event.server && event.registries) {
		console.info('Accessory changed')
	}
})
```

## What it does

Equipping a diamond in a test ring slot produced the accessory change message. The handler only reports the change.
