---
title: Send a remote form to one or more players
topic_id: addon.kubeui.send-a-remote-form-to-one-or-more-players
kind: reference
addon_id: kubeui
checked_kubejs: 26.1.2-8.0.9
folders:
  - server_scripts
  - client_scripts
section: Addons
---

Call `KubeUIActions.getOpenScreenId(player)` before relying on a screen ID. It returned null with no remote screen open.

Use the same screen ID for `KubeUIRemoteScreens.register` on the client and `KubeUIActions.openRemote` on the server. For a reply, call `runServerAction` from the open callback.

In an integrated world, the server received 42 from the expected player. The client received a second payload through `broadcastUpdate` and a successful acknowledgment. The screen closed once.

Use `openRemote` with a player to target one client. Use `broadcastUpdate` to send a payload to all players. In a two-player session only the target received the first payload. Both registered clients opened the broadcast form and the server received a distinct reply from each player.
