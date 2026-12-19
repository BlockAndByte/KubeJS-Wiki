---
title: "Prevent item pickup"
topic_id: core.server.cancel-pickup
kind: reference
folders:
  - server_scripts
---

Canceling ItemEvents.canPickUp kept the diamond entity in the world and the inventory empty. Allowing a second pickup removed the entity, gave the player one diamond and fired ItemEvents.pickedUp.
