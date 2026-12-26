import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { Link } from "react-router";
import { useAppContext } from "../AppContext";
import SearchForm from "../components/SearchForm";
import WeatherCart from "../components/WeatherCart";
import Map from "../components/Map";
import Wrapper from "../styles/LandingPage";
import { HiArrowRight } from "react-icons/hi2";
import { FadeLoader } from "react-spinners";
import bug from "../assets/bug2.svg";
import { nanoid } from "nanoid";

const url = `https://api.weatherapi.com/v1/forecast.json?key=${import.meta.env.VITE_WEATHERAPI_KEY}`;

function LandingPage() {
  const { locations, ipIsPending, ipIsError } = useAppContext();
  const uniqueLocations = locations.filter(
    (location, index, arr) =>
      arr.findIndex(
        (loc) =>
          String(loc.lat).split(".")[0] ===
            String(location.lat).split(".")[0] &&
          String(loc.lon).split(".")[0] === String(location.lon).split(".")[0],
      ) === index,
  );

  let lastThreeLocations = uniqueLocations.slice(0, 3);

  // fetching from the context or localStorage
  const {
    isPending: weatherPending,
    isError: weatherIsError,
    data: weatherData,
    error: weatherError,
  } = useQuery({
    queryKey: ["weather", lastThreeLocations],
    queryFn: async () => {
      const results = await Promise.all(
        lastThreeLocations.map(async (location) => {
          const lat = location.lat;
          const lon = location.lon;
          const result = await axios(
            `${url}&q=${lat},${lon}&aqi=yes&alerts=yes`,
          );
          return result.data;
        }),
      );
      return results;
    },
    enabled: lastThreeLocations.length > 0,
    staleTime: 20 * 60 * 1000,
  });

  if (weatherError) {
    axios.isAxiosError(weatherError)
      ? console.log(weatherError?.response?.data?.error?.message)
      : console.log(weatherError);
  }

  // ************Error Handling*************//
  const weatherErrorMessage =
    weatherError?.response?.data?.error?.message || "something went wrong";
  if (weatherPending || ipIsPending) {
    return (
      <Wrapper id="landingPage">
        <SearchForm />
        {
          <section className="loader">
            <FadeLoader color="#36afd7b1" />
          </section>
        }
      </Wrapper>
    );
  }
  if (weatherIsError) {
    return (
      <Wrapper id="landingPage">
        <SearchForm />
        <section className="error">
          <h2>there was an error:</h2>
          <h3>{weatherErrorMessage}</h3>
          <img src={bug} alt="bug-image" />
        </section>
      </Wrapper>
    );
  }

  if (ipIsError && locations.length === 0) {
    return (
      <Wrapper id="landingPage">
        <SearchForm />
        <section className="error">
          <h3>We Couldn't grab your location</h3>
          <h4>Please search for a region</h4>
        </section>
      </Wrapper>
    );
  }
  const { country, city, lat, lon } = locations[0];
  return (
    <Wrapper id="landingPage">
      <SearchForm />
      <section className="recent-locations">
        <h5>recent locations</h5>
        <div className="carts-container">
          {weatherData.map((data, i) => {
            const { condition, temp_c, temp_f, feelslike_c, feelslike_f } =
              data.current;
            const { country, name, localtime_epoch } = data.location;
            return (
              <WeatherCart
                icon={condition.icon}
                text={condition.text}
                currTempC={temp_c}
                currTempF={temp_f}
                country={country}
                city={name}
                feelsLikeC={feelslike_c}
                feelsLikeF={feelslike_f}
                lat={lastThreeLocations[i].lat}
                lon={lastThreeLocations[i].lon}
                key={`${lastThreeLocations[i].lat}-${lastThreeLocations[i].lon}`}
              />
            );
          })}
        </div>
      </section>
      <section className="map-container">
        <div className="map-title">
          <h4>{country} weather radar</h4>
          <Link
            to={`/${country}/${city}/${lat}/${lon}/weather-radar`}
            className="see-more"
          >
            <h5>see more</h5>
            <HiArrowRight />
          </Link>
        </div>
        <div className="map-link">
          <Map link={`/${country}/${city}/${lat}/${lon}/weather-radar`} />
        </div>
      </section>
    </Wrapper>
  );
}
export default LandingPage;
