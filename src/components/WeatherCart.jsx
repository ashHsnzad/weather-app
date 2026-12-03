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
  lastThreeLocations,
}) {
  const { locations, setLocations } = useAppContext();
  // console.log("lat:", lat);
  // console.log("lon:", lon);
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

  console.log(locations);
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
            <div className="temp">
              <h2>{currTempC}</h2>
              <div className="degree">
                <sup>&deg;</sup>
                <small>c</small>
              </div>
            </div>
          </div>
          <div className="real-feel">
            <p>RealFeel {feelsLikeC}</p>
            <div className="degree">
              <sup>&deg;</sup>
              <small>c</small>
            </div>
          </div>
        </div>
      </Link>
    </Wrapper>
  );
}
export default WeatherCart;
