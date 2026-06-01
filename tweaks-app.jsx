/* nuhome — Tweaks app: three expressive controls that reshape the whole feel.
   The page itself is vanilla HTML/CSS; this only renders the panel and pushes
   CSS variables + a data-attribute onto the document. */
const { useTweaks, TweaksPanel, TweakSection, TweakRadio, TweakColor } = window;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "atmosphere": "balanced",
  "palette": ["#E8481C", "#3B37C9"],
  "typeface": "geometric"
}/*EDITMODE-END*/;

/* palette presets — each is a [warm, cool] dawn pairing */
const PALETTES = [
  ["#E8481C", "#3B37C9"],  // Sunrise (brand)
  ["#D6342E", "#6A2E8C"],  // Ember
  ["#1F8A8A", "#2E5BE0"],  // Coastal
  ["#E0922A", "#C8466A"]   // Golden hour
];

/* atmosphere -> [bloom multiplier, grain multiplier] */
const ATMOS = { whisper: [0.45, 0.4], balanced: [1, 1], radiant: [1.6, 1.7] };

function hexToRgb(hex) {
  const h = hex.replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16);
  return `${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}`;
}

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  React.useEffect(() => {
    const root = document.documentElement;
    const [bo, gm] = ATMOS[t.atmosphere] || ATMOS.balanced;
    root.style.setProperty('--atmos', bo);
    root.style.setProperty('--grain-mul', gm);

    const [warm, cool] = t.palette || PALETTES[0];
    root.style.setProperty('--orange', warm);
    root.style.setProperty('--orange-rgb', hexToRgb(warm));
    root.style.setProperty('--accent', warm);
    root.style.setProperty('--indigo', cool);
    root.style.setProperty('--indigo-rgb', hexToRgb(cool));

    document.body.setAttribute('data-type', t.typeface);
  }, [t.atmosphere, t.palette, t.typeface]);

  return (
    <TweaksPanel title="Tweaks">
      <TweakSection label="Atmosphere" />
      <TweakRadio
        label="Mood"
        value={t.atmosphere}
        options={['whisper', 'balanced', 'radiant']}
        onChange={(v) => setTweak('atmosphere', v)}
      />
      <TweakSection label="Dawn palette" />
      <TweakColor
        label="Accents"
        value={t.palette}
        options={PALETTES}
        onChange={(v) => setTweak('palette', v)}
      />
      <TweakSection label="Headline" />
      <TweakRadio
        label="Typeface"
        value={t.typeface}
        options={['geometric', 'editorial', 'neutral']}
        onChange={(v) => setTweak('typeface', v)}
      />
    </TweaksPanel>
  );
}

ReactDOM.createRoot(document.getElementById('tweaks-root')).render(<App />);
