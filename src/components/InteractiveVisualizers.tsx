import { useEffect, useRef, useState } from 'react';
import { LanguageMode, VisualizerId } from '../types/course';
import { BilingualTextBlock } from './BilingualBlock';

interface VisualizerProps {
  id: VisualizerId;
  mode: LanguageMode;
}

export function InteractiveVisualizer({ id, mode }: VisualizerProps) {
  switch (id) {
    case 'frequency-chart':
      return <FrequencyAnalysisChart mode={mode} />;
    case 'polybe-vigenere':
      return <PolybeVigenereExplorer mode={mode} />;
    case 'ecb-cbc-canvas':
      return <EcbVsCbcCanvas mode={mode} />;
    case 'des-sbox':
      return <DesSBoxExplorer mode={mode} />;
    case 'rsa-walkthrough':
      return <RsaWalkthroughExplorer mode={mode} />;
    case 'hash-avalanche':
      return <HashAvalancheDemo mode={mode} />;
    case 'x509-inspector':
      return <X509AnatomyInspector mode={mode} />;
    default:
      return null;
  }
}

/* ------------------------------------------------------------------ */
/* 1. Frequency Analysis Chart (Ch 2.1 PDF slide 43)                  */
/* ------------------------------------------------------------------ */
const FRENCH_FREQ = [
  { char: '_', val: 19.3 },
  { char: 'E', val: 13.9 },
  { char: 'A', val: 6.7 },
  { char: 'S', val: 6.3 },
  { char: 'I', val: 6.1 },
  { char: 'T', val: 6.1 },
  { char: 'N', val: 5.6 },
  { char: 'R', val: 5.3 },
  { char: 'U', val: 5.2 },
  { char: 'L', val: 4.7 },
];

const CIPHER_FREQ = [
  { char: 'P', val: 14.3, mapsTo: '_' },
  { char: 'K', val: 12.8, mapsTo: 'E' },
  { char: 'S', val: 9.2, mapsTo: 'S' },
  { char: 'J', val: 9.2, mapsTo: 'T' },
  { char: 'X', val: 5.6, mapsTo: 'I' },
  { char: 'Q', val: 5.6, mapsTo: 'A' },
  { char: 'N', val: 5.6, mapsTo: 'U' },
  { char: 'B', val: 5.1, mapsTo: 'L' },
  { char: 'I', val: 4.6, mapsTo: 'R' },
  { char: 'D', val: 4.6, mapsTo: 'N' },
];

