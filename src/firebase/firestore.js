import {
     collection,
     getDocs,
     doc,
     getDoc,
     addDoc,
     updateDoc,
     deleteDoc,
     query,
     orderBy,
     serverTimestamp
} from 'firebase/firestore';
import { db } from './config';

// Admin data (hardcoded for now)
const adminUsers = [
     {
          id: 'admin1',
          name: 'Admin User',
          email: 'admin@shecan.org',
          password: 'admin123',
          role: 'admin'
     }
];

// Collection references
const internsCollection = collection(db, 'interns');

// Authentication functions
export const authenticateUser = async (email, password) => {
  try {
    // Check if it's an admin login
    const admin = adminUsers.find(admin => admin.email === email);
    if (admin && admin.password === password) {
      return { success: true, user: admin, isAdmin: true };
    }

    // Check if it's an intern login from Firestore
    const internsQuery = query(internsCollection);
    const querySnapshot = await getDocs(internsQuery);
    
    for (const doc of querySnapshot.docs) {
      const intern = { id: doc.id, ...doc.data() };
      if (intern.email === email && intern.password === password) {
        return { success: true, user: intern, isAdmin: false };
      }
    }

    return { success: false, message: 'Invalid credentials' };
  } catch (error) {
    console.error('Authentication error:', error);
    return { success: false, message: 'Authentication failed' };
  }
};

// Intern management functions
export const getAllInterns = async () => {
  try {
    const q = query(internsCollection, orderBy('donationsRaised', 'desc'));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error('Error fetching interns:', error);
    throw error;
  }
};

export const getInternById = async (internId) => {
     try {
          const docRef = doc(db, 'interns', internId);
          const docSnap = await getDoc(docRef);
          return docSnap.exists() ? { id: docSnap.id, ...docSnap.data() } : null;
     } catch (error) {
          console.error('Error fetching intern:', error);
          return null;
     }
};

export const addNewIntern = async (internData) => {
      try {
           const newIntern = {
                username: internData.username,
                password: internData.password,
                joinDate: serverTimestamp(),
                referralCode: internData.referralCode,
                donationsRaised: internData.donationsRaised || 0,
                name: internData.name,
                email: internData.email
           };

           const docRef = await addDoc(internsCollection, newIntern);
           return { success: true, intern: { id: docRef.id, ...newIntern } };
      } catch (error) {
           console.error('Error adding intern:', error);
           throw error;
      }
};

export const updateIntern = async (internId, updates) => {
      try {
           const docRef = doc(db, 'interns', internId);
           await updateDoc(docRef, updates);
           return { success: true };
      } catch (error) {
           console.error('Error updating intern:', error);
           throw error;
      }
};

export const deleteIntern = async (internId) => {
      try {
           const docRef = doc(db, 'interns', internId);
           await deleteDoc(docRef);
           return { success: true };
      } catch (error) {
           console.error('Error deleting intern:', error);
           throw error;
      }
};

// Utility functions
export const generateUsername = (name) => {
     const cleanName = name.toLowerCase().replace(/[^a-z]/g, '');
     const year = new Date().getFullYear();
     return `${cleanName}_${year}`;
};

export const generateReferralCode = (name) => {
     const cleanName = name.toLowerCase().replace(/[^a-z]/g, '');
     const year = new Date().getFullYear();
     return `${cleanName}${year}`;
};

// Rewards system (can be moved to a separate collection later)
export const getRewards = (amountRaised) => {
     const rewards = [
          {
               id: 1,
               name: 'Bronze Badge',
               description: 'Raise $500 to unlock',
               threshold: 500,
               icon: '🥉',
               unlocked: false
          },
          {
               id: 2,
               name: 'Silver Badge',
               description: 'Raise $1,000 to unlock',
               threshold: 1000,
               icon: '🥈',
               unlocked: false
          },
          {
               id: 3,
               name: 'Gold Badge',
               description: 'Raise $2,000 to unlock',
               threshold: 2000,
               icon: '🥇',
               unlocked: false
          },
          {
               id: 4,
               name: 'Platinum Badge',
               description: 'Raise $3,000 to unlock',
               threshold: 3000,
               icon: '💎',
               unlocked: false
          },
          {
               id: 5,
               name: 'Diamond Badge',
               description: 'Raise $5,000 to unlock',
               threshold: 5000,
               icon: '💠',
               unlocked: false
          }
     ];

     return rewards.map(reward => ({
          ...reward,
          unlocked: amountRaised >= reward.threshold
     }));
}; 