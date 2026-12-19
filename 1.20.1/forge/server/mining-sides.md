---
title: "Choose where to detect a broken block"
topic_id: core.server.mining-sides
kind: reference
folders:
  - server_scripts
---

A player placed stone and mined it with a wooden pickaxe that had one durability point left. `BlockEvents.leftClicked` reached both sides. Only the server reported `BlockEvents.placed`, `BlockEvents.broken` and `ItemEvents.destroyed`. The client saw air after mining, and the server confirmed an empty hand.
