---
title: "Check a bundle of recipe functions"
topic_id: core.server.resolve-bundle
kind: reference
folders:
  - server_scripts
---

A bundle groups several operations on one recipe. Resolve it against the recipe schema before applying it.

## What it does

The bundle containing a set operation and a list append resolved to two operations in order. An empty bundle returned an error. So did a bundle containing an unregistered custom function.
