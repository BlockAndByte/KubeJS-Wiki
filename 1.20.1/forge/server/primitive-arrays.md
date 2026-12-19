---
title: "Convert a Java array to a list"
topic_id: core.server.primitive-arrays
kind: reference
folders:
  - server_scripts
---

The `ListJS.of` overloads for byte, short, int, long, float, double and char arrays preserved the two tested entries in order. `ListJS.ofArray` also converted an NBT integer array and returned null for a string.
