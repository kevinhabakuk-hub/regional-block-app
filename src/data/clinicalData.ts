export interface LocalAnestheticAgent {
  id: string;
  name: string;
  variant: string;
  maxDoseMgPerKg: number;
  concentrationsPercent: number[];
  typicalDuration: 'Short' | 'Medium' | 'Long';
  citation: string;
}

/**
 * Clinical reference data for Local Anesthetic Maximum Doses.
 * Source: Morgan & Mikhail's Clinical Anesthesiology, 6th Ed, Ch. 16: Local Anesthetics, p. 269 (Table 16-3).
 */
export const LOCAL_ANESTHETICS: LocalAnestheticAgent[] = [
  {
    id: 'lidocaine-plain',
    name: 'Lidocaine',
    variant: 'Plain',
    maxDoseMgPerKg: 4.5,
    concentrationsPercent: [0.5, 1, 1.5, 2],
    typicalDuration: 'Medium',
    citation: "Morgan & Mikhail's Clinical Anesthesiology, 6th Ed, Ch. 16, p. 269 (Table 16-3)",
  },
  {
    id: 'lidocaine-epi',
    name: 'Lidocaine',
    variant: '+ Epinephrine',
    maxDoseMgPerKg: 7,
    concentrationsPercent: [0.5, 1, 1.5, 2],
    typicalDuration: 'Medium',
    citation: "Morgan & Mikhail's Clinical Anesthesiology, 6th Ed, Ch. 16, p. 269 (Table 16-3)",
  },
  {
    id: 'bupivacaine',
    name: 'Bupivacaine',
    variant: 'Plain / + Epi',
    maxDoseMgPerKg: 3,
    concentrationsPercent: [0.25, 0.5, 0.75],
    typicalDuration: 'Long',
    citation: "Morgan & Mikhail's Clinical Anesthesiology, 6th Ed, Ch. 16, p. 269 (Table 16-3)",
  },
  {
    id: 'ropivacaine',
    name: 'Ropivacaine',
    variant: 'Plain',
    maxDoseMgPerKg: 3,
    concentrationsPercent: [0.2, 0.5, 0.75, 1],
    typicalDuration: 'Long',
    citation: "Morgan & Mikhail's Clinical Anesthesiology, 6th Ed, Ch. 16, p. 269 (Table 16-3)",
  },
  {
    id: 'mepivacaine-plain',
    name: 'Mepivacaine',
    variant: 'Plain',
    maxDoseMgPerKg: 4.5,
    concentrationsPercent: [1, 1.5, 2, 3],
    typicalDuration: 'Medium',
    citation: "Morgan & Mikhail's Clinical Anesthesiology, 6th Ed, Ch. 16, p. 269 (Table 16-3)",
  },
  {
    id: 'mepivacaine-epi',
    name: 'Mepivacaine',
    variant: '+ Epinephrine',
    maxDoseMgPerKg: 7,
    concentrationsPercent: [1, 1.5, 2, 3],
    typicalDuration: 'Medium',
    citation: "Morgan & Mikhail's Clinical Anesthesiology, 6th Ed, Ch. 16, p. 269 (Table 16-3)",
  },
];

export const DOSE_CAVEAT =
  'Maximum safe dose depends on the patient, specific nerve block site, rate of injection, and comorbidities (use lean/ideal body weight in obesity).';

export type RegionalBlockId =
  | 'interscalene'
  | 'supraclavicular'
  | 'infraclavicular'
  | 'axillary'
  | 'femoral'
  | 'fascia-iliaca'
  | 'adductor-canal'
  | 'obturator'
  | 'lfcn'
  | 'sciatic-anterior'
  | 'popliteal-sciatic'
  | 'ankle-block'
  | 'pecs-ii'
  | 'serratus-plane'
  | 'tap-block'
  | 'rectus-sheath'
  | 'quadratus-lumborum'
  | 'paravertebral'
  | 'spinal'
  | 'epidural';

export interface RegionalBlock {
  id: RegionalBlockId;
  name: string;
  region: 'Upper Extremity' | 'Lower Extremity' | 'Truncal' | 'Neuraxial';
  indications: string;
  position: string;
  probeAndLandmarks: string;
  typicalVolume: string;
  redFlags: string[];
  citation: string;
}

/**
 * Clinical reference data for 5 Core Ultrasound-Guided Regional Blocks.
 * Source: Hadzic's Textbook of Regional Anesthesia and Acute Pain Management, 2nd Ed.
 */
