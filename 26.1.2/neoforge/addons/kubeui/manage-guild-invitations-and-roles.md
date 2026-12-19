---
title: Manage guild invitations and roles
topic_id: addon.kubeui.manage-guild-invitations-and-roles
kind: reference
addon_id: kubeui
checked_kubejs: 26.1.2-8.0.9
folders:
  - server_scripts
section: Addons
---

`setGuildRoles` kept the supplied order. Passing an empty list afterward left the three existing roles in place. Use `guildRoles()` to read the current order.

In a server test with two simulated players, `inviteToGuild` immediately added the second player. A second invitation failed. A party member could create a separate party only after leaving the first one.

With a maximum level of 3 and 10 XP per level, a guild reached level 1 at 19 XP and stopped at level 3 after gaining 30 more. Setting a relation on one guild also changed the reverse relation.
