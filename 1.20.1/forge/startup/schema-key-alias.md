---
title: "Give a recipe key other names"
topic_id: core.startup.schema-key-alias
kind: reference
folders:
  - startup_scripts
---

Use `key['alt(java.lang.String)']('title')` for one alias or `key.alt('label', 'caption')` for two. The primary name remained name. Calling `preferred('text')` also added text to the accepted names.

## Issues

Rhino could not choose between the single-string and variable-argument overloads of `key.alt('title')`.
