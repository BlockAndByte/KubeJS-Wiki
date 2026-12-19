---
title: "Create a TinyMap from an object"
topic_id: core.server.tiny-map
kind: reference
folders:
  - server_scripts
---

TinyMap.ofMap accepted an object with two properties and produced two entries. Passing an empty object produced an empty map.

## Issues

Passing an existing TinyMap to the Java constructor raised an ambiguous constructor error.
