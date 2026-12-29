import { Link } from "react-router";
import { useAppContext } from "../AppContext";
import Wrapper from "../styles/Autocomplete";
import { reOrder } from "../helpers/helpers";

function Autocomplete({ fetchedPlaces }) {
  const { setLocations, uniqueLocations } = useAppContext();

  const handleClick = (locationData) => {
    setLocations((prev) => {
      const exists = prev.some(
        (loc) =>
          loc.city?.toLowerCase() === locationData?.city?.toLowerCase() &&
          loc.region?.toLowerCase() === locationData?.region?.toLowerCase() &&
          loc.country?.toLowerCase() === locationData?.country?.toLowerCase(),
      );
      if (exists) {
        const index = uniqueLocations.findIndex(
          (loc) =>
            loc.city?.toLowerCase() === locationData?.city?.toLowerCase() &&
            loc.region?.toLowerCase() === locationData?.region?.toLowerCase() &&
            loc.country?.toLowerCase() === locationData?.country?.toLowerCase(),
        );
        if (index > 0) setLocations(reOrder(index, 0, uniqueLocations));
      }
      return [locationData, ...prev];
    });
  };

  return (
    <Wrapper onMouseDown={(e) => e.preventDefault()}>
      {fetchedPlaces?.map((place) => {
        const { id, lat, lon, name, region, country } = place;
        return (
          <Link
            key={id}
            to={`/${encodeURIComponent(country)}/${encodeURIComponent(name)}/${lat}/${lon}`}
            className="fetched-place"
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
            <div className="place-info">
              <h3>{name}</h3>
              <h5>
                {region ? `${region}, ` : ""}
                {country}
              </h5>
            </div>
          </Link>
        );
      })}
    </Wrapper>
  );
}
export default Autocomplete;
