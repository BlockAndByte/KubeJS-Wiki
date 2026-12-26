---
title: "Name the related blocks for a TerraFirmaCraft torch"
topic_id: addon.kubejs-tfc.name-the-related-blocks-for-a-terrafirmacraft-torch
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-tfc.name-the-related-blocks-for-a-terrafirmacraft-torch.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/startup_scripts/kubejs-tfc_name-the-related-blocks-for-a-terrafirmacraft-torch.js`. Restart Minecraft.

## Syntax

`event.create(id, type).decayLengthSupplier(callback).wall(id, callback).dead(id, callback).deadWall(id, callback).deadItem(id, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `create.id` | `'kubejs:path_light'` | Registry name for the new entry. |
| `type` | `'tfc:torch'` | Selects the builder type. |
| `decayLengthSupplier.callback` | `() => { … }` | Supplies the time before decay. |
| `wall.id` | `'kubejs:wall_light'` | Identifies the entry. |
| `wall.callback` | `wall => { … }` | Configures the wall-mounted form. |
| `dead.id` | `'kubejs:spent_light'` | Identifies the entry. |
| `dead.callback` | `torch => { … }` | Configures the extinguished form. |
| `deadWall.id` | `'kubejs:spent_wall'` | Identifies the entry. |
| `deadWall.callback` | `wall => { … }` | Configures the extinguished wall-mounted form. |
| `deadItem.id` | `'kubejs:spent_item'` | Identifies the entry. |
| `deadItem.callback` | `item => { … }` | Configures the item left when the torch goes out. |

`wall`, `dead`, `deadWall` and `deadItem` accept an ID and callback. The callback-only forms use derived IDs.

## Example

```javascript
// Name the related blocks and item for one torch.
StartupEvents.registry('block', event => {
	// Supply the torch ID and TerraFirmaCraft builder type.
	event.create('kubejs:path_light', 'tfc:torch')
		.decayLengthSupplier(() => 24000)
		// Supply the wall torch ID and its configuration callback.
		.wall('kubejs:wall_light', wall => {})
		// Supply the spent torch ID and its configuration callback.
		.dead('kubejs:spent_light', torch => {})
		// Supply the spent wall torch ID and configuration callback.
		.deadWall('kubejs:spent_wall', wall => {})
		// Supply the spent item ID and configuration callback.
		.deadItem('kubejs:spent_item', item => {})
})
```

## What it does

The registry contained the named torch, wall torch, both spent blocks and the spent item. A separate torch used derived block IDs. The test did not wait for decay.
