import { useEffect, useRef } from "react";
import maplibregl from "maplibre-gl";

export default function Map({ vehicles }) {
  const mapContainer = useRef(null);
  const mapRef = useRef(null);
  const markersRef = useRef({});

  useEffect(() => {
    mapRef.current = new maplibregl.Map({
      container: mapContainer.current,
      style: "https://demotiles.maplibre.org/style.json",
      center: [-74.0721, 4.7110],
      zoom: 11,
    });
  }, []);

  useEffect(() => {
    if (!mapRef.current || vehicles.length === 0) return;

    const bounds = new maplibregl.LngLatBounds();

    vehicles.forEach(v => {
      bounds.extend([v.lng, v.lat]);

      const popup = new maplibregl.Popup({ offset: 25 }).setHTML(`
        <div style="font-size:12px">
          <strong>Vehículo ${v.deviceId}</strong><br/>
          ⛽ Fuel: ${v.fuel}<br/>
          🌡 Temp: ${v.temperature}<br/>
          <span style="color:${v.alert ? 'red' : 'green'}">
            ${v.alert ? 'ALERTA' : 'OK'}
          </span>
        </div>
      `);

      if (markersRef.current[v.deviceId]) {
        markersRef.current[v.deviceId]
          .setLngLat([v.lng, v.lat])
          .setPopup(popup);
      } else {
        const marker = new maplibregl.Marker({
          color: v.alert ? "red" : "blue"
        })
          .setLngLat([v.lng, v.lat])
          .setPopup(popup)
          .addTo(mapRef.current);

        markersRef.current[v.deviceId] = marker;
      }
    });

    if (vehicles.length > 1) {
      mapRef.current.fitBounds(bounds, { padding: 50 });
    } else {
      mapRef.current.setCenter([vehicles[0].lng, vehicles[0].lat]);
    }

  }, [vehicles]);

  return (
    <div
      ref={mapContainer}
      style={{
        height: "400px",
        width: "100%",
        borderRadius: "12px",
        marginBottom: "20px"
      }}
    />
  );
}