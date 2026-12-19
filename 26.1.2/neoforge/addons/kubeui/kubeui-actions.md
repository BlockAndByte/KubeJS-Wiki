---
title: Handle a form action
topic_id: addon.kubeui.actions
kind: reference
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

## Further reading

- [Read the player data tag](read-the-player-data-tag.md)
- <span id="exchange-data-with-a-remote-screen"></span><span id="choose-who-receives-a-form"></span>[Send a remote form to one or more players](send-a-remote-form-to-one-or-more-players.md)
