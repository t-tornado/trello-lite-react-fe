import { RouterProvider } from "react-router-dom";
import { routes } from "./routes";
import { StateProvider } from "../app/state/provider";

export default function UI() {
  return (
    <StateProvider>
      <RouterProvider router={routes} />
    </StateProvider>
  );
}
