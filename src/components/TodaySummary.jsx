import Wrapper from "../styles/TodaySummary";
import { Link, useParams } from "react-router";
import { useAppContext } from "../AppContext";
function TodaySummary({ data }) {
  const { units } = useAppContext();
  const { forecastday } = data.forecast;
  const maxTemp =
    units === "c" ? forecastday[0].day.maxtemp_c : forecastday[0].day.maxtemp_f;
  const minTemp =
    units === "c" ? forecastday[0].day.mintemp_c : forecastday[0].day.mintemp_f;

  const date = new Date(data.location.localtime);
  const weekDayMonthDay = date.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "2-digit",
  });
  const { country, city, lat, lon } = useParams();
  return (
    <Link to={`/${country}/${city}/${lat}/${lon}/3-day-weather-forecast`}>
      <Wrapper>
        <div className="today-title">
          <h5>TODAY'S WEATHER</h5>
          <h5 className="date">{weekDayMonthDay}</h5>
        </div>
        <div className="today-high-low">
          <div className="today">
            <img
              src={forecastday[0].hour[13].condition.icon}
              alt={forecastday[0].hour[13].condition.text}
            />
            <h3>Today: </h3>
            <h4>{forecastday[0].hour[13].condition.text}</h4>
            <h3 className="temp">Hi: {maxTemp}</h3>
            <div className="degree">
              <sup>&deg;</sup>
              <small>{units}</small>
            </div>
          </div>
          <div className="tonight">
            <img
              src={forecastday[0].hour[23].condition.icon}
              alt={forecastday[0].hour[23].condition.icon}
            />
            <h3>Tonight: </h3>
            <h4>{forecastday[0].hour[23].condition.text}</h4>
            <h3 className="temp">Lo: {minTemp}</h3>
            <div className="degree">
              <sup>&deg;</sup>
              <small>{units}</small>
            </div>
          </div>
        </div>
        <div />
      </Wrapper>
    </Link>
  );
}
export default TodaySummary;
