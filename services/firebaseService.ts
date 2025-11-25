import { initializeApp } from 'firebase/app';
import { getFirestore, collection, doc, setDoc, onSnapshot, addDoc, updateDoc, query, where, getDocs } from 'firebase/firestore';
import { firebaseConfig } from './firebaseConfig';
import { SOSStatus, SOSStage } from "../types";

// Initialize Firebase
// Note: If config is invalid, this might throw. We wrap in try/catch to not crash the UI immediately.
let db: any;
try {
  const app = initializeApp(firebaseConfig);
  db = getFirestore(app);
} catch (error) {
  console.error("Firebase initialization failed. Did you paste your config in services/firebaseConfig.ts?", error);
}

// Generate or retrieve a consistent User ID for this browser
const getUserId = () => {
  let id = localStorage.getItem('rain_shelter_user_id');
  if (!id) {
    id = 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    localStorage.setItem('rain_shelter_user_id', id);
  }
  return id;
};

const USER_ID = getUserId();
const SOS_COLLECTION = 'sos_signals';
const VOLUNTEER_COLLECTION = 'volunteers';

export const firebaseService = {
  
  // Subscribe to the specific SOS document for this user
  subscribeToSOS: (callback: (status: SOSStatus) => void) => {
    if (!db) return () => {};

    const docRef = doc(db, SOS_COLLECTION, USER_ID);
    
    // Listen for real-time updates
    const unsubscribe = onSnapshot(docRef, (docSnap) => {
      if (docSnap.exists()) {
        callback(docSnap.data() as SOSStatus);
      } else {
        // Default state if no document exists
        callback({ active: false, stage: 'IDLE' });
      }
    }, (error) => {
        console.error("Error subscribing to SOS:", error);
    });

    return unsubscribe;
  },

  // Set the status directly in Firestore
  setSOSStatus: async (active: boolean, location?: { lat: number; lng: number }, stage: SOSStage = 'IDLE', message?: string, eta?: string) => {
    if (!db) return;

    // FIX: Firebase throws "Unsupported field value: undefined" error.
    // We must ensure optional fields are either set to 'null' or a value, never 'undefined'.
    const data = {
      active,
      stage,
      message: message || (active ? 'Signal active' : null),
      eta: eta || null,
      timestamp: Date.now(),
      location: location || null
    };

    try {
      await setDoc(doc(db, SOS_COLLECTION, USER_ID), data, { merge: true });
      return data as unknown as SOSStatus;
    } catch (e) {
      console.error("Error setting SOS status:", e);
      throw e;
    }
  },

  // Trigger the help request flow
  sendHelpRequest: async (location?: { lat: number; lng: number }) => {
    if (!db) {
        alert("Firebase not configured! Please check services/firebaseConfig.ts");
        return;
    }

    // 1. Set initial state to SENDING
    await firebaseService.setSOSStatus(true, location, 'SENDING', "Transmitting coordinates...");

    // 2. Simulate network delay then set to SENT
    setTimeout(async () => {
        await firebaseService.setSOSStatus(true, location, 'SENT', "Location received by server.");
        
        // --- SIMULATION OF BACKEND DISPATCHER ---
        // In a real app, the code below would happen on a server/admin dashboard.
        // We simulate it here so you can see the app working.
        
        // 3. Simulate "Acknowledged" after 4 seconds
        setTimeout(async () => {
             const currentDoc = doc(db, SOS_COLLECTION, USER_ID);
             // We use updateDoc to simulate an external update
             await updateDoc(currentDoc, {
                 stage: 'RECEIVED',
                 message: "Central Command has acknowledged your signal."
             });
        }, 4000);

        // 4. Simulate "Dispatched" after 8 seconds
        setTimeout(async () => {
             const currentDoc = doc(db, SOS_COLLECTION, USER_ID);
             await updateDoc(currentDoc, {
                 stage: 'DISPATCHED',
                 message: "Unit 42 is en route to your location.",
                 eta: "12 mins"
             });
        }, 8000);
        // ----------------------------------------

    }, 1500);
  },

  registerVolunteer: async (data: any) => {
    if (!db) return;
    try {
        await addDoc(collection(db, VOLUNTEER_COLLECTION), {
            ...data,
            registeredAt: Date.now(),
            userId: USER_ID
        });
        return true;
    } catch (e) {
        console.error("Error registering volunteer:", e);
        return false;
    }
  },

  loginVolunteer: async (phone: string) => {
    if (!db) return null;
    try {
        // Query the volunteers collection for a document with the matching phone number
        const q = query(collection(db, VOLUNTEER_COLLECTION), where("phone", "==", phone));
        const querySnapshot = await getDocs(q);

        if (!querySnapshot.empty) {
            // Return the first match
            const userData = querySnapshot.docs[0].data();
            return userData;
        } else {
            return null;
        }
    } catch (e) {
        console.error("Error logging in:", e);
        return null;
    }
  }
};