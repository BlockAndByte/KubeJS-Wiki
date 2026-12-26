---
title: "Define the blocks in a rock type"
topic_id: addon.kubejs-tfc.define-the-blocks-in-a-rock-type
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-tfc.define-the-blocks-in-a-rock-type.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/server_scripts/kubejs-tfc_define-the-blocks-in-a-rock-type.js`. Restart Minecraft.

## Syntax

`rock.raw(block)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `block` | `'minecraft:stone'` | Block to use. |

`rock.hardened(block)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `block` | `'minecraft:andesite'` | Block to use. |

`rock.karst().mafic()`

`raw(block)` and `hardened(block)` select the two solid forms. Use a spike with the TFC part property and loose rocks with the TFC count property. Vanilla pointed dripstone failed the spike check. `karst()` and `mafic()` set flags on the definition.

## Example

```javascript
// Register a rock definition for TerraFirmaCraft.
ServerEvents.registry('tfc:worldgen/rock_settings', event => {
	// Choose an ID for this group of blocks.
	const rock = event.create('kubejs:field_stone')
	// Choose which blocks represent each form of the rock.
	rock.raw('minecraft:stone')
	rock.hardened('minecraft:andesite')
	rock.gravel('minecraft:gravel')
	rock.cobble('minecraft:cobblestone')
	rock.sand('minecraft:sand')
	rock.sandstone('minecraft:sandstone')
	rock.spike('tfc:rock/spike/granite')
	rock.loose('tfc:rock/loose/granite')
	rock.mossyLoose('tfc:rock/mossy_loose/granite')
	// Enable both geological flags for this definition.
	rock.karst().mafic()
})
```

## What it does

The registry stored all nine block choices and both flags. Adding the definition alone does not place these blocks in terrain.
