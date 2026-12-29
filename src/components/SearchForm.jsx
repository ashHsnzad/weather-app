import Wrapper from "../styles/SearchForm.js";
import { useNavigate, Link } from "react-router";
import { useState } from "react";
import { useAppContext } from "../AppContext.jsx";
import Autocomplete from "./Autocomplete.jsx";
import RecentSearches from "./RecentSearches.jsx";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import SearchQueryHook from "../SearchQueryHook.jsx";
const url = `https://api.weatherapi.com/v1/ip.json?key=${import.meta.env.VITE_WEATHERAPI_KEY}`;

function SearchForm() {
  const { searchQuery, setSearchQuery, queryData, queryErrorMessage } =
    SearchQueryHook();
  const {
    data,
    isPending: ipIsPending,
    isError: ipIsError,
    error: ipError,
  } = useQuery({
    queryKey: ["ip-location"],
    queryFn: async () => {
      const result = await axios(`${url}&q=auto:ip`);
      const data = result.data;
      return data;
    },
    staleTime: 5 * 60 * 1000,
  });
  const { locations, setLocations } = useAppContext();
  const {
    country_name: ipCountry,
    city: ipCity,
    lat: ipLat,
    lon: ipLon,
    region: ipRegion,
  } = data || {};

  const index = locations.findIndex(
    (loc) =>
      loc.city?.toLowerCase() === ipCity?.toLowerCase() &&
      loc.region?.toLowerCase() === ipRegion?.toLowerCase() &&
      loc.country?.toLowerCase() === ipCountry?.toLowerCase(),
  );

  const reOrder = (fromIndex, toIndex, arr) => {
    const newArr = [...arr];
    const [clicked] = newArr.splice(fromIndex, 1);
    newArr.splice(toIndex, 0, clicked);
    setLocations(newArr);
  };

  const handleMouseDown = (e) => {
    e.preventDefault();
    if (index > 0)
    reOrder(index, 0, locations);
  };

  const [inputFocused, setInputFocused] = useState(false);
  const handleFocus = () => setInputFocused(true);
  const handleBlur = () => setInputFocused(false);
  const handleChange = (e) => {
    setSearchQuery(e.target.value);
  };
  const navigate = useNavigate();
  const search = (formData) => {
    const searchTerm = (formData.get("search") ?? "").toString().trim();
    if (searchTerm.length > 0) {
      setSearchQuery(searchTerm);
      navigate(`/locations-list?q=${encodeURIComponent(searchTerm)}`);
    } else return null;
  };

  return (
    <Wrapper onBlur={handleBlur}>
      <form
        className={inputFocused ? "active" : ""}
        action={search}
        onFocus={handleFocus}
      >
        <input
          type="search"
          placeholder="e.g. London"
          className="form-input"
          onChange={handleChange}
          value={searchQuery ?? ""}
          name="search"
          autoComplete="off"
        />
      </form>
      <section className="drop-down">
        {inputFocused && (
          <Link
            to={`/${encodeURIComponent(ipCountry)}/${encodeURIComponent(ipCity)}/${ipLat}/${ipLon}`}
            onMouseDown={handleMouseDown}
          >
            <div
              className={`ip-location ${queryData?.length > 0 || searchQuery.length < 2 ? "no-radius" : ""}`}
            >
              <h4>use your current location</h4>
            </div>
          </Link>
        )}
        {inputFocused && !queryData && (
          <div className="recent-searches">
            <RecentSearches />
          </div>
        )}
        {queryData?.length > 0 && inputFocused && (
          <Autocomplete fetchedPlaces={queryData} />
        )}
      </section>
    </Wrapper>
  );
}
export default SearchForm;
