
import {
    collection,
    getDocs,
    orderBy,
    query,
    where,
} from 'firebase/firestore';

import { db } from './firebase';

export interface Project {
    id: string;
    name: string;
    category: string;
    description: string;
    highlights: string[];
    technologies: string[];
    order: number;
    featured: boolean;
    isActive: boolean;
    userUrl?: string;
    adminUrl?: string;
    driverUrl?: string;
}

export const getProjects = async (): Promise<Project[]> => {
    const projectsRef = collection(db, 'projects');

    const projectsQuery = query(
        projectsRef,
        where('isActive', '==', true),
        orderBy('order', 'asc')
    );

    const snapshot = await getDocs(projectsQuery);

    return snapshot.docs.map((document) => ({
        id: document.id,
        ...document.data(),
    })) as Project[];
};
