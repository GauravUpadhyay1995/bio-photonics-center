import type { Laboratory } from "@/types";

export const LABORATORIES: Laboratory[] = [
  {
    id: "lab-oct-interferometry",
    name: "Optical Coherence & Interferometric Imaging Laboratory",
    shortName: "OCT & Interferometry Lab",
    description:
      "Dedicated to high-speed swept-source OCT, phase-sensitive optical elastography, and handheld clinical imaging prototypes.",
    capabilities: [
      "1060 nm & 1310 nm Swept-Source OCT Benchtops",
      "Polarization-Sensitive Optical Tractography",
      "Real-time GPU Interferogram Reconstruction",
    ],
    equipmentHighlights: [
      "200 kHz MEMS-VCSEL Swept Laser Source",
      "Balanced InGaAs Photoreceiver Array",
      "Galvo-Scanner Ophthalmic Test Rig",
    ],
    inCharge: "Prof. (Dr.) Aarav Deshmukh",
    bookingStatus: "Available for Academic & Industry Access",
    image: "/images/science/oct-imaging.svg",
    imageAlt: "Illustrative OCT & Interferometric Imaging Laboratory",
  },
  {
    id: "lab-nanophotonics-biosensors",
    name: "Nanophotonics & Optical Biosensor Fabrication Lab",
    shortName: "Biosensors & Nanophotonics Lab",
    description:
      "Class-1000 cleanroom-adjacent optical characterization facility for plasmonic metasurfaces, silicon nitride waveguides, and microfluidic assays.",
    capabilities: [
      "Angle-Resolved SPR & LSPR Spectroscopy",
      "Fiber-Optic Taper & Grating Fabrication",
      "PDMS Microfluidic Bonding & Surface Bio-Functionalization",
    ],
    equipmentHighlights: [
      "Broadband Supercontinuum Source (450–2400 nm)",
      "High-Resolution Optical Spectrum Analyzer",
      "Automated Microfluidic Flow-Control Station",
    ],
    inCharge: "Dr. Rohan Kulkarni",
    bookingStatus: "Available for Academic & Industry Access",
    image: "/images/science/biosensor-chip.svg",
    imageAlt: "Illustrative Nanophotonics & Optical Biosensor Lab",
  },
  {
    id: "lab-multiphoton-flim",
    name: "Multiphoton & Super-Resolution Microscopy Core",
    shortName: "Super-Resolution Microscopy Core",
    description:
      "Vibration-isolated optical darkroom housing two-photon FLIM, confocal Raman, and adaptive-optics live-cell imaging platforms.",
    capabilities: [
      "Two-Photon Fluorescence Lifetime Imaging (FLIM)",
      "785 nm & 532 nm Confocal Raman Mapping",
      "Live-Cell Incubated Stage Microscopy",
    ],
    equipmentHighlights: [
      "Tunable Ti:Sapphire Femtosecond Laser (680–1080 nm)",
      "TCSPC Single-Photon Counting Module",
      "64-Actuator Deformable Mirror AO System",
    ],
    inCharge: "Dr. Ananya Sen",
    bookingStatus: "By Prior Appointment",
    image: "/images/science/fluorescence-microscopy.svg",
    imageAlt: "Illustrative Multiphoton & Super-Resolution Microscopy Core",
  },
  {
    id: "lab-ultrafast-therapeutics",
    name: "Ultrafast Laser Diagnostics & Phototherapy Lab",
    shortName: "Laser Diagnostics & PDT Lab",
    description:
      "High-power pulsed laser facility supporting photoacoustic tomography, laser-induced breakdown spectroscopy, and NIR photodynamic dosimetry.",
    capabilities: [
      "Multi-Wavelength Photoacoustic Tomography",
      "1270 nm Singlet-Oxygen Luminescence Detection",
      "Tissue-Mimicking Optical Phantom Calibration",
    ],
    equipmentHighlights: [
      "Nd:YAG Pumped OPO Nanosecond Laser (680–950 nm)",
      "512-Element Ring Ultrasound Transducer Array",
      "Integrating Sphere Optical Property Analyzer",
    ],
    inCharge: "Dr. Kabir Malhotra",
    bookingStatus: "Available for Academic & Industry Access",
    image: "/images/science/laser-interferometer.svg",
    imageAlt: "Illustrative Ultrafast Laser Diagnostics Lab",
  },
  {
    id: "lab-quantum-entangled-optics",
    name: "Quantum Biophotonics & Entangled Photon Suite",
    shortName: "Quantum Optics Suite",
    description:
      "Cryogenic superconducting nanowire detection and SPDC entangled-photon interferometry laboratory for ultra-low-dose biological imaging.",
    capabilities: [
      "810 nm Type-II SPDC Entangled Photon Generation",
      "Dispersion-Cancelled Quantum OCT",
      "Sub-Picowatt Retinal & Embryonic Photobiology",
    ],
    equipmentHighlights: [
      "Cryogenic 8-Channel SNSPD Array (96% QE)",
      "405 nm Narrow-Linewidth Pump Laser",
      "Picosecond Time-Correlated Single-Photon Counter",
    ],
    inCharge: "Prof. (Dr.) Aarav Deshmukh",
    bookingStatus: "By Prior Appointment",
    image: "/images/science/oct-imaging.svg",
    imageAlt: "Illustrative Quantum Biophotonics Suite",
  },
  {
    id: "lab-holographic-optogenetics",
    name: "Holographic Optogenetics & Brillouin Biomechanics Lab",
    shortName: "Optogenetics & Biomechanics Lab",
    description:
      "Dedicated to 3D holographic two-photon neural stimulation, dual-beam optical tweezers, and non-contact Brillouin elastography.",
    capabilities: [
      "3D Spatial Light Modulator (SLM) Photostimulation",
      "Dual-Trap Optical Force Spectroscopy (0.2 pN)",
      "High-Contrast VIPA Brillouin Viscoelastic Mapping",
    ],
    equipmentHighlights: [
      "1035 nm Yb-Fiber Amplified Femtosecond Laser",
      "1920x1152 Liquid-Crystal Spatial Light Modulator",
      "Quad-Photodiode Position Sensitive Detector",
    ],
    inCharge: "Dr. Ananya Sen",
    bookingStatus: "Available for Academic & Industry Access",
    image: "/images/science/fluorescence-microscopy.svg",
    imageAlt: "Illustrative Holographic Optogenetics & Biomechanics Lab",
  },
];
