---
title: Check an armor bonus while equipped
topic_id: addon.kubejs-curios.check-an-armor-bonus-while-equipped
kind: reference
addon_id: kubejs-curios
checked_kubejs: 26.1.2-8.0.9
folders:
  - server_scripts
section: Addons
---

Use the [emerald armor bonus](kubejs-curios-items.md) to grant four armor points while equipped. To cancel a bonus on a different item, use `removeAttribute` on that item’s capability.

On a cow with a compatible slot, armor rose from 0 to 4 with the emerald. Swapping to a diamond whose bonus had been removed returned armor to 0. Unequipping the diamond left it at 0.
