---
title: "Listen for Forge client setup"
topic_id: core.startup.forge-client-setup
kind: reference
folders:
  - startup_scripts
---

Startup listeners recorded common setup, `FMLClientSetupEvent`, load completion and then the integrated server start. The client script could read the recorded phases from `global` during client ticks. The Forge event wrappers themselves were undefined there.
