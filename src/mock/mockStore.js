// In-memory mock data store — replaces Firestore
// Data resets when the app restarts

let alerts = [];
let contacts = {};
let idCounter = 1;

const generateId = () => {
    return 'id_' + Date.now() + '_' + idCounter++;
};

// ─── SOS Alerts ───

export const addAlert = (uid, latitude, longitude) => {
    const alert = {
        id: generateId(),
        uid,
        latitude,
        longitude,
        timestamp: new Date(),
        status: 'ACTIVE',
    };
    alerts.unshift(alert); // newest first
    return alert;
};

export const getAlertsByUser = (uid) => {
    return alerts.filter((a) => a.uid === uid);
};

// ─── Trusted Contacts ───

export const getContacts = (uid) => {
    return contacts[uid] || [];
};

export const addContact = (uid, contact) => {
    if (!contacts[uid]) contacts[uid] = [];
    const newContact = {
        id: generateId(),
        ...contact,
        createdAt: new Date(),
    };
    contacts[uid].push(newContact);
    return newContact;
};

export const updateContact = (uid, contactId, data) => {
    if (!contacts[uid]) return null;
    const index = contacts[uid].findIndex((c) => c.id === contactId);
    if (index === -1) return null;
    contacts[uid][index] = { ...contacts[uid][index], ...data };
    return contacts[uid][index];
};

export const deleteContact = (uid, contactId) => {
    if (!contacts[uid]) return;
    contacts[uid] = contacts[uid].filter((c) => c.id !== contactId);
};
