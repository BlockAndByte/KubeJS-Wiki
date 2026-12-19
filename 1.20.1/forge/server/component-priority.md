---
title: "Select a component by its keys"
topic_id: core.recipes.component-priority
kind: reference
folders:
  - server_scripts
---

A builder containing material and product rejected an object with only material when checking priority. The copied builder's `hasPriority(keys => keys.contains('material'))` accepted that partial object and rejected an empty one.
