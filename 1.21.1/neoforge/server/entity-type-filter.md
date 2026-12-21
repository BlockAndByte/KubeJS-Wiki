---
title: "Filter an entity list by type"
topic_id: core.server.entity-type-filter
kind: reference
folders:
  - server_scripts
---

Use `entities.filterType('minecraft:pig')` to select pigs from a KubeJS entity list. Check the result before changing the entities.

## What it does

Starting with one pig and one cow, `filterType` returned only the pig. Applying an operation to that selection left the cow alive.

## Issues

> On this build, `filterSelector` with a pig type selector returned the pig twice and the cow once. A selector for a missing tag still returned both animals. Avoid applying destructive actions to that result. The check covered KubeJS entity lists only.
