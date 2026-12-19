---
title: "Check a canceled item drop"
topic_id: core.server.cancel-toss
kind: reference
folders:
  - server_scripts
---

ItemEvents.dropped ran when the player threw a diamond from their hand.

## Issues

Calling event.cancel() still left one diamond entity in the world and none in the inventory. Do not rely on this handler to keep a thrown item in the player's hand.
