import { useQuery } from "@tanstack/react-query";
import { createContext, useState, useContext, useEffect } from "react";
import axios from "axios";
import { nanoid } from "nanoid";

const url = `https://api.weatherapi.com/v1/ip.json?key=${import.meta.env.VITE_WEATHERAPI_KEY}`;

export const AppContext = createContext();

export const AppContextProvider = (props) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [currentPlace, setCurrentPlace] = useState(null);
  const [units, setUnits] = useState("c")
  const [ipData, setIpData] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("ip")) ?? [];
    } catch (error) {
      return [];
    }
  });

  console.log(currentPlace);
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
      console.log(data);
      return data;
    },
  });

  useEffect(() => {
    if (data) {
      setIpData(data);
    }
  }, [data?.ip]);

  useEffect(() => {
    localStorage.setItem("ip", JSON.stringify(data));
  }, [data?.ip]);

  console.log(ipData);

  // grabbing the ip when it changes and for the first time
  useEffect(() => {
    if (
      data &&
      !locations.some(
        ({ city, region }) => city === data.city && region === data.region,
      )
    ) {
      setLocations((prev) => [
        ...prev,
        {
          lat: data.lat,
          lon: data.lon,
          city: data.city,
          region: data.region,
          country: data.country_name,
          id: nanoid(),
        },
      ]);
    }
  }, [data?.region]);

  console.log("lat:", data?.lat);
  console.log("lon:", data?.lon);

  //setting the local storage

  useEffect(() => {
    localStorage.setItem("locations", JSON.stringify(locations));
  }, [locations]);

  console.log("locations:", locations);
  // ************Error Handling*************//

  if (ipError) {
    axios.isAxiosError(ipError)
      ? console.log(ipError?.response?.data?.error?.message)
      : console.log(ipError);
  }

  const ipErrorMessage =
    ipError?.response?.data?.error?.message || "something went wrong";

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
        setUnits
      }}
    >
      {props.children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
