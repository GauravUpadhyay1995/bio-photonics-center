import type { ResearchProject } from "@/types";

export const RESEARCH_PROJECTS: ResearchProject[] = [
  {
    slug: "ss-oct-retinal-screening",
    code: "CBOS-PRJ-2025-01 (Demo)",
    title: "Portable Swept-Source OCT for Diabetic Retinopathy Screening",
    status: "Ongoing",
    researchAreaSlug: "optical-coherence-tomography",
    abstract:
      "Designing a compact, cost-optimized 1060 nm swept-source OCT engine with automated AI-based retinal layer segmentation for primary eye-care clinics.",
    detailedDescription:
      "This flagship translational program integrates a MEMS-VCSEL light source with a handheld ophthalmic probe and real-time speckle-reduction inference to enable rapid, non-mydriatic retinal screening in rural and secondary healthcare centres.",
    principalInvestigator: "Prof. (Dr.) Aarav Deshmukh",
    coInvestigators: ["Dr. Priya Nair", "Dr. Siddharth Menon"],
    fundingPartner: "National Optical Sciences Mission (Illustrative)",
    duration: "2024 – 2027",
    objectives: [
      "Achieve 100 kHz A-scan rate in a portable < 4 kg optical chassis.",
      "Validate automated foveal thickness and microaneurysm detection models.",
      "Conduct multi-centre usability trials with partner eye hospitals.",
    ],
    outcomes: [
      "Benchtop prototype validated at 4.5 µm axial resolution.",
      "Two illustrative patent filings on motion-stabilized handheld optics.",
    ],
    image: "/images/science/oct-imaging.svg",
    imageAlt: "Illustrative diagram of portable swept-source OCT optical engine",
  },
  {
    slug: "plasmonic-sepsis-sensor",
    code: "CBOS-PRJ-2025-02 (Demo)",
    title: "Multiplexed Plasmonic Biosensor for Rapid Sepsis Biomarkers",
    status: "Ongoing",
    researchAreaSlug: "optical-biosensors",
    abstract:
      "A microfluidic silicon-nitride and gold-nanodisk array capable of quantifying procalcitonin and IL-6 within 12 minutes from whole blood.",
    detailedDescription:
      "Early sepsis triage requires rapid quantification of multiple inflammatory biomarkers. Our team combines capillary-driven microfluidics with localized surface plasmon resonance (LSPR) readout using a compact LED-spectrometer module.",
    principalInvestigator: "Dr. Rohan Kulkarni",
    coInvestigators: ["Dr. Neha Verma"],
    fundingPartner: "Biomedical Translational Fund (Illustrative)",
    duration: "2024 – 2026",
    objectives: [
      "Demonstrate < 1 pg/mL sensitivity for IL-6 in spiked serum.",
      "Eliminate external syringe pumps using passive capillary microchannels.",
    ],
    outcomes: [
      "Cartridge repeatability demonstrated across 40 illustrative test runs.",
    ],
    image: "/images/science/biosensor-chip.svg",
    imageAlt: "Illustrative microfluidic plasmonic biosensor cartridge",
  },
  {
    slug: "sers-oral-oncology",
    code: "CBOS-PRJ-2024-04 (Demo)",
    title: "Fiber-Optic Raman Probe for Oral Precancerous Margin Detection",
    status: "Ongoing",
    researchAreaSlug: "raman-spectroscopy",
    abstract:
      "In-vivo 785 nm Raman spectroscopy probe coupled with chemometric classifiers to distinguish dysplastic mucosa from healthy tissue.",
    detailedDescription:
      "To reduce unnecessary surgical biopsies, this project engineers a sterilizable, small-diameter fiber-optic Raman probe with sapphire ball-lens collection and real-time spectral classification.",
    principalInvestigator: "Dr. Priya Nair",
    coInvestigators: ["Dr. Vikram Chatterjee", "Arjun Rao"],
    fundingPartner: "Clinical Photonics Consortium (Illustrative)",
    duration: "2023 – 2026",
    objectives: [
      "Suppress fiber silica background using distal bandpass/notch micro-filters.",
      "Build a curated spectral library across 150 illustrative tissue phantoms.",
    ],
    outcomes: [
      "92% classification accuracy on illustrative tissue-mimicking phantoms.",
    ],
    image: "/images/science/raman-spectrum.svg",
    imageAlt: "Illustrative fiber-optic Raman spectroscopy probe schematic",
  },
  {
    slug: "adaptive-flim-neuro",
    code: "CBOS-PRJ-2023-08 (Demo)",
    title: "Adaptive Two-Photon FLIM for Deep-Tissue Neurovascular Imaging",
    status: "Completed",
    researchAreaSlug: "fluorescence-microscopy",
    abstract:
      "Wavefront-shaping two-photon fluorescence lifetime microscopy for aberration-corrected imaging through intact cranial windows.",
    detailedDescription:
      "Optical scattering and tissue aberrations degrade resolution at depths beyond 300 µm. We integrated a deformable mirror with time-correlated single-photon counting (TCSPC) to map microglial metabolism at 650 µm depth.",
    principalInvestigator: "Dr. Ananya Sen",
    coInvestigators: ["Dr. Kabir Malhotra"],
    fundingPartner: "Interdisciplinary Science Council (Illustrative)",
    duration: "2021 – 2024",
    objectives: [
      "Double two-photon fluorescence signal at 600 µm depth using sensorless AO.",
      "Quantify free-to-bound NADH lifetime ratios in real time.",
    ],
    outcomes: [
      "Published 4 peer-reviewed articles and open-sourced AO control routines.",
    ],
    image: "/images/science/fluorescence-microscopy.svg",
    imageAlt: "Illustrative two-photon FLIM microscope setup",
  },
  {
    slug: "nir-pdt-dosimetry",
    code: "CBOS-PRJ-2025-05 (Demo)",
    title: "Real-Time Optical Dosimetry for NIR Photodynamic Therapy",
    status: "Ongoing",
    researchAreaSlug: "photodynamic-therapy",
    abstract:
      "Simultaneous 808 nm therapeutic laser delivery and singlet-oxygen luminescence monitoring for precision photodynamic dosimetry.",
    detailedDescription:
      "Treatment outcomes in photodynamic therapy depend heavily on local tissue oxygenation and light fluence. This project pairs an 808 nm diode laser with an InGaAs single-photon detector at 1270 nm to dynamically modulate irradiance.",
    principalInvestigator: "Dr. Vikram Chatterjee",
    coInvestigators: ["Dr. Ananya Sen"],
    fundingPartner: "Oncology Innovation Grant (Illustrative)",
    duration: "2024 – 2027",
    objectives: [
      "Detect 1270 nm singlet-oxygen phosphorescence in tissue phantoms.",
      "Implement closed-loop laser power modulation.",
    ],
    outcomes: [
      "Closed-loop phantom controller achieved ±4% fluence stability.",
    ],
    image: "/images/science/pdt-therapy.svg",
    imageAlt: "Illustrative NIR photodynamic therapy optical dosimetry schematic",
  },
  {
    slug: "photoacoustic-vascular-atlas",
    code: "CBOS-PRJ-2026-01 (Demo)",
    title: "Multi-Wavelength Photoacoustic Tomography for Peripheral Vasculature",
    status: "Upcoming",
    researchAreaSlug: "laser-diagnostics",
    abstract:
      "Developing a 512-element ring-array photoacoustic scanner for non-invasive mapping of diabetic foot microcirculation.",
    detailedDescription:
      "Scheduled to commence Q3 2026, this collaborative project will combine OPO-tunable nanosecond pulses (680–950 nm) with curved ultrasound detection to quantify peripheral tissue oxygenation.",
    principalInvestigator: "Dr. Kabir Malhotra",
    coInvestigators: ["Prof. (Dr.) Aarav Deshmukh"],
    fundingPartner: "Medical Devices Innovation Program (Illustrative)",
    duration: "2026 – 2029",
    objectives: [
      "Design ergonomic water-coupled imaging bowl for lower-extremity scanning.",
      "Calibrate multi-wavelength spectral unmixing for oxy/deoxy-hemoglobin.",
    ],
    outcomes: ["Optical & acoustic simulation phase completed."],
    image: "/images/science/laser-interferometer.svg",
    imageAlt: "Illustrative photoacoustic tomography ring array",
  },
];
