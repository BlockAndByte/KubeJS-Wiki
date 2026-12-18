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

Register a receiver with `KubeUIRemoteScreens.register` on the client. In an integrated world, `KubeUIActions.openRemote` sent the first payload to that receiver. The screen’s open callback used `runServerAction` to send the number 42 back.

The server received 42 from the expected player. Calling `broadcastUpdate` delivered a second payload to the same receiver. The client received a successful acknowledgment and closed the screen once.
