---
title: "Check when food is consumed"
topic_id: core.server.food-eaten-cancel
kind: reference
folders:
  - server_scripts
---

An apple restored four hunger points and used one item even when ItemEvents.foodEaten was canceled. To prevent eating from starting, cancel ItemEvents.rightClicked instead.
