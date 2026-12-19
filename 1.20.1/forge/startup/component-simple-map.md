---
title: "Rename a recipe field on read and write"
topic_id: core.startup.component-simple-map
kind: reference
folders:
  - startup_scripts
---

On a string map component, `simpleMap({ore: 'material'})` read the ore field as material and wrote it back as ore. An extra field survived the round trip.

## Issues

Passing a plain JavaScript object into this read caused an UnsupportedOperationException in Rhino. Passing a Gson object from `JsonParser.parseString()` worked.
