'use client';

import { MapContainer, TileLayer, GeoJSON, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { useEffect, useState } from 'react';
import L from 'leaflet';

function MapController({ geoData }: { geoData: any }) {
  const map = useMap();

  useEffect(() => {
    if (geoData) {
      const bounds = L.geoJSON(geoData).getBounds();
      map.fitBounds(bounds, { padding: [50, 50] });
    }
  }, [map, geoData]);

  return null;
}

export default function Map() {
  const [iranGeoJSON, setIranGeoJSON] = useState<any>(null);

  useEffect(() => {
    fetch('/iran.geojson')
      .then(res => res.json())
      .then(data => setIranGeoJSON(data));
  }, []);

  const onEachFeature = (feature: any, layer: any) => {
    if (feature.properties) {
      const props = feature.properties;
      layer.bindPopup(`
        <div style="font-family: system-ui, -apple-system, sans-serif;">
          <h3 style="margin: 0 0 10px 0;">${props.name_en}</h3>
          <p style="margin: 5px 0;"><strong>Capital:</strong> ${props.capital}</p>
          <p style="margin: 5px 0;"><strong>Population:</strong> ${props.population.toLocaleString()}</p>
          <p style="margin: 5px 0;"><strong>Area:</strong> ${props.area_km2.toLocaleString()} km²</p>
          <p style="margin: 5px 0;"><strong>ISO Code:</strong> ${props.iso_a3}</p>
        </div>
      `);
    }
  };

  if (!iranGeoJSON) {
    return <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>Loading GeoJSON data...</div>;
  }

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      <div style={{
        position: 'absolute',
        top: 10,
        left: 10,
        zIndex: 1000,
        background: 'white',
        padding: '15px 20px',
        borderRadius: '8px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
        fontFamily: 'system-ui, -apple-system, sans-serif'
      }}>
        <h2 style={{ margin: '0 0 5px 0', fontSize: '18px' }}>Iran GeoJSON</h2>
        <p style={{ margin: 0, fontSize: '12px', color: '#666' }}>Click on the country for details</p>
      </div>
      <MapContainer
        center={[32.4279, 53.6880]}
        zoom={6}
        style={{ width: '100%', height: '100%' }}
        zoomControl={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <GeoJSON
          data={iranGeoJSON}
          style={{
            fillColor: '#3b82f6',
            fillOpacity: 0.4,
            color: '#1e40af',
            weight: 2
          }}
          onEachFeature={onEachFeature}
        />
        <MapController geoData={iranGeoJSON} />
      </MapContainer>
    </div>
  );
}
