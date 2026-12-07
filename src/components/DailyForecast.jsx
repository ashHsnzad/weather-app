import Wrapper from "../styles/DailyForecast";
import { FaDroplet } from "react-icons/fa6";
import { useAppContext } from "../AppContext";
function DailyForecast({ forecast }) {
  const { units } = useAppContext();
  return (
    <Wrapper>
      <div className="daily-title">
        <h4>3-day weather forecast</h4>
      </div>
      <section className="daily-forecast">
        {forecast.map((eachDay) => {
          const date = new Date(eachDay.date_epoch * 1000);
          const dayOfTheWeek = date
            .toLocaleDateString("en-US", {
              weekday: "long",
            })
            .slice(0, 3);

          const dayAndMonth = `${eachDay.date.split("-")[1]}/${eachDay.date.split("-")[2]}`;
          const { mintemp_c, mintemp_f, maxtemp_c, maxtemp_f } = eachDay.day;
          const maxTemp = units === "c" ? maxtemp_c : maxtemp_f;
          const minTemp = units === "c" ? mintemp_c : mintemp_f;
          return (
            <div className="each-day">
              <div className="dateAndOverall">
                <div className="date">
                  <h4>{dayOfTheWeek.toUpperCase()}</h4>
                  <span>{dayAndMonth}</span>
                </div>
                <div className="overall">
                  <img
                    src={eachDay.day.condition.icon}
                    alt={eachDay.day.condition.text}
                  />
                  <div className="high-low">
                    <h3>
                      {maxTemp}
                      <sup>&deg;</sup>
                      <small>{units}</small>
                    </h3>
                    <h5>
                      {minTemp}
                      <sup>&deg;</sup>
                      <small>{units}</small>
                    </h5>
                  </div>
                </div>
              </div>
              <div className="day-night-rain">
                <div className="dayAndNight">
                  <div className="morning">
                    <h5>Morning:</h5>
                    <span>
                      <img
                        src={eachDay.hour[11].condition.icon}
                        alt={eachDay.hour[11].condition.text}
                      />
                      {eachDay.hour[11].condition.text}
                    </span>
                  </div>
                  <div className="night">
                    <h5>Night:</h5>
                    <span>
                      <img
                        src={eachDay.hour[23].condition.icon}
                        alt={eachDay.hour[23].condition.text}
                      />
                      {eachDay.hour[23].condition.text}
                    </span>
                  </div>
                </div>
                <div className="precipitationChance">
                  <span>
                    {eachDay.day.daily_chance_of_rain}% <FaDroplet />
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </section>
    </Wrapper>
  );
}

export default DailyForecast;
