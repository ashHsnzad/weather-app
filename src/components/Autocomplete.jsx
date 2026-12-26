import { Link } from "react-router";
import { useAppContext } from "../AppContext";
import Wrapper from "../styles/Autocomplete";

function Autocomplete({ fetchedPlaces }) {
  const { setLocations } = useAppContext();

  const handleClick = (locationData) =>
    setLocations((prev) => [locationData, ...prev]);
  const handleMouseDown = (e) => {
    e.preventDefault();
  };

  return (
    <Wrapper onMouseDown={handleMouseDown}>
      {fetchedPlaces?.map((place) => {
        const { id, lat, lon, name, region, country } = place;
        return (
          <Link
            key={id}
            to={`/${country}/${name}/${lat}/${lon}`}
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
                {region}, {country}
              </h5>
            </div>
          </Link>
        );
      })}
    </Wrapper>
  );
}
export default Autocomplete;
