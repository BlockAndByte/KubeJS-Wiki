---
title: "Register a TerraFirmaCraft fuel"
topic_id: addon.kubejs-tfc.register-a-terrafirmacraft-fuel
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-tfc.register-a-terrafirmacraft-fuel.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/server_scripts/kubejs-tfc_register-a-terrafirmacraft-fuel.js`. Restart Minecraft.

## Syntax

`event.fuel(definition)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `definition` | `{ ingredient: 'minecraft:stick', duration: 400, temperature: 650, purity: 0.75 }` | Properties that determine how the fuel burns. |

`fuel(definition)` uses an automatically assigned ID. `fuel(definition, id)` gives the data entry an explicit ID.

## Example

```javascript
// Give sticks a TerraFirmaCraft fuel definition.
TFCEvents.data(event => {
	event.fuel({
		ingredient: 'minecraft:stick',
		duration: 400,
		temperature: 650,
		purity: 0.75
	})
})
```

## What it does

The fuel lookup returned a duration of 400 for a stick. A separate named fuel definition also loaded.
