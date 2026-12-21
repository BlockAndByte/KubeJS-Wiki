---
title: "Choose which recipes count as special"
topic_id: core.server.special-recipe-flags
kind: reference
folders:
  - server_scripts
---

Use a serializer ID to change one recipe format, or a namespace to change a whole set of serializers.

| Method | Scope |
| --- | --- |
| `addSpecialFlag('minecraft:crafting_shaped')` | Marks shaped recipes such as the diamond pickaxe as special. Shapeless birch planks keep their previous classification. |
| `ignoreSpecialFlag('minecraft:crafting_shaped')` | Overrides the special flag for shaped recipes. |
| `addSpecialMod('minecraft')` | Marks recipes in the Minecraft namespace as special. The check covered shaped and shapeless crafting. |
| `ignoreSpecialMod('minecraft')` | Cleared the special flag for both crafting serializers in the check. |

Order matters. To make an exception for shaped recipes, apply the namespace rule first and the serializer rule second. These checks measured how the manager classified each recipe.
