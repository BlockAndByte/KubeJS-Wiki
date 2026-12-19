---
title: "Check the vanilla pig renderer provider"
topic_id: core.startup.pig-renderer
kind: reference
folders:
  - startup_scripts
---

A spawned pig was present on the client and had a renderer.

## Issues

When the startup script registered a replacement provider for the vanilla pig with `event.registerEntityRenderer()`, its invocation count stayed at zero through the check on client tick 60. This result is specific to the pig replacement test.
