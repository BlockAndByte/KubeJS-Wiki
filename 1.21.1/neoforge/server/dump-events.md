---
title: "List KubeJS events and script folders"
topic_id: core.server.dump-events
kind: reference
folders:
  - server_scripts
---

Run `/kubejs dump events` in a world with commands enabled. Open `local/kubejs/event_groups` in the game directory. Each event group has its own folder. For example, `ServerEvents/recipes.md` describes `ServerEvents.recipes`.

**Valid script types** tells you which scripts can register the event. **Has result?** tells you whether the event accepts a result from the callback.

| Script folders | Events in this installation |
| --- | ---: |
| Startup only | 12 |
| Server only | 30 |
| Client only | 14 |
| Server and client | 50 |

The dump listed 106 events across 11 groups. Of those, 29 accepted a result. A listing alone does not establish that an event fires in your world. Addons can change the list.
