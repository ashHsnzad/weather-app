import {
  MapContainer,
  TileLayer,
  useMapEvents,
  Marker,
  useMap,
} from "react-leaflet";
import { useNavigate, useParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useEffect } from "react";
import { useAppContext } from "../AppContext";
import Wrapper from "../styles/Map";

const openStreetMapCr = "https://www.openstreetmap.org/copyright";
const rainViewerCr = "https://www.rainviewer.com/";
const rainViewerUrl = `https://api.rainviewer.com/public/weather-maps.json`;

const MapClickHandler = ({ navigatesTo }) => {
  const navigate = useNavigate();
  useMapEvents({
    click() {
      navigate(navigatesTo);
    },
  });
  return null;
};

const CenterMap = ({ lat, lon }) => {
  const map = useMap();
  useEffect(() => {
    map.setView([lat, lon]);
  }, [lat, lon, map]);
  return null;
};

function MapComponent({ link }) {
  const { lat, lon } = useParams();
  const { locations } = useAppContext();
  const hasRouteCoords = lat != null && lon != null;

  const position = hasRouteCoords
    ? { lat: Number(lat), lon: Number(lon) }
    : locations[0];

  // fetching the map
  const {
    isPending: mapPending,
    isError: mapIsError,
    error: mapError,
    data: mapData,
  } = useQuery({
    queryKey: ["map"],
    queryFn: async () => {
      const results = await axios(rainViewerUrl);
      return results.data;
    },
  });
  if (!position) return null;
  const positionArray = [Number(position.lat), Number(position.lon)];

  const frames = mapData?.radar?.past;
  const radarUrls = frames?.map((frame) => mapData?.host + frame?.path);
  const tileUrls = radarUrls?.map(
    (radarUrl) => `${radarUrl}/256/{z}/{x}/{y}/2/1_1.png`,
  );
  const latestTileUrl = tileUrls?.at(-1);

  return (
    <Wrapper>
      <MapContainer
        center={positionArray}
        zoom={7}
        maxZoom={7}
        scrollWheelZoom={false}
        style={{ width: "100%", height: "100%" }}
        className="leaflet-container"
      >
        <CenterMap lat={positionArray[0]} lon={positionArray[1]} />
        <TileLayer
          attribution={`&copy; <a href=${openStreetMapCr}>OpenStreetMap</a> contributors`}
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          maxZoom={7}
        ></TileLayer>
        {latestTileUrl && (
          <TileLayer
            attribution={`&copy; <a href=${rainViewerCr}>RainViewer</a>`}
            url={latestTileUrl}
            maxZoom={7}
          ></TileLayer>
        )}

        <Marker position={positionArray}>
          {link && <MapClickHandler navigatesTo={link} />}
        </Marker>
      </MapContainer>
    </Wrapper>
  );
}
export default MapComponent;
