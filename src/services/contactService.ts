
import {
    addDoc,
    collection,
    serverTimestamp,
} from 'firebase/firestore';

import { db } from './firebase';

export interface ContactMessage {
    name: string;
    email: string;
    subject: string;
    message: string;
}

export const sendContactMessage = async (
    data: ContactMessage
): Promise<void> => {
    const messagesRef = collection(db, 'contactMessages');

    await addDoc(messagesRef, {
        name: data.name.trim(),
        email: data.email.trim(),
        subject: data.subject.trim(),
        message: data.message.trim(),
        createdAt: serverTimestamp(),
    });
};
