import { FaDroplet } from "react-icons/fa6";
import { FaRegSnowflake } from "react-icons/fa";
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";
import Wrapper from "../styles/HourlyCard";
import { useAppContext } from "../AppContext";

function HourlyCard({ hour, activeId, toggleCard }) {
  const { units } = useAppContext();
  const id = hour.time_epoch;
  let isCardOpen = id === activeId;
  const {
    time,
    temp_c,
    temp_f,
    feelslike_c,
    feelslike_f,
    condition,
    chance_of_rain,
    chance_of_snow,
    wind_dir,
    wind_kph,
    wind_mph,
    uv,
    gust_kph,
    gust_mph,
    humidity,
    heatindex_c,
    heatindex_f,
    dewpoint_c,
    dewpoint_f,
    precip_mm,
    precip_in,
    vis_km,
    vis_miles,
    pressure_mb,
    pressure_in,
    wetbulb_c,
    wetbulb_f,
    cloud,
  } = hour;
  const temp = units === "c" ? temp_c : temp_f;
  const feelsLike = units === "c" ? feelslike_c : feelslike_f;
  const windSpeed = units === "c" ? `${wind_kph}km/h` : `${wind_mph}mph`;
  const pressure = units === "c" ? `${pressure_mb}mb` : `${pressure_in}in`;
  const gust = units === "c" ? `${gust_kph}km/h` : `${gust_mph}mph`;
  const heatIndex = units === "c" ? heatindex_c : heatindex_f;
  const dewpoint = units === "c" ? dewpoint_c : dewpoint_f;
  const precip = units === "c" ? `${precip_mm}mm` : `${precip_in}in`;
  const vis = units === "c" ? `${vis_km}km` : `${vis_miles}mi`;
  const wetbulb = units === "c" ? wetbulb_c : wetbulb_f;

  return (
    <Wrapper onClick={() => toggleCard(id)} id={id}>
      <section className="hour-summary">
        <div className="left-side">
          <h4>{time.split(" ")[1].split(":")[0]}</h4>
          <img src={condition.icon} alt="hour.condition.text" />
          <h2>
            {temp}
            <sup>&deg;</sup>
            <small>{units}</small>
          </h2>
        </div>
        <div className="right-side">
          <h5 className="realfeel">
            RealFeel{feelsLike}
            <sup>&deg;</sup>
            <small>{units}</small>
          </h5>
          <div className="rain-button">
            <div className="rain">
              <FaDroplet />
              <h5>{chance_of_rain}%</h5>
              {chance_of_snow !== 0 && (
                <div>
                  <FaRegSnowflake />
                  <h5>{chance_of_snow}%</h5>
                </div>
              )}
            </div>
            <button onClick={() => toggleCard(id)}>
              {isCardOpen ? <IoIosArrowUp /> : <IoIosArrowDown />}
            </button>
          </div>
        </div>
      </section>
      <h3 className="condition-text">{condition.text}</h3>
      <section className="table-top-data">
        <div className="each-two-sells">
          <div className="each-sell">
            <h4>
              RealFeel Shade<sup>TM</sup>
            </h4>
            <h4>
              {(feelsLike - 2).toFixed(1)}
              <sup>&deg;</sup>
              <small>{units}</small>
            </h4>
          </div>
          <div className="each-sell">
            <h4>Wind</h4>
            <h4>
              {wind_dir} {windSpeed}
            </h4>
          </div>
        </div>
        <div className="each-two-sells">
          <div className={`each-sell ${!isCardOpen ? "last-one" : ""}`}>
            <h4>UV</h4>
            <h4>{uv}</h4>
          </div>
          <div className={`each-sell ${!isCardOpen ? "last-one" : ""}`}>
            <h4>Wind Gusts</h4>
            <h4>{gust}</h4>
          </div>
        </div>
      </section>
      {isCardOpen && (
        <section className="accordion">
          <div className="each-two-sells">
            <div className="each-sell">
              <h4>humidity</h4>
              <h4>{humidity}%</h4>
            </div>
            <div className="each-sell">
              <h4>heat Index</h4>
              <h4>
                {heatIndex}
                <sup>&deg;</sup>
                <small>{units}</small>
              </h4>
            </div>
          </div>
          <div className="each-two-sells">
            <div className="each-sell">
              <h4>dew point</h4>
              <h4>
                {dewpoint}
                <sup>&deg;</sup>
                <small>{units}</small>
              </h4>
            </div>
            <div className="each-sell">
              <h4>precipitation</h4>
              <h4>{precip}</h4>
            </div>
          </div>
          <div className="each-two-sells">
            <div className="each-sell">
              <h4>cloud cover</h4>
              <h4>{cloud}%</h4>
            </div>
            <div className="each-sell">
              <h4>visibility</h4>
              <h4>{vis}</h4>
            </div>
          </div>
          <div className="each-two-sells">
            <div className="each-sell">
              <h4>pressure</h4>
              <h4>{pressure}</h4>
            </div>
            <div className="each-sell">
              <h4>wet-bulb</h4>
              <h4>
                {wetbulb}
                <sup>&deg;</sup>
                <small>{units}</small>
              </h4>
            </div>
          </div>
        </section>
      )}
    </Wrapper>
  );
}

export default HourlyCard;
