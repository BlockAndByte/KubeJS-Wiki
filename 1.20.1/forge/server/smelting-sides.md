---
title: "Choose where to handle a smelted result"
topic_id: core.server.smelting-sides
kind: reference
folders:
  - server_scripts
---

The furnace output slot was initially empty. After the raw iron finished smelting, quick-moving the iron ingot triggered `ItemEvents.smelted` once on both the server and the client. Each side counted one ingot.
