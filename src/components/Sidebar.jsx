import { IoCloseSharp } from "react-icons/io5";
import { FaGear } from "react-icons/fa6";
import { useAppContext } from "../AppContext";
import { NavLink } from "react-router";
import Wrapper from "../styles/Sidebar.js";
import logo from "../assets/logo.svg";

function Sidebar() {
  const {
    isSidebarOpen,
    setIsSidebarOpen,
    locations,
    isIpPending,
    isIpError,
    ipErrorMessage,
    setUnits,
  } = useAppContext();
  const currentPlace = locations?.[0];
  const weatherPageUrl = `/${currentPlace?.country}/${currentPlace?.city}/${currentPlace?.lat}/${currentPlace?.lon}`;
  return (
    <Wrapper className={isSidebarOpen ? "sidebar show-sidebar" : "sidebar"}>
      <section className="sidebar-container">
        <div className="sidebar-header">
          <NavLink to="/" end className="nav-logo">
            <img src={logo} alt="logo" className="logo-img" />
            <span className="logo">Logo</span>
          </NavLink>
          <button
            className="aside-close-btn"
            onClick={() => setIsSidebarOpen(false)}
          >
            <IoCloseSharp viewBox="112 112 288 288" />
          </button>
        </div>
        <div className="settings">
          <div className="settings-title">
            <FaGear />
            <h4>settings</h4>
          </div>
          <div className="units">
            <h4>Units</h4>
            <select defaultValue="c" onChange={(e) => setUnits(e.target.value)}>
              <option value="f">
                <h5>Imperial &#40;&deg;F, M/ph, In&#41;</h5>
              </option>
              <option value="c">
                <h5>Metric &#40;&deg;C, Km/h, mm&#41;</h5>
              </option>
            </select>
          </div>
        </div>
        <div className="current-location">
          {currentPlace ? (
            <h5>
              {currentPlace.city}, {currentPlace.region} weather
            </h5>
          ) : isIpPending ? (
            <h4>Loading...</h4>
          ) : (
            <h4>No Place Visited</h4>
          )}
        </div>
        <div className="sidebar-links">
          {currentPlace && (
            <>
              <NavLink
                to="/"
                end
                className="nav-link"
                onClick={() => setIsSidebarOpen(false)}
              >
                home
              </NavLink>
              <NavLink
                to={weatherPageUrl}
                end
                className="nav-link"
                onClick={() => setIsSidebarOpen(false)}
              >
                today
              </NavLink>
              <NavLink
                to={`${weatherPageUrl}/hourly-weather-forecast`}
                className="nav-link"
                onClick={() => setIsSidebarOpen(false)}
              >
                hourly
              </NavLink>
              <NavLink
                to={`${weatherPageUrl}/3-day-weather-forecast`}
                className="nav-link"
                onClick={() => setIsSidebarOpen(false)}
              >
                3-day
              </NavLink>
              <NavLink
                to={`${weatherPageUrl}/weather-radar`}
                className="nav-link"
                onClick={() => setIsSidebarOpen(false)}
              >
                {currentPlace.city}'s radar
              </NavLink>
            </>
          )}
        </div>
      </section>
    </Wrapper>
  );
}
export default Sidebar;
