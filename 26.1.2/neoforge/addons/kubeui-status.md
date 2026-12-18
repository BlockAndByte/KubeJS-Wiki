---
title: Track status and combat events
topic_id: addon.kubeui.status
kind: reference
addon_id: kubeui
checked_kubejs: 26.1.2-8.0.9
folders:
  - server_scripts
section: Addons
---

Checked with KubeUI 0.4.0 and KubeJS 26.1.2-8.0.9.

## Status duration

For a two-tick status, `KubeUICombatEvents.statusTick` reported 2 and then 1 remaining. The status disappeared on the next update. No event reported zero.

## Combat and scheduled events

After dealing 3 damage, the player's presence changed to `in_combat`. At the check 105 ticks later, `KubeUICombatEvents.combatEnded` reported 3 damage dealt, no damage taken and a victory. Presence returned to `online`.

Scheduling a guild event twice with the same guild and event ID replaced the first schedule. Only the new name reached `KubeUIGuildScriptEvents.scheduledEventTriggered`.
