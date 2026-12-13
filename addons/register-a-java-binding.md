---
layout: wiki
title: "Register a Java addon binding"
section: Addons
---

In a NeoForge mod with a KubeJS dependency, list the plugin class in `src/main/resources/kubejs.plugins.txt`. The test mod uses the line `kubeai.test.TestKubePlugin`.

```java
package kubeai.test;

import dev.latvian.mods.kubejs.plugin.KubeJSPlugin;
import dev.latvian.mods.kubejs.script.BindingRegistry;

public final class TestKubePlugin implements KubeJSPlugin {
    @Override
    public void registerBindings(BindingRegistry bindings) {
        bindings.add("KubeAiAddonValue", "addon-ready");
    }
}
```

## What it does

Makes `KubeAiAddonValue` available to KubeJS scripts. The headless test checks that a server script reads the string `addon-ready`.
