---
title: "Count required recipe arguments"
topic_id: core.startup.schema-arguments
kind: reference
folders:
  - startup_scripts
---

Inside the schema registry callback, use `event.namespace('minecraft').get('crafting_shapeless').schema`. Its `minRequiredArguments()` returned 2. Both `inputCount()` and `outputCount()` returned 1.
