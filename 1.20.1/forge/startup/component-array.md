---
title: "Keep a single value in an array"
topic_id: core.startup.component-array
kind: reference
folders:
  - startup_scripts
---

Calling `asArray()` on a string component kept a single value inside a JSON array. Calling `orSelf()` on that array component still left `canWriteSelf()` false.
