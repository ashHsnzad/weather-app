import { NavLink } from "react-router";
import { useParams } from "react-router";
import { useAppContext } from "../AppContext";
import WrapperReports, { WrapperTopNavbar } from "../styles/WeatherPageNavbar";
import SearchForm from "./SearchForm";
import Autocomplete from "./Autocomplete";
import SearchQueryHook from "../SearchQueryHook";
import { HiOutlineMenuAlt3 } from "react-icons/hi";

function WeatherPageNavbar() {
  const { currentPlace, isSidebarOpen, setIsSidebarOpen, units } =
    useAppContext();
  const { searchQuery, setSearchQuery, queryData, queryErrorMessage } =
    SearchQueryHook();
  const { lat, lon, country, city } = useParams();
  const weatherPageUrl = `/${country}/${city}/${lat}/${lon}`;

  if (!currentPlace) {
    return <h4>loading...</h4>;
  }

  return (
    <>
      <WrapperTopNavbar>
        <section className="top-navbar">
          <div className="top-nav-center">
            <div className="left-side">
              <NavLink to="/" end className="logo" state={{scrollTo: "home"}}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  id="Layer_1"
                  data-name="Layer 1"
                  viewBox="-3 1 36 24"
                  width="512"
                  height="512"
                >
                  <path d="M13.892,24c-1.96,0-3.837-.008-4.491-.026a3.749,3.749,0,0,1-.834-.121,3.5,3.5,0,0,1-.449-6.588,6.366,6.366,0,0,1,.057-2.732,6,6,0,0,1,11.368-.855c.136.326.286.36.587.427l.176.042h0a5.014,5.014,0,0,1,3.559,6,4.951,4.951,0,0,1-3.7,3.7,5.283,5.283,0,0,1-1.064.131C18.229,23.99,16.013,24,13.892,24Zm.09-12.023a4.045,4.045,0,0,0-.589.043A3.994,3.994,0,0,0,10.087,16.8,2.017,2.017,0,0,1,8.907,19.1a1.494,1.494,0,0,0-.851,1.8,1.473,1.473,0,0,0,1.02,1.019,1.673,1.673,0,0,0,.382.057c1.342.036,7.945.03,9.6,0a3.234,3.234,0,0,0,.657-.081,2.977,2.977,0,0,0,2.2-2.193,3.023,3.023,0,0,0-2.132-3.622l-.092-.021a2.582,2.582,0,0,1-2-1.611A4.013,4.013,0,0,0,13.982,11.977ZM2.28,16.894a1,1,0,0,1-.512-1.86l2.709-1.612a.5.5,0,0,0,.3-.54,6.425,6.425,0,0,1-.2-.882H1a1,1,0,0,1,0-2H4.575a6.206,6.206,0,0,1,.387-1.4l-3.078-1.8a1,1,0,1,1,1.01-1.725l3.1,1.814a6.718,6.718,0,0,1,.951-.934L5.11,2.854a1,1,0,0,1,1.721-1.02L8.674,4.943A6.5,6.5,0,0,1,10,4.58V1a1,1,0,0,1,2,0V4.577a6.137,6.137,0,0,1,1.384.386l1.823-3.115a1,1,0,0,1,1.727,1.011L15.091,6.005c.427.274.717,1,1.27.717L19,4.972a1,1,0,1,1,1.1,1.668L17.416,8.42a2.511,2.511,0,0,1-3.147-.442A4.7,4.7,0,0,0,10.986,6.5,4.692,4.692,0,0,0,6.5,11.023,4.115,4.115,0,0,0,6.691,12.3,2.462,2.462,0,0,1,5.46,15.163l-2.669,1.59A1,1,0,0,1,2.28,16.894Z" />
                </svg>
                <h3>AccuWeather</h3>
              </NavLink>
              <NavLink
                className="summary"
                to={weatherPageUrl}
                state={{ scrollTo: "weatherPage" }}
              >
                <h4>
                  {currentPlace.location.name}, {currentPlace.location.region}{" "}
                  {""}
                </h4>
                <div>
                  <h5>
                    {units === "c"
                      ? currentPlace.current.temp_c
                      : currentPlace.current.temp_f}
                  </h5>
                  <div className="degree">
                    <sup>&deg;</sup>
                    <small>{units}</small>
                  </div>
                  <img
                    src={currentPlace.current.condition.icon}
                    alt={currentPlace.current.condition.text}
                  />
                </div>
              </NavLink>
            </div>
            <div className="right-side">
              <SearchForm
                setSearchQuery={setSearchQuery}
                queryData={queryData}
                searchQuery={searchQuery}
              />
              <div className="auto-complete">
                <Autocomplete fetchedPlaces={queryData} />
              </div>
              <button
                className={`menu-btn${isSidebarOpen ? "hide-btn" : ""}`}
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              >
                <HiOutlineMenuAlt3 />
              </button>
            </div>
          </div>
        </section>
      </WrapperTopNavbar>
      <WrapperReports>
        <section className="reports">
          <NavLink to={weatherPageUrl} end>
            <h5>today</h5>
          </NavLink>
          <NavLink to={`${weatherPageUrl}/hourly-weather-forecast`}>
            <h5>hourly</h5>
          </NavLink>
          <NavLink to={`${weatherPageUrl}/3-day-weather-forecast`}>
            <h5>3-day</h5>
          </NavLink>
          <NavLink to={`${weatherPageUrl}/weather-radar`}>
            <h5>radar</h5>
          </NavLink>
          <NavLink to={`${weatherPageUrl}/air-quality`}>
            <h5>air quality</h5>
          </NavLink>
        </section>
      </WrapperReports>
    </>
  );
}

export default WeatherPageNavbar;