function FrequencyAnalysisChart({ mode }: { mode: LanguageMode }) {
  const [selected, setSelected] = useState<number>(1);
  return (
    <div className="my-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
      <div className="px-5 py-3.5 border-b border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
            {mode === 'ar' ? 'استكشاف بصري تفاعلي' : 'Visualisation interactive'}
          </p>
          <BilingualTextBlock
            mode={mode}
            as="h4"
            className="text-sm font-semibold text-slate-900 dark:text-slate-100"
            text={{
              fr: 'Comparaison des fréquences : Français vs Cryptogramme du cours',
              ar: 'مقارنة التكرارات: اللغة الفرنسية مقابل النص المشفّر في الدرس',
            }}
          />
        </div>
        <div className="text-xs text-slate-600 dark:text-slate-300 font-mono-tech tabular-nums">
          {CIPHER_FREQ[selected].char} ({CIPHER_FREQ[selected].val}%) → {CIPHER_FREQ[selected].mapsTo}
        </div>
      </div>

      <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <p className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-3">
            {mode === 'ar' ? 'التكرار المرجعي في الفرنسية (%)' : 'Référence en français (%)'}
          </p>
          <div className="space-y-2">
            {FRENCH_FREQ.map((item) => {
              const matched = CIPHER_FREQ[selected].mapsTo === item.char;
              return (
                <div key={item.char} className="flex items-center gap-3 text-xs">
                  <span className="w-5 font-mono-tech font-semibold text-slate-800 dark:text-slate-200">
                    {item.char}
                  </span>
                  <div className="flex-1 h-4 bg-slate-100 dark:bg-slate-800 rounded overflow-hidden">
                    <div
                      className={`h-full transition-colors ${
                        matched ? 'bg-blue-700 dark:bg-blue-500' : 'bg-slate-400 dark:bg-slate-600'
                      }`}
                      style={{ width: `${(item.val / 20) * 100}%` }}
                    />
                  </div>
                  <span className="w-11 text-right font-mono-tech tabular-nums text-slate-600 dark:text-slate-400">
                    {item.val.toFixed(1)}%
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-3">
            {mode === 'ar'
              ? 'في النص المشفّر (اضغط على أي رمز لمقارنته)'
              : 'Dans le cryptogramme (cliquez pour rapprocher)'}
          </p>
          <div className="space-y-2">
            {CIPHER_FREQ.map((item, idx) => (
              <button
                key={item.char}
                type="button"
                onClick={() => setSelected(idx)}
                className={`w-full flex items-center gap-3 text-xs rounded px-1 -mx-1 py-0.5 transition-colors cursor-pointer ${
                  selected === idx
                    ? 'bg-blue-50 dark:bg-blue-950/50'
                    : 'hover:bg-slate-50 dark:hover:bg-slate-800/60'
                }`}
              >
                <span className="w-5 font-mono-tech font-semibold text-slate-900 dark:text-slate-100">
                  {item.char}
                </span>
                <div className="flex-1 h-4 bg-slate-100 dark:bg-slate-800 rounded overflow-hidden">
                  <div
                    className={`h-full transition-colors ${
                      selected === idx
                        ? 'bg-teal-600 dark:bg-teal-400'
                        : 'bg-slate-300 dark:bg-slate-600'
                    }`}
                    style={{ width: `${(item.val / 20) * 100}%` }}
                  />
                </div>
                <span className="w-11 text-right font-mono-tech tabular-nums text-slate-600 dark:text-slate-400">
                  {item.val.toFixed(1)}%
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="px-5 py-3 bg-slate-50/70 dark:bg-slate-950/50 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400">
        <BilingualTextBlock
          mode={mode}
          stacked
          text={{
            fr: 'Message déchiffré en 4 étapes : « LA_SUBSTITUTION_MONO_ALPHABETIQUE_EST_TRES_VULNERABLE_A_LA_CRYPTANALYSE ».',
            ar: 'بعد 4 خطوات تعويض، ينكشف النص بالكامل لأن ترتيب التكرارات ظل مطابقاً للغة الفرنسية.',
          }}
        />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Polybe 5x5 & Vigenère Explorer (Ch 2.1 PDF slides 45-48)        */
/* ------------------------------------------------------------------ */
const POLYBE_GRID = [
  ['A', 'B', 'C', 'D', 'E'],
  ['F', 'G', 'H', 'I/J', 'K'],
  ['L', 'M', 'N', 'O', 'P'],
  ['Q', 'R', 'S', 'T', 'U'],
  ['V', 'W', 'X', 'Y', 'Z'],
];

const VIGENERE_SAMPLE = [
  { p: 'H', k: 'E', c: 'L' },
  { p: 'E', k: 'C', c: 'G' },
  { p: 'L', k: 'S', c: 'D' },
  { p: 'L', k: 'E', c: 'P' },
  { p: 'O', k: 'C', c: 'Q' },
  { p: 'W', k: 'S', c: 'O' },
  { p: 'O', k: 'E', c: 'S' },
  { p: 'R', k: 'C', c: 'T' },
  { p: 'L', k: 'S', c: 'D' },
  { p: 'D', k: 'E', c: 'H' },
];

function PolybeVigenereExplorer({ mode }: { mode: LanguageMode }) {
  const [tab, setTab] = useState<'polybe' | 'vigenere'>('polybe');
  const [cell, setCell] = useState<[number, number]>([2, 0]); // L -> 31
  const [vigIdx, setVigIdx] = useState<number>(0);

  return (
    <div className="my-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
      <div className="px-5 py-3.5 border-b border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <BilingualTextBlock
          mode={mode}
          as="h4"
          className="text-sm font-semibold text-slate-900 dark:text-slate-100"
          text={{
            fr: 'Explorateur : Carré de Polybe et Chiffre de Vigenère',
            ar: 'مستكشف: مربع بوليبيوس وشيفرة فيجينير',
          }}
        />
        <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg">
          <button
            type="button"
            onClick={() => setTab('polybe')}
            className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              tab === 'polybe'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            {mode === 'ar' ? 'مربع بوليبيوس' : 'Polybe 5×5'}
          </button>
          <button
            type="button"
            onClick={() => setTab('vigenere')}
            className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              tab === 'vigenere'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            {mode === 'ar' ? 'فيجينير' : 'Vigenère'}
          </button>
        </div>
      </div>

      {tab === 'polybe' ? (
        <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
          <div className="overflow-x-auto">
            <table className="w-full max-w-[300px] border-collapse text-center font-mono-tech text-sm">
              <thead>
                <tr>
                  <th className="p-2 text-xs text-slate-400"></th>
                  {[1, 2, 3, 4, 5].map((c) => (
                    <th
                      key={c}
                      className={`p-2 text-xs font-semibold ${
                        cell[1] === c - 1
                          ? 'text-blue-700 dark:text-blue-400'
                          : 'text-slate-500'
                      }`}
                    >
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {POLYBE_GRID.map((row, rIdx) => (
                  <tr key={rIdx}>
                    <th
                      className={`p-2 text-xs font-semibold ${
                        cell[0] === rIdx
                          ? 'text-teal-700 dark:text-teal-400'
                          : 'text-slate-500'
                      }`}
                    >
                      {rIdx + 1}
                    </th>
                    {row.map((letter, cIdx) => {
                      const active = cell[0] === rIdx && cell[1] === cIdx;
                      return (
                        <td key={letter} className="p-0.5">
                          <button
                            type="button"
                            onClick={() => setCell([rIdx, cIdx])}
                            className={`w-full py-2 rounded-md border text-xs font-semibold transition-colors cursor-pointer ${
                              active
                                ? 'bg-blue-700 text-white border-blue-700 dark:bg-blue-600'
                                : cell[0] === rIdx || cell[1] === cIdx
                                  ? 'bg-blue-50 dark:bg-blue-950/40 text-slate-900 dark:text-slate-100 border-blue-200 dark:border-blue-800'
                                  : 'bg-slate-50 dark:bg-slate-800/50 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'
                            }`}
                          >
                            {letter}
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="space-y-3">
            <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">
                {mode === 'ar' ? 'الترميز المحدد (سطر ثم عمود)' : 'Coordonnées (ligne, puis colonne)'}
              </p>
              <p className="text-2xl font-mono-tech font-semibold text-slate-900 dark:text-white tabular-nums">
                {POLYBE_GRID[cell[0]][cell[1]]} → {cell[0] + 1}
                {cell[1] + 1}
              </p>
            </div>
            <BilingualTextBlock
              mode={mode}
              stacked
              className="text-xs text-slate-600 dark:text-slate-400"
              text={{
                fr: 'Exemple du cours : L (31) O (34) N (33) G (22) T (44) E (15) → 313433224415…',
                ar: 'مثال الدرس: كل حرف يتحول إلى رقمين يمثلان رقم السطر ثم رقم العمود في المربع 5×5.',
              }}
            />
          </div>
        </div>
      ) : (
        <div className="p-5 space-y-4">
          <div className="overflow-x-auto">
            <div className="inline-grid grid-flow-col gap-1.5 min-w-max">
              {VIGENERE_SAMPLE.map((col, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setVigIdx(idx)}
                  className={`flex flex-col items-center px-3 py-2 rounded-lg border font-mono-tech text-xs transition-colors cursor-pointer ${
                    vigIdx === idx
                      ? 'bg-blue-50 dark:bg-blue-950/50 border-blue-400 dark:border-blue-600'
                      : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <span className="text-slate-500 text-[10px]">Clair</span>
                  <span className="font-semibold text-slate-900 dark:text-white text-sm">{col.p}</span>
                  <span className="text-teal-700 dark:text-teal-400 mt-1 text-[10px]">+ {col.k}</span>
                  <span className="mt-1 pt-1 border-t border-slate-200 dark:border-slate-700 font-semibold text-blue-700 dark:text-blue-400 text-sm">
                    {col.c}
                  </span>
                </button>
              ))}
            </div>
          </div>
          <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 font-mono-tech text-xs text-slate-800 dark:text-slate-200 flex flex-wrap items-center gap-3 tabular-nums">
            <span>
              {VIGENERE_SAMPLE[vigIdx].p} (pos {VIGENERE_SAMPLE[vigIdx].p.charCodeAt(0) - 65})
            </span>
            <span>+</span>
            <span className="text-teal-700 dark:text-teal-400">
              {VIGENERE_SAMPLE[vigIdx].k} (pos {VIGENERE_SAMPLE[vigIdx].k.charCodeAt(0) - 65})
            </span>
            <span>mod 26 =</span>
            <span className="font-semibold text-blue-700 dark:text-blue-400">
              {VIGENERE_SAMPLE[vigIdx].c} (pos {VIGENERE_SAMPLE[vigIdx].c.charCodeAt(0) - 65})
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 3. ECB vs CBC Canvas Mountain Silhouette Demo (Ch 2.2 slide 80)    */
/* ------------------------------------------------------------------ */
function EcbVsCbcCanvas({ mode }: { mode: LanguageMode }) {
  const origRef = useRef<HTMLCanvasElement | null>(null);
  const ecbRef = useRef<HTMLCanvasElement | null>(null);
  const cbcRef = useRef<HTMLCanvasElement | null>(null);
  const [seed, setSeed] = useState(1);

  useEffect(() => {
    const W = 200;
    const H = 140;
    const orig = origRef.current;
    const ecb = ecbRef.current;
    const cbc = cbcRef.current;
    if (!orig || !ecb || !cbc) return;

    const oCtx = orig.getContext('2d');
    const eCtx = ecb.getContext('2d');
    const cCtx = cbc.getContext('2d');
    if (!oCtx || !eCtx || !cCtx) return;

    // Draw clean geometric mountain silhouette (inspired by Matterhorn slide)
    oCtx.fillStyle = '#3B82F6';
    oCtx.fillRect(0, 0, W, H);
    // Snow ridge
    oCtx.fillStyle = '#F8FAFC';
    oCtx.beginPath();
    oCtx.moveTo(0, H);
    oCtx.lineTo(52, 74);
    oCtx.lineTo(98, 22);
    oCtx.lineTo(118, 48);
    oCtx.lineTo(154, 78);
    oCtx.lineTo(W, H);
    oCtx.closePath();
    oCtx.fill();
    // Shaded rock face
    oCtx.fillStyle = '#1E293B';
    oCtx.beginPath();
    oCtx.moveTo(98, 22);
    oCtx.lineTo(84, 72);
    oCtx.lineTo(40, H);
    oCtx.lineTo(106, H);
    oCtx.lineTo(102, 55);
    oCtx.closePath();
    oCtx.fill();

    // Deterministic color lookup simulating ECB (identical block → identical color)
    const imgData = oCtx.getImageData(0, 0, W, H);
    const eOut = eCtx.createImageData(W, H);
    const cOut = cCtx.createImageData(W, H);

    const hashByte = (n: number) => {
      let x = Math.imul(n ^ (seed * 2654435761), 0x45d9f3b);
      x = Math.imul(x ^ (x >>> 16), 0x45d9f3b);
      return (x ^ (x >>> 16)) >>> 0;
    };

    let prev = hashByte(42);
    for (let i = 0; i < imgData.data.length; i += 4) {
      const r = imgData.data[i];
      const g = imgData.data[i + 1];
      const b = imgData.data[i + 2];
      // Quantize by 8x1 blocks so identical sky/snow/rock blocks map identically in ECB
      const key = (r >> 5) * 64 + (g >> 5) * 8 + (b >> 5);
      const eh = hashByte(key);
      eOut.data[i] = eh & 255;
      eOut.data[i + 1] = (eh >>> 8) & 255;
      eOut.data[i + 2] = (eh >>> 16) & 255;
      eOut.data[i + 3] = 255;

      // CBC chains previous ciphertext state with current pixel
      const ch = hashByte(key ^ prev);
      prev = ch;
      cOut.data[i] = ch & 255;
      cOut.data[i + 1] = (ch >>> 8) & 255;
      cOut.data[i + 2] = (ch >>> 16) & 255;
      cOut.data[i + 3] = 255;
    }

    eCtx.putImageData(eOut, 0, 0);
    cCtx.putImageData(cOut, 0, 0);
  }, [seed]);

  return (
    <div className="my-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
      <div className="px-5 py-3.5 border-b border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <BilingualTextBlock
          mode={mode}
          as="h4"
          className="text-sm font-semibold text-slate-900 dark:text-slate-100"
          text={{
            fr: 'Simulation visuelle : fuite de motifs en ECB vs masquage en CBC',
            ar: 'محاكاة بصرية: تسرب الأنماط في ECB مقابل الإخفاء الكامل في CBC',
          }}
        />
        <button
          type="button"
          onClick={() => setSeed((s) => s + 1)}
          className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          {mode === 'ar' ? 'تبديل المفتاح / IV' : 'Changer clé / IV'}
        </button>
      </div>

      <div className="p-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="text-center">
          <canvas
            ref={origRef}
            width={200}
            height={140}
            className="w-full h-auto rounded-lg border border-slate-200 dark:border-slate-700"
          />
          <p className="mt-2 text-xs font-medium text-slate-700 dark:text-slate-300">
            {mode === 'ar' ? 'الصورة الأصلية' : 'Image originale'}
          </p>
        </div>
        <div className="text-center">
          <canvas
            ref={ecbRef}
            width={200}
            height={140}
            className="w-full h-auto rounded-lg border border-amber-300 dark:border-amber-700"
          />
          <p className="mt-2 text-xs font-medium text-amber-800 dark:text-amber-400">
            {mode === 'ar' ? 'نمط ECB · الشكل ما زال مرئياً' : 'Mode ECB · Silhouette visible'}
          </p>
        </div>
        <div className="text-center">
          <canvas
            ref={cbcRef}
            width={200}
            height={140}
            className="w-full h-auto rounded-lg border border-teal-300 dark:border-teal-700"
          />
          <p className="mt-2 text-xs font-medium text-teal-800 dark:text-teal-400">
            {mode === 'ar' ? 'نمط CBC · تشويش تام' : 'Mode CBC · Bruit uniforme'}
          </p>
        </div>
      </div>

      <div className="px-5 py-3 bg-slate-50/70 dark:bg-slate-950/50 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400">
        <BilingualTextBlock
          mode={mode}
          stacked
          text={{
            fr: 'En ECB, tous les pixels bleus du ciel sont remplacés par la même couleur : la silhouette de la montagne reste reconnaissable. En CBC, le chaînage XOR avec le bloc précédent détruit toute redondance.',
            ar: 'في نمط ECB، تتحول كل كتل السماء المتشابهة إلى نفس القيمة فيظل شكل الجبل واضحاً. أما في CBC، فيُخفي الربط المتسلسل مع الكتلة السابقة كل تكرار بصري.',
          }}
        />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 4. Interactive DES S5-Box Bit Lookup (Ch 2.3 PDF slide 16)         */
/* ------------------------------------------------------------------ */
const S5_TABLE = [
  [2, 12, 4, 1, 7, 10, 11, 6, 8, 5, 3, 15, 13, 0, 14, 9],
  [14, 11, 2, 12, 4, 7, 13, 1, 5, 0, 15, 10, 3, 9, 8, 6],
  [4, 2, 1, 11, 10, 13, 7, 8, 15, 9, 12, 5, 6, 3, 0, 14],
  [11, 8, 12, 7, 1, 14, 2, 13, 6, 15, 0, 9, 10, 4, 5, 3],
];

function DesSBoxExplorer({ mode }: { mode: LanguageMode }) {
  // Default matches PDF example: 011011 -> row 01 (1), col 1101 (13) -> value 9 (1001)
  const [bits, setBits] = useState<number[]>([0, 1, 1, 0, 1, 1]);

  const toggleBit = (idx: number) => {
    setBits((prev) => prev.map((b, i) => (i === idx ? 1 - b : b)));
  };

  const row = bits[0] * 2 + bits[5];
  const col = bits[1] * 8 + bits[2] * 4 + bits[3] * 2 + bits[4];
  const outVal = S5_TABLE[row][col];
  const outBin = outVal.toString(2).padStart(4, '0');

  return (
    <div className="my-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
      <div className="px-5 py-3.5 border-b border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <BilingualTextBlock
          mode={mode}
          as="h4"
          className="text-sm font-semibold text-slate-900 dark:text-slate-100"
          text={{
            fr: 'Lecture interactive de la table S5 (exemple du cours : 011011 → 1001)',
            ar: 'استكشاف صندوق الاستبدال S5 في DES (مثال الدرس: 011011 ← 1001)',
          }}
        />
        <button
          type="button"
          onClick={() => setBits([0, 1, 1, 0, 1, 1])}
          className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer whitespace-nowrap shrink-0"
        >
          {mode === 'ar' ? 'إعادة مثال الدرس' : 'Exemple 011011'}
        </button>
      </div>

      <div className="p-5 space-y-5">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-1.5">
            {bits.map((b, i) => {
              const isEdge = i === 0 || i === 5;
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => toggleBit(i)}
                  className={`w-10 h-11 rounded-lg font-mono-tech text-lg font-semibold border transition-colors cursor-pointer ${
                    isEdge
                      ? 'bg-teal-50 dark:bg-teal-950/60 border-teal-500 text-teal-800 dark:text-teal-300'
                      : 'bg-blue-50 dark:bg-blue-950/60 border-blue-500 text-blue-800 dark:text-blue-300'
                  }`}
                >
                  {b}
                </button>
              );
            })}
          </div>

          <div className="text-xs font-mono-tech space-y-1 tabular-nums">
            <p className="text-teal-700 dark:text-teal-400">
              {mode === 'ar' ? 'السطر (البتّان الخارجيان)' : 'Ligne (bits extrêmes)'} : {bits[0]}
              {bits[5]} = {row}
            </p>
            <p className="text-blue-700 dark:text-blue-400">
              {mode === 'ar' ? 'العمود (4 بتّات وسطى)' : 'Colonne (4 bits centraux)'} : {bits[1]}
              {bits[2]}
              {bits[3]}
              {bits[4]} = {col}
            </p>
          </div>

          <div className="ms-auto px-4 py-2 rounded-lg bg-slate-900 text-white dark:bg-blue-700 font-mono-tech text-sm tabular-nums">
            S5[{row}][{col}] = {outVal} → <strong>{outBin}</strong>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-[11px] font-mono-tech tabular-nums">
            <thead>
              <tr>
                <th className="p-1.5 text-slate-400">L \ C</th>
                {Array.from({ length: 16 }, (_, c) => (
                  <th
                    key={c}
                    className={`p-1.5 ${
                      c === col
                        ? 'text-blue-700 dark:text-blue-400 font-semibold'
                        : 'text-slate-500'
                    }`}
                  >
                    {c.toString(2).padStart(4, '0')}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {S5_TABLE.map((rData, rIdx) => (
                <tr key={rIdx}>
                  <th
                    className={`p-1.5 text-left ${
                      rIdx === row
                        ? 'text-teal-700 dark:text-teal-400 font-semibold'
                        : 'text-slate-500'
                    }`}
                  >
                    {rIdx.toString(2).padStart(2, '0')}
                  </th>
                  {rData.map((val, cIdx) => {
                    const isHit = rIdx === row && cIdx === col;
                    const isRow = rIdx === row;
                    const isCol = cIdx === col;
                    return (
                      <td
                        key={cIdx}
                        className={`p-1.5 text-center rounded ${
                          isHit
                            ? 'bg-blue-700 text-white font-semibold'
                            : isRow
                              ? 'bg-teal-50 dark:bg-teal-950/40 text-slate-800 dark:text-slate-200'
                              : isCol
                                ? 'bg-blue-50 dark:bg-blue-950/40 text-slate-800 dark:text-slate-200'
                                : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {val.toString(2).padStart(4, '0')}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 5. RSA Step-by-Step Walkthrough (Ch 2.4 PDF slides 21-25)          */
/* ------------------------------------------------------------------ */
const RSA_EXAMPLES = {
  simple: {
    labelFr: 'Exemple M = 88 (p=17, q=11)',
    labelAr: 'مثال M = 88 (p=17, q=11)',
    steps: [
      {
        title: { fr: '1. Choisir deux nombres premiers p et q', ar: '1. اختيار عددين أوليين p و q' },
        math: 'p = 17,   q = 11',
      },
      {
        title: { fr: '2. Calculer le module public n', ar: '2. حساب المعامل العام n' },
        math: 'n = p × q = 17 × 11 = 187',
      },
      {
        title: { fr: '3. Calculer l’indicateur d’Euler φ(n)', ar: '3. حساب دالة أويلر φ(n)' },
        math: 'φ(n) = (17 − 1)(11 − 1) = 16 × 10 = 160',
      },
      {
        title: { fr: '4. Choisir e premier avec φ(n)', ar: '4. اختيار e أولياً نسبياً مع φ(n)' },
        math: 'e = 7   (pgcd(7, 160) = 1)',
      },
      {
        title: { fr: '5. Calculer l’exposant privé d', ar: '5. حساب المفتاح الخاص d' },
        math: 'e · d ≡ 1 (mod 160)   →   7 × 23 = 161 ≡ 1   →   d = 23',
      },
      {
        title: { fr: '6. Chiffrer M = 88 avec Kₚᵤ = {7, 187}', ar: '6. تشفير M = 88 بالمفتاح العام' },
        math: 'C = 88⁷ mod 187 = 11',
      },
      {
        title: { fr: '7. Déchiffrer C = 11 avec Kₚᵣ = {23, 187}', ar: '7. فك التشفير بالمفتاح الخاص' },
        math: 'M = 11²³ mod 187 = 88  (message intact)',
      },
    ],
  },
  bonjour: {
    labelFr: 'Exemple « BONJOUR » (p=53, q=97)',
    labelAr: 'مثال « BONJOUR » (p=53, q=97)',
    steps: [
      {
        title: { fr: '1. Paramètres d’Alice', ar: '1. مفاتيح أليس' },
        math: 'p = 53,  q = 97  →  n = 5141,  e = 7  (premier avec 52×96)',
      },
      {
        title: { fr: '2. Coder les lettres par leur rang', ar: '2. تحويل الحروف إلى أرقام' },
        math: 'B=2, O=15, N=14, J=10, O=15, U=21, R=18  →  2151410152118',
      },
      {
        title: { fr: '3. Découper en blocs < n (blocs de 3 chiffres)', ar: '3. تقسيم إلى كتل أصغر من n (3 أرقام)' },
        math: '002   |   151   |   410   |   152   |   118',
      },
      {
        title: { fr: '4. Chiffrer chaque bloc C = B⁷ mod 5141', ar: '4. تشفير كل كتلة C = B⁷ mod 5141' },
        math: 'C₁=128 · C₂=800 · C₃=3761 · C₄=660 · C₅=204',
      },
      {
        title: { fr: '5. Message chiffré transmis', ar: '5. الرسالة المشفّرة المُرسلة' },
        math: 'C = 128  800  3761  660  204',
      },
    ],
  },
};

function RsaWalkthroughExplorer({ mode }: { mode: LanguageMode }) {
  const [exKey, setExKey] = useState<'simple' | 'bonjour'>('simple');
  const [stepIdx, setStepIdx] = useState(0);
  const current = RSA_EXAMPLES[exKey];

  const switchExample = (key: 'simple' | 'bonjour') => {
    setExKey(key);
    setStepIdx(0);
  };

  return (
    <div className="my-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
      <div className="px-5 py-3.5 border-b border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <BilingualTextBlock
          mode={mode}
          as="h4"
          className="text-sm font-semibold text-slate-900 dark:text-slate-100"
          text={{
            fr: 'Déroulement pas à pas des exemples RSA du cours',
            ar: 'خطوات تنفيذ أمثلة RSA المذكورة في الدرس',
          }}
        />
        <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg">
          <button
            type="button"
            onClick={() => switchExample('simple')}
            className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              exKey === 'simple'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            {mode === 'ar' ? 'M = 88' : 'M = 88'}
          </button>
          <button
            type="button"
            onClick={() => switchExample('bonjour')}
            className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              exKey === 'bonjour'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            BONJOUR
          </button>
        </div>
      </div>

      <div className="p-5 space-y-2.5">
        {current.steps.map((s, idx) => {
          const active = idx === stepIdx;
          const done = idx < stepIdx;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => setStepIdx(idx)}
              className={`w-full text-start p-3.5 rounded-lg border transition-colors cursor-pointer ${
                active
                  ? 'bg-blue-50 dark:bg-blue-950/50 border-blue-400 dark:border-blue-600'
                  : done
                    ? 'bg-slate-50/70 dark:bg-slate-800/30 border-slate-200 dark:border-slate-800'
                    : 'bg-white dark:bg-slate-900 border-slate-200/70 dark:border-slate-800/70 opacity-75 hover:opacity-100'
              }`}
            >
              <BilingualTextBlock
                mode={mode}
                stacked
                className="text-xs font-semibold text-slate-800 dark:text-slate-200 mb-1"
                text={s.title}
              />
              <p className="font-mono-tech text-xs sm:text-sm text-blue-800 dark:text-blue-300 tabular-nums">
                {s.math}
              </p>
            </button>
          );
        })}

        <div className="pt-2 flex items-center justify-between">
          <button
            type="button"
            disabled={stepIdx === 0}
            onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
            className="px-3.5 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
          >
            {mode === 'ar' ? 'السابق' : 'Étape précédente'}
          </button>
          <span className="text-xs font-mono-tech text-slate-500 tabular-nums">
            {stepIdx + 1} / {current.steps.length}
          </span>
          <button
            type="button"
            disabled={stepIdx === current.steps.length - 1}
            onClick={() => setStepIdx((i) => Math.min(current.steps.length - 1, i + 1))}
            className="px-3.5 py-1.5 rounded-lg text-xs font-medium bg-blue-700 text-white hover:bg-blue-800 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
          >
            {mode === 'ar' ? 'التالي' : 'Étape suivante'}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 6. Hash Avalanche Live Demonstrator (Ch 2.5 PDF slide 7)           */
/* ------------------------------------------------------------------ */
function HashAvalancheDemo({ mode }: { mode: LanguageMode }) {
  const [text, setText] = useState("Wikipedia, l'encyclopedie libre et gratuite");
  const [sha1, setSha1] = useState('');
  const [sha256, setSha256] = useState('');

  useEffect(() => {
    let cancelled = false;
    const compute = async () => {
      try {
        const enc = new TextEncoder().encode(text);
        const h1 = await window.crypto.subtle.digest('SHA-1', enc);
        const h256 = await window.crypto.subtle.digest('SHA-256', enc);
        const toHex = (buf: ArrayBuffer) =>
          Array.from(new Uint8Array(buf))
            .map((b) => b.toString(16).padStart(2, '0'))
            .join('');
        if (!cancelled) {
          setSha1(toHex(h1));
          setSha256(toHex(h256));
        }
      } catch {
        // Fallback if Web Crypto unavailable
      }
    };
    compute();
    return () => {
      cancelled = true;
    };
  }, [text]);

  return (
    <div className="my-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
      <div className="px-5 py-3.5 border-b border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <BilingualTextBlock
          mode={mode}
          as="h4"
          className="text-sm font-semibold text-slate-900 dark:text-slate-100"
          text={{
            fr: 'Démonstration de l’effet avalanche (calcul réel en direct)',
            ar: 'توضيح تأثير الانهيار الجليدي في دوال التجزئة (حساب فوري)',
          }}
        />
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setText("Wikipedia, l'encyclopedie libre et gratuite")}
            className="px-2.5 py-1 rounded text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer whitespace-nowrap"
          >
            « ...gratuite »
          </button>
          <button
            type="button"
            onClick={() => setText("Wikipedia, l'encyclopedie libre et gratuitE")}
            className="px-2.5 py-1 rounded text-xs font-medium bg-blue-50 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300 hover:bg-blue-100 cursor-pointer whitespace-nowrap"
          >
            « ...gratuitE »
          </button>
        </div>
      </div>

      <div className="p-5 space-y-4">
        <div>
          <label className="block text-xs text-slate-500 dark:text-slate-400 mb-1.5">
            {mode === 'ar'
              ? 'غيّر حرفاً واحداً وشاهد كيف تتبدل البصمة بالكامل'
              : 'Modifiez un seul caractère et observez l’empreinte complète'}
          </label>
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm font-mono-tech text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="space-y-3">
          <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800">
            <p className="text-[11px] font-medium text-slate-500 mb-1">
              SHA-1 (160 bits · 40 caractères hex)
            </p>
            <p className="font-mono-tech text-xs break-all text-teal-800 dark:text-teal-300 tabular-nums">
              {sha1 || '—'}
            </p>
          </div>
          <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800">
            <p className="text-[11px] font-medium text-slate-500 mb-1">
              SHA-256 (256 bits · 64 caractères hex)
            </p>
            <p className="font-mono-tech text-xs break-all text-blue-800 dark:text-blue-300 tabular-nums">
              {sha256 || '—'}
            </p>
          </div>
        </div>
      </div>

      <div className="px-5 py-3 bg-slate-50/70 dark:bg-slate-950/50 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400 font-mono-tech">
        MD5(&quot;...gratuite&quot;) = d6aa97d33d459ea3670056e737c99a3d · MD5(&quot;...gratuitE&quot;) = 5da8aa7126701c9840f99f8e9fa54976
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 7. X.509 Certificate Anatomy Inspector (Ch 2.5 slides 40-42)       */
/* ------------------------------------------------------------------ */
const X509_FIELDS = [
  {
    key: 'version',
    name: { fr: 'Version', ar: 'رقم الإصدار' },
    sample: 'v3 (0x2)',
    desc: {
      fr: 'Indique la version du format X.509 (v1=0, v2=1, v3=2 qui autorise les extensions).',
      ar: 'يحدّد إصدار صيغة الشهادة (v3 يتيح إضافة الحقول الموسّعة).',
    },
  },
  {
    key: 'serial',
    name: { fr: 'Numéro de série', ar: 'الرقم التسلسلي' },
    sample: '14 (0xE)',
    desc: {
      fr: 'Identifiant unique attribué par l’Autorité de Certification (utilisé aussi dans la liste CRL).',
      ar: 'معرّف فريد تمنحه سلطة التصديق لتمييز الشهادة وإدراجها عند الإلغاء في قائمة CRL.',
    },
  },
  {
    key: 'sigAlg',
    name: { fr: 'Algorithme de signature', ar: 'خوارزمية التوقيع' },
    sample: 'md5WithRSAEncryption',
    desc: {
      fr: 'Précise la fonction de hachage et l’algorithme asymétrique utilisés par la CA pour signer.',
      ar: 'يحدد دالة التجزئة والخوارزمية غير المتماثلة التي وقّعت بها سلطة التصديق.',
    },
  },
  {
    key: 'issuer',
    name: { fr: 'Émetteur (Issuer Name)', ar: 'اسم الجهة المُصدِرة (CA)' },
    sample: 'CN=Icluster_CA, O=INRIA, C=FR',
    desc: {
      fr: 'Identité officielle de l’Autorité de Certification qui garantit la validité du certificat.',
      ar: 'الهوية الرسمية لسلطة التصديق المسؤولة عن إصدار وضمان هذه الشهادة.',
    },
  },
  {
    key: 'validity',
    name: { fr: 'Période de validité', ar: 'فترة الصلاحية' },
    sample: 'Not Before: Jun 8 2003 · Not After: Jun 7 2004',
    desc: {
      fr: 'Intervalle temporel exact pendant lequel la clé publique certifiée est reconnue comme valide.',
      ar: 'التاريخ الدقيق لبداية وانتهاء صلاحية المفتاح العام الموثّق.',
    },
  },
  {
    key: 'subject',
    name: { fr: 'Sujet (Propriétaire)', ar: 'صاحب الشهادة (Subject)' },
    sample: 'CN=Sebastien Varrette, O=INRIA, C=FR',
    desc: {
      fr: 'Identité de la personne, de l’entreprise ou du serveur web auquel appartient la clé publique.',
      ar: 'بيانات الشخص أو المؤسسة أو الموقع الإلكتروني الذي يملك المفتاح العام.',
    },
  },
  {
    key: 'pubkey',
    name: { fr: 'Clé publique du sujet', ar: 'المفتاح العام لصاحب الشهادة' },
    sample: 'RSA Public Key (1024 bit) · e = 65537',
    desc: {
      fr: 'Contient la valeur et l’algorithme de la clé publique à authentifier.',
      ar: 'قيمة المفتاح العام والخوارزمية المرتبطة به للتحقق أو التشفير.',
    },
  },
  {
    key: 'signature',
    name: { fr: 'Signature de la CA', ar: 'التوقيع الإلكتروني لسلطة التصديق' },
    sample: '02:b3:e4:4f:...:c5:3e:15',
    desc: {
      fr: 'Empreinte de tous les champs ci-dessus chiffrée avec la clé PRIVÉE de la CA. Empêche toute falsification.',
      ar: 'بصمة جميع الحقول أعلاه مشفّرة بالمفتاح الخاص لسلطة التصديق لمنع أي تزوير.',
    },
  },
];

function X509AnatomyInspector({ mode }: { mode: LanguageMode }) {
  const [selectedKey, setSelectedKey] = useState<string>('signature');
  const active = X509_FIELDS.find((f) => f.key === selectedKey) ?? X509_FIELDS[0];

  return (
    <div className="my-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
      <div className="px-5 py-3.5 border-b border-slate-100 dark:border-slate-800">
        <BilingualTextBlock
          mode={mode}
          as="h4"
          className="text-sm font-semibold text-slate-900 dark:text-slate-100"
          text={{
            fr: 'Anatomie interactive d’un certificat numérique X.509 v3',
            ar: 'استكشاف تفاعلي لبنية شهادة رقمية وفق معيار X.509 v3',
          }}
        />
      </div>

      <div className="p-5 grid grid-cols-1 md:grid-cols-12 gap-5">
        <div className="md:col-span-7 space-y-1.5">
          {X509_FIELDS.map((field) => {
            const isSel = field.key === selectedKey;
            return (
              <button
                key={field.key}
                type="button"
                onClick={() => setSelectedKey(field.key)}
                className={`w-full text-start px-3.5 py-2.5 rounded-lg border flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                  isSel
                    ? 'bg-blue-50 dark:bg-blue-950/50 border-blue-400 dark:border-blue-600'
                    : 'bg-slate-50/70 dark:bg-slate-800/30 border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800/60'
                }`}
              >
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 whitespace-nowrap">
                  {mode === 'ar' ? field.name.ar : field.name.fr}
                </span>
                <span className="text-[11px] font-mono-tech text-slate-500 dark:text-slate-400 truncate">
                  {field.sample}
                </span>
              </button>
            );
          })}
        </div>

        <div className="md:col-span-5 flex flex-col justify-center p-5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
          <p className="text-xs font-medium text-blue-700 dark:text-blue-400 mb-1">
            {mode === 'ar' ? 'الحقل المحدد' : 'Champ sélectionné'}
          </p>
          <BilingualTextBlock
            mode={mode}
            as="h4"
            className="text-base font-semibold text-slate-900 dark:text-white mb-2"
            text={active.name}
          />
          <p className="font-mono-tech text-xs text-slate-600 dark:text-slate-400 mb-3 pb-3 border-b border-slate-200 dark:border-slate-800 break-all">
            {active.sample}
          </p>
          <BilingualTextBlock
            mode={mode}
            stacked
            className="text-xs text-slate-700 dark:text-slate-300"
            text={active.desc}
          />
        </div>
      </div>
    </div>
  );
}
