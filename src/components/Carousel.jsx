import { useState, useRef, useEffect } from "react";
import { Link, useParams } from "react-router";
import { useAppContext } from "../AppContext";
import Wrapper from "../styles/Carousel";
import { IoArrowForward, IoArrowBack } from "react-icons/io5";
import { TbDropletHalf2 } from "react-icons/tb";

function Carousel({ firstTwoDays, currentTime }) {
  const { country, city, lat, lon } = useParams();
  const { units } = useAppContext();
  const [indexes, setIndexes] = useState(
    Array.from({ length: 7 }, (value, index) => index),
  );
  let firstIndex = indexes[0];
  let lastIndex = indexes[indexes.length - 1];

  const currentHour = currentTime?.split(" ")[1].split(":")[0];
  const firstHour = firstTwoDays?.find(
    (hour) => hour?.time?.split(" ")[1].split(":")[0] === currentHour,
  );

  const next12Hours = firstTwoDays
    ?.filter((hour) => hour.time_epoch >= firstHour.time_epoch)
    .slice(0, 12);

  const nextHour = () =>
    setIndexes((prev) => Array.from(prev, (index) => index + 1));

  const prevHour = () =>
    setIndexes((prev) => Array.from(prev, (index) => index - 1));

  // adjusting the number of each-hour divs on different screen sizes:
  const resizeRef = useRef(null);
  const [visibleHours, setVisibleHours] = useState(0);
  useEffect(() => {
    const element = resizeRef.current;
    if (!element) return;
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const hourlyDataWidth = entry.contentRect.width;
        const eachHourWidth = 70; // this is the width of the each-hour
        const count = Math.max(
          0,
          Math.floor((hourlyDataWidth - 2 * 20.8) / eachHourWidth),
        );
        setVisibleHours(count);
      }
    });
    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <Wrapper>
      <div className="hourly-title">
        <h4>HOURLY WEATHER</h4>
      </div>
      <section className="carousel">
        <button onClick={prevHour} disabled={firstIndex === 0}>
          <IoArrowBack />
        </button>

        <div className="hourly-data" ref={resizeRef}>
          {next12Hours.map((nextHour, i) => {
            const {
              time_epoch,
              time,
              temp_c,
              temp_f,
              condition: { icon, text },
              chance_of_rain,
            } = nextHour;

            const hour = new Date(time).toLocaleTimeString("en-US", {
              hour: "2-digit",
            });
            const temp = units === "c" ? temp_c : temp_f;
            if (indexes.includes(i) && i < firstIndex + visibleHours)
              return (
                <Link
                  to={
                    time.split(" ")[0] === currentTime.split(" ")[0]
                      ? `/${country}/${city}/${lat}/${lon}/hourly-weather-forecast`
                      : `/${country}/${city}/${lat}/${lon}/hourly-weather-forecast?day=2`
                  }
                  state={{ scrollTo: time_epoch }}
                  key={time_epoch}
                >
                  <div className="each-hour">
                    <h4>{hour}</h4>
                    <img src={icon} alt={text} />

                    <h3 className="temp">
                      {temp}
                      <sup>&deg;</sup>
                      <small>{units}</small>
                    </h3>

                    <span className="precipitation">
                      <TbDropletHalf2 />
                      <p>{chance_of_rain}%</p>
                    </span>
                  </div>
                </Link>
              );
          })}
        </div>
        <button onClick={nextHour} disabled={lastIndex === 11}>
          <IoArrowForward />
        </button>
      </section>
    </Wrapper>
  );
}
export default Carousel;
