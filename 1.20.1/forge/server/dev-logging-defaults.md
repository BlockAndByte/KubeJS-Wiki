---
title: "Check development logging defaults"
topic_id: core.server.dev-logging-defaults
kind: reference
folders:
  - server_scripts
---

On a fresh integrated instance, `DevProperties.get()` enabled `logErroringRecipes`, `logInvalidRecipeHandlers` and `logSkippedPlugins`. It disabled `logAddedRecipes`, `logRemovedRecipes`, `logModifiedRecipes`, `logSkippedRecipes`, `logSkippedTags` and `logGeneratedData`. The other disabled flags were `debugInfo`, `dataPackOutput`, `strictTags` and `alwaysCaptureErrors`. These are the observed defaults before local configuration changes.
