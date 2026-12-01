
import { useEffect, useState } from 'react';
import {
    getExperiences,
    type Experience,
} from '../services/experienceService';

export const useExperiences = () => {
    const [experiences, setExperiences] = useState<Experience[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchExperiences = async () => {
            try {
                setLoading(true);
                const data = await getExperiences();
                setExperiences(data);
            } catch (err) {
                console.error('Error fetching experiences:', err);
                setError('Failed to load experience details.');
            } finally {
                setLoading(false);
            }
        };

        fetchExperiences();
    }, []);

    return { experiences, loading, error };
};
