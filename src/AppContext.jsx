import { useQuery } from "@tanstack/react-query";
import { createContext, useState, useContext, useEffect } from "react";
import axios from "axios";
import { nanoid } from "nanoid";

const url = `https://api.weatherapi.com/v1/ip.json?key=${import.meta.env.VITE_WEATHERAPI_KEY}`;

export const AppContext = createContext();

export const AppContextProvider = (props) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [currentPlace, setCurrentPlace] = useState(null);
  const [units, setUnits] = useState("c");
  const [ipData, setIpData] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("ip")) ?? null;
    } catch (error) {
      console.log(error);
      return null;
    }
  });

  const [locations, setLocations] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("locations")) ?? [];
    } catch {
      return [];
    }
  });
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
  });

  useEffect(() => {
    if (!data) return;
    setIpData(data);
    try {
      localStorage.setItem("ip", JSON.stringify(data));
    } catch (error) {
      console.log("failed to save ip to localStorage", error);
    }
  }, [data?.ip]);

  // grabbing the ip when it changes and for the first time
  console.log(data);
  useEffect(() => {
    if (data)
      try {
        setLocations((prev) => {
          const exists = prev.some(
            (loc) => loc.city === data.city && loc.region === data.region,
          );
          if (exists) return prev;
          return [
            {
              lat: data.lat,
              lon: data.lon,
              city: data.city,
              region: data.region,
              country: data.country_name,
              id: data.geoname_id,
            },
            ...prev,
          ];
        });
      } catch (error) {
        console.log(error);
      }
  }, [data?.region, data?.city]);

  //setting the local storage

  useEffect(() => {
    try {
      localStorage.setItem("locations", JSON.stringify(locations.slice(0, 10)));
    } catch (error) {
      console.log(error);
    }
  }, [locations]);

  // ************Error Handling*************//

  if (ipError) {
    axios.isAxiosError(ipError)
      ? console.log(ipError?.response?.data?.error?.message)
      : console.log(ipError);
  }

  const ipErrorMessage =
    ipError?.response?.data?.error?.message || "something went wrong";

  console.log(locations);
  const uniqueLocations = locations.filter(
    (location, index, arr) =>
      arr.findIndex(
        (loc) =>
          loc.city?.toLowerCase() === location.city?.toLowerCase() &&
          loc.region?.toLowerCase() === location.region?.toLowerCase() &&
          loc.country?.toLowerCase() === location.country?.toLowerCase(),
      ) === index,
  );

  return (
    <AppContext.Provider
      value={{
        isSidebarOpen,
        setIsSidebarOpen,
        locations,
        setLocations,
        currentPlace,
        setCurrentPlace,
        ipData,
        setIpData,
        ipIsPending,
        ipIsError,
        ipErrorMessage,
        units,
        setUnits,
        uniqueLocations
      }}
    >
      {props.children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
