---
title: "Check which crafting changes reach the client"
topic_id: core.client.recipe-sync
kind: reference
folders:
  - client_scripts
---

The client received the mining stage on a shaped pickaxe and the wood stage on shapeless planks. Each recipe retained its ingredient action. The result callbacks were present on the dedicated server and absent from both client copies. Keep result-changing logic on the server.
