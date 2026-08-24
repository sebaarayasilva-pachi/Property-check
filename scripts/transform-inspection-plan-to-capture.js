#!/usr/bin/env node

import fs from 'node:fs'
import path from 'node:path'

const CONTROL_TYPE_MAP = {
  foto: 'foto',
  pregunta: 'pregunta',
  prueba: 'pregunta',
  pregunta_foto: 'pregunta_foto',
  prueba_foto: 'pregunta_foto',
}

function usage() {
  console.error(
    'Uso: node scripts/transform-inspection-plan-to-capture.js <inspection-plan.json> [output.json]'
  )
}

function normalizeToken(value) {
  return String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .toUpperCase()
}

function toRequired(obligatoria) {
  return String(obligatoria ?? '').trim().toLowerCase() === 'si'
}

function captureTypeLabel(mappedType) {
  if (mappedType === 'pregunta_foto') return 'Pregunta + foto'
  if (mappedType === 'pregunta') return 'Pregunta'
  return 'Foto'
}

function buildInstructions(item, mappedType, generalSafetyRule) {
  const lines = []

  lines.push(`Tipo: ${captureTypeLabel(mappedType)}`)

  if (mappedType === 'pregunta' || mappedType === 'pregunta_foto') {
    const fallbackQuestion = '¿Se observa condición conforme?'
    lines.push(`Pregunta: ${item.pregunta || fallbackQuestion}`)
  }

  if (item.instruccion) lines.push(`Instrucción: ${item.instruccion}`)
  if (item.accionInspector) lines.push(`Acción inspector: ${item.accionInspector}`)

  const components = Array.isArray(item.componentesRevisados)
    ? item.componentesRevisados.filter(Boolean)
    : []
  if (components.length > 0) {
    lines.push('Qué revisar:')
    for (const component of components) {
      lines.push(`- ${component}`)
    }
  }

  if (item.evidenciaRequerida) {
    lines.push(`Evidencia requerida: ${item.evidenciaRequerida}`)
  }

  if (Array.isArray(item.resultadoEsperado) && item.resultadoEsperado.length > 0) {
    lines.push(`Resultado esperado: ${item.resultadoEsperado.join(' | ')}`)
  }

  if (item.condicionSeguridad) {
    lines.push(`Condición de seguridad: ${item.condicionSeguridad}`)
  }
  if (generalSafetyRule) {
    lines.push(`Regla general de seguridad: ${generalSafetyRule}`)
  }

  return lines.join('\n')
}

function buildSlotCode(item, usedCodes) {
  const idPart = String(item.id ?? '').padStart(2, '0')
  const controlPart = normalizeToken(item.control).slice(0, 42)
  const base = [idPart, controlPart].filter(Boolean).join('_') || `ITEM_${idPart || '00'}`

  let code = base
  let suffix = 2
  while (usedCodes.has(code)) {
    code = `${base}_${suffix}`
    suffix += 1
  }

  usedCodes.add(code)
  return code
}

function transformPlan(plan) {
  if (!plan || typeof plan !== 'object') {
    throw new Error('El plan no es un objeto JSON válido.')
  }
  if (!Array.isArray(plan.items)) {
    throw new Error('El plan debe incluir "items" como arreglo.')
  }

  const usedCodes = new Set()

  const slots = plan.items.map((item) => {
    const mappedType = CONTROL_TYPE_MAP[item.tipo] || 'foto'

    return {
      slotCode: buildSlotCode(item, usedCodes),
      title: `${item.zona} — ${item.control}`,
      instructions: buildInstructions(item, mappedType, plan.generalSafetyRule),
      required: toRequired(item.obligatoria),
      kpiKey: item.kpi ?? null,
    }
  })

  return {
    inspectionPlanId: plan.inspectionPlanId ?? null,
    name: plan.name ?? null,
    version: plan.version ?? null,
    description: plan.description ?? null,
    inspectionType: plan.inspectionType ?? null,
    resultOptions: Array.isArray(plan.resultOptions) ? plan.resultOptions : [],
    controlTypesOriginal: Array.isArray(plan.controlTypes) ? plan.controlTypes : [],
    slots,
  }
}

const inputPath = process.argv[2]
const outputPath = process.argv[3]

if (!inputPath) {
  usage()
  process.exit(1)
}

const absoluteInputPath = path.resolve(inputPath)
const rawInput = fs.readFileSync(absoluteInputPath, 'utf8')
const plan = JSON.parse(rawInput)
const transformed = transformPlan(plan)
const rendered = `${JSON.stringify(transformed, null, 2)}\n`

if (outputPath) {
  fs.writeFileSync(path.resolve(outputPath), rendered)
  console.log(`Plan transformado en: ${path.resolve(outputPath)}`)
} else {
  process.stdout.write(rendered)
}
