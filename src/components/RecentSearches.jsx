import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router";
import axios from "axios";
import { useAppContext } from "../AppContext";
import Wrapper from "../styles/RecentSearches";
import { nanoid } from "nanoid";

const url = `https://api.weatherapi.com/v1/forecast.json?key=${import.meta.env.VITE_WEATHERAPI_KEY}`;
function RecentSearches() {
  const { locations, setLocations, units } = useAppContext();
  const uniqueLocations = locations.filter(
    (location, index, arr) =>
      arr.findIndex(
        (loc) =>
          String(loc.lat).split(".")[0] ===
            String(location.lat).split(".")[0] &&
          String(loc.lon).split(".")[0] === String(location.lon).split(".")[0],
      ) === index,
  );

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

  const handleClick = (locationData) =>
    setLocations((prev) => [locationData, ...prev]);
  const handleMouseDown = (e) => {
    e.preventDefault();
  };

  return (
    <Wrapper>
      <div className="recent-title">
        <h5>Recent</h5>
      </div>
      {data?.map((searched) => {
        const { localtime_epoch, name, country, region, lat, lon } =
          searched.location;
        const { icon, text } = searched.current.condition;
        const { temp_c, temp_f } = searched.current;
        return (
          <Link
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
            key={`${lat}-${lon}`}
            onMouseDown={handleMouseDown}
          >
            <div className="recent-search">
              <div className="location">
                <h3>{name}</h3>
                <h5>
                  {region}, {country}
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
