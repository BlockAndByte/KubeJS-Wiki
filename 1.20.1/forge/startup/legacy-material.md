---
title: "Recognize an obsolete block material setting"
topic_id: core.startup.legacy-material
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.legacy-material.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/legacy-material.js`

Use one registration per block ID. Other examples reuse the same ID with different settings.

## Syntax

`event.create(id).material(name).setWaterlogged(enabled).setWaterlogged(enabled).transparent(enabled).steppedOn(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'old_tile'` | Registry name for the new entry. |
| `name` | `'metal'` | Name used to identify the entry. |
| `setWaterlogged.enabled` | `true` | Controls the block’s waterlogged setting. |
| `setWaterlogged.enabled (2)` | `false` | Controls the block’s waterlogged setting. |
| `transparent.enabled` | `true` | Controls whether the block is marked transparent. |
| `callback` | `ctx => { … }` | Runs when an entity steps on the block. |

`.material(name)` is shown to reproduce the warning on this build.

## Example

```javascript
// The ID selects the registry. The function adds entries to it.
StartupEvents.registry('block', event => {
	event
		.create('old_tile')
		.material('metal')
		.setWaterlogged(true)
		.setWaterlogged(false)
		.transparent(true)
		.steppedOn(ctx => {
			// Read persistent data for the stepping entity.
			const tag = ctx.entity.persistentData
			// Store the integer under the specified key.
			tag.putInt('steps', tag.getInt('steps') + (ctx.isSuppressingBounce() ? 2 : 1))
		})
})
```

### Example with optional settings

Replace `event.create('old_tile')` with the following expression. Keep the rest of the chain in place.

`event.create('old_tile').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

KubeJS logged a warning when loading a block with `.material('metal')`.

## Issues

> The string material setter is unsupported. KubeJS recommends setting the sound type and map color separately.
