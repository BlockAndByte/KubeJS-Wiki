---
title: "Choose where to listen for a dropped item"
topic_id: core.server.diamond-pickup-sides
kind: reference
folders:
  - server_scripts
---

During a diamond drop and pickup, the server received `inventoryChanged`, `dropped`, `canPickUp` and `pickedUp`. The client received none of those callbacks, even though the diamond disappeared from the hand and came back. Both sides reported the spawned item entity.
