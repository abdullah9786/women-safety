import React, { useState, useCallback } from 'react';
import {
    View,
    Text,
    FlatList,
    TouchableOpacity,
    StyleSheet,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useAuth } from '../context/AuthContext';
import { getAlertsByUser } from '../mock/mockStore';
import { formatDate } from '../utils/helpers';
import { Ionicons } from '@expo/vector-icons';

export default function AlertHistoryScreen({ navigation }) {
    const [alerts, setAlerts] = useState([]);
    const { user } = useAuth();

    // Refresh alerts every time the screen gets focus
    useFocusEffect(
        useCallback(() => {
            const data = getAlertsByUser(user.uid);
            setAlerts(data);
        }, [user.uid])
    );

    const renderItem = ({ item }) => (
        <TouchableOpacity
            style={styles.alertCard}
            onPress={() =>
                navigation.navigate('AlertMap', {
                    latitude: item.latitude,
                    longitude: item.longitude,
                    timestamp: item.timestamp,
                })
            }
        >
            <View style={styles.cardIcon}>
                <Ionicons name="alert-circle" size={28} color="#D32F2F" />
            </View>
            <View style={styles.cardContent}>
                <Text style={styles.cardTitle}>SOS Alert</Text>
                <Text style={styles.cardDate}>{formatDate(item.timestamp)}</Text>
                <Text style={styles.cardStatus}>Status: {item.status}</Text>
            </View>
            <Ionicons name="chevron-forward" size={22} color="#ccc" />
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <Text style={styles.heading}>Alert History</Text>
            {alerts.length === 0 ? (
                <View style={styles.center}>
                    <Ionicons name="shield-checkmark-outline" size={60} color="#ccc" />
                    <Text style={styles.emptyText}>No alerts sent yet</Text>
                </View>
            ) : (
                <FlatList
                    data={alerts}
                    keyExtractor={(item) => item.id}
                    renderItem={renderItem}
                    contentContainerStyle={{ paddingBottom: 20 }}
                />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFF0F0',
        paddingTop: 60,
    },
    heading: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#D32F2F',
        paddingHorizontal: 20,
        marginBottom: 15,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    emptyText: {
        fontSize: 16,
        color: '#999',
        marginTop: 12,
    },
    alertCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        marginHorizontal: 16,
        marginBottom: 10,
        padding: 16,
        borderRadius: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.08,
        shadowRadius: 4,
        elevation: 2,
    },
    cardIcon: {
        marginRight: 14,
    },
    cardContent: {
        flex: 1,
    },
    cardTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
    },
    cardDate: {
        fontSize: 13,
        color: '#888',
        marginTop: 2,
    },
    cardStatus: {
        fontSize: 12,
        color: '#D32F2F',
        marginTop: 2,
        fontWeight: '500',
    },
});
