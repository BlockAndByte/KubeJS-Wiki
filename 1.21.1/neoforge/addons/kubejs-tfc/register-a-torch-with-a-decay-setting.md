---
title: "Register a torch with a decay setting"
topic_id: addon.kubejs-tfc.register-a-torch-with-a-decay-setting
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-tfc.register-a-torch-with-a-decay-setting.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/startup_scripts/kubejs-tfc_register-a-torch-with-a-decay-setting.js`. Restart Minecraft.

## Syntax

`event.create(id, type).decayLength(length)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:camp_torch'` | Registry name for the new entry. |
| `type` | `'tfc:torch'` | Selects the builder type. |
| `length` | `24000` | Time before this item decays. |

`create(id, "tfc:torch")` selects the torch builder. `decayLength(length)` supplies a decay setting.

## Example

```javascript
// Register a torch using TerraFirmaCraft's block builder.
StartupEvents.registry('block', event => {
	// Give the block its ID and select the TerraFirmaCraft torch type.
	event.create('kubejs:camp_torch', 'tfc:torch').decayLength(24000)
})
```

## What it does

The block registry contained the camp torch. This checks registration. The time until the torch burns out still needs a separate test.
