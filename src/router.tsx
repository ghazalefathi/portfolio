import { QueryClient } from "@tanstack/react-query";
import { createRouter, createHashHistory } from "@tanstack/react-router";
import { LoadingScreen } from "./components/LoadingScreen";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  const queryClient = new QueryClient();
  const hashHistory = createHashHistory();

  const router = createRouter({
    routeTree,
    context: { queryClient },
    history: hashHistory,
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
    // Show an animated loader instead of a blank page while route loaders run.
    defaultPendingComponent: LoadingScreen,
  });

  return router;
};
