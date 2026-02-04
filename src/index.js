import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import OpenAI from 'openai';
import fs from 'fs';
import path from 'path';

import { construirPromptCruzCelta } from './tarotPrompt.js';
import I18N_ES from './assets/i18n/es.json' assert { type: 'json' };

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// ================== I18N ==================
const I18N_MAP = {
  es: I18N_ES
  // luego: en, fr, de, etc
};

// 👉 esto es SOLO para el prompt
const IDIOMAS_VALIDOS = {
  es: 'ESPAÑOL',
  en: 'ENGLISH',
  fr: 'FRANÇAIS',
  de: 'DEUTSCH',
  it: 'ITALIANO',
  pt: 'PORTUGUÊS',
  ja: '日本語',
  zh: '中文',
  ht: 'KREYÒL'
};

// ================== OPENAI ==================
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  timeout: 30_000
});

app.use(cors());
app.use(express.json());

// ================== RATE LIMIT POR IP ==================
const LIMITE_TIRADAS = 2;
const ventanaMs = 24 * 60 * 60 * 1000;
const tiradasPorIp = new Map();

app.set('trust proxy', true);

app.use((req, _res, next) => {
  const ip =
    req.headers['x-forwarded-for']?.split(',')[0]?.trim() ||
    req.ip ||
    req.socket.remoteAddress;

  console.log('IP:', ip, 'PATH:', req.path);

  fs.appendFileSync(
    path.resolve('ips.log'),
    `${new Date().toISOString()} ${ip} ${req.path}\n`
  );

  next();
});

function rateLimitTiradas(req, res, next) {
  const ip =
    req.headers['x-forwarded-for']?.split(',')[0]?.trim() ||
    req.socket.remoteAddress;

  const ahora = Date.now();
  const data = tiradasPorIp.get(ip);

  if (!data || ahora - data.inicio > ventanaMs) {
    tiradasPorIp.set(ip, { count: 1, inicio: ahora });
    req.tiradasInfo = { usadas: 1, restantes: LIMITE_TIRADAS - 1 };
    return next();
  }

  if (data.count >= LIMITE_TIRADAS) {
    return res.status(429).json({
      error: I18N_ES.RATE_LIMIT.LIMIT_REACHED,
      limite: LIMITE_TIRADAS
    });
  }

  data.count++;
  req.tiradasInfo = {
    usadas: data.count,
    restantes: LIMITE_TIRADAS - data.count
  };

  next();
}


// ================== HEALTH ==================
app.get('/api/health', (_req, res) => {
  res.status(200).json({
    status: I18N_ES.HEALTH.STATUS_OK
  });
});

// ================== INTERPRETAR ==================
app.post('/api/interpretar', rateLimitTiradas, async (req, res) => {
  try {
    const { cartas, pregunta, idioma } = req.body;

    const i18n = I18N_MAP[idioma] || I18N_MAP.es;
    const idiomaPrompt = IDIOMAS_VALIDOS[idioma] || 'ESPAÑOL';

    if (!Array.isArray(cartas) || cartas.length === 0) {
      return res.status(400).json({
        error: i18n.ERRORS.INVALID_CARDS
      });
    }

    // 👇 idioma humano pasa al prompt
    const prompt = construirPromptCruzCelta(
      cartas,
      pregunta,
      idiomaPrompt
    );

    const response = await openai.responses.create({
      model: 'gpt-4.1-mini',
      input: prompt,
      max_output_tokens: 800
    });

    let texto = '';
    if (typeof response.output_text === 'string') {
      texto = response.output_text;
    } else if (response.output?.[0]?.content?.[0]?.text) {
      texto = response.output[0].content[0].text;
    }

    if (!texto) texto = i18n.ERRORS.NO_INTERPRETATION;

    return res.status(200).json({
      interpretacion: texto.trim(),
      tiradas: req.tiradasInfo
    });

  } catch (error) {
    console.error('❌ Error OpenAI:', error);
    return res.status(500).json({
      error: I18N_ES.ERRORS.INTERPRETATION_ERROR
    });
  }
});

// ================== START ==================
app.listen(PORT, () => {
  console.log(
    I18N_ES.LOGS.BACKEND_RUNNING.replace('{port}', PORT)
  );
});
