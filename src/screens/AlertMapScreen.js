import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import { formatDate } from '../utils/helpers';

export default function AlertMapScreen({ route }) {
    const { latitude, longitude, timestamp } = route.params;

    return (
        <View style={styles.container}>
            <MapView
                style={styles.map}
                initialRegion={{
                    latitude,
                    longitude,
                    latitudeDelta: 0.01,
                    longitudeDelta: 0.01,
                }}
            >
                <Marker
                    coordinate={{ latitude, longitude }}
                    title="SOS Alert Location"
                    description={formatDate(timestamp)}
                    pinColor="red"
                />
            </MapView>
            <View style={styles.infoBar}>
                <Text style={styles.infoTitle}>📍 Alert Location</Text>
                <Text style={styles.infoCoords}>
                    {latitude.toFixed(5)}, {longitude.toFixed(5)}
                </Text>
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
    infoBar: {
        backgroundColor: '#fff',
        padding: 16,
        borderTopWidth: 1,
        borderTopColor: '#eee',
    },
    infoTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#D32F2F',
    },
    infoCoords: {
        fontSize: 13,
        color: '#888',
        marginTop: 4,
    },
});
