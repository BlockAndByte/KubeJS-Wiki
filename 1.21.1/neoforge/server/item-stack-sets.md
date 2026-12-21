---
title: "Combine item stack sets"
topic_id: core.server.item-stack-sets
kind: reference
folders:
  - server_scripts
---

Use `a.addAll(b)` and keep using `a`. With a stick in `a` and a diamond in `b`, the first set contained both items afterward. The second still held just the diamond. Adding the stick a second time left the size unchanged. A stack of five sticks also matched the original stick in `contains`.

## Issues

> On build 381, `ItemStackSet.merge(a, b)` updated `a` but returned `b`. Assigning that return value back to `a` would lose access to the combined set. Also, `a.addItem('minecraft:diamond')` threw an error while hashing a null component patch. Use `a.add(Item.of('minecraft:diamond'))` instead.
