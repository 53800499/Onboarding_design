import { createBrowserRouter } from "react-router";
import { OnboardingFlow } from "./components/OnboardingFlow";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: OnboardingFlow,
  },
  {
    path: "*",
    Component: () => <div>Page non trouvée</div>,
  },
]);
