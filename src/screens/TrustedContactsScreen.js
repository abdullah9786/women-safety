import React, { useState, useCallback } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    FlatList,
    StyleSheet,
    Alert,
    Modal,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useAuth } from '../context/AuthContext';
import {
    getContacts,
    addContact,
    updateContact,
    deleteContact,
} from '../mock/mockStore';
import { Ionicons } from '@expo/vector-icons';

export default function TrustedContactsScreen() {
    const [contacts, setContacts] = useState([]);
    const [modalVisible, setModalVisible] = useState(false);
    const [editingContact, setEditingContact] = useState(null);
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [relation, setRelation] = useState('');
    const { user } = useAuth();

    const refreshContacts = useCallback(() => {
        setContacts(getContacts(user.uid));
    }, [user.uid]);

    useFocusEffect(refreshContacts);

    const openAddModal = () => {
        setEditingContact(null);
        setName('');
        setPhone('');
        setRelation('');
        setModalVisible(true);
    };

    const openEditModal = (contact) => {
        setEditingContact(contact);
        setName(contact.name);
        setPhone(contact.phone);
        setRelation(contact.relation || '');
        setModalVisible(true);
    };

    const handleSave = () => {
        if (!name || !phone) {
            Alert.alert('Error', 'Name and phone are required');
            return;
        }

        if (editingContact) {
            updateContact(user.uid, editingContact.id, { name, phone, relation });
        } else {
            addContact(user.uid, { name, phone, relation });
        }

        setModalVisible(false);
        refreshContacts();
    };

    const handleDelete = (contact) => {
        Alert.alert('Delete Contact', `Remove ${contact.name}?`, [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Delete',
                style: 'destructive',
                onPress: () => {
                    deleteContact(user.uid, contact.id);
                    refreshContacts();
                },
            },
        ]);
    };

    const renderItem = ({ item }) => (
        <View style={styles.contactCard}>
            <View style={styles.contactIcon}>
                <Ionicons name="person-circle-outline" size={40} color="#D32F2F" />
            </View>
            <View style={styles.contactInfo}>
                <Text style={styles.contactName}>{item.name}</Text>
                <Text style={styles.contactPhone}>📞 {item.phone}</Text>
                {item.relation ? <Text style={styles.contactRelation}>{item.relation}</Text> : null}
            </View>
            <View style={styles.actions}>
                <TouchableOpacity onPress={() => openEditModal(item)} style={styles.actionBtn}>
                    <Ionicons name="create-outline" size={22} color="#4285F4" />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => handleDelete(item)} style={styles.actionBtn}>
                    <Ionicons name="trash-outline" size={22} color="#D32F2F" />
                </TouchableOpacity>
            </View>
        </View>
    );

    return (
        <View style={styles.container}>
            <View style={styles.headerRow}>
                <Text style={styles.heading}>Trusted Contacts</Text>
                <TouchableOpacity style={styles.addButton} onPress={openAddModal}>
                    <Ionicons name="add" size={24} color="#fff" />
                </TouchableOpacity>
            </View>

            {contacts.length === 0 ? (
                <View style={styles.center}>
                    <Ionicons name="people-outline" size={60} color="#ccc" />
                    <Text style={styles.emptyText}>No contacts added yet</Text>
                    <Text style={styles.emptySubText}>Tap + to add a trusted contact</Text>
                </View>
            ) : (
                <FlatList
                    data={contacts}
                    keyExtractor={(item) => item.id}
                    renderItem={renderItem}
                    contentContainerStyle={{ paddingBottom: 20 }}
                />
            )}

            {/* Add / Edit Modal */}
            <Modal visible={modalVisible} animationType="slide" transparent>
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalTitle}>
                            {editingContact ? 'Edit Contact' : 'Add Contact'}
                        </Text>

                        <TextInput
                            style={styles.input}
                            placeholder="Name"
                            placeholderTextColor="#999"
                            value={name}
                            onChangeText={setName}
                        />
                        <TextInput
                            style={styles.input}
                            placeholder="Phone Number"
                            placeholderTextColor="#999"
                            value={phone}
                            onChangeText={setPhone}
                            keyboardType="phone-pad"
                        />
                        <TextInput
                            style={styles.input}
                            placeholder="Relation (e.g. Father, Friend)"
                            placeholderTextColor="#999"
                            value={relation}
                            onChangeText={setRelation}
                        />

                        <View style={styles.modalActions}>
                            <TouchableOpacity
                                style={[styles.modalBtn, styles.cancelBtn]}
                                onPress={() => setModalVisible(false)}
                            >
                                <Text style={styles.cancelBtnText}>Cancel</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={[styles.modalBtn, styles.saveBtn]}
                                onPress={handleSave}
                            >
                                <Text style={styles.saveBtnText}>Save</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFF0F0',
        paddingTop: 60,
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        marginBottom: 15,
    },
    heading: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#D32F2F',
    },
    addButton: {
        backgroundColor: '#D32F2F',
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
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
    emptySubText: {
        fontSize: 13,
        color: '#bbb',
        marginTop: 4,
    },
    contactCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        marginHorizontal: 16,
        marginBottom: 10,
        padding: 14,
        borderRadius: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.08,
        shadowRadius: 4,
        elevation: 2,
    },
    contactIcon: {
        marginRight: 12,
    },
    contactInfo: {
        flex: 1,
    },
    contactName: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
    },
    contactPhone: {
        fontSize: 14,
        color: '#666',
        marginTop: 2,
    },
    contactRelation: {
        fontSize: 12,
        color: '#999',
        marginTop: 2,
    },
    actions: {
        flexDirection: 'row',
    },
    actionBtn: {
        padding: 6,
        marginLeft: 4,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        paddingHorizontal: 24,
    },
    modalContent: {
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 24,
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#D32F2F',
        marginBottom: 20,
        textAlign: 'center',
    },
    input: {
        backgroundColor: '#F9F9F9',
        borderRadius: 10,
        paddingHorizontal: 14,
        paddingVertical: 12,
        fontSize: 16,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: '#E0E0E0',
    },
    modalActions: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 10,
    },
    modalBtn: {
        flex: 1,
        paddingVertical: 13,
        borderRadius: 10,
        alignItems: 'center',
    },
    cancelBtn: {
        backgroundColor: '#F0F0F0',
        marginRight: 8,
    },
    cancelBtnText: {
        color: '#666',
        fontSize: 16,
        fontWeight: '600',
    },
    saveBtn: {
        backgroundColor: '#D32F2F',
        marginLeft: 8,
    },
    saveBtnText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
});
