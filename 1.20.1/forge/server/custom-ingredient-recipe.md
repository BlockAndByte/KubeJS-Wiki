---
title: "Check a custom ingredient after recipe loading"
topic_id: core.server.custom-ingredient-recipe
kind: reference
folders:
  - server_scripts
---

A custom stick ingredient required a count above one. The original ingredient accepted a stack of two sticks, and the same grid matched the vanilla diamond hoe.

## Issues

The ingredient stored in the loaded shaped recipe rejected the two sticks even though its JSON retained a UUID. The recipe failed to match with one stick, two sticks or two coal in the lower handle slot. A standalone predicate test alone does not establish that the loaded recipe works.
