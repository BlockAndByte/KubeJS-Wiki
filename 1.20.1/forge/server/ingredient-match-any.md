---
title: "Check several items for a match"
topic_id: core.server.ingredient-match-any
kind: reference
folders:
  - server_scripts
---

`match.containsAny(stone.item, oak.item)` succeeded because oak planks matched. Stone and air failed together. The explicit `containsAny(java.lang.Iterable)` overload also accepted a Java list containing the oak item.
