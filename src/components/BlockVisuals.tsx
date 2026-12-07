import type { RegionalBlockId } from '../data/clinicalData';

interface BlockVisualsProps {
  blockId: RegionalBlockId;
}

function ProbeSchematic({ blockId }: BlockVisualsProps) {
  switch (blockId) {
    case 'interscalene':
      return (
        <svg
          viewBox="0 0 260 150"
          className="visual-svg"
          role="img"
          aria-label="Posisi probe USG untuk Interscalene block"
        >
          <rect width="260" height="150" fill="#f6f5f0" />
          {/* Neck & shoulder contour */}
          <path d="M85,15 L85,82 Q85,105 40,122 L40,145 L220,145 L220,122 Q175,105 175,82 L175,15" fill="#edeae0" stroke="#9ca3af" strokeWidth="1.5" />
          {/* Clavicle */}
          <path d="M45,112 Q100,104 126,114" fill="none" stroke="#6b7280" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M215,112 Q160,104 134,114" fill="none" stroke="#6b7280" strokeWidth="2.5" strokeLinecap="round" />
          <text x="176" y="128" fontSize="9" fill="#5a5f66" fontFamily="monospace">Clavicle</text>
          {/* Cricoid / midline */}
          <ellipse cx="130" cy="52" rx="8" ry="6" fill="none" stroke="#9ca3af" strokeWidth="1.2" />
          <text x="142" y="55" fontSize="9" fill="#5a5f66" fontFamily="monospace">Cricoid (C6)</text>
          {/* SCM posterior border */}
          <path d="M108,22 L92,106" fill="none" stroke="#9ca3af" strokeWidth="1.2" strokeDasharray="3 2" />
          <text x="52" y="42" fontSize="9" fill="#5a5f66" fontFamily="monospace">SCM</text>
          {/* Linear Probe */}
          <rect x="64" y="68" width="42" height="11" rx="2" fill="#0f766e" stroke="#141517" strokeWidth="1.2" transform="rotate(-10 85 73)" />
          <circle cx="69" cy="75" r="2.2" fill="#ffffff" />
          <text x="12" y="76" fontSize="9" fontWeight="700" fill="#0f766e" fontFamily="monospace">3–4 cm sup.</text>
          <text x="12" y="88" fontSize="8.5" fill="#141517" fontFamily="monospace">Transverse</text>
        </svg>
      );
    case 'supraclavicular':
      return (
        <svg
          viewBox="0 0 260 150"
          className="visual-svg"
          role="img"
          aria-label="Posisi probe USG untuk Supraclavicular block"
        >
          <rect width="260" height="150" fill="#f6f5f0" />
          <path d="M85,15 L85,82 Q85,105 40,122 L40,145 L220,145 L220,122 Q175,105 175,82 L175,15" fill="#edeae0" stroke="#9ca3af" strokeWidth="1.5" />
          {/* Clavicle */}
          <path d="M45,112 Q100,104 126,114" fill="none" stroke="#6b7280" strokeWidth="3" strokeLinecap="round" />
          <path d="M215,112 Q160,104 134,114" fill="none" stroke="#6b7280" strokeWidth="3" strokeLinecap="round" />
          <text x="155" y="128" fontSize="9" fill="#5a5f66" fontFamily="monospace">Mid-Clavicle</text>
          {/* Linear Probe just superior to clavicle */}
          <rect x="62" y="92" width="44" height="11" rx="2" fill="#0f766e" stroke="#141517" strokeWidth="1.2" transform="rotate(-8 84 97)" />
          <circle cx="67" cy="99" r="2.2" fill="#ffffff" />
          <text x="12" y="64" fontSize="9" fontWeight="700" fill="#0f766e" fontFamily="monospace">Supraclavicular</text>
          <text x="12" y="76" fontSize="8.5" fill="#141517" fontFamily="monospace">Fossa (aim caudad)</text>
          <path d="M84,88 L84,78" stroke="#0f766e" strokeWidth="1.2" />
        </svg>
      );
    case 'femoral':
      return (
        <svg
          viewBox="0 0 260 150"
          className="visual-svg"
          role="img"
          aria-label="Posisi probe USG untuk Femoral Nerve block"
        >
          <rect width="260" height="150" fill="#f6f5f0" />
          {/* Thigh & inguinal outline */}
          <path d="M60,20 L200,20 L210,140 L150,140 L130,85 L110,140 L50,140 Z" fill="#edeae0" stroke="#9ca3af" strokeWidth="1.5" />
          {/* Inguinal ligament / Femoral crease */}
          <path d="M65,45 L125,75" fill="none" stroke="#6b7280" strokeWidth="1.5" strokeDasharray="4 2" />
          <text x="18" y="42" fontSize="9" fill="#5a5f66" fontFamily="monospace">ASIS</text>
          <circle cx="65" cy="45" r="2.5" fill="#5a5f66" />
          {/* Femoral artery line */}
          <path d="M100,45 L94,132" fill="none" stroke="#b91c1c" strokeWidth="2" />
          <text x="136" y="66" fontSize="9" fill="#b91c1c" fontFamily="monospace">Femoral Artery</text>
          {/* Probe at femoral crease */}
          <rect x="74" y="68" width="44" height="11" rx="2" fill="#0f766e" stroke="#141517" strokeWidth="1.2" />
          <circle cx="79" cy="73.5" r="2.2" fill="#ffffff" />
          <text x="132" y="90" fontSize="9" fontWeight="700" fill="#0f766e" fontFamily="monospace">Femoral Crease</text>
          <text x="132" y="102" fontSize="8.5" fill="#141517" fontFamily="monospace">Transverse (prox.)</text>
        </svg>
      );
    case 'adductor-canal':
      return (
        <svg
          viewBox="0 0 260 150"
          className="visual-svg"
          role="img"
          aria-label="Posisi probe USG untuk Adductor Canal block"
        >
          <rect width="260" height="150" fill="#f6f5f0" />
          {/* Anteromedial thigh */}
          <path d="M75,12 L185,12 L175,140 L85,140 Z" fill="#edeae0" stroke="#9ca3af" strokeWidth="1.5" />
          {/* Patella / Knee reference */}
          <ellipse cx="130" cy="126" rx="14" ry="9" fill="none" stroke="#6b7280" strokeWidth="1.5" />
          <text x="150" y="130" fontSize="9" fill="#5a5f66" fontFamily="monospace">Patella</text>
          {/* Mid-thigh line */}
          <line x1="80" y1="68" x2="180" y2="68" stroke="#9ca3af" strokeWidth="1" strokeDasharray="3 3" />
          {/* Linear Probe on anteromedial thigh */}
          <rect x="108" y="62" width="44" height="11" rx="2" fill="#0f766e" stroke="#141517" strokeWidth="1.2" />
          <circle cx="113" cy="67.5" r="2.2" fill="#ffffff" />
          <text x="10" y="54" fontSize="9" fontWeight="700" fill="#0f766e" fontFamily="monospace">Mid–Distal 1/3</text>
          <text x="10" y="66" fontSize="8.5" fill="#141517" fontFamily="monospace">Anteromedial</text>
          <text x="10" y="78" fontSize="8.5" fill="#141517" fontFamily="monospace">Thigh</text>
        </svg>
      );
    case 'popliteal-sciatic':
      return (
        <svg
          viewBox="0 0 260 150"
          className="visual-svg"
          role="img"
          aria-label="Posisi probe USG untuk Popliteal Sciatic block"
        >
          <rect width="260" height="150" fill="#f6f5f0" />
          {/* Posterior leg (prone) */}
          <path d="M85,12 L175,12 L168,140 L92,140 Z" fill="#edeae0" stroke="#9ca3af" strokeWidth="1.5" />
          {/* Popliteal crease */}
          <path d="M90,94 Q130,98 170,94" fill="none" stroke="#6b7280" strokeWidth="1.8" />
          <text x="176" y="97" fontSize="9" fill="#5a5f66" fontFamily="monospace">Crease</text>
          {/* Probe 5-8 cm proximal to crease */}
          <rect x="108" y="56" width="44" height="11" rx="2" fill="#0f766e" stroke="#141517" strokeWidth="1.2" />
          <circle cx="113" cy="61.5" r="2.2" fill="#ffffff" />
          <text x="10" y="52" fontSize="9" fontWeight="700" fill="#0f766e" fontFamily="monospace">5–8 cm Prox.</text>
          <text x="10" y="64" fontSize="8.5" fill="#141517" fontFamily="monospace">Popliteal Fossa</text>
          <text x="10" y="76" fontSize="8.5" fill="#5a5f66" fontFamily="monospace">(Prone/Lat/Sup)</text>
        </svg>
      );
  }
}

