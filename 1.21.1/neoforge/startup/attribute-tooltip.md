---
title: "Control the attribute tooltip"
topic_id: core.startup.attribute-tooltip
kind: reference
folders:
  - startup_scripts
---

Use `setAttributeModifiers(entries)` to replace the modifier list and hide its tooltip. `setAttributeModifiersWithTooltip(entries)` replaces the list and displays the modifiers. The test used the same main-hand attack speed entry on a stick and a bone and read the resulting tooltip flags.

To keep existing entries, use `addAttributeModifier(attribute, modifier, slot)`. Adding a distinct attack speed modifier to a diamond hoe left three entries in its list.
