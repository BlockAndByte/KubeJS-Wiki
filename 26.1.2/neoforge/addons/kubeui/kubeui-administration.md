---
title: Configure machine and guild rules
topic_id: addon.kubeui.administration
kind: reference
addon_id: kubeui
checked_kubejs: 26.1.2-8.0.9
folders:
  - server_scripts
section: Addons
---

Use these calls on the server. A machine upgrade stored a speed multiplier of 2 and a yield bonus of 0.25. Charging the machine added 350 units. A position without a machine returned zero.

| What you want to do | Calls in argument order |
| --- | --- |
| Set upgrade factors and supply power | `KubeUIActions.registerMachineUpgrade(itemId, speedMultiplier, yieldBonus)`, `KubeUIActions.chargeMachine(level, pos, amount)` |
| Record an output link and network ID | `KubeUIActions.linkMachineOutput(level, from, to)`, `KubeUIActions.setMachineNetwork(level, pos, networkId)` |
| Sample a loot table | `KubeUIActions.lootTableBrowser(player, lootTableId)` |
| Set a minimum role and assign a role | `KubeUIActions.setGuildActionRequirement(action, minRole)`, `KubeUIActions.setGuildRole(actor, guildId, targetId, role)` |
| Authorize storage or change the badge | `KubeUIActions.authorizeGuildOnStorage(level, pos, guildId)`, `KubeUIActions.setGuildBadge(guildId, color, icon)` |
| Claim a region between two corners in a dimension | `KubeUIActions.claimGuildTerritory(guildId, x1, y1, z1, x2, y2, z2, dimension)` |
| Change sidebar visibility or read online player count | `KubeUIActions.setSidebarIconVisible(player, iconId, visible)`, `KubeUIActions.serverDashboard(player)` |

The output destination and network ID were stored. The simple dungeon table returned loot and a missing table returned an empty result.

The role change rejected `owner` and accepted `officer` in the tested guild. The claimed position belonged to the guild in the Overworld only. The dashboard reported one online player.

Entering the guild territory as a visitor produced an alert.

## Check crate access

The owner could open the locked crate. The other player saw “This storage is locked.” After the server granted access through the Java storage API, both players saw the same two diamonds.
