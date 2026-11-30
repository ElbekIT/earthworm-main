import type { LogtoConfig } from "@logto/vue";

import { createLogto, UserScope } from "@logto/vue";
import { defineNuxtPlugin, useRuntimeConfig } from "nuxt/app";

import { setupAuth } from "~/services/auth";

export default defineNuxtPlugin((nuxtApp) => {
  const runtimeConfig = useRuntimeConfig();

  // Temporarily skip Logto plugin initialization when auth is disabled
  if (runtimeConfig.public.endpoint && runtimeConfig.public.appId) {
    const config: LogtoConfig = {
      endpoint: runtimeConfig.public.endpoint,
      appId: runtimeConfig.public.appId,

      scopes: [
        UserScope.Email,
        UserScope.Phone,
        UserScope.CustomData,
        UserScope.Identities,
        UserScope.Organizations,
      ],
      resources: [runtimeConfig.public.backendEndpoint],
    };

    nuxtApp.vueApp.use(createLogto, config);
  }
  setupAuth();
});
