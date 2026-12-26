---
title: "Set heat and fire rules for a dimension type"
topic_id: addon.worldjs.set-heat-and-fire-rules-for-a-dimension-type
kind: guide
addon_id: worldjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.worldjs.set-heat-and-fire-rules-for-a-dimension-type.example1
---

Requires [WorldJS 1.1.1](overview.md).

Save this in `kubejs/server_scripts/worldjs_set-heat-and-fire-rules-for-a-dimension-type.js`. Restart Minecraft.

## Syntax

`event.create(id).ultraWam().infiniburn(tag).monsterSpawnLightTest(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:hot_caves'` | Registry name for the new entry. |
| `tag` | `'minecraft:infiniburn_nether'` | Identifies the tag. |
| `value` | `3` | Light threshold for monster spawning. |

`ultraWam()` enables ultra-warm behavior. `infiniburn(tag)` selects the block tag for perpetual fire. `monsterSpawnLightTest(value)` sets the light threshold provider.

## Example

```javascript
// Register a dimension type with Nether fire rules.
ServerEvents.registry('dimension_type', event => {
	// Use the spelling exposed by this WorldJS build.
	event.create('kubejs:hot_caves')
		.ultraWam()
		.infiniburn('minecraft:infiniburn_nether')
		.monsterSpawnLightTest(3)
})
```

## What it does

The type registered with the ultra-warm flag, the Nether infiniburn tag and a constant light threshold of three. This registers a type without generating a dimension.
