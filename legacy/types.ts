// src/lib/types.ts

// Supporting types
export type ID = string;
export type DateTime = string;

// Volunteer module
export interface Volunteer {
    id: ID;
    name: string;
    email: string;
    phoneNumber: string;
    skills: string[];
    availability: DateTime[];
}

// Event module
export interface Event {
    id: ID;
    title: string;
    description: string;
    date: DateTime;
    location: string;
    volunteersNeeded: number;
    volunteers: Volunteer[];
}

// Identity Verification module
export interface IdentityVerification {
    id: ID;
    volunteerId: ID;
    verificationStatus: 'PENDING' | 'VERIFIED' | 'FAILED';
    submittedAt: DateTime;
    verifiedAt?: DateTime;
}

// AIMatch module
export interface AIMatch {
    id: ID;
    volunteerId: ID;
    eventId: ID;
    matchScore: number;
    matchedAt: DateTime;
}

// QR Attendance module
export interface QRAttendance {
    id: ID;
    eventId: ID;
    volunteerId: ID;
    checkInTime: DateTime;
    checkOutTime?: DateTime;
}

// Blockchain Credential module
export interface BlockchainCredential {
    id: ID;
    volunteerId: ID;
    credentialData: string;
    issuedAt: DateTime;
}

// Trust Score module
export interface TrustScore {
    id: ID;
    volunteerId: ID;
    score: number;
    calculatedAt: DateTime;
}