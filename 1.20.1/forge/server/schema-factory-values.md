---
title: "Read a recipe constructor and change its values"
topic_id: core.server.schema-factory-values
kind: reference
folders:
  - server_scripts
---

Copy schema.constructors() into a java.util.LinkedHashMap and iterate its values. The one-key constructor returned its schema and key. Its factory created a recipe with the name oak. Calling setValues with a changed map replaced that value with birch.

## Issues

Calling `schema.constructors().get(1)` directly raised a Java type error. Copy the map before inspecting the entries.
