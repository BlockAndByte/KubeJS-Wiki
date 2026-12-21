---
title: Read Curios equipment and drop events
topic_id: addon.kubejs-curios.equipment-events
kind: reference
addon_id: kubejs-curios
checked_kubejs: 26.1.2-8.0.9
folders:
  - server_scripts
section: Addons
---

Use these handlers under `CuriosJSEvents`. The checks posted events on the server with a cow as the entity.

| Handler | What the handler received or changed |
| --- | --- |
| `canEquip` and `canUnequip` | Both exposed the cow as `event.entity`. Calling `setResult('true')` for equipping and `setResult('false')` for unequipping changed the results read by Curios. |
| `slotModifiersUpdated` | The changed slot name appeared in `event.types`. |
| `dropRules` | Calling `addOverride` with an emerald predicate and the rule `always_keep` added one readable entry to `event.overrides`. |
| `drops` | The event exposed the entity, a looting level of 2, a true `recentlyHit` flag and an empty `drops` collection. |

Adding an override verifies registration. To check the final fate of the stack, see [Override a death drop](override-a-death-drop.md).
