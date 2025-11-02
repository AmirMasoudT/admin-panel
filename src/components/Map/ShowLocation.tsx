
"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

interface LocationMapProps {
  latitude: number;
  longitude: number;
}

const ShowLocation: React.FC<LocationMapProps> = ({ latitude, longitude }) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);

  // Function to add a circle around the location
  const addCircleAroundLocation = (
    map: L.Map,
    lat: number,
    lng: number,
    radius: number = 200, // Default radius in meters
    options: L.PathOptions = {
      color: "red",
      fillColor: "red",
      fillOpacity: 0.3,
    }
  ) => {
    L.circle([lat, lng], { radius, ...options }).addTo(map);
  };

  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Initialize the map
    const map =  L.map(mapContainerRef.current).setView([latitude, longitude], 15);

    // Add OpenStreetMap tile layer
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png").addTo(map);

    // Custom marker icon
    // const customIcon = L.icon({
    //   iconUrl: "/images/map/marker.webp", // Path to your custom marker image
    //   iconSize: [64, 64], // Size of the icon
    //   iconAnchor: [32, 64], // Adjusted anchor for proper positioning
    //   popupAnchor: [0, -64],
    // });

    // Add a marker at the given location
    // L.marker([latitude, longitude]).addTo(map);

    // Add a circle around the location
    addCircleAroundLocation(map, latitude, longitude);

    // Cleanup function to remove the map instance on unmount
    return () => {
      map.remove();
    };
  }, [latitude, longitude]);

  return (
    <div ref={mapContainerRef} style={{ height: "100%", width: "100%" }} />
  );
};

export default ShowLocation;