export const REGIONAL_BLOCKS: RegionalBlock[] = [
  {
    id: 'interscalene',
    name: 'Interscalene Brachial Plexus',
    region: 'Upper Extremity',
    indications: 'Shoulder & upper arm surgery; clavicle surgery (combined with cervical plexus block).',
    position: 'Supine or semi-sitting, head turned slightly away from operative side.',
    probeAndLandmarks:
      'Linear probe transverse on neck, 3–4 cm superior to clavicle over external jugular vein. Target superior & middle trunks (C5–C6/C7) between anterior and middle scalene muscles (depth 1–3 cm).',
    typicalVolume: '7–15 mL',
    redFlags: [
      'Phrenic nerve blockade (hemidiaphragmatic paresis) — avoid in severe respiratory compromise',
      'Horner syndrome & recurrent laryngeal nerve block (hoarseness)',
      'Intravascular (vertebral artery) or intrathecal injection',
    ],
    citation: "Hadzic's Textbook of Regional Anesthesia, 2nd Ed, Ch. 32B, pp. 558–567",
  },
  {
    id: 'supraclavicular',
    name: 'Supraclavicular Brachial Plexus',
    region: 'Upper Extremity',
    indications: 'Arm, elbow, forearm, and hand surgery (shoulder surgery also possible).',
    position: 'Supine or semi-sitting, head turned slightly away from operative side.',
    probeAndLandmarks:
      'Linear probe transverse just superior to clavicle at midpoint. Identify anechoic round subclavian artery over first rib & pleura; plexus lies posterior and superficial (lateral) to subclavian artery.',
    typicalVolume: '20–25 mL',
    redFlags: [
      'Pneumothorax — always keep first rib as backstop and visualize needle tip continuously',
      'Subclavian artery puncture / hematoma',
      'Phrenic nerve block & Horner syndrome',
    ],
    citation: "Hadzic's Textbook of Regional Anesthesia, 2nd Ed, Ch. 32C, pp. 568–574",
  },
  {
    id: 'infraclavicular',
    name: 'Infraclavicular Brachial Plexus',
    region: 'Upper Extremity',
    indications: 'Arm, elbow, forearm, and hand surgery; preferred site for continuous perineural catheter.',
    position: 'Supine, head turned slightly away, arm adducted or abducted 90°.',
    probeAndLandmarks:
      'Linear/curvilinear probe parasagittal just medial to coracoid process, inferior to clavicle. Identify axillary artery deep to pectoralis major & minor; target lateral (9 o’clock), posterior (7 o’clock), and medial (5 o’clock) cords.',
    typicalVolume: '20–30 mL',
    redFlags: [
      'Axillary artery/vein puncture & hematoma (excessive probe pressure compresses vein)',
      'Pneumothorax — lower risk than supraclavicular, keep needle tip visible',
      'Intravascular injection / LAST',
    ],
    citation: "Hadzic's Textbook of Regional Anesthesia, 2nd Ed, Ch. 32D, pp. 574–579",
  },
  {
    id: 'axillary',
    name: 'Axillary Brachial Plexus',
    region: 'Upper Extremity',
    indications: 'Elbow, forearm, wrist, and hand surgery (high safety profile, no pneumothorax risk).',
    position: 'Supine, arm abducted 90° and externally rotated, elbow flexed.',
    probeAndLandmarks:
      'Linear probe short-axis on medial proximal arm just distal to pectoralis major insertion. Locate superficial axillary artery (1–3 cm deep) surrounded by median, ulnar, and radial nerves; musculocutaneous nerve inside coracobrachialis.',
    typicalVolume: '15–20 mL',
    redFlags: [
      'Excessive transducer pressure collapses axillary veins — risk of unrecognized IV injection',
      'Sparing of lateral forearm if musculocutaneous nerve is missed',
      'Axillary artery puncture / hematoma',
    ],
    citation: "Hadzic's Textbook of Regional Anesthesia, 2nd Ed, Ch. 32E, pp. 580–585",
  },
  {
    id: 'femoral',
    name: 'Femoral Nerve Block',
    region: 'Lower Extremity',
    indications: 'Femur, patella, quadriceps tendon, and knee surgery; hip fracture analgesia.',
    position: 'Supine, leg slightly abducted.',
    probeAndLandmarks:
      'Linear probe transverse at femoral crease (scan proximal until single femoral artery is seen). Femoral nerve is hyperechoic, triangular/oval, lateral to femoral artery beneath fascia iliaca (depth 2–4 cm).',
    typicalVolume: '10–15 mL',
    redFlags: [
      'Quadriceps weakness & fall risk — counsel patient before ambulation',
      'Femoral artery puncture / hematoma',
      'Intravascular injection / LAST',
    ],
    citation: "Hadzic's Textbook of Regional Anesthesia, 2nd Ed, Ch. 33A, pp. 595–601",
  },
  {
    id: 'fascia-iliaca',
    name: 'Fascia Iliaca Compartment',
    region: 'Lower Extremity',
    indications: 'Hip fracture analgesia, anterior thigh, and knee procedures.',
    position: 'Supine, leg neutral or slightly abducted.',
    probeAndLandmarks:
      'Linear probe transverse near femoral crease, lateral to femoral artery. Identify iliacus muscle beneath hyperechoic fascia iliaca and sartorius laterally; aim for medial–lateral spread beneath fascia iliaca.',
    typicalVolume: '20–40 mL (dilute)',
    redFlags: [
      'Quadriceps weakness & fall risk',
      'High-volume LAST risk — strictly verify max mg/kg dose first',
      'Femoral artery puncture if needle advances too medially',
    ],
    citation: "Hadzic's Textbook of Regional Anesthesia, 2nd Ed, Ch. 33B, pp. 602–606",
  },
  {
    id: 'adductor-canal',
    name: 'Adductor Canal (Saphenous)',
    region: 'Lower Extremity',
    indications: 'Knee surgery analgesia (multimodal), saphenous vein stripping, medial foot/ankle (with sciatic block).',
    position: 'Supine, thigh slightly externally rotated.',
    probeAndLandmarks:
      'Linear probe transverse on anteromedial thigh at junction of middle & distal third. Identify femoral artery deep to sartorius muscle; target spread lateral to femoral artery, deep to sartorius.',
    typicalVolume: '5–10 mL',
    redFlags: [
      'Femoral artery puncture / hematoma',
      'Inadvertent quadriceps weakness if excessive volume spreads proximally',
      'Saphenous nerve injury',
    ],
    citation: "Hadzic's Textbook of Regional Anesthesia, 2nd Ed, Ch. 33E, pp. 615–619",
  },
  {
    id: 'sciatic-anterior',
    name: 'Sciatic Nerve (Anterior)',
    region: 'Lower Extremity',
    indications: 'Foot/ankle surgery, below-knee amputation, posterior knee analgesia (supine-friendly).',
    position: 'Supine, thigh slightly externally rotated.',
    probeAndLandmarks:
      'Curvilinear probe transverse on proximal anteromedial thigh. Identify femur shadow and femoral artery; sciatic nerve appears as a flat hyperechoic oval posterior-medial to lesser trochanter, deep to adductor magnus.',
    typicalVolume: '15–20 mL',
    redFlags: [
      'Deep block — steep needle angle requires echogenic needle & careful tip tracking',
      'Femoral / profunda femoris vessel injury along trajectory',
      'Prolonged motor block / foot drop',
    ],
    citation: "Hadzic's Textbook of Regional Anesthesia, 2nd Ed, Ch. 33F, pp. 620–627",
  },
  {
    id: 'popliteal-sciatic',
    name: 'Popliteal Sciatic Block',
    region: 'Lower Extremity',
    indications: 'Foot, ankle, and Achilles tendon surgery.',
    position: 'Prone, lateral, or supine (with leg elevated for lateral/posterior approach).',
    probeAndLandmarks:
      'Linear probe transverse over popliteal fossa. Locate popliteal artery, scan proximal to where tibial nerve (TN) & common peroneal nerve (CPN) converge inside the common epineural sheath.',
    typicalVolume: '15–20 mL',
    redFlags: [
      'Intraneural injection — place needle between TN & CPN inside sheath, avoid high injection pressure',
      'Popliteal vessel puncture',
      'Prolonged motor block / foot drop',
    ],
    citation: "Hadzic's Textbook of Regional Anesthesia, 2nd Ed, Ch. 33G, pp. 628–635",
  },
  {
    id: 'pecs-ii',
    name: 'PECS II (Pectoral Nerve)',
    region: 'Truncal',
    indications: 'Breast surgery (mastectomy, lumpectomy, axillary clearance) & anterior chest wall analgesia.',
    position: 'Supine, ipsilateral arm abducted 90°.',
    probeAndLandmarks:
      'Linear probe oblique below lateral third of clavicle (3rd–4th rib). Identify pectoralis major (PM), pectoralis minor (pm), and serratus anterior (SA). Inject between PM/pm (Pecs I) and pm/SA (Pecs II).',
    typicalVolume: '10 + 20 mL',
    redFlags: [
      'Pneumothorax — always identify rib & pleura deep to serratus anterior',
      'Thoracoacromial artery / cephalic vein puncture',
      'Transient long thoracic nerve weakness',
    ],
    citation: "Hadzic's Textbook of Regional Anesthesia, 2nd Ed, Ch. 35, pp. 650–658",
  },
  {
    id: 'serratus-plane',
    name: 'Serratus Anterior Plane (SAP)',
    region: 'Truncal',
    indications: 'Lateral thoracic wall analgesia: rib fractures, VATS, thoracotomy, breast surgery (T2–T9).',
    position: 'Supine or lateral decubitus, arm abducted.',
    probeAndLandmarks:
      'Linear probe midaxillary line over 4th–5th rib. Identify latissimus dorsi (superficial) and serratus anterior (deep) above ribs & pleura; inject superficial or deep to serratus anterior.',
    typicalVolume: '20–30 mL (dilute)',
    redFlags: [
      'Pneumothorax — always keep rib & pleura in view',
      'Thoracodorsal artery puncture',
      'High-volume LAST risk when performed bilaterally',
    ],
    citation: "Hadzic's Textbook of Regional Anesthesia, 2nd Ed, Ch. 35, pp. 655–658",
  },
  {
    id: 'tap-block',
    name: 'Transversus Abdominis Plane (TAP)',
    region: 'Truncal',
    indications: 'Lower abdominal wall somatic analgesia: Cesarean delivery, appendectomy, hysterectomy, colectomy (T10–T12/L1).',
    position: 'Supine.',
    probeAndLandmarks:
      'Linear probe transverse at midaxillary line between costal margin and iliac crest. Identify 3 muscle layers: external oblique, internal oblique, transversus abdominis; target fascial plane between IO and TA.',
    typicalVolume: '15–20 mL per side',
    redFlags: [
      'Peritoneal / bowel puncture — track needle tip through IO fascial pop',
      'High-volume LAST risk in bilateral blocks (calculate total mg/kg)',
      'Somatic analgesia only (no visceral pain coverage)',
    ],
    citation: "Hadzic's Textbook of Regional Anesthesia, 2nd Ed, Ch. 34, pp. 642–649",
  },
  {
    id: 'rectus-sheath',
    name: 'Rectus Sheath Block',
    region: 'Truncal',
    indications: 'Midline abdominal incisions, umbilical & epigastric hernia repair.',
    position: 'Supine.',
    probeAndLandmarks:
      'Linear probe transverse just lateral to umbilicus over rectus abdominis muscle. Identify hyperechoic posterior rectus sheath above peritoneum; target plane between rectus muscle and posterior rectus sheath.',
    typicalVolume: '10–15 mL per side',
    redFlags: [
      'Inferior epigastric artery puncture (use Color Doppler)',
      'Peritoneal / bowel puncture if posterior sheath is breached',
      'Bilateral dose accumulation — verify total mg/kg',
    ],
    citation: "Hadzic's Textbook of Regional Anesthesia, 2nd Ed, Ch. 34, pp. 642–645",
  },
  {
    id: 'quadratus-lumborum',
    name: 'Quadratus Lumborum (QL)',
    region: 'Truncal',
    indications: 'Abdominal, renal, colorectal, Cesarean, and hip analgesia (somatic + visceral T4–L1).',
    position: 'Lateral or supine with lateral tilt.',
    probeAndLandmarks:
      'Curvilinear probe transverse above iliac crest at posterior axillary line ("Shamrock" sign). Identify QL muscle, psoas major, erector spinae, and L4 transverse process; target fascial plane around QL.',
    typicalVolume: '20–30 mL per side',
    redFlags: [
      'Lumbar plexus spread causing lower extremity weakness',
      'Retroperitoneal hematoma / renal injury if needle advances too deep',
      'High-volume LAST risk in bilateral blocks',
    ],
    citation: "Hadzic's Textbook of Regional Anesthesia, 2nd Ed, Ch. 34, pp. 642–649",
  },
  {
    id: 'paravertebral',
    name: 'Thoracic Paravertebral (TPVB)',
    region: 'Truncal',
    indications: 'Unilateral thoracic surgery, thoracotomy, rib fractures, mastectomy.',
    position: 'Sitting, prone, or lateral decubitus.',
    probeAndLandmarks:
      'Linear/curvilinear probe parasagittal or transverse 2.5 cm lateral to spinous process. Identify transverse process, superior costotransverse ligament (SCTL), and hyperechoic pleura; target wedge-shaped paravertebral space.',
    typicalVolume: '15–20 mL (or 3–5 mL/level)',
    redFlags: [
      'Pneumothorax — pleura lies immediately anterior to paravertebral space',
      'Epidural / intrathecal spread (total spinal risk)',
      'Hypotension from unilateral sympathetic block',
    ],
    citation: "Hadzic's Textbook of Regional Anesthesia, 2nd Ed, Ch. 38–39 & 81A",
  },
  {
    id: 'obturator',
    name: 'Obturator Nerve Block',
    region: 'Lower Extremity',
    indications: 'TURBT (prevent adductor jerk), medial thigh/knee analgesia (combined with femoral/sciatic).',
    position: 'Supine, thigh slightly abducted and externally rotated.',
    probeAndLandmarks:
      'Linear probe transverse at femoral crease medial to femoral vein. Identify pectineus, adductor longus (ALM), adductor brevis (ABM), and adductor magnus (AMM); target anterior branch (ALM/ABM) & posterior branch (ABM/AMM).',
    typicalVolume: '5–10 mL per branch',
    redFlags: [
      'Obturator vessel puncture / hematoma',
      'Incomplete adductor jerk suppression if posterior branch missed',
      'Pelvic/bladder injury if needle angled too cephalad',
    ],
    citation: "Hadzic's Textbook of Regional Anesthesia, 2nd Ed, Ch. 33D, pp. 610–614",
  },
  {
    id: 'lfcn',
    name: 'Lateral Femoral Cutaneous (LFCN)',
    region: 'Lower Extremity',
    indications: 'Lateral thigh skin graft harvesting, hip surgery analgesia, meralgia paresthetica.',
    position: 'Supine.',
    probeAndLandmarks:
      'Linear probe transverse inferior and medial to ASIS. Identify "fat-filled" tunnel between sartorius (medial) and tensor fasciae latae (lateral) muscles (depth 0.5–1.0 cm).',
    typicalVolume: '5 mL',
    redFlags: [
      'Inadvertent femoral nerve block if injected too medially',
      'Intravascular injection (superficial circumflex iliac vessels)',
    ],
    citation: "Hadzic's Textbook of Regional Anesthesia, 2nd Ed, Ch. 33C, pp. 607–609",
  },
  {
    id: 'ankle-block',
    name: 'Ankle Block (5 Nerves)',
    region: 'Lower Extremity',
    indications: 'Forefoot, midfoot, and toe surgery (bunionectomy, toe amputation, debridement).',
    position: 'Supine, foot elevated or resting on support.',
    probeAndLandmarks:
      'Linear probe around ankle: Tibial N. posterior to posterior tibial artery (medial malleolus); Deep Peroneal N. next to anterior tibial artery (ATA) above tibia; Superficial Peroneal, Sural & Saphenous subcutaneously.',
    typicalVolume: '3–5 mL per nerve',
    redFlags: [
      'Avoid epinephrine in digital/distal ankle blocks (vasospasm)',
      'High-pressure compartment/sheath injection near tibial artery',
      'Vascular puncture (ATA / PTA)',
    ],
    citation: "Hadzic's Textbook of Regional Anesthesia, 2nd Ed, Ch. 33H, pp. 636–641",
  },
  {
    id: 'spinal',
    name: 'Spinal (Subarachnoid Block)',
    region: 'Neuraxial',
    indications: 'Cesarean delivery, urology (TURP), lower abdominal, hip, and lower limb orthopedic surgery.',
    position: 'Sitting or lateral decubitus, lumbar spine flexed.',
    probeAndLandmarks:
      'Curvilinear probe paramedian sagittal oblique at L3–L4 / L4–L5. Identify "sawtooth" laminae and acoustic window to posterior complex (ligamentum flavum + dura) and anterior complex (vertebral body).',
    typicalVolume: '1.5–3.5 mL (hyperbaric/isobaric)',
    redFlags: [
      'High / total spinal anesthesia — monitor sensory level & hemodynamics immediately',
      'Severe hypotension & bradycardia (sympathectomy) — prepare vasopressor',
      'Epidural hematoma — strictly check anticoagulation / platelet thresholds',
    ],
    citation: "Hadzic's Textbook of Regional Anesthesia, 2nd Ed, Ch. 40, pp. 768–785; Morgan & Mikhail, 6th Ed, Ch. 45",
  },
  {
    id: 'epidural',
    name: 'Lumbar / Thoracic Epidural',
    region: 'Neuraxial',
    indications: 'Labor analgesia, major open abdominal/thoracic surgery, vascular & lower limb surgery.',
    position: 'Sitting or lateral decubitus, spine flexed.',
    probeAndLandmarks:
      'Curvilinear probe paramedian sagittal oblique + transverse midline to mark interspace, midline, and skin-to-ligamentum flavum depth before Tuohy loss-of-resistance.',
    typicalVolume: '3 mL test dose; 5–15 mL bolus',
    redFlags: [
      'Unrecognized intrathecal placement — always give epinephrine test dose & aspirate',
      'Epidural hematoma / abscess — strict asepsis & anticoagulation timing',
      'Post-dural puncture headache (PDPH) if wet tap occurs',
    ],
    citation: "Hadzic's Textbook of Regional Anesthesia, 2nd Ed, Ch. 40, pp. 768–785; Morgan & Mikhail, 6th Ed, Ch. 45",
  },
];

