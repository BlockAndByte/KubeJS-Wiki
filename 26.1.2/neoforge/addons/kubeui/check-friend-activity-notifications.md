---
title: Check friend activity notifications
topic_id: addon.kubeui.check-friend-activity-notifications
kind: reference
addon_id: kubeui
checked_kubejs: 26.1.2-8.0.9
folders:
  - server_scripts
section: Addons
---

`KubeUIActions.setFriendActivityNotifications(player, enabled)` updates the player’s preference. Both false and true were stored. The [client notification check](kubeui-settings.md#follow-another-player) covers the alert when a friend joins.

Adding someone to a friend list did not add the first player to the other list. A duplicate entry was rejected. A custom presence of `away` returned to `online` when reset.
