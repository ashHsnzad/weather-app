import { useParams, useOutletContext, Link } from "react-router";
import TodaySummary from "../components/TodaySummary";
import CurrentWeather from "../components/CurrentWeather";
import Wrapper from "../styles/WeatherPage";
import MapComponent from "../components/MapComponent";
import Carousel from "../components/Carousel";
import DailyForecast from "../components/DailyForecast";
import Astro from "../components/Astro";
import AirQualityBrief from "../components/AirQualityBrief";
import AlertsHeader from "../components/AlertsHeader";

function WeatherPage() {
  const { currentData } = useOutletContext();
  const { city, country, lat, lon } = useParams();

  console.log("Context data:", currentData);
  console.log("WeatherPage rendered");

  const dayOne = currentData?.forecast?.forecastday[0]?.hour;
  const dayTwo = currentData?.forecast?.forecastday[1]?.hour;
  let firstTwoDays;
  if (dayOne && dayTwo) {
    firstTwoDays = [...dayOne, ...dayTwo];
  }

  const alerts = currentData.alerts?.alert;
  return (
    <Wrapper>
      {alerts.length > 0 && (
        <div className="alerts">
          <AlertsHeader alerts={alerts} />
        </div>
      )}
      <TodaySummary data={currentData} />
      <CurrentWeather data={currentData.current} />

      <section className="map-container">
        <div className="map-title">
          <Link
            to={`/${country}/${city}/${lat}/${lon}/weather-radar`}
            state={{ scrollTo: "radar" }}
          >
            <h4>{city.toUpperCase()} WEATHER RADAR</h4>
          </Link>
        </div>

        <MapComponent
          link={`/${country}/${city}/${lat}/${lon}/weather-radar`}
          state={{ scrollTo: "radar" }}
        />
      </section>

      <Carousel
        firstTwoDays={firstTwoDays}
        currentTime={currentData.location.localtime}
      />
      <DailyForecast
        forecast={currentData.forecast.forecastday}
        localtime={currentData.location.localtime}
        alerts={currentData.alerts.alert}
      />
      <Astro
        astro={currentData.forecast.forecastday[0].astro}
        date={currentData.forecast.forecastday[0].date}
      />
      <AirQualityBrief airQuality={currentData.current.air_quality} />
    </Wrapper>
  );
}
export default WeatherPage;
