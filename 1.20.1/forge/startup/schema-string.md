---
title: "Validate a recipe string"
topic_id: core.startup.schema-string
kind: reference
folders:
  - startup_scripts
---

The `anyString` component accepted an empty string. The `nonEmptyString` component rejected an empty string but accepted one space. The `nonBlankString` component rejected that space. The ID component accepted `minecraft:apple` and rejected `Bad Name`. The character component read only the first character of `AB`.
