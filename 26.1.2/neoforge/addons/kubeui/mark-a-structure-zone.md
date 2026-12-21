---
title: Mark a structure zone
topic_id: addon.kubeui.mark-a-structure-zone
kind: reference
addon_id: kubeui
checked_kubejs: 26.1.2-8.0.9
folders:
  - server_scripts
section: Addons
---

A structure zone at the player’s coordinates registered only after structure information was enabled. Changing its dimension removed it from the player’s current zones.

For an orange area indicator, use a radius of 4 and the signed ARGB value `-39424` (`0xFFFF6600`). The client displayed an orange dotted circle around the crosshair.

Hiding an area indicator changed its visibility to false and retained the previous radius.
