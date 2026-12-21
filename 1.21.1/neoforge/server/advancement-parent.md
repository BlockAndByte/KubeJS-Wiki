---
title: "Find the parent of an advancement"
topic_id: core.server.advancement-parent
kind: reference
folders:
  - server_scripts
---

Use `server.getAdvancement('minecraft:story/mine_stone')` to find the advancement. If the lookup returned a node, call `getParent()` on it. The parent’s `id` was `minecraft:story/root`, and its `getChildren()` set included the original node.

Use the explicit methods here. The names `parent` and `children` can refer to functions. Check for `null` before reading an ID because the root has no parent and an unknown advancement has no node.
