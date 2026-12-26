import { Link } from "react-router";
import { useAppContext } from "../AppContext";
import Wrapper from "../styles/WeatherCart";
function WeatherCart({
  icon,
  text,
  currTempC,
  currTempF,
  country,
  city,
  feelsLikeC,
  feelsLikeF,
  lat,
  lon,
}) {
  const { locations, setLocations, units } = useAppContext();

  const index = locations.findIndex(
    (loc) =>
      String(loc.lat).split(".")[0] === String(lat).split(".")[0] &&
      String(loc.lon).split(".")[0] === String(lon).split(".")[0],
  );

  const reOrder = (fromIndex, toIndex, arr) => {
    const newArr = [...arr];
    const [clicked] = newArr.splice(fromIndex, 1);
    newArr.splice(toIndex, 0, clicked);
    setLocations(newArr);
  };

  const currTemp = units === "c" ? currTempC : currTempF;
  const feelsLike = units === "c" ? feelsLikeC : feelsLikeF;
  return (
    <Wrapper>
      <Link
        to={`/${country}/${city}/${lat}/${lon}`}
        onClick={() => reOrder(index, 0, locations)}
      >
        <div className="weather-cart">
          <h3>{city}</h3>
          <p>{country}</p>
          <div>
            <img src={icon} alt={text} />

            <h2>
              {currTemp}
              <sup>&deg;</sup>
              <small>{units}</small>
            </h2>
          </div>
          <p>
            RealFeel {feelsLike}
            <sup>&deg;</sup>
          </p>
        </div>
        <div className="weather-cart-rectangular">
          <p>
            {city}, {country}{" "}
          </p>
          <div className="icon-temp">
            <img src={icon} alt={text} />
            <h3>
              {currTemp}
              <sup>&deg;</sup>
              <small>{units}</small>
            </h3>
          </div>
        </div>
      </Link>
    </Wrapper>
  );
}
export default WeatherCart;
