---
title: "Read a loot table directory"
topic_id: core.server.loot-directories
kind: reference
folders:
  - server_scripts
---

Use `event.getDirectory()` inside a loot table event. Block, chest and entity events return `blocks`, `chests` and `entities`. Fishing returns `gameplay/fishing` and gifts return `gameplay/hero_of_the_village`. The generic event returns an empty string.
