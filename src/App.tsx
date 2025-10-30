import { RouterProvider } from "./app/router/provider";
import { StateProvider } from "./app/state/provider";

export const App = () => {
  return (
    <StateProvider>
      <RouterProvider />
    </StateProvider>
  );
};
