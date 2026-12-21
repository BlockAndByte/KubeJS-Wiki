---
title: "Check item pickup during a custom chest menu"
topic_id: core.server.chest-pickup
kind: reference
folders:
  - server_scripts
---

While a chest opened with `player.openChestGUI` is on screen, KubeJS tells NeoForge to deny item pickup. In a pre-pickup check with a stick, the decision changed from `DEFAULT` to `FALSE` while the menu was open. Closing it restored `DEFAULT`.

`DEFAULT` leaves the decision to normal pickup rules. A full inventory or another mod can still prevent pickup.
