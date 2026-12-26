import { useSearchParams, Link } from "react-router";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useAppContext } from "../AppContext";
import Sidebar from "../components/Sidebar";
import WeatherPageNavbar from "../components/WeatherPageNavbar";
import Wrapper from "../styles/LocationsList";
import { FadeLoader } from "react-spinners";
import bug from "../assets/bug2.svg";
import { nanoid } from "nanoid";

const queryUrl = `https://api.weatherapi.com/v1/search.json?key=${import.meta.env.VITE_WEATHERAPI_KEY}`;
function LocationsList() {
  const { setLocations } = useAppContext();
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q");

  const { isPending, data, isError, error } = useQuery({
    queryKey: ["searches", query],
    queryFn: async () => {
      const results = await axios(`${queryUrl}&q=${query}`);
      return results.data;
    },
    staleTime: 20 * 60 * 1000,
  });

  if (axios.isAxiosError(error)) {
    console.log(error?.response?.data?.error?.message);
  } else console.log(error);

  const errorMessage =
    error?.response?.data?.error?.message || "something went wrong";

  const handleClick = (locationData) =>
    setLocations((prev) => [locationData, ...prev]);
  if (isPending) {
    return (
      <Wrapper>
        <WeatherPageNavbar showReports={false} />
        <Sidebar />
        <section className="loader">
          <FadeLoader color="#36afd7b1" />
        </section>
      </Wrapper>
    );
  }

  if (isError) {
    return (
      <Wrapper>
        <WeatherPageNavbar showReports={false} />
        <Sidebar />
        <section className="error">
          <h2>there was an error:</h2>
          <h3>{errorMessage}</h3>
          <img src={bug} alt="bug-image" />
        </section>
      </Wrapper>
    );
  }

  return (
    <Wrapper>
      <WeatherPageNavbar showReports={false} />
      <Sidebar />
      <article className="content">
        <div className="result-length">
          <h5>
            Showing {data?.length} results for "{query}"
          </h5>
        </div>
        <section className="locations">
          {data?.map((location) => {
            const { name, region, country, id, lat, lon } = location;
            return (
              <Link
                key={id}
                to={`/${country}/${name}/${lat}/${lon}`}
                onClick={() =>
                  handleClick({
                    lat: lat,
                    lon: lon,
                    city: name,
                    region: region,
                    country: country,
                    id: nanoid(),
                  })
                }
              >
                <div className="each-location">
                  <h4>{name}</h4>
                  <h5>
                    {region}, {country}
                  </h5>
                </div>
              </Link>
            );
          })}
        </section>
      </article>
    </Wrapper>
  );
}
export default LocationsList;
