import type { Technology } from "@/types";

export const TECHNOLOGIES: Technology[] = [
  {
    slug: "retinaview-ss-oct",
    title: "RetinaView 1060 — Portable Swept-Source OCT Engine",
    trl: 6,
    commercializationStatus: "Available for Licensing",
    problemStatement:
      "Conventional clinical OCT systems are bulky, stationary, and cost-prohibitive for rural primary eye-care centres.",
    proposedSolution:
      "A compact < 4 kg swept-source OCT engine with automated AI retinal thickness mapping and USB-C workstation connectivity.",
    applications: ["Diabetic Retinopathy Screening", "Glaucoma Triage", "Mobile Eye Clinics"],
    image: "/images/science/oct-imaging.svg",
    imageAlt: "Illustrative portable OCT engine architecture",
  },
  {
    slug: "plasmonic-poc-reader",
    title: "LuminaSense — Label-Free Plasmonic Point-of-Care Reader",
    trl: 5,
    commercializationStatus: "Prototype Validation",
    problemStatement:
      "ELISA-based sepsis and inflammatory biomarker assays require 2–4 hours of centralized laboratory processing.",
    proposedSolution:
      "Disposable capillary microfluidic cartridges with gold-nanodisk LSPR chips delivering quantitative results in 12 minutes.",
    applications: ["ICU Sepsis Triage", "Cardiac Biomarkers", "Infectious Disease Screening"],
    image: "/images/science/biosensor-chip.svg",
    imageAlt: "Illustrative plasmonic point-of-care chip",
  },
  {
    slug: "ramanspec-endoprobe",
    title: "SpectraTip — Distal-Filtered Fiber-Optic Raman Probe",
    trl: 5,
    commercializationStatus: "Industry Co-Development",
    problemStatement:
      "Standard silica optical fibers generate overwhelming background fluorescence and Raman noise during in-vivo tissue probing.",
    proposedSolution:
      "A 1.8 mm outer-diameter sterilizable probe with distal micro-optical filters for clean 785 nm biochemical fingerprinting.",
    applications: ["Oral Margin Assessment", "Endoscopic Biopsy Guidance", "Pharmaceutical QC"],
    image: "/images/science/raman-spectrum.svg",
    imageAlt: "Illustrative fiber-optic Raman probe spectrum",
  },
  {
    slug: "flim-ao-retrofit",
    title: "ClearDepth — Adaptive Optics Module for Multiphoton Microscopes",
    trl: 7,
    commercializationStatus: "Available for Licensing",
    problemStatement:
      "Tissue refractive index heterogeneity limits two-photon imaging depth and fluorescence lifetime accuracy.",
    proposedSolution:
      "Turnkey deformable-mirror relay module that doubles photon collection efficiency at 600 µm depth.",
    applications: ["Neurovascular Research", "3D Organoid Imaging", "Preclinical Pharmacology"],
    image: "/images/science/fluorescence-microscopy.svg",
    imageAlt: "Illustrative adaptive optics microscopy module",
  },
  {
    slug: "oxyguard-pdt-dosimeter",
    title: "OxyGuard — Real-Time Singlet-Oxygen PDT Dosimeter",
    trl: 4,
    commercializationStatus: "Prototype Validation",
    problemStatement:
      "Fixed-fluence photodynamic therapy leads to under-treatment in hypoxic regions or collateral damage in well-oxygenated tissue.",
    proposedSolution:
      "1270 nm InGaAs photon-counting feedback loop that dynamically regulates 808 nm therapeutic laser power.",
    applications: ["Localized Oncology", "Antimicrobial PDT", "Dermatological Therapeutics"],
    image: "/images/science/pdt-therapy.svg",
    imageAlt: "Illustrative photodynamic therapy optical dosimeter",
  },
  {
    slug: "specklenet-ai-sdk",
    title: "SpeckleNet — Physics-Informed OCT Denoising & Segmentation SDK",
    trl: 6,
    commercializationStatus: "Available for Licensing",
    problemStatement:
      "Coherent laser speckle degrades diagnostic readability in high-speed OCT and photoacoustic scans.",
    proposedSolution:
      "Real-time GPU-accelerated neural inference library trained on complex-domain optical physics models.",
    applications: ["Ophthalmic Diagnostics", "Vascular Segmentation", "OEM Imaging Software"],
    image: "/images/science/ai-imaging.svg",
    imageAlt: "Illustrative AI optical image reconstruction pipeline",
  },
  {
    slug: "q-oct-lowdose",
    title: "QuantEye 810 — Sub-Picowatt Quantum Entangled OCT",
    trl: 4,
    commercializationStatus: "Prototype Validation",
    problemStatement:
      "High-intensity NIR probing in conventional OCT can induce photothermal stress during prolonged embryonic or photosensitive retinal imaging.",
    proposedSolution:
      "Entangled SPDC photon-pair interferometer with cryogenic SNSPD detection achieving 0.8 µm axial resolution at 0.4 pW illumination.",
    applications: ["Photoreceptor Diagnostics", "Developmental Biology", "Corneal Cross-Linking"],
    image: "/images/science/oct-imaging.svg",
    imageAlt: "Illustrative quantum entangled OCT system",
  },
  {
    slug: "angiopat-nir2",
    title: "AngioPAT 1064 — Handheld NIR-II Photoacoustic Vascular Imager",
    trl: 5,
    commercializationStatus: "Industry Co-Development",
    problemStatement:
      "Superficial optical imaging cannot resolve deep microvascular oxygenation beyond 1 mm without invasive contrast agents.",
    proposedSolution:
      "1064 nm pulsed laser delivery paired with a curved 256-element ultrasonic array for label-free 4 mm deep oximetry.",
    applications: ["Peripheral Artery Disease", "Flap Perfusion Monitoring", "Oncology Angiogenesis"],
    image: "/images/science/laser-interferometer.svg",
    imageAlt: "Illustrative NIR-II photoacoustic vascular imager",
  },
];
