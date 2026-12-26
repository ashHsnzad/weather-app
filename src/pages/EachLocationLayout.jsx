import { Outlet, useParams } from "react-router";
import { useAppContext } from "../AppContext";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useEffect } from "react";
import WeatherPageNavbar from "../components/WeatherPageNavbar";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import ScrollTo from "../ScrollTo";
import Wrapper from "../styles/EachLocationLayout";
import { FadeLoader } from "react-spinners";
import bug from "../assets/bug2.svg";

const url = `https://api.weatherapi.com/v1/forecast.json?key=${import.meta.env.VITE_WEATHERAPI_KEY}`;

function EachLocationLayout() {
  const { setCurrentPlace } = useAppContext();
  const { lat, lon } = useParams();
  const { isError, isPending, data, error } = useQuery({
    queryKey: ["weather", `${lat},${lon}`],
    queryFn: async () => {
      const result = await axios(
        `${url}&q=${lat},${lon}&days=3&aqi=yes&alerts=yes`,
      );
      return result.data;
    },
    staleTime: 10 * 60 * 1000,
  });

  useEffect(() => {
    if (data) {
      setCurrentPlace(data);
    }
  }, [data]);

  if (axios.isAxiosError(error)) {
    console.log(error?.response?.data?.error?.message);
  } else console.log(error);

  const errorMessage =
    error?.response?.data?.error?.message || "something went wrong";

  if (isPending) {
    return (
      <Wrapper id="weatherPage">
        <Navbar />
        <Sidebar />
        <section className="loader">
          <FadeLoader color="#36afd7b1" />
        </section>
      </Wrapper>
    );
  }

  if (isError) {
    return (
      <Wrapper id="weatherPage">
        <Navbar />
        <Sidebar />
        <section className="error">
          <h2>there was an error:</h2>
          <h3>{errorMessage}</h3>
          <img src={bug} alt="bug-image" />
        </section>
      </Wrapper>
    );
  }

  if (data) {
    return (
      <Wrapper
        id="weatherPage"
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <ScrollTo currentData={data} />
        <WeatherPageNavbar />
        <Sidebar />
        <Outlet context={{ currentData: data }} />
      </Wrapper>
    );
  }
}
export default EachLocationLayout;
