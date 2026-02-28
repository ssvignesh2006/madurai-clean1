"use client";

import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
// Need to dynamically import Leaflet plugins/icons if needed to avoid SSR issues
import L from "leaflet";

// Fix for default marker icon in react-leaflet
const customIcon = (color: string) => new L.Icon({
    iconUrl: `https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-${color}.png`,
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

const redIcon = customIcon('red');
const greenIcon = customIcon('green');

interface LocationData {
    id: string;
    lat: number;
    lng: number;
    status: "REPORTED" | "IN_PROGRESS" | "RESOLVED";
    title: string;
}

// Dummy data for Madurai bounds
const MADURAI_CENTER = { lat: 9.9252, lng: 78.1198 };

// Component to handle dynamic map recentering
function ChangeView({ center, zoom }: { center: any, zoom: number }) {
    const map = useMap();
    map.setView(center, zoom);
    return null;
}

export default function InteractiveHeatmap() {
    const [locations, setLocations] = useState<LocationData[]>([]);
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
        // Simulate fetching data from API
        // Replace with real fetch('/api/reports') later
        const fetchLocations = async () => {
            const mockData: LocationData[] = [
                { id: "1", lat: 9.9292, lng: 78.1188, status: "REPORTED", title: "Garbage Dump near Meenakshi Amman Temple" },
                { id: "2", lat: 9.9152, lng: 78.1298, status: "RESOLVED", title: "Pothole filled at Anna Nagar" },
                { id: "3", lat: 9.9352, lng: 78.1098, status: "IN_PROGRESS", title: "Drainage cleaning at KK Nagar" },
                { id: "4", lat: 9.9200, lng: 78.1200, status: "REPORTED", title: "Streetlight outage" },
            ];
            setLocations(mockData);
        };

        fetchLocations();
    }, []);

    if (!isClient) return <div className="h-[500px] w-full bg-slate-100 dark:bg-slate-800 animate-pulse rounded-3xl flex items-center justify-center text-slate-500 font-medium">Loading Map Platform...</div>;

    return (
        <div className="w-full h-[600px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white/60 dark:border-slate-700/50 relative z-0 group">
            <MapContainer
                center={MADURAI_CENTER}
                zoom={13}
                style={{ height: '100%', width: '100%' }}
                scrollWheelZoom={false}
            >
                <ChangeView center={MADURAI_CENTER} zoom={13} />
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
                />

                {locations.map((loc) => (
                    <Marker
                        key={loc.id}
                        position={[loc.lat, loc.lng]}
                        icon={loc.status === "RESOLVED" ? greenIcon : redIcon}
                    >
                        <Popup className="rounded-2xl shadow-xl border-0 overflow-hidden">
                            <div className="p-3 bg-white dark:bg-slate-800">
                                <h3 className="font-bold text-slate-900 dark:text-white mb-1">{loc.title}</h3>
                                <p className={`text-xs uppercase tracking-wider font-extrabold px-2 py-1 rounded-full inline-block mt-1 ${loc.status === 'RESOLVED' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-400' :
                                        loc.status === 'IN_PROGRESS' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/50 dark:text-yellow-400' : 'bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-400'
                                    }`}>
                                    {loc.status.replace('_', ' ')}
                                </p>
                            </div>
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>

            {/* Legend overlay */}
            <div className="absolute bottom-6 right-6 glass p-4 rounded-2xl shadow-2xl z-[1000] border-white/50 dark:border-slate-600 border transition-transform group-hover:-translate-y-1">
                <h4 className="font-bold text-sm mb-3 text-slate-900 dark:text-white uppercase tracking-wider">Map Legend</h4>
                <div className="flex items-center space-x-3 mb-2">
                    <div className="w-4 h-4 rounded-full bg-red-500 shadow-lg shadow-red-500/40 border-2 border-white dark:border-slate-800"></div>
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Unresolved</span>
                </div>
                <div className="flex items-center space-x-3">
                    <div className="w-4 h-4 rounded-full bg-emerald-500 shadow-lg shadow-emerald-500/40 border-2 border-white dark:border-slate-800"></div>
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Resolved</span>
                </div>
            </div>
        </div>
    );
}
