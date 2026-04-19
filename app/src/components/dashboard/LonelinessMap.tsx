'use client';

import { useEffect, useRef } from 'react';
import { useStore } from '@/lib/store';
import { motion } from 'framer-motion';
import L from 'leaflet';

const RISK_COLORS: Record<string, string> = {
  low: '#00b894',
  moderate: '#fdcb6e',
  high: '#74b9ff',
  critical: '#ff7675',
};

export function LonelinessMap() {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const { mapClusters, selectedCluster, setSelectedCluster } = useStore();

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    const map = L.map(mapRef.current, {
      center: [51.5074, -0.1278],
      zoom: 13,
      zoomControl: false,
      attributionControl: false,
    });

    // Dark tile layer
    L.tileLayer(
      'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
      {
        maxZoom: 19,
      }
    ).addTo(map);

    // Zoom control on right
    L.control.zoom({ position: 'topright' }).addTo(map);

    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  // Update clusters on map
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    // Clear existing markers
    map.eachLayer((layer) => {
      if (layer instanceof L.CircleMarker || layer instanceof L.Circle) {
        map.removeLayer(layer);
      }
    });

    // Add cluster markers
    for (const cluster of mapClusters) {
      const color = RISK_COLORS[cluster.riskLevel] || '#6c5ce7';

      // Outer glow circle
      L.circle(cluster.center, {
        radius: cluster.radius,
        color: color,
        fillColor: color,
        fillOpacity: 0.08,
        weight: 1,
        opacity: 0.3,
      })
        .addTo(map)
        .on('click', () => setSelectedCluster(cluster));

      // Inner circle
      L.circle(cluster.center, {
        radius: cluster.radius * 0.4,
        color: color,
        fillColor: color,
        fillOpacity: 0.2,
        weight: 2,
        opacity: 0.6,
      })
        .addTo(map)
        .on('click', () => setSelectedCluster(cluster));

      // Center marker with count
      const icon = L.divIcon({
        className: 'custom-div-icon',
        html: `
          <div style="
            background: ${color}22;
            border: 2px solid ${color};
            border-radius: 50%;
            width: 40px;
            height: 40px;
            display: flex;
            align-items: center;
            justify-content: center;
            color: ${color};
            font-weight: 700;
            font-size: 13px;
            font-family: Inter, sans-serif;
            box-shadow: 0 0 20px ${color}33;
          ">
            ${cluster.userCount}
          </div>
        `,
        iconSize: [40, 40],
        iconAnchor: [20, 20],
      });

      L.marker(cluster.center, { icon })
        .addTo(map)
        .on('click', () => setSelectedCluster(cluster));
    }
  }, [mapClusters, setSelectedCluster]);

  return (
    <div className="relative w-full h-full">
      <div ref={mapRef} className="w-full h-full" />

      {/* Map overlay info */}
      <div className="absolute top-4 left-4 z-[1000] max-w-xs">
        <div className="glass rounded-xl p-4">
          <h3 className="text-sm font-semibold mb-1 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#6c5ce7] animate-pulse" />
            Shared Connection Layer
          </h3>
          <p className="text-xs text-[#a0a0b8]">
            {mapClusters.length > 0
              ? `${mapClusters.reduce((sum, c) => sum + c.userCount, 0)} people shown across ${mapClusters.length} areas`
              : 'Loading data...'}
          </p>
        </div>
      </div>

      {/* Legend */}
      <div className="absolute bottom-4 left-4 z-[1000]">
        <div className="glass rounded-xl p-3">
          <div className="text-xs font-medium mb-2 text-[#a0a0b8]">Risk Level</div>
          <div className="space-y-1">
            {Object.entries(RISK_COLORS).map(([level, color]) => (
              <div key={level} className="flex items-center gap-2 text-xs">
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: color }}
                />
                <span className="capitalize text-[#a0a0b8]">{level}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Selected cluster popup */}
      {selectedCluster && (
        <div className="absolute top-4 right-12 z-[1000] max-w-sm">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass rounded-xl p-5"
          >
            <button
              onClick={() => setSelectedCluster(null)}
              className="absolute top-3 right-3 text-[#6a6a85] hover:text-white text-lg"
            >
              ×
            </button>
            <div className="flex items-center gap-2 mb-3">
              <span
                className="w-3 h-3 rounded-full"
                style={{
                  backgroundColor: RISK_COLORS[selectedCluster.riskLevel],
                }}
              />
              <span className="text-sm font-medium">
                {selectedCluster.userCount} people
              </span>
            </div>
            <p className="text-sm text-[#a0a0b8] mb-3">
              {selectedCluster.message}
            </p>
            <div className="text-xs text-[#6a6a85]">
              Avg. loneliness score: {selectedCluster.avgScore}
            </div>
            <div className="mt-3 pt-3 border-t border-[#2a2a45]">
              <p className="text-xs text-[#a29bfe]">
                💡 Seeing others in similar situations reduces the feeling of
                isolation. You're not alone.
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

