---
title: Edit modifiers in a Curios event
topic_id: addon.kubejs-curios.attribute-events
kind: reference
addon_id: kubejs-curios
checked_kubejs: 26.1.2-8.0.9
folders:
  - server_scripts
section: Addons
---

Use `CuriosJSEvents.attributeModifier` to edit a stack. Read `event.defaultModifiers` for the starting data, `event.immutableModifiers` for the entry list and `event.modifiers` for modifiers grouped by attribute.

| Goal | Event method | Result |
| --- | --- | --- |
| Add armor | `addModifier(attribute, modifier, slot)` | One entry appeared in the empty list. |
| Change its amount | `replaceModifier(attribute, modifier, slot)` | The same ID changed from 1 to 4. |
| Remove one entry | `removeModifier` | Both the ID and modifier forms returned true when selected explicitly. |
| Remove matching entries | `removeAttribute(attribute)` or `removeIf(predicate)` | Each removed the matching entry after it was added back. |
| Remove all entries | `clearModifiers()` | The final count was zero. |

## Issues

> Passing the attribute and modifier directly to `removeModifier` produced an ambiguous method error. Select a method by its full key in square brackets on the event. Use `removeModifier(net.minecraft.core.Holder,net.minecraft.resources.Identifier)` for an ID or `removeModifier(net.minecraft.core.Holder,net.minecraft.world.entity.ai.attributes.AttributeModifier)` for a modifier object.
