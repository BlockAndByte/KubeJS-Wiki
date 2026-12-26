---
title: "Override special recipe flags"
topic_id: core.server.special-recipe-flags
kind: guide
folders:
  - server_scripts
examples:
  - core.server.special-recipe-flags.example1
---

Save this in `kubejs/server_scripts/special-recipe-flags.js`. Start the server.

## Syntax

`event.addSpecialFlag(serializerId)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `serializerId` | `'minecraft:smelting'` | Recipe serializer whose special handling should change. |

`event.ignoreSpecialFlag(serializerId)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `serializerId` | `'minecraft:crafting_special_armordye'` | Recipe serializer whose special handling should change. |

Mark smelting as special. Use `event.ignoreSpecialFlag(serializerId)` to remove that classification from armor dyeing.

## Example

```javascript
// Select the serializers whose flags KubeJS should override.
ServerEvents.specialRecipeSerializers(event => {
	// Mark smelting as special.
	event.addSpecialFlag('minecraft:smelting')
	// Ignore the armor dyeing special flag.
	event.ignoreSpecialFlag('minecraft:crafting_special_armordye')
})
```

## What it does

KubeJS treated iron smelting as special and armor dyeing as ordinary. The diamond hoe stayed ordinary. The original Minecraft flags did not change. On an isolated manager, flagging `minecraft:crafting_shaped` affected the diamond hoe and left flint and steel unchanged. Ignoring the flag reversed the change.
