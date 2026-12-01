import { collection, getDocs, orderBy, query, where } from 'firebase/firestore';
import { db } from './firebase';

export interface Experience {
    id: string;
    company: string;
    role: string;
    period: string;
    description: string;
    highlights: string[];
    technologies: string[];
    order: number;
    isActive: boolean;
}

export const getExperiences = async (): Promise<Experience[]> => {
    const experiencesRef = collection(db, 'experiences');

    const experiencesQuery = query(
        experiencesRef,
        where('isActive', '==', true),
        orderBy('order', 'asc')
    );

    const snapshot = await getDocs(experiencesQuery);

    return snapshot.docs.map((document) => ({
        id: document.id,
        ...document.data(),
    })) as Experience[];
};
