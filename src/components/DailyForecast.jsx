import { Link, useParams } from "react-router";
import { useAppContext } from "../AppContext";
import Wrapper from "../styles/DailyForecast";
import { FaDroplet } from "react-icons/fa6";
import { nanoid } from "nanoid";

function DailyForecast({ forecast, localtime, alerts }) {
  const alertsDateArray = alerts?.flatMap((alert) => [
    alert.effective.split("T")[0],
    alert.expires.split("T")[0],
  ]);
  const { country, city, lat, lon } = useParams();
  const url = `/${country}/${city}/${lat}/${lon}/3-day-weather-forecast`;
  const { units } = useAppContext();
  return (
    <Wrapper>
      <Link to={url} state={{ scrollTo: "forecast3days" }}>
        <div className="daily-title">
          <h4>3-day weather forecast</h4>
        </div>
      </Link>
      <section className="daily-forecast">
        {forecast.map((eachDay) => {
          const isThereAlert = alertsDateArray.includes(eachDay.date);
          const istoday = eachDay.date === localtime.split(" ")[0];
          const date = new Date(eachDay.date_epoch * 1000);
          const dayOfTheWeek = date.toLocaleDateString("en-US", {
            weekday: "short",
          });

          const dayAndMonth = `${eachDay.date.split("-")[1]}/${eachDay.date.split("-")[2]}`;
          const { mintemp_c, mintemp_f, maxtemp_c, maxtemp_f } = eachDay.day;
          const maxTemp = units === "c" ? maxtemp_c : maxtemp_f;
          const minTemp = units === "c" ? mintemp_c : mintemp_f;
          return (
            <Link
              to={url}
              state={{ scrollTo: eachDay.date_epoch }}
              key={eachDay.date_epoch}
            >
              <div
                className="each-day"
                style={{ borderLeft: isThereAlert ? "3px solid red" : "" }}
              >
                <div className="date-overall">
                  <div className="date">
                    <h4>{istoday ? "TODAY" : dayOfTheWeek}</h4>
                    <span>{dayAndMonth}</span>
                  </div>
                  <div className="overall">
                    <img
                      src={eachDay.day.condition.icon}
                      alt={eachDay.day.condition.text}
                    />
                    <div className="high-low">
                      <div className="high">
                        <h2>
                          {maxTemp}
                          <sup>&deg;</sup>
                          <small>{units}</small>
                        </h2>
                      </div>
                      <div className="low">
                        <h3>
                          {minTemp}
                          <sup>&deg;</sup>
                          <small>{units}</small>
                        </h3>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="day-night-rain">
                  <div className="day-night">
                    <div className="morning">
                      <h5>Morning:</h5>
                      <img
                        src={eachDay.hour[11].condition.icon}
                        alt={eachDay.hour[11].condition.text}
                      />
                      <span>{eachDay.hour[11].condition.text}</span>
                    </div>
                    <div className="night">
                      <h5>Night:</h5>
                      <img
                        src={eachDay.hour[23].condition.icon}
                        alt={eachDay.hour[23].condition.text}
                      />
                      <span>{eachDay.hour[23].condition.text}</span>
                    </div>
                  </div>
                  <div className="precipitation-chance">
                    <FaDroplet />
                    <span>{eachDay.day.daily_chance_of_rain}%</span>
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </section>
    </Wrapper>
  );
}

export default DailyForecast;
