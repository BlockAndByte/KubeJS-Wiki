---
title: "Count recipe constructors"
topic_id: core.startup.schema-constructors
kind: reference
folders:
  - startup_scripts
---

Use `Object.keys(schema.constructors()).length`. The vanilla shapeless schema and the two-field custom schema each had one constructor.

## Issues

Calling `schema.constructors().size()` caused a class cast error. Rhino tried to look up the string key `size` in a map keyed by integers.
