import {
  useOutletContext,
  useParams,
  NavLink,
  useLocation,
} from "react-router";
import { useEffect } from "react";
import CurrentWeather from "../components/CurrentWeather";
import Carousel from "../components/Carousel";
import AlertsHeader from "../components/AlertsHeader";
import MapComponent from "../components/MapComponent";
import Wrapper from "../styles/Radar";
import { FiArrowRight } from "react-icons/fi";

function Radar() {
  const { currentData } = useOutletContext();
  const { city, country, lat, lon } = useParams();
  const location = useLocation();
  const weatherPageUrl = `/${country}/${city}/${lat}/${lon}`;
  const dayOne = currentData?.forecast?.forecastday[0]?.hour;
  const dayTwo = currentData?.forecast?.forecastday[1]?.hour;

  useEffect(() => {
    const targetId = location?.state?.scrollTo;
    if (targetId) {
      document.getElementById(targetId)?.scrollIntoView();
    }
  }, [location?.state, currentData]);

  let firstTwoDays;
  if (dayOne && dayTwo) {
    firstTwoDays = [...dayOne, ...dayTwo];
  }

  const alerts = currentData.alerts?.alert;
  return (
    <Wrapper id="radar">
      {alerts.length > 0 && <AlertsHeader alerts={alerts} />}
      <section className="map-container">
        <div className="map-title">
          <h4>{city.toUpperCase()} WEATHER RADAR</h4>
        </div>
        <div className="map">
          <MapComponent />
        </div>
      </section>
      <CurrentWeather data={currentData.current} />
      <Carousel
        firstTwoDays={firstTwoDays}
        currentTime={currentData.location.localtime}
      />
      <div className="further-ahead">
        <div className="title">
          <h4>Further ahead</h4>
        </div>
        <NavLink to={`${weatherPageUrl}/hourly-weather-forecast`}>
          <h4>hourly</h4>
          <FiArrowRight />
        </NavLink>
        <NavLink to={`${weatherPageUrl}/3-day-weather-forecast`}>
          <h4>3-day</h4>
          <FiArrowRight />
        </NavLink>
      </div>
    </Wrapper>
  );
}
export default Radar;
