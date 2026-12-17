import { createBrowserRouter, RouterProvider } from "react-router";
import {
  Home,
  GeneralError,
  SpecificError,
  LandingPage,
  WeatherPage,
  LocationsList,
  Radar,
  HourlyForecast,
  ThreeDayForecast,
  EachLocationLayout,
} from "./pages/index";

function App() {
  console.log("App rendered");

  const router = createBrowserRouter([
    {
      path: "/",
      Component: Home,
      errorElement: <GeneralError />,
      children: [
        { index: true, Component: LandingPage },
        { path: "locations-list", Component: LocationsList },
      ],
    },
    {
      path: "/:country/:city/:lat/:lon",
      Component: EachLocationLayout,
      children: [
        { index: true, Component: WeatherPage },

        {
          path: "3-day-weather-forecast",
          Component: ThreeDayForecast,
        },
        {
          path: "hourly-weather-forecast",
          Component: HourlyForecast,
          
        },
        {
          path: "weather-radar",
          Component: Radar,
        },
        { path: "*", element: <h1>Route not found</h1> },
      ],
    },
  ]);
  return <RouterProvider router={router} />;
}

export default App;
