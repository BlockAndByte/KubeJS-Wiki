---
title: Override a death drop
topic_id: addon.kubejs-curios.override-a-death-drop
kind: reference
addon_id: kubejs-curios
checked_kubejs: 26.1.2-8.0.9
folders:
  - startup_scripts
  - server_scripts
section: Addons
---

On a cow with a custom slot, `CuriosJSEvents.change` reported an emerald and then a diamond as the equipment changed. After the emerald was put back, `CuriosJSEvents.dropRules` applied an `always_drop` override to it. The `drops` event followed and one emerald appeared in the world despite the item’s own keep rule.
