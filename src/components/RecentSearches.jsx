import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router";
import axios from "axios";
import { useAppContext } from "../AppContext";
import { reOrder } from "../helpers/helpers";
import Wrapper from "../styles/RecentSearches";

const url = `https://api.weatherapi.com/v1/forecast.json?key=${import.meta.env.VITE_WEATHERAPI_KEY}`;
function RecentSearches() {
  const { setLocations, units, uniqueLocations } = useAppContext();

  let lastFiveSearches = uniqueLocations.slice(0, 5);

  const { isError, error, data, isPending, isSuccess } = useQuery({
    queryKey: ["recent-searches", lastFiveSearches || []],
    queryFn: async () => {
      const results = await Promise.all(
        lastFiveSearches?.map(async (search) => {
          const lat = search.lat;
          const lon = search.lon;
          const result = await axios(`${url}&q=${lat},${lon}`);
          return result.data;
        }),
      );
      return results;
    },
    staleTime: 20 * 60 * 1000,
  });

  const handleClick = (locationData) => {
    const index = uniqueLocations.findIndex(
      (loc) =>
        loc.city?.toLowerCase() === locationData?.city?.toLowerCase() &&
        loc.region?.toLowerCase() === locationData?.region?.toLowerCase() &&
        loc.country?.toLowerCase() === locationData?.country?.toLowerCase(),
    );
    if (index > 0) setLocations(reOrder(index, 0, uniqueLocations));
  };

  return (
    <Wrapper>
      <div className="recent-title">
        <h5>Recent</h5>
      </div>
      {data?.map((searched) => {
        const { name, country, region, lat, lon } = searched.location;
        const { icon, text } = searched.current.condition;
        const { temp_c, temp_f } = searched.current;
        return (
          <Link
            to={`/${encodeURIComponent(country)}/${encodeURIComponent(name)}/${lat}/${lon}`}
            onClick={() =>
              handleClick({
                lat: lat,
                lon: lon,
                city: name,
                region: region,
                country: country,
              })
            }
            onMouseDown={(e) => e.preventDefault()}
            key={`${lat}-${lon}`}
          >
            <div className="recent-search">
              <div className="location">
                <h3>{name}</h3>
                <h5>
                  {region ? `${region}, ` : ""}
                  {country}
                </h5>
              </div>
              <div className="icon-temp">
                <img src={icon} alt={text} />
                <h3>
                  {units === "c" ? temp_c : temp_f}
                  <sup>&deg;</sup>
                  <small>{units}</small>
                </h3>
              </div>
            </div>
          </Link>
        );
      })}
    </Wrapper>
  );
}
export default RecentSearches;
