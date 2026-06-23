import { onRequest } from 'firebase-functions/v2/https'
import { initializeApp } from 'firebase-admin/app'

initializeApp()

export const helloWorld = onRequest((_req, res) => {
  res.json({ message: 'MuseTok Cloud Functions stub' })
})
