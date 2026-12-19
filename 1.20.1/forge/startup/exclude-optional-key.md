---
title: "Exclude an optional recipe argument"
topic_id: core.startup.exclude-optional-key
kind: reference
folders:
  - startup_scripts
---

The optional group key made with `.optional('tools').exclude()` returned false from `includeInAutoConstructors()`. A required key stayed in the constructor even after `.exclude()` set its `excluded` flag. An optional key made with `defaultOptional()` also stayed in the constructors. The resulting schema had one required argument and two constructor forms.
