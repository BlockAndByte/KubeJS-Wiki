---
title: "Make an independent item stack"
topic_id: core.server.copy-stack
kind: reference
folders:
  - server_scripts
---

Use `stack.copy()` to keep an independent count. A copy of three apples kept all three when the original changed to one.

## Issues

`Utils.copy(stack)` returned a shared stack in this test. Changing the count through that reference also changed the original.
