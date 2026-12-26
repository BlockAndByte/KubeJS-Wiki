---
title: "Name noise functions for inspection"
topic_id: addon.kubejs-tfc.name-noise-functions-for-inspection
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-tfc.name-noise-functions-for-inspection.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/server_scripts/kubejs-tfc_name-noise-functions-for-inspection.js`. Restart Minecraft.

## Syntax

`TFC.noise.inspect2D(name, noise)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `name` | `'ridge'` | Name used to retrieve the recorded noise function. |
| `noise` | `(x, z) => { … }` | Handles the noise callback. |

`TFC.noise.inspect3D(name, noise)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `name` | `'caves'` | Name used to retrieve the recorded noise function. |
| `noise` | `(x, y, z) => { … }` | Handles the noise callback. |

`inspect2D(name, noise)` and `inspect3D(name, noise)` store functions in separate lists.

## Example

```javascript
// Make two noise functions available for inspection.
ServerEvents.loaded(event => {
	// Register a name and a function of X and Z.
	TFC.noise.inspect2D('ridge', (x, z) => x - z)
	// Register another name and a function of X, Y and Z.
	TFC.noise.inspect3D('caves', (x, y, z) => x + y + z)
})
```

## What it does

Command completion suggested ridge for two-dimensional inspection and caves for three-dimensional inspection. Neither name appeared in the other list.
