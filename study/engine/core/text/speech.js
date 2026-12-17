/**
 * Text-to-speech for English sentences, so the learner can hear exam vocabulary.
 * 英文句子朗读功能，帮助学习者听到考试词汇的发音。
 */
import { stripMarkup } from './inline-markup.js';

export function canSpeak() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && typeof window.SpeechSynthesisUtterance === 'function';
}

function pickVoice(lang) {
  const voices = window.speechSynthesis.getVoices();
  return voices.find((voice) => voice.lang === lang)
    || voices.find((voice) => voice.lang && voice.lang.startsWith(lang.slice(0, 2)))
    || null;
}

// A line that is only a rule, such as the inference bar under the premises of a standard-form argument
// (--------), would be read aloud as a string of dashes, so it is skipped.
// 只由横线组成的行（例如标准形式里前提下面的推理线 --------）读出来是一串“横线”，所以跳过不读。
const RULE_LINE = /^[ \t]*[-\u2010-\u2015\u2500\u2501_=]{3,}[ \t]*$/gm;

/**
 * The text a sentence is read aloud as: markup removed and rule lines skipped.
 * 句子实际朗读的文字：去掉标记符号，跳过横线行。
 */
export function spokenText(text) {
  return stripMarkup(text).replace(RULE_LINE, '').replace(/\n{2,}/g, '\n').trim();
}

/** Stops any sentence being read aloud. 停止正在朗读的句子。 */
export function stopSpeaking() {
  if (canSpeak()) window.speechSynthesis.cancel();
}

export function speak(text, { lang = 'en-US', rate = 0.92 } = {}) {
  const spoken = spokenText(text);
  if (!canSpeak() || !spoken) return;
  const utterance = new window.SpeechSynthesisUtterance(spoken);
  utterance.lang = lang;
  utterance.rate = rate;
  const voice = pickVoice(lang);
  if (voice) utterance.voice = voice;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
}
