#!/usr/bin/env node

import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'

function usage() {
  console.error(
    'Uso: node scripts/upload-capture-token.js <capture-token-payload.json> <inspectionId> [days=7]'
  )
}

function readJson(filePath) {
  const absolute = path.resolve(filePath)
  const raw = fs.readFileSync(absolute, 'utf8')
  return JSON.parse(raw)
}

function validateSlots(slots) {
  if (!Array.isArray(slots) || slots.length === 0) {
    throw new Error('El payload debe incluir un arreglo "slots" con al menos un elemento.')
  }
}

function getFirebaseConfigFromEnv() {
  return {
    apiKey: process.env.VITE_FIREBASE_API_KEY,
    authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: process.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.VITE_FIREBASE_APP_ID,
  }
}

function missingConfigKeys(config) {
  return Object.entries(config)
    .filter(([, value]) => !value)
    .map(([key]) => key)
}

async function main() {
  const payloadPath = process.argv[2]
  const inspectionId = process.argv[3]
  const daysArg = process.argv[4] ?? '7'

  if (!payloadPath || !inspectionId) {
    usage()
    process.exit(1)
  }

  const days = Number(daysArg)
  if (!Number.isFinite(days) || days <= 0) {
    throw new Error('El parámetro [days] debe ser un número mayor a 0.')
  }

  const payload = readJson(payloadPath)
  validateSlots(payload.slots)

  const firebaseConfig = getFirebaseConfigFromEnv()
  const missing = missingConfigKeys(firebaseConfig)
  if (missing.length > 0) {
    throw new Error(`Faltan variables de entorno: ${missing.join(', ')}`)
  }

  const { initializeApp } = await import('firebase/app')
  const { getAuth, signInAnonymously } = await import('firebase/auth')
  const { Timestamp, doc, getFirestore, serverTimestamp, setDoc } = await import(
    'firebase/firestore'
  )

  const app = initializeApp(firebaseConfig)
  let authMode = 'unauthenticated'
  try {
    const auth = getAuth(app)
    await signInAnonymously(auth)
    authMode = 'anonymous'
  } catch {
    authMode = 'unauthenticated'
  }
  const db = getFirestore(app)

  const token = crypto.randomUUID()
  const expiresAt = new Date(Date.now() + days * 24 * 60 * 60 * 1000)

  const slotPayload = payload.slots.map((slot) => ({
    slotCode: String(slot.slotCode ?? '').trim(),
    title: String(slot.title ?? '').trim(),
    instructions: String(slot.instructions ?? '').trim(),
    required: Boolean(slot.required),
    kpiKey: slot.kpiKey == null ? null : String(slot.kpiKey),
  }))

  const tokenRef = doc(db, 'propertyCheckCaptureTokens', token)
  await setDoc(tokenRef, {
    inspectionId: String(inspectionId),
    slots: slotPayload,
    createdAt: serverTimestamp(),
    expiresAt: Timestamp.fromDate(expiresAt),
    inspectionPlanId: payload.inspectionPlanId ?? null,
    planName: payload.name ?? null,
    planVersion: payload.version ?? null,
  })

  const captureUrl = `https://property-chk.web.app/captura.html?t=${token}`
  const output = {
    ok: true,
    authMode,
    token,
    inspectionId,
    slotCount: slotPayload.length,
    expiresAt: expiresAt.toISOString(),
    captureUrl,
  }

  process.stdout.write(`${JSON.stringify(output, null, 2)}\n`)
}

main().catch((error) => {
  const output = {
    ok: false,
    error: error instanceof Error ? error.message : String(error),
  }
  process.stderr.write(`${JSON.stringify(output, null, 2)}\n`)
  process.exit(1)
})
