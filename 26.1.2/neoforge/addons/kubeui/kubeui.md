---
title: KubeUI
topic_id: addon.kubeui.overview
kind: addon
addon_id: kubeui
checked_kubejs: 26.1.2-8.0.9
folders:
  - client_scripts
  - server_scripts
section: Addons
---

KubeUI 0.4.0 was checked with KubeJS 26.1.2-8.0.9 on NeoForge.

Start with [the workshop form](kubeui-screens.md) to connect a server command to a client screen. For a server-only example, [check your balance](kubeui-economy.md).

- [Open a KubeUI form and read the selection](kubeui-screens.md)
- [Handle actions and remote screens](kubeui-actions.md)
- [Manage balances, shops and transfers](kubeui-economy.md)
- [Manage groups, claims and homes](kubeui-groups.md)
- [Track quests, skills and dungeons](kubeui-quests.md)
- [Track status and combat events](kubeui-status.md)
- [Use machines, trades and loot](kubeui-machines.md)

## HUD elements and social tabs

- Registering a label, bar or sidebar texture adds one HUD entry of that type. Removing it returns the count to zero when it was the only entry.
- Choose the numeric order for tabs in `KubeUISocialHub`. Registering the tabs in reverse order still returned them in numeric order.
