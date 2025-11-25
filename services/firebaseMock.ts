// This service mimics Firebase functionality. 
// In a real app, replace 'localStorage' calls with firebase/firestore calls.

import { SOSStatus, SOSStage } from "../types";

const SOS_KEY = 'rain_shelter_sos_status';

export const mockFirebase = {
  getSOSStatus: (): SOSStatus => {
    const stored = localStorage.getItem(SOS_KEY);
    return stored ? JSON.parse(stored) : { active: false, stage: 'IDLE' };
  },

  setSOSStatus: (status: boolean, location?: { lat: number; lng: number }, stage: SOSStage = 'IDLE', message?: string, eta?: string) => {
    const data: SOSStatus = {
      active: status,
      stage: stage,
      message: message || (status ? 'Signal active' : undefined),
      eta: eta,
      timestamp: Date.now(),
      location
    };
    localStorage.setItem(SOS_KEY, JSON.stringify(data));
    return data;
  },

  // Simulates sending a request and triggers a sequence of backend updates
  sendHelpRequest: (location?: { lat: number; lng: number }) => {
    return new Promise((resolve) => {
      
      // 1. Immediate: Sending
      mockFirebase.setSOSStatus(true, location, 'SENDING', "Transmitting coordinates...");

      setTimeout(() => {
        // 2. After 1.5s: Sent
        mockFirebase.setSOSStatus(true, location, 'SENT', "Location received by server.");
        console.log("SOS: Location Sent");
        resolve({ success: true, requestId: 'REQ-' + Date.now() });

        // Start the simulation of the control room response
        simulateRescueResponse(location);

      }, 1500);
    });
  },

  // Simulates listening to a real-time database
  subscribeToSOS: (callback: (status: SOSStatus) => void) => {
    const interval = setInterval(() => {
      const status = mockFirebase.getSOSStatus();
      callback(status);
    }, 1000); // Poll every second to catch simulated updates
    return () => clearInterval(interval); // Unsubscribe
  },

  registerVolunteer: (data: any) => {
    // Simulate API call latency
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Volunteer Registered:", data);
            resolve(true);
        }, 1500);
    });
  }
};

// Helper to mimic backend processing
const simulateRescueResponse = (location?: { lat: number; lng: number }) => {
  // 3. After 4s total: Received/Acknowledged
  setTimeout(() => {
    const current = mockFirebase.getSOSStatus();
    if (current.active) {
        mockFirebase.setSOSStatus(true, location, 'RECEIVED', "Central Command has acknowledged your signal.");
    }
  }, 4000);

  // 4. After 8s total: Dispatched
  setTimeout(() => {
    const current = mockFirebase.getSOSStatus();
    if (current.active) {
        mockFirebase.setSOSStatus(true, location, 'DISPATCHED', "Unit 42 is en route to your location.", "12 mins");
    }
  }, 8000);
};