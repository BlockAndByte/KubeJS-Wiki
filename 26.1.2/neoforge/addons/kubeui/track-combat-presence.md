---
title: Track combat presence
topic_id: addon.kubeui.track-combat-presence
kind: reference
addon_id: kubeui
checked_kubejs: 26.1.2-8.0.9
folders:
  - server_scripts
section: Addons
---

After dealing 3 damage, the player's presence changed to `in_combat`. When checked 105 ticks later, `KubeUICombatEvents.combatEnded` reported 3 damage dealt, no damage taken and a victory. Presence returned to `online`.
