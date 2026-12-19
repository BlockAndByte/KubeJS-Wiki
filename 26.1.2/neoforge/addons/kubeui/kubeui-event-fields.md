---
title: Read server event properties
topic_id: addon.kubeui.event-fields
kind: reference
addon_id: kubeui
checked_kubejs: 26.1.2-8.0.9
folders:
  - server_scripts
section: Addons
---

These properties were read inside server handlers with known event values.

| Handler | Properties | Example observation |
| --- | --- | --- |
| `KubeUICombatEvents.statusTick` | `player`, `statusId`, `remainingTicks` | The warm status had 30 ticks left. |
| `KubeUICombatEvents.combatEnded` | `player`, `damageDealt`, `damageTaken`, `durationTicks`, `victory` | The event reported 8 damage dealt, 2 taken and victory after 33 ticks. |
| `KubeUIEconomyEvents.transaction` | `player`, `currency`, `delta`, `balance`, `type` | An earn event reported 2 coins added for a balance of 7. |
| `KubeUIEconomyEvents.balanceChanged` | `player`, `balance` | The same player and balance reached the second handler. |
| `KubeUIChatScriptEvents.decorate` | `player`, `message` | Assigning to `event.message` changed the event text from hello to hello there. |
| `KubeUIGuildScriptEvents.scheduledEventTriggered` | `guildId`, `eventId`, `name` | The guild and event IDs were separate from the display name Market. |

The event values were supplied directly. The chat check inspected the changed message before delivery.
