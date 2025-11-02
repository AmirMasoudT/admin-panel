"use client";
import L, { LatLng, LatLngTuple, Map as LeafletMap } from "leaflet";
import "leaflet/dist/leaflet.css";
import { useEffect, useRef, useState } from "react";
interface IProps {
  latitude: number;
  longitude: number;
  setRegionLocation: any;
  // setLocation: React.Dispatch<React.SetStateAction<LatLng | null>> | undefined
}
const GetLocation = ({ latitude, longitude, setRegionLocation }: IProps) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const [map, setMap] = useState<LeafletMap | null>(null);
  const markerRef = useRef<L.Marker | null>(null);
  const [location, setLocation] = useState<LatLng>(
    L.latLng(latitude, longitude)
  );

  useEffect(() => {
    setLocation(L.latLng(latitude, longitude));
  }, [latitude, longitude]);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Initialize the map
    const mapInstance = L.map(mapContainerRef.current).setView(location, 15);
    // Add the base layer
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
    }).addTo(mapInstance);

    // Custom Marker Icon
    const customIcon = L.icon({
      iconUrl: "/images/map/marker.webp", // Path to your custom marker image
      iconSize: [32, 32], // Size of the icon
      iconAnchor: [16, 32], // The anchor point for the icon (where it will be positioned)
      popupAnchor: [0, -32], // The position of the popup relative to the icon
    });

    // Initialize the marker with custom icon at the map's center
    const marker = L.marker(location, { icon: customIcon }).addTo(mapInstance);
    markerRef.current = marker;

    // Update center coordinates and marker position when the map is moved
    mapInstance.on("move", () => {
      const center = mapInstance.getCenter();
      if (setLocation) {
        setLocation(center);
      }

      setRegionLocation(center);
      marker.setLatLng(center); // Update marker to map's center
      setRegionLocation(center);
    });

    setMap(mapInstance);

    // Cleanup function to remove the map instance on unmount
    return () => {
      mapInstance.remove();
    };
  }, []);

  // Update map view and marker when the location changes
  useEffect(() => {
    if (map) {
      const location: LatLngTuple = [latitude, longitude];
      map.setView(location, 15); // Move map to the new location
      if (markerRef.current) {
        markerRef.current.setLatLng(location); // Move marker to the new location
      }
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

export default GetLocation;
