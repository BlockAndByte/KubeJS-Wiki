---
title: "Check a tool ability callback"
topic_id: core.startup.tool-action-callback
kind: reference
folders:
  - startup_scripts
---

A `canPerformAction` callback receives the stack and the requested ability. The test returned true only when `action.name()` was `axe_strip`. The modified stick accepted that ability and rejected `hoe_dig`.

## Issues

> With the same callback, the diamond hoe rejected `axe_strip` and kept `hoe_dig`. Check the actual item’s abilities after modification before relying on the callback for an existing tool.
