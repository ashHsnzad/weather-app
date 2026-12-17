import { useParams, useOutletContext, Link } from "react-router";
import TodaySummary from "../components/TodaySummary";
import CurrentWeather from "../components/CurrentWeather";
import WrapperWeatherPage from "../styles/WeatherPage";
import Map from "../components/Map";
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



  // if (!currentData) {
  //   return <WrapperWeatherPage>
  //     <div>Weather Data Is Loading</div>
  //   </WrapperWeatherPage>
  // }
  const alerts = currentData.alerts?.alert;
  return (
    <WrapperWeatherPage >
      {alerts.length > 0 && (
        <div className="alerts">
          <AlertsHeader alerts={alerts} />
        </div>
      )}
      {/* <WeatherPageNavbar/> */}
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

        <Map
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
    </WrapperWeatherPage>
  );
}
export default WeatherPage;
