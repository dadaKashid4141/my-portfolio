
import {
  collection,
  getDocs,
  orderBy,
  query,
  where,
} from 'firebase/firestore';

import { db } from './firebase';

export interface SkillGroup {
  title: string;
  icon: string;
  order: number;
  isActive: boolean;
  skills: string[];
}

export const getSkills = async (): Promise<SkillGroup[]> => {
  const skillsRef = collection(db, 'skills');

  const skillsQuery = query(
    skillsRef,
    where('isActive', '==', true),
    orderBy('order', 'asc')
  );

  const snapshot = await getDocs(skillsQuery);

  return snapshot.docs.map((doc) => doc.data() as SkillGroup);
};
