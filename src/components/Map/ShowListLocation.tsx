"use client";

// import { useEffect, useRef } from "react";
// import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet.markercluster"; // Import marker cluster plugin
import "leaflet.markercluster/dist/MarkerCluster.css";
import "leaflet.markercluster/dist/MarkerCluster.Default.css";

interface IRegion {
  id: number;
  name: string;
  location: Location;
  link: string;
}
interface IProps {
  regions: IRegion[];
}

const ShowListLocation = ({ regions }: IProps) => {
  return <div>hello world</div>;
  //   const mapContainerRef = useRef<HTMLDivElement>(null);

  //   useEffect(() => {
  //     if (!mapContainerRef.current) return;

  //     // Initialize the map
  //     const map = L.map(mapContainerRef.current).setView([35.6892, 51.389], 10); // Centered on Tehran or desired location

  //     // Add OpenStreetMap tile layer
  //     L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  //       maxZoom: 19,
  //     }).addTo(map);

  //     // Initialize marker cluster group
  //     const markerCluster = L.markerClusterGroup();

  //     // Add markers to the cluster group
  //     regions.forEach((property:IRegion) => {
  //       const marker = L.circleMarker(
  //         [Number(property.location.lat), Number(property.location.long)],
  //         {
  //           radius: 10,
  //           color: "blue",
  //         }
  //       )
  //         .bindPopup(`<strong>${property.name}</strong>`) // Bind popup with the nam
  //         .on("click", () => {
  //           console.log(`Clicked marker for: ${property.name}`);
  //         }); // Log the name on click

  //       markerCluster.addLayer(marker);
  //     });

  //     // Add the cluster group to the map
  //     map.addLayer(markerCluster);

  //     // Cleanup on unmount
  //     return () => {
  //       map.remove();
  //     };
  //   }, []);

  //   return (
  //     <div
  //       ref={mapContainerRef}
  //       style={{ height: "100vh", width: "100%" }} // Ensure the map takes full viewport
  //     />
  //   );
};

export default ShowListLocation;
