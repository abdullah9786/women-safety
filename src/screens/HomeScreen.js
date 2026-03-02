import React, { useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Alert,
    ActivityIndicator,
} from 'react-native';
import * as Location from 'expo-location';
import { useAuth } from '../context/AuthContext';
import { addAlert } from '../mock/mockStore';
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen() {
    const [loading, setLoading] = useState(false);
    const { user, logout } = useAuth();

    const handleSOS = async () => {
        setLoading(true);
        try {
            // Request location permission
            const { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') {
                Alert.alert('Permission Denied', 'Location permission is required to send SOS alert.');
                setLoading(false);
                return;
            }

            // Get current location
            const location = await Location.getCurrentPositionAsync({
                accuracy: Location.Accuracy.High,
            });

            // Save SOS alert to mock store
            addAlert(user.uid, location.coords.latitude, location.coords.longitude);

            Alert.alert('✅ Emergency Alert Sent', 'Your location has been recorded and alert has been sent.');
        } catch (error) {
            Alert.alert('Error', 'Failed to send SOS alert: ' + error.message);
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        Alert.alert('Logout', 'Are you sure you want to logout?', [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Logout', style: 'destructive', onPress: logout },
        ]);
    };

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>🛡️ Women Security</Text>
                <TouchableOpacity onPress={handleLogout}>
                    <Ionicons name="log-out-outline" size={26} color="#D32F2F" />
                </TouchableOpacity>
            </View>

            {/* Main Content */}
            <View style={styles.content}>
                <Text style={styles.welcome}>Hi, {user?.name || 'User'} 👋</Text>
                <Text style={styles.infoText}>Press the button below in case of emergency</Text>

                <TouchableOpacity
                    style={styles.sosButton}
                    onPress={handleSOS}
                    disabled={loading}
                    activeOpacity={0.7}
                >
                    {loading ? (
                        <ActivityIndicator color="#fff" size="large" />
                    ) : (
                        <>
                            <Text style={styles.sosText}>SOS</Text>
                            <Text style={styles.sosSubText}>Tap for Help</Text>
                        </>
                    )}
                </TouchableOpacity>

                <Text style={styles.tipText}>
                    Your current location will be shared with emergency services
                </Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFF0F0',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 60,
        paddingBottom: 15,
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderBottomColor: '#F0E0E0',
    },
    headerTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#D32F2F',
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 30,
    },
    welcome: {
        fontSize: 20,
        fontWeight: '600',
        color: '#333',
        marginBottom: 8,
    },
    infoText: {
        fontSize: 16,
        color: '#555',
        textAlign: 'center',
        marginBottom: 40,
    },
    sosButton: {
        width: 200,
        height: 200,
        borderRadius: 100,
        backgroundColor: '#D32F2F',
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#D32F2F',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.45,
        shadowRadius: 16,
        elevation: 12,
    },
    sosText: {
        color: '#fff',
        fontSize: 48,
        fontWeight: 'bold',
    },
    sosSubText: {
        color: '#FFB0B0',
        fontSize: 14,
        marginTop: 4,
    },
    tipText: {
        fontSize: 13,
        color: '#999',
        textAlign: 'center',
        marginTop: 40,
        paddingHorizontal: 20,
    },
});
