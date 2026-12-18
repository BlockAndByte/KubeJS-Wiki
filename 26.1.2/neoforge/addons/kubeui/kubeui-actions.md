---
title: Handle actions and remote screens
topic_id: addon.kubeui.actions
kind: reference
limitation: The remote screen exchange used one connected client.
addon_id: kubeui
checked_kubejs: 26.1.2-8.0.9
folders:
  - server_scripts
  - client_scripts
section: Addons
---

Checked with KubeUI 0.4.0 and KubeJS 26.1.2-8.0.9.

For a working client and server pair, [open a form with /workshop](kubeui-screens.md).

## Handle an action

Register a server handler with `KubeUIActions`. You can supply a payload schema, a minimum interval between calls, or both. The schema rejected invalid input. With an interval set, the second immediate request was blocked.

## Exchange data with a remote screen

Use the same screen ID for `KubeUIRemoteScreens.register` on the client and `KubeUIActions.openRemote` on the server. For a reply, call `runServerAction` from the open callback.

In an integrated world, the server received 42 from the expected player. The client received a second payload through `broadcastUpdate` and a successful acknowledgment. The screen closed once.
