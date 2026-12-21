---
title: Filter party, guild and nearby chat
topic_id: addon.kubeui.filter-party-guild-and-nearby-chat
kind: reference
addon_id: kubeui
checked_kubejs: 26.1.2-8.0.9
folders:
  - server_scripts
section: Addons
---

The connected player received guild, party and nearby chat with the guild name, Party and Local labels respectively. The local message used a radius of three blocks.

The `KubeUIChatScriptEvents.decorate` handler also changed a test message from `ping` to `test-ping` when the server posted a chat event.

After removal from the groups, the second player stopped receiving party and guild chat. Local chat reached both players within range and only the sender when the second player was outside the radius.