function UltrasoundSchematic({ blockId }: BlockVisualsProps) {
  switch (blockId) {
    case 'interscalene':
      return (
        <svg
          viewBox="0 0 260 160"
          className="visual-svg"
          role="img"
          aria-label="Skema gambaran USG Interscalene block"
        >
          <rect width="260" height="160" fill="#141517" />
          {/* Depth scale */}
          <text x="8" y="16" fontSize="8.5" fill="#9ca3af" fontFamily="monospace">0 cm</text>
          <text x="8" y="148" fontSize="8.5" fill="#9ca3af" fontFamily="monospace">3 cm</text>
          {/* SCM superficial */}
          <path d="M35,22 Q115,12 185,36 Q115,48 35,34 Z" fill="#26292e" stroke="#6b7280" strokeWidth="1.2" />
          <text x="95" y="33" fontSize="9.5" fill="#e5e7eb" fontFamily="monospace">SCM</text>
          {/* ASM & MSM */}
          <ellipse cx="78" cy="96" rx="34" ry="26" fill="#26292e" stroke="#6b7280" strokeWidth="1.2" />
          <text x="64" y="99" fontSize="10" fontWeight="700" fill="#e5e7eb" fontFamily="monospace">ASM</text>
          <ellipse cx="182" cy="96" rx="40" ry="28" fill="#26292e" stroke="#6b7280" strokeWidth="1.2" />
          <text x="168" y="99" fontSize="10" fontWeight="700" fill="#e5e7eb" fontFamily="monospace">MSM</text>
          {/* Traffic light trunks C5, C6, C7 */}
          <circle cx="130" cy="64" r="8" fill="#0f172a" stroke="#facc15" strokeWidth="1.8" />
          <circle cx="130" cy="84" r="8" fill="#0f172a" stroke="#facc15" strokeWidth="1.8" />
          <circle cx="130" cy="104" r="8" fill="#0f172a" stroke="#facc15" strokeWidth="1.8" />
          <text x="144" y="67" fontSize="8.5" fontWeight="700" fill="#facc15" fontFamily="monospace">C5</text>
          <text x="144" y="87" fontSize="8.5" fontWeight="700" fill="#facc15" fontFamily="monospace">C6</text>
          <text x="144" y="107" fontSize="8.5" fontWeight="700" fill="#facc15" fontFamily="monospace">C7</text>
          {/* Needle path */}
          <line x1="238" y1="34" x2="142" y2="80" stroke="#34d399" strokeWidth="1.8" strokeDasharray="4 2" />
          <text x="192" y="28" fontSize="8.5" fill="#34d399" fontFamily="monospace">Needle</text>
        </svg>
      );
    case 'supraclavicular':
      return (
        <svg
          viewBox="0 0 260 160"
          className="visual-svg"
          role="img"
          aria-label="Skema gambaran USG Supraclavicular block"
        >
          <rect width="260" height="160" fill="#141517" />
          {/* First Rib (hyperechoic with acoustic shadow) */}
          <path d="M55,112 Q125,104 195,114" fill="none" stroke="#f9fafb" strokeWidth="3.5" strokeLinecap="round" />
          <rect x="65" y="116" width="120" height="36" fill="#0b0c0e" opacity="0.85" />
          <text x="104" y="132" fontSize="9.5" fontWeight="700" fill="#e5e7eb" fontFamily="monospace">1st Rib</text>
          {/* Pleura */}
          <line x1="12" y1="126" x2="54" y2="126" stroke="#f87171" strokeWidth="2.5" strokeDasharray="3 2" />
          <line x1="196" y1="126" x2="248" y2="126" stroke="#f87171" strokeWidth="2.5" strokeDasharray="3 2" />
          <text x="14" y="142" fontSize="8.5" fontWeight="700" fill="#f87171" fontFamily="monospace">Pleura</text>
          {/* Subclavian Artery */}
          <circle cx="96" cy="86" r="18" fill="#090a0c" stroke="#f87171" strokeWidth="2" />
          <text x="89" y="90" fontSize="10.5" fontWeight="700" fill="#f87171" fontFamily="monospace">SA</text>
          {/* Cluster of grapes (Brachial Plexus) */}
          <g stroke="#facc15" strokeWidth="1.5" fill="#1f2937">
            <circle cx="132" cy="64" r="6" />
            <circle cx="146" cy="60" r="6" />
            <circle cx="140" cy="74" r="6" />
            <circle cx="156" cy="72" r="6" />
            <circle cx="148" cy="86" r="6" />
            <circle cx="134" cy="88" r="5.5" />
          </g>
          <text x="166" y="70" fontSize="9" fontWeight="700" fill="#facc15" fontFamily="monospace">Plexus</text>
          <text x="166" y="81" fontSize="8" fill="#fde047" fontFamily="monospace">(Corner Pocket)</text>
          {/* Needle */}
          <line x1="238" y1="54" x2="152" y2="92" stroke="#34d399" strokeWidth="1.8" strokeDasharray="4 2" />
          <text x="198" y="48" fontSize="8.5" fill="#34d399" fontFamily="monospace">Needle</text>
        </svg>
      );
    case 'femoral':
      return (
        <svg
          viewBox="0 0 260 160"
          className="visual-svg"
          role="img"
          aria-label="Skema gambaran USG Femoral Nerve block"
        >
          <rect width="260" height="160" fill="#141517" />
          {/* Fascia Lata & Fascia Iliaca */}
          <path d="M15,42 Q130,36 245,42" fill="none" stroke="#9ca3af" strokeWidth="1.4" />
          <text x="16" y="34" fontSize="8.5" fill="#9ca3af" fontFamily="monospace">Fascia Lata</text>
          <path d="M15,72 Q130,66 245,72" fill="none" stroke="#e5e7eb" strokeWidth="1.8" />
          <text x="16" y="64" fontSize="8.5" fontWeight="700" fill="#e5e7eb" fontFamily="monospace">Fascia Iliaca</text>
          {/* Iliopsoas deep */}
          <ellipse cx="165" cy="118" rx="68" ry="26" fill="#26292e" stroke="#6b7280" strokeWidth="1.2" />
          <text x="135" y="122" fontSize="9.5" fill="#e5e7eb" fontFamily="monospace">Iliopsoas</text>
          {/* FV & FA */}
          <ellipse cx="48" cy="88" rx="16" ry="12" fill="#090a0c" stroke="#60a5fa" strokeWidth="1.8" />
          <text x="41" y="92" fontSize="9.5" fontWeight="700" fill="#60a5fa" fontFamily="monospace">FV</text>
          <circle cx="92" cy="86" r="15" fill="#090a0c" stroke="#f87171" strokeWidth="2" />
          <text x="85" y="90" fontSize="10" fontWeight="700" fill="#f87171" fontFamily="monospace">FA</text>
          {/* Femoral Nerve (lateral to FA, beneath fascia iliaca) */}
          <polygon points="122,88 152,78 148,96" fill="#374151" stroke="#facc15" strokeWidth="1.8" />
          <text x="158" y="88" fontSize="9.5" fontWeight="700" fill="#facc15" fontFamily="monospace">Femoral N.</text>
          {/* Needle from lateral */}
          <line x1="242" y1="62" x2="154" y2="86" stroke="#34d399" strokeWidth="1.8" strokeDasharray="4 2" />
          <text x="200" y="56" fontSize="8.5" fill="#34d399" fontFamily="monospace">Needle</text>
        </svg>
      );
    case 'adductor-canal':
      return (
        <svg
          viewBox="0 0 260 160"
          className="visual-svg"
          role="img"
          aria-label="Skema gambaran USG Adductor Canal block"
        >
          <rect width="260" height="160" fill="#141517" />
          {/* Sartorius boat-shaped muscle */}
          <path d="M55,44 Q130,22 205,44 Q130,66 55,44 Z" fill="#26292e" stroke="#9ca3af" strokeWidth="1.4" />
          <text x="102" y="47" fontSize="9.5" fontWeight="700" fill="#e5e7eb" fontFamily="monospace">Sartorius</text>
          {/* Vastus Medialis (lateral) & Adductor Longus (medial) */}
          <ellipse cx="48" cy="108" rx="34" ry="30" fill="#26292e" stroke="#6b7280" strokeWidth="1.2" />
          <text x="22" y="111" fontSize="9" fill="#e5e7eb" fontFamily="monospace">V.Med</text>
          <ellipse cx="208" cy="110" rx="36" ry="28" fill="#26292e" stroke="#6b7280" strokeWidth="1.2" />
          <text x="182" y="113" fontSize="9" fill="#e5e7eb" fontFamily="monospace">Add.L</text>
          {/* Femoral Artery & Vein deep to Sartorius */}
          <circle cx="132" cy="86" r="14" fill="#090a0c" stroke="#f87171" strokeWidth="2" />
          <text x="125" y="90" fontSize="9.5" fontWeight="700" fill="#f87171" fontFamily="monospace">FA</text>
          <ellipse cx="144" cy="112" rx="13" ry="10" fill="#090a0c" stroke="#60a5fa" strokeWidth="1.8" />
          <text x="137" y="116" fontSize="9" fontWeight="700" fill="#60a5fa" fontFamily="monospace">FV</text>
          {/* Saphenous nerve lateral to FA */}
          <circle cx="108" cy="78" r="6" fill="#374151" stroke="#facc15" strokeWidth="1.8" />
          <text x="66" y="72" fontSize="8.5" fontWeight="700" fill="#facc15" fontFamily="monospace">Saph.N</text>
          {/* Needle */}
          <line x1="18" y1="36" x2="102" y2="76" stroke="#34d399" strokeWidth="1.8" strokeDasharray="4 2" />
          <text x="14" y="26" fontSize="8.5" fill="#34d399" fontFamily="monospace">Needle</text>
        </svg>
      );
    case 'popliteal-sciatic':
      return (
        <svg
          viewBox="0 0 260 160"
          className="visual-svg"
          role="img"
          aria-label="Skema gambaran USG Popliteal Sciatic block"
        >
          <rect width="260" height="160" fill="#141517" />
          {/* Biceps femoris (lat) & Semimembranosus (med) */}
          <ellipse cx="48" cy="56" rx="34" ry="22" fill="#26292e" stroke="#6b7280" strokeWidth="1.2" />
          <text x="38" y="59" fontSize="9" fill="#e5e7eb" fontFamily="monospace">BFM</text>
          <ellipse cx="212" cy="56" rx="34" ry="22" fill="#26292e" stroke="#6b7280" strokeWidth="1.2" />
          <text x="198" y="59" fontSize="9" fill="#e5e7eb" fontFamily="monospace">SM/ST</text>
          {/* Common Epineural Sheath enclosing CPN & TN */}
          <ellipse cx="130" cy="64" rx="36" ry="18" fill="none" stroke="#34d399" strokeWidth="1.5" strokeDasharray="3 2" />
          <circle cx="112" cy="64" r="9" fill="#374151" stroke="#facc15" strokeWidth="1.8" />
          <text x="103" y="67" fontSize="8.5" fontWeight="700" fill="#facc15" fontFamily="monospace">CPN</text>
          <circle cx="148" cy="64" r="10" fill="#374151" stroke="#facc15" strokeWidth="1.8" />
          <text x="141" y="67" fontSize="8.5" fontWeight="700" fill="#facc15" fontFamily="monospace">TN</text>
          <text x="96" y="38" fontSize="8.5" fill="#34d399" fontFamily="monospace">Epineural Sheath</text>
          {/* Popliteal Vein & Artery deep */}
          <ellipse cx="134" cy="102" rx="13" ry="9" fill="#090a0c" stroke="#60a5fa" strokeWidth="1.8" />
          <text x="127" y="105" fontSize="8.5" fontWeight="700" fill="#60a5fa" fontFamily="monospace">PV</text>
          <circle cx="128" cy="126" r="13" fill="#090a0c" stroke="#f87171" strokeWidth="2" />
          <text x="121" y="130" fontSize="9.5" fontWeight="700" fill="#f87171" fontFamily="monospace">PA</text>
          {/* Needle */}
          <line x1="22" y1="88" x2="128" y2="64" stroke="#34d399" strokeWidth="1.8" strokeDasharray="4 2" />
          <text x="14" y="102" fontSize="8.5" fill="#34d399" fontFamily="monospace">Needle</text>
        </svg>
      );
  }
}

export function BlockVisuals({ blockId }: BlockVisualsProps) {
  return (
    <div className="visual-grid">
      <figure className="visual-card">
        <figcaption className="visual-caption">Posisi Probe</figcaption>
        <ProbeSchematic blockId={blockId} />
      </figure>
      <figure className="visual-card">
        <figcaption className="visual-caption">Gambaran USG</figcaption>
        <UltrasoundSchematic blockId={blockId} />
      </figure>
    </div>
  );
}
