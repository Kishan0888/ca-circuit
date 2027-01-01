import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';

export const contactService = {
  async sendMessage(data: { name: string; email: string; subject: string; message: string }) {
    try {
      await addDoc(collection(db, 'contactMessages'), { ...data, createdAt: serverTimestamp() });
      return { success: true };
    } catch (error) {
      console.error('Error sending contact message:', error);
      return { success: false };
    }
  },
};
