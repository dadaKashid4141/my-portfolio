
import { useEffect, useState } from 'react';
import {
    getEducation,
    type Education,
} from '../services/educationService';

export const useEducation = () => {
    const [education, setEducation] = useState<Education[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchEducation = async () => {
            try {
                setLoading(true);

                const data = await getEducation();
                setEducation(data);
            } catch (err) {
                console.error('Error fetching education:', err);
                setError('Failed to load education details.');
            } finally {
                setLoading(false);
            }
        };

        fetchEducation();
    }, []);

    return { education, loading, error };
};
