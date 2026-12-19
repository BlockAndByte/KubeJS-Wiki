---
title: "Tell whether a recipe was edited"
topic_id: core.server.recipe-change-state
kind: reference
folders:
  - server_scripts
---

The original diamond hoe began with `newRecipe` and `changed` both false. Setting the group to `tools` changed the second flag and `hasChanged()` returned true. The loaded recipe had the new group. `originalJson` was null with the tested settings.
