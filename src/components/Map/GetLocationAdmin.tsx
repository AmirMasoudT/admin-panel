"use client";
import L, { LatLng, LatLngTuple, Map as LeafletMap } from "leaflet";
import "leaflet/dist/leaflet.css";
import { useEffect, useRef, useState } from "react";

interface IProps {
  latitude?: number;
  longitude?: number;
  setPlaceLocation: (location: LatLng) => void;
  zoom?: number;
}

const GetLocationAdmin = ({
  latitude = 35.700259,
  longitude = 51.336607,
  setPlaceLocation,
  zoom = 12,
}: IProps) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const [map, setMap] = useState<LeafletMap | null>(null);
  const markerRef = useRef<L.Marker | null>(null);
  const [location, setLocation] = useState<LatLng>(
    L.latLng(latitude, longitude)
  );

  // Update local location state when props change
  useEffect(() => {
    setLocation(L.latLng(latitude, longitude));
  }, [latitude, longitude]);

  // Initialize the map only once
  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Create the map instance at the initial location
    const mapInstance = L.map(mapContainerRef.current).setView(location, zoom);

    // Add the tile layer
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
    }).addTo(mapInstance);

    // Create a custom marker icon
    const customIcon = L.icon({
      iconUrl: "/images/map/marker.webp", // Make sure the path is correct
      iconSize: [32, 32],
      iconAnchor: [16, 32],
      popupAnchor: [0, -32],
      className: "transition-transform duration-200",
    });

    // Add the marker to the map at the initial location
    const marker = L.marker(location, { icon: customIcon }).addTo(mapInstance);
    markerRef.current = marker;

    // When the user stops moving the map, update the center and marker
    mapInstance.on("moveend", () => {
      const center = mapInstance.getCenter();
      setLocation(center);
      setPlaceLocation(center);
      marker.setLatLng(center);
    });

    setMap(mapInstance);

    // Cleanup on unmount
    return () => {
      mapInstance.remove();
    };
  }, []);

  // When latitude or longitude props change externally, recenter the map and marker
  useEffect(() => {
    if (map) {
      const newCenter: LatLngTuple = [latitude, longitude];
      map.setView(newCenter);
      markerRef.current?.setLatLng(newCenter);
    }
  }, [latitude, longitude]);

  return (
    <div style={{ position: "relative", height: "100%", width: "100%" }}>
      <div
        ref={mapContainerRef}
        style={{ position: "absolute", top: 0, bottom: 0, width: "100%" }}
      />
    </div>
  );
};

export default GetLocationAdmin;
