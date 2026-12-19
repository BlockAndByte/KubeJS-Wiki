---
title: "Choose where to listen for eating"
topic_id: core.server.eating-sides
kind: reference
folders:
  - server_scripts
---

A player used an apple with 10 hunger points and two apples in hand. `ItemEvents.rightClicked` and `ItemEvents.foodEaten` reached both sides, with one completed eating callback per side. Both sides ended at 14 hunger points with one apple. Apply shared inventory changes on the server to avoid counting the same action twice.
