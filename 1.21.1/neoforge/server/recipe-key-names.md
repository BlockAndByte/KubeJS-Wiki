---
title: "Name a recipe key’s functions"
topic_id: core.server.recipe-key-names
kind: reference
folders:
  - server_scripts
---

Use `key.functionNames('quantity', 'count')` to give a recipe key two function names. The first name, `quantity`, became the primary name. Calling `key.noFunctions()` left the list empty and the primary name blank.

Use `key.alt('count')` when you want an additional name for the key itself. Adding the same alias twice kept only one copy.

## Issues

> Passing a JavaScript array directly to `functionNames` was ambiguous. Use separate strings or select the list form explicitly with `key['functionNames(java.util.List)'](['amount', 'quantity'])`.
