
import { doc, getDoc } from 'firebase/firestore';
import { db } from './firebase';

export interface Profile {
  name: string;
  designation: string;
  experience: string;
  email: string;
  location: string;
  availability: string;
  summary: string;
}

export const getProfile = async (): Promise<Profile | null> => {
  const profileRef = doc(db, 'profile', 'main');
  const profileSnap = await getDoc(profileRef);

  if (!profileSnap.exists()) {
    return null;
  }

  return profileSnap.data() as Profile;
};