export interface LastStep {
  id: string;
  phase: string;
  action: string;
  detail: string;
}

export const LAST_RECOGNITION_SIGNS: string[] = [
  'CNS awal: circumoral numbness, tongue paresthesia, tinnitus, dizziness, blurred vision, agitation',
  'CNS lanjut: muscle twitching, tonic-clonic seizures, coma, respiratory arrest',
  'Cardiovascular: arrhythmias, conduction block, hypotension, refractory cardiac arrest (atypical LAST can present without seizures)',
];

/**
 * Clinical reference data for LAST Emergency Management.
 * Sources:
 * - Morgan & Mikhail's Clinical Anesthesiology, 6th Ed, Ch. 16, pp. 269–270
 * - Hadzic's Textbook of Regional Anesthesia, 2nd Ed, Ch. 65, pp. 1111–1112
 */
export const LAST_PROTOCOL_STEPS: LastStep[] = [
  {
    id: 'stop-call',
    phase: '1. Segera',
    action: 'Hentikan injeksi LA & panggil bantuan (LAST Kit / Code Blue)',
    detail: 'Pastikan akses IV paten (atau IO bila IV gagal) dan siapkan 20% lipid emulsion.',
  },
  {
    id: 'airway',
    phase: '2. Airway & O2',
    action: 'Berikan O2 100%, amankan jalan napas & cegah asidosis',
    detail: 'Ventilasi adekuat mencegah hiperkapnia dan asidosis yang memperburuk toksisitas LA.',
  },
  {
    id: 'seizure',
    phase: '3. Kontrol Kejang',
    action: 'Berikan Benzodiazepine IV sebagai lini pertama',
    detail: 'Hindari propofol bila ada ketidakstabilan kardiovaskular; propofol BUKAN pengganti lipid emulsion.',
  },
  {
    id: 'lipid-bolus',
    phase: '4. Lipid Rescue (LRT)',
    action: 'Bolus 20% Lipid Emulsion 1.5 mL/kg IV segera',
    detail: 'Lanjutkan infus pemeliharaan & ulangi bolus sesuai protokol ASRA LAST Checklist pada kit.',
  },
  {
    id: 'acls',
    phase: '5. Resusitasi / ACLS',
    action: 'Lakukan CPR berkualitas tinggi bila terjadi henti jantung',
    detail: 'Ingat: henti jantung akibat bupivacaine sering refrakter terhadap vasopressor standar; lanjutkan LRT & pertimbangkan CPB bila tersedia.',
  },
];

export const LAST_CITATION =
  "Morgan & Mikhail's Clinical Anesthesiology, 6th Ed, Ch. 16, pp. 269–270; Hadzic's Textbook of Regional Anesthesia, 2nd Ed, Ch. 65, pp. 1111–1112";
