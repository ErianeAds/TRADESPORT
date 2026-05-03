// src/services/firestore.js
import {
  collection, addDoc, getDocs, query,
  where, orderBy, serverTimestamp, doc, updateDoc
} from 'firebase/firestore'
import { db } from './firebase'

// Salvar nova previsão
export async function saveAnalysis(userId, data) {
  return addDoc(collection(db, 'analyses'), {
    userId,
    ...data,
    result: 'pending',
    createdAt: serverTimestamp(),
  })
}

// Buscar histórico do usuário
export async function getUserHistory(userId) {
  const q = query(
    collection(db, 'analyses'),
    where('userId', '==', userId),
    orderBy('createdAt', 'desc')
  )
  const snap = await getDocs(q)
  return snap.docs.map(d => ({ id: d.id, ...d.data() }))
}

// Atualizar resultado de uma previsão
export async function updateResult(docId, result) {
  return updateDoc(doc(db, 'analyses', docId), { result })
}
