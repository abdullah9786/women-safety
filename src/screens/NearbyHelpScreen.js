import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ActivityIndicator,
    Alert,
} from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import * as Location from 'expo-location';

// Demo nearby places data (used when no Google Places API key is set)
const DEMO_PLACES = [
    { id: '1', name: 'City Police Station', type: 'police', latOffset: 0.005, lngOffset: 0.003 },
    { id: '2', name: 'Women Police Station', type: 'police', latOffset: -0.004, lngOffset: 0.006 },
    { id: '3', name: 'Central Hospital', type: 'hospital', latOffset: 0.003, lngOffset: -0.005 },
    { id: '4', name: 'Women & Child Hospital', type: 'hospital', latOffset: -0.006, lngOffset: -0.002 },
    { id: '5', name: 'Traffic Police Post', type: 'police', latOffset: 0.007, lngOffset: -0.003 },
    { id: '6', name: 'District Hospital', type: 'hospital', latOffset: -0.002, lngOffset: 0.008 },
];

// ⚠️ Environment variable for Google Places API Key
// Key is managed in the .env file as EXPO_PUBLIC_GOOGLE_MAPS_API_KEY
const GOOGLE_PLACES_API_KEY = process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY;

export default function NearbyHelpScreen() {
    const [location, setLocation] = useState(null);
    const [places, setPlaces] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        (async () => {
            try {
                const { status } = await Location.requestForegroundPermissionsAsync();
                if (status !== 'granted') {
                    Alert.alert('Permission Denied', 'Location permission is required.');
                    setLoading(false);
                    return;
                }

                const loc = await Location.getCurrentPositionAsync({
                    accuracy: Location.Accuracy.High,
                });
                setLocation(loc.coords);

                if (GOOGLE_PLACES_API_KEY && GOOGLE_PLACES_API_KEY !== 'YOUR_GOOGLE_MAPS_API_KEY_HERE') {
                    // Fetch real nearby places from Google Places API
                    await fetchNearbyPlaces(loc.coords);
                } else {
                    // Use demo markers around user's location
                    const demoMarkers = DEMO_PLACES.map((p) => ({
                        id: p.id,
                        name: p.name,
                        type: p.type,
                        latitude: loc.coords.latitude + p.latOffset,
                        longitude: loc.coords.longitude + p.lngOffset,
                    }));
                    setPlaces(demoMarkers);
                }
            } catch (error) {
                Alert.alert('Error', 'Failed to get location: ' + error.message);
            } finally {
                setLoading(false);
            }
        })();
    }, []);

    const fetchNearbyPlaces = async (coords) => {
        try {
            const types = ['police', 'hospital'];
            let allPlaces = [];

            for (const type of types) {
                const url = `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${coords.latitude},${coords.longitude}&radius=3000&type=${type}&key=${GOOGLE_PLACES_API_KEY}`;
                const response = await fetch(url);
                const data = await response.json();

                if (data.results) {
                    const mapped = data.results.slice(0, 5).map((place) => ({
                        id: place.place_id,
                        name: place.name,
                        type,
                        latitude: place.geometry.location.lat,
                        longitude: place.geometry.location.lng,
                    }));
                    allPlaces = [...allPlaces, ...mapped];
                }
            }
            setPlaces(allPlaces);
        } catch (error) {
            console.log('Places API error:', error);
        }
    };

    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="#D32F2F" />
                <Text style={styles.loadingText}>Getting your location...</Text>
            </View>
        );
    }

    if (!location) {
        return (
            <View style={styles.center}>
                <Text style={styles.errorText}>Unable to get location</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <MapView
                provider={PROVIDER_GOOGLE}
                style={styles.map}
                initialRegion={{
                    latitude: location.latitude,
                    longitude: location.longitude,
                    latitudeDelta: 0.025,
                    longitudeDelta: 0.025,
                }}
                showsUserLocation
            >
                {places.map((place) => (
                    <Marker
                        key={place.id}
                        coordinate={{ latitude: place.latitude, longitude: place.longitude }}
                        title={place.name}
                        description={place.type === 'police' ? '👮 Police Station' : '🏥 Hospital'}
                        pinColor={place.type === 'police' ? 'blue' : 'green'}
                    />
                ))}
            </MapView>

            {/* Legend */}
            <View style={styles.legend}>
                <Text style={styles.legendTitle}>Nearby Help</Text>
                <View style={styles.legendRow}>
                    <View style={[styles.dot, { backgroundColor: '#4285F4' }]} />
                    <Text style={styles.legendText}>Police Station</Text>
                </View>
                <View style={styles.legendRow}>
                    <View style={[styles.dot, { backgroundColor: '#34A853' }]} />
                    <Text style={styles.legendText}>Hospital</Text>
                </View>
                {(GOOGLE_PLACES_API_KEY === '' || GOOGLE_PLACES_API_KEY === 'YOUR_GOOGLE_MAPS_API_KEY_HERE') && (
                    <Text style={styles.demoNote}>📌 Demo markers shown (no API key set)</Text>
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    map: {
        flex: 1,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#FFF0F0',
    },
    loadingText: {
        marginTop: 12,
        fontSize: 14,
        color: '#888',
    },
    errorText: {
        fontSize: 16,
        color: '#D32F2F',
    },
    legend: {
        backgroundColor: '#fff',
        padding: 16,
        borderTopWidth: 1,
        borderTopColor: '#eee',
    },
    legendTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
        marginBottom: 8,
    },
    legendRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 4,
    },
    dot: {
        width: 12,
        height: 12,
        borderRadius: 6,
        marginRight: 8,
    },
    legendText: {
        fontSize: 14,
        color: '#555',
    },
    demoNote: {
        fontSize: 11,
        color: '#999',
        marginTop: 6,
        fontStyle: 'italic',
    },
});
