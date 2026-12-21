---
title: Check party membership and sharing flags
topic_id: addon.kubeui.check-party-membership-and-sharing-flags
kind: reference
addon_id: kubeui
checked_kubejs: 26.1.2-8.0.9
folders:
  - server_scripts
section: Addons
---

`KubeUIActions.partyMembers(player)` returned an empty list before the player formed a party and one entry afterward. `setPartyMaxSize(3)` and `setPartyAnyoneCanInvite(true)` updated the server settings. The check did not attempt a fourth invitation.

Only the leader changed both sharing flags. Directly granting 8 XP and one emerald to the leader left the second player with neither. Scripts can read the flags when deciding how to distribute rewards.

The leader enabled the experience sharing flag while leaving loot sharing off.

Inviting a player added them immediately. A second party invitation failed and the party dissolved when its leader left.

A party member could create a separate party only after leaving the first one.
