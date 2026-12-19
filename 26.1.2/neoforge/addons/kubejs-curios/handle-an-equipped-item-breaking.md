---
title: Handle an equipped item breaking
topic_id: addon.kubejs-curios.handle-an-equipped-item-breaking
kind: reference
addon_id: kubejs-curios
checked_kubejs: 26.1.2-8.0.9
folders:
  - startup_scripts
  - server_scripts
section: Addons
---

The client ran `curioBreak` when the server broadcast a break event for that slot. The emerald remained equipped. The broadcast alone does not consume the item.

In a separate check, a diamond hoe had one durability point left. Applying one point of damage consumed the hoe. The damage handler explicitly sent the break event, the client ran `curioBreak`, and the slot became empty on both sides.
