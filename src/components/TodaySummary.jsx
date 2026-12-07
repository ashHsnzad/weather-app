import Wrapper_TodaySummary from "../styles/TodaySummary";
import { useAppContext } from "../AppContext";
function TodaySummary({ data }) {
  const {units} = useAppContext();
  const {forecastday} = data.forecast;
  const maxTemp = units === "c" ? forecastday[0].day.maxtemp_c : forecastday[0].day.maxtemp_f;
  const minTemp = units === "c" ? forecastday[0].day.mintemp_c : forecastday[0].day.mintemp_f;
  return (
    <Wrapper_TodaySummary className="today">
      <div className="today-title">
        <h5>TODAY'S WEATHER</h5>
        <h5>{data.location.localtime.split(" ")[0]}</h5>
      </div>
      <div className="today-high-low">
        <div className="today-high">
          <img src={forecastday[0].hour[13].condition.icon} />
          <h4>
            Today: {forecastday[0].hour[13].condition.text}
            <span>
              High: {maxTemp}
              <sup>&deg;</sup>
              <small>{units}</small>
            </span>
          </h4>
        </div>
        <div className="today-low">
          <img src={forecastday[0].hour[23].condition.icon} />
          <h4>
            Tonight: {forecastday[0].hour[23].condition.text}
            <span>
              Low: {minTemp}
              <sup>&deg;</sup>
              <small>{units}</small>
            </span>
          </h4>
        </div>
      </div>
      <div />
    </Wrapper_TodaySummary>
  );
}
export default TodaySummary;
