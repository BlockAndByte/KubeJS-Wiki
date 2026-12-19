---
title: "Keep an entity alive after lethal damage"
topic_id: core.server.prevent-lethal-hit
kind: reference
folders:
  - server_scripts
---

Set event.entity.health to a positive value and cancel EntityEvents.death. The pig survived with four health and produced no drops. The next lethal hit with the protection disabled killed it and fired the drops event.
