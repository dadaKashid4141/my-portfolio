
import {
    collection,
    getDocs,
    orderBy,
    query,
    where,
} from 'firebase/firestore';

import { db } from './firebase';

export interface Education {
    id: string;
    degree: string;
    institution: string;
    year: number;
    percentage?: number;
    order: number;
    isActive: boolean;
}

export const getEducation = async (): Promise<Education[]> => {
    const educationRef = collection(db, 'education');

    const educationQuery = query(
        educationRef,
        where('isActive', '==', true),
        orderBy('order', 'asc')
    );

    const snapshot = await getDocs(educationQuery);

    return snapshot.docs.map((document) => ({
        id: document.id,
        ...document.data(),
    })) as Education[];
};
