import { useSearchParams, Link } from "react-router";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useAppContext } from "../AppContext";
import { reOrder } from "../helpers/helpers";
import Sidebar from "../components/Sidebar";
import WeatherPageNavbar from "../components/WeatherPageNavbar";
import Wrapper from "../styles/LocationsList";
import { FadeLoader } from "react-spinners";
import bug from "../assets/bug2.svg";

const queryUrl = `https://api.weatherapi.com/v1/search.json?key=${import.meta.env.VITE_WEATHERAPI_KEY}`;
function LocationsList() {
  const { setLocations } = useAppContext();
  const [searchParams, setSearchParams] = useSearchParams();
  const rawQuery = searchParams.get("q") ?? "";
  const query = rawQuery.trim();

  const { isPending, data, isError, error } = useQuery({
    queryKey: ["searches", query],
    queryFn: async () => {
      const results = await axios(`${queryUrl}&q=${encodeURIComponent(query)}`);
      return results.data;
    },

    staleTime: 20 * 60 * 1000,
    enabled: query.length > 0,
  });

  if (axios.isAxiosError(error)) {
    console.log(error?.response?.data?.error?.message);
  } else console.log(error);

  const errorMessage =
    error?.response?.data?.error?.message || "something went wrong";

  const handleClick = (locationData) => {
    setLocations((prev) => {
      const index = prev.findIndex(
        (loc) =>
          loc.city?.toLowerCase() === locationData.city?.toLowerCase() &&
          loc.region?.toLowerCase() === locationData.region?.toLowerCase() &&
          loc.country?.toLowerCase() === locationData.country?.toLowerCase(),
      );
      if (index > 0) return reOrder(index, 0, prev);
      if (index === 0) return prev;
      return [locationData, ...prev];
    });
  };

  if (isError || query.length < 1) {
    return (
      <Wrapper>
        <WeatherPageNavbar showReports={false} />
        <Sidebar />
        <section className="error">
          {query.length < 1 ? (
            <h3>Please enter at least 1 letter to search.</h3>
          ) : (
            <>
              <h2>there was an error:</h2>
              <h3>{errorMessage}</h3>
              <img src={bug} alt="bug-image" />
            </>
          )}
        </section>
      </Wrapper>
    );
  }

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
                to={`/${encodeURIComponent(country)}/${encodeURIComponent(name)}/${lat}/${lon}`}
                onClick={() =>
                  handleClick({
                    lat: lat,
                    lon: lon,
                    city: name,
                    region: region,
                    country: country,
                    id: id,
                  })
                }
              >
                <div className="each-location">
                  <h4>{name}</h4>
                  <h5>
                    {region ? `${region}, ` : ""}
                    {country}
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
