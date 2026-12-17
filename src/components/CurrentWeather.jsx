import Wrapper from "../styles/CurrentWeather";
import { useAppContext } from "../AppContext";
import { MdKeyboardArrowRight } from "react-icons/md";
import { Link, useParams } from "react-router";
function CurrentWeather({ data }) {
  const { units } = useAppContext();
  const usEpaIndex = data.air_quality["us-epa-index"];
  let airQuality;

  if (!usEpaIndex) {
    airQuality = "Unavailable";
  }
  if (usEpaIndex === 1) {
    airQuality = "Good";
  }
  if (usEpaIndex === 2) {
    airQuality = "Moderate";
  }
  if (usEpaIndex === 3) {
    airQuality = "Unhealthy for sensitive groups";
  }
  if (usEpaIndex === 4) {
    airQuality = "Unhealthy";
  }
  if (usEpaIndex === 5) {
    airQuality = "Very Unhealthy";
  }
  if (usEpaIndex === 6) {
    airQuality = "Hazardous";
  }

  const airQualityColors = {
    Good: "green",
    Moderate: "yellow",
    "Unhealthy for sensitive groups": "orange",
    Unhealthy: "red",
    "Very Unhealthy": "purple",
    Hazardous: "maroon",
  };

  const airQualityColor = airQualityColors[airQuality] ?? "black";

  const temp = units === "c" ? data.temp_c : data.temp_f;
  const feelsLike = units === "c" ? data.feelslike_c : data.feelslike_f;
  console.log(feelsLike);
  const windSpeed =
    units === "c" ? `${data.wind_kph}kph` : `${data.wind_mph}mph`;

  const time = new Date(data.last_updated).toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });
  const { country, city, lat, lon } = useParams();
  return (
    <Link to={`/${country}/${city}/${lat}/${lon}/hourly-weather-forecast`}>
      <Wrapper>
        <div className="current-title">
          <h5>CURRENT WEATHER</h5>
          <h5 className="time">{time}</h5>
        </div>
        <section className="current-summary">
          <div className="temps-icon-description">
            <div className="temps-icon">
              <img src={data.condition.icon} alt={data.condition.text} />

              <div className="temps">
                <div className="temp">
                  <h1>{temp}</h1>
                  <div className="degree">
                    <sup>&deg;</sup>
                    <small>{units}</small>
                  </div>
                </div>
                <div className="reelfeel">
                  <h3>ReelFeel {feelsLike}</h3>
                  <div className="degree">
                    <sup>&deg;</sup>
                    <small>{units}</small>
                  </div>
                </div>
              </div>
            </div>

            <div className="description">
              <h3>{data.condition.text}</h3>
              <div>
                <h5>more details</h5>
                <MdKeyboardArrowRight />
              </div>
            </div>
          </div>

          <div className="wind-aqi">
            <div>
              <h4>Wind:</h4>
              <span>{windSpeed}</span>
            </div>
            <div>
              <h4>Humidity:</h4>
              <span>{data.humidity}%</span>
            </div>
            <div>
              <h4>Air Quality:</h4>
              <span
                style={{
                  color: airQualityColor,
                }}
              >
                {airQuality}
              </span>
            </div>
          </div>
        </section>
      </Wrapper>
    </Link>
  );
}
export default CurrentWeather;
