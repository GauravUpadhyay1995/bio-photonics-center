import type { ResearchArea } from "@/types";

export const RESEARCH_AREAS: ResearchArea[] = [
  {
    slug: "optical-coherence-tomography",
    title: "Optical Coherence Tomography (OCT)",
    shortDescription:
      "High-speed swept-source and polarization-sensitive OCT systems for micron-scale retinal, vascular, and epithelial tissue cross-sectioning.",
    fullDescription:
      "Our OCT group develops phase-stable swept-source interferometers operating at 1060 nm and 1310 nm wavelengths. By combining dispersion compensation with real-time GPU reconstruction, we achieve sub-5-micron axial resolution for non-invasive ophthalmology and intraoperative margin assessment.",
    image: "/images/science/oct-imaging.svg",
    imageAlt: "Illustrative schematic of swept-source Optical Coherence Tomography interferometry",
    leadResearcherSlug: "aarav-deshmukh",
    keyFocus: ["Swept-Source OCT", "Angiography", "Polarization-Sensitive Imaging"],
    relatedProjectSlugs: ["ss-oct-retinal-screening", "intraoperative-oct-probe"],
    metricsLabel: "4.2 µm Axial Resolution",
  },
  {
    slug: "optical-biosensors",
    title: "Optical Biosensors & Plasmonics",
    shortDescription:
      "Label-free surface plasmon resonance (SPR) and photonic crystal fiber sensors for femtomolar biomarker detection.",
    fullDescription:
      "We engineer nanostructured gold-dielectric metasurfaces and tapered optical fibers functionalized with aptamers for rapid, label-free quantification of circulating tumor DNA, cytokines, and viral antigens in microliter clinical samples.",
    image: "/images/science/biosensor-chip.svg",
    imageAlt: "Illustrative diagram of a plasmonic optical biosensor microfluidic chip",
    leadResearcherSlug: "rohan-kulkarni",
    keyFocus: ["Nanoplasmonic SPR", "Microfluidic Integration", "Point-of-Care Diagnostics"],
    relatedProjectSlugs: ["plasmonic-sepsis-sensor"],
    metricsLabel: "fM Detection Limit",
  },
  {
    slug: "raman-spectroscopy",
    title: "Raman & Molecular Spectroscopy",
    shortDescription:
      "Surface-enhanced Raman scattering (SERS) and fiber-optic Raman probes for real-time biochemical tissue fingerprinting.",
    fullDescription:
      "Using 785 nm and 532 nm narrow-linewidth excitation coupled with confocalcollection optics, our spectroscopy division resolves subtle vibrational signatures of lipids, proteins, and nucleic acids without exogenous dyes.",
    image: "/images/science/raman-spectrum.svg",
    imageAlt: "Illustrative Raman vibrational spectroscopy peaks and laser excitation path",
    leadResearcherSlug: "priya-nair",
    keyFocus: ["SERS Substrates", "Confocal Raman", "Chemometric Classification"],
    relatedProjectSlugs: ["sers-oral-oncology"],
    metricsLabel: "785 nm Confocal",
  },
  {
    slug: "fluorescence-microscopy",
    title: "Super-Resolution Fluorescence Microscopy",
    shortDescription:
      "Two-photon, FLIM, and STED microscopy platforms for live-cell metabolic and neurovascular imaging beyond the diffraction limit.",
    fullDescription:
      "Our microscopy team builds custom adaptive-optics two-photon and fluorescence lifetime imaging (FLIM) microscopes capable of mapping NADH/FAD cellular metabolism deep within scattering biological tissues.",
    image: "/images/science/fluorescence-microscopy.svg",
    imageAlt: "Illustrative fluorescence microscopy optical train and cellular emission",
    leadResearcherSlug: "ananya-sen",
    keyFocus: ["Two-Photon FLIM", "Adaptive Optics", "Live-Cell Metabolism"],
    relatedProjectSlugs: ["adaptive-flim-neuro"],
    metricsLabel: "Sub-80 nm Resolution",
  },
  {
    slug: "photodynamic-therapy",
    title: "Photodynamic & Laser Therapeutics",
    shortDescription:
      "Targeted light-activated photosensitizers and dosimetry-guided laser delivery for localized oncology and antimicrobial therapy.",
    fullDescription:
      "We investigate near-infrared activatable photosensitizers paired with real-time optical dosimetry to maximize singlet-oxygen generation in hypoxic tumor microenvironments while sparing surrounding healthy tissue.",
    image: "/images/science/pdt-therapy.svg",
    imageAlt: "Illustrative photodynamic therapy wavelength activation diagram",
    leadResearcherSlug: "vikram-chatterjee",
    keyFocus: ["NIR Photosensitizers", "Optical Dosimetry", "Targeted Oncology"],
    relatedProjectSlugs: ["nir-pdt-dosimetry"],
    metricsLabel: "660–808 nm Window",
  },
  {
    slug: "nanophotonics",
    title: "Biomedical Nanophotonics",
    shortDescription:
      "Silicon nitride waveguides, dielectric metasurfaces, and upconversion nanoparticles for integrated photonic lab-on-chip devices.",
    fullDescription:
      "Our nanophotonics group designs CMOS-compatible silicon nitride photonic integrated circuits (PICs) and lanthanide-doped upconversion nanocrystals for deep-tissue optical barcoding and multiplexed assays.",
    image: "/images/science/nanophotonics-waveguide.svg",
    imageAlt: "Illustrative silicon nitride nanophotonic waveguide resonator",
    leadResearcherSlug: "rohan-kulkarni",
    keyFocus: ["Photonic Integrated Circuits", "Metasurfaces", "Upconversion Nanoparticles"],
    relatedProjectSlugs: ["plasmonic-sepsis-sensor"],
    metricsLabel: "SiN Waveguide Platform",
  },
  {
    slug: "laser-diagnostics",
    title: "Ultrafast Laser-Based Diagnostics",
    shortDescription:
      "Femtosecond laser-induced breakdown spectroscopy and photoacoustic tomography for deep-tissue vascular mapping.",
    fullDescription:
      "Combining nanosecond/femtosecond pulsed laser excitation with broadband ultrasonic transducer arrays, we reconstruct high-contrast photoacoustic images of hemoglobin oxygenation up to 3 cm beneath the skin.",
    image: "/images/science/laser-interferometer.svg",
    imageAlt: "Illustrative ultrafast laser optical bench and beam path",
    leadResearcherSlug: "kabir-malhotra",
    keyFocus: ["Photoacoustic Tomography", "Femtosecond Optics", "Hemoglobin Oximetry"],
    relatedProjectSlugs: ["adaptive-flim-neuro"],
    metricsLabel: "120 fs Pulse Width",
  },
  {
    slug: "ai-assisted-imaging",
    title: "AI-Assisted Biomedical Imaging",
    shortDescription:
      "Physics-informed neural networks for speckle denoising, automated pathology segmentation, and spectral unmixing.",
    fullDescription:
      "We develop explainable machine learning pipelines trained on physics-simulated and curated optical datasets to accelerate image reconstruction, suppress laser speckle, and support clinical triage.",
    image: "/images/science/ai-imaging.svg",
    imageAlt: "Illustrative physics-informed AI segmentation of optical tomography scans",
    leadResearcherSlug: "priya-nair",
    keyFocus: ["Speckle Denoising", "Spectral Unmixing", "Clinical Decision Support"],
    relatedProjectSlugs: ["ss-oct-retinal-screening", "sers-oral-oncology"],
    metricsLabel: "Real-Time Inference",
  },
];
