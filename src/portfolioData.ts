/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { KPIItem, SkillItem, ExperienceItem, SoftwareSkill, CertificateItem, InternshipItem } from './types';

export const KPIs: KPIItem[] = [
  {
    id: 'kpi-1',
    value: '300,000',
    label: 'm³/day Capacity',
    sub: 'EL TAREF plant potable water',
    accent: false,
  },
  {
    id: 'kpi-2',
    value: '500,000',
    label: 'm³/day Max',
    sub: 'MAGTAA - Africa\'s largest plant',
    accent: true,
  },
  {
    id: 'kpi-3',
    value: '99%',
    label: 'EPC Progress',
    sub: 'EL TAREF EPC phase completed',
    accent: true,
  },
  {
    id: 'kpi-4',
    value: '420,000',
    label: 'm³/day Restored',
    sub: 'from 220,000 m³/day at MAGTAA',
    accent: false,
  },
];

export const BiographyTags = [
  'Arabic — Native',
  'French — Bilingual (C2)',
  'English — Bilingual (C2)',
  'Trilingual',
  'Creative & Proactive',
  'Hard Worker',
  'Fast Learner',
  'Analytical & Organized',
  'Adaptability & Teamwork',
];

export const SkillsList: SkillItem[] = [
  {
    number: '01',
    name: 'Adaptation & Integration',
    description: 'Critical thinking, highly organized, deep sense of responsibility, active teamwork with key multidisciplinary teams.',
  },
  {
    number: '02',
    name: 'Stakeholder Coordination',
    description: 'Engineering documentation review, releasing specifications, managing interfaces between operations, QA, logistics, and vendors.',
  },
  {
    number: '03',
    name: 'Pumps & Rotating Equipment',
    description: 'Leveling, anchoring, dial-gauge and laser alignment, commissioning of vertical turbine and high-pressure split-case centrifugal pumps.',
  },
  {
    number: '04',
    name: 'Static Equipment Assembly',
    description: 'Pretreatment lamella decanters, pressure vessels, media and cartridge filters, storage tanks as well as firefighting piping grids installation.',
  },
  {
    number: '05',
    name: 'Mechanical QA/QC Management',
    description: 'Issuing and controlling requests for inspection (RFI), non-conformity reports (NCR), inspection test plans (ITP), PQR, method statements, and SAT/FAT reports.',
  },
  {
    number: '06',
    name: 'Technical Schematics & Drawings',
    description: 'Fluent in reading, interpreting, and redrafting P&ID, PFD, general arrangements, sectional drawings, and structural as-builts.',
  },
  {
    number: '07',
    name: 'Pre-Commissioning & Hookup',
    description: 'Punch-list compilation and closure, functional testing of pneumatic grids, mechanical run tests (MRT), walkshalls, and handover support.',
  },
  {
    number: '08',
    name: 'Planned Maintenance Methods',
    description: 'Preventive & curative schedules, diagnostic charts, inventory management of critical spares, technical bid evaluations.',
  },
];

export const SoftwareSkillsList: SoftwareSkill[] = [
  { name: 'AutoCAD & Isometrics', level: 'Expert', levelValue: 95 },
  { name: 'SolidWorks (3D Modeling)', level: 'Advanced', levelValue: 84 },
  { name: 'ANSYS Fluent (CFD Analysis)', level: 'Advanced', levelValue: 82 },
  { name: 'Navisworks (3D Review)', level: 'Advanced', levelValue: 80 },
  { name: 'P&ID Piping Interpretations', level: 'Expert', levelValue: 95 },
  { name: 'Microsoft Office & Project', level: 'Expert', levelValue: 94 },
  { name: 'ChemCAD Simulation', level: 'Academic', levelValue: 58 },
  { name: 'Adobe Suite & Publishing', level: 'Intermediate', levelValue: 65 },
];

export const Experiences: ExperienceItem[] = [
  {
    company: 'WETICO / ECTAS',
    period: 'August 2023 — Present',
    location: 'El Taref, Algeria',
    role: 'Mechanical & Piping Engineer / Supervisor',
    projects: [
      {
        title: 'EL TAREF Seawater Desalination Plant (EPC) — 300,000 m³/day',
        details: 'Assumed full mechanical supervision and execution responsibilities from final construction stages to successful potable water production (reaching 100% of design capacity). Leading pre-commissioning walk-downs, SAT evaluations, punch-list resolutions, and preparing Handover Documents (ECC, CCC, TOP) for final clients.',
      },
    ],
    tasksGroup: [
      {
        title: 'Technical & Interface Coordination',
        items: [
          'Review and adapt supplier data sheets (pumps, compressors, valves) to check compatibility with process demands.',
          'Analyze and modify P&ID, PFD, layout arrangements, isometric drawings, and civil interface guide drawings.',
          'Execute redline changes to produce accurate "as-built" layouts reflecting exact site configurations.',
          'Control shipping lists and Bill of Quantities (BOQ) to prevent site shortages or schedule disruptions.',
        ],
      },
      {
        title: 'Erection & Installation Supervision',
        items: [
          'Direct alignment, dial-gauge leveling, and stress-free pipe connection for Torishima vertical/horizontal split pumps and Andritz/KSB high-flow pumps.',
          'Supervise deployment of the compressed air system, including Denair screw compressors, refrigerated dryers, oil filters, and utility headers.',
          'Monitor assembly of heavy reverse osmosis (RO) modules: membrane vessel loading, pressure exchangers (ERI PX Q300), CIP piping, and CO₂ dosing pumps.',
          'Oversee gravity anthracite multimedia filter beds, nozzle plate bubble tests, holiday spark tests for EPDM liner, and loading of media layers.',
          'Coordinate travelling band screens and coarse bar screen erection inside raw seawater intake structures.',
          'Enforce steel picking & passivation standards on all high-pressure superduplex and duplex welding joins.',
        ],
      },
      {
        title: 'Commissioning & Functional Testing',
        items: [
          'Formulate and complete system-by-system walkshalls, recording and categorizing punch lists to optimize mechanical completions.',
          'Lead Mechanical Run Tests (MRT) for high-speed rotating shafts and evaluate dry runs of slide gates and motorized penstocks.',
          'Validate hydrostatic and air-leak testing of pipelines; inspect non-destructive examination (NDE) hardness files.',
          'Manage QA/QC documentation, ensuring all Inspection Test Plans (ITP) are signed, and calibration files are archived for handover folders.',
        ],
      },
    ],
    equipments: [
      'Split-case pumps',
      'Rotary screw compressors',
      'ERI pressure exchangers',
      'Submersible pumps',
      'Travelling screens',
      'Lamella clarifiers',
      'Chemical dosing systems',
      'Air vessels & anti-hammer systems',
    ],
    brands: [
      'Torishima',
      'Andritz',
      'KSB',
      'Toray',
      'ERI (PX Q300)',
      'Denair',
      'Seko',
      'Beaudry Eng.',
    ],
    areas: [
      'Reverse Osmosis Core',
      'Marine Intake Systems',
      'Decanting & Sludge',
      'Remineralization & Dosing',
      'Plant Utilities Network',
    ],
  },
  {
    company: 'TAHLYAT MYAH MAGTAA SPA / HYFLUX',
    period: 'December 2022 — August 2023',
    location: 'Oran, Algeria',
    role: 'Mechanical & Methods Incharge Engineer',
    projects: [
      {
        title: 'MAGTAA Seawater Desalination Plant (O&M) — 500,000 m³/day',
        details: 'Assumed leadership of full maintenance engineering during a major plant rehabilitation program. Led 2 supervisors, 16 rotating equipment techs, and a dedicated piping team to restore 80% of standby pump bundles and utility grids, successfully increasing daily output from 220,000 m³/day to 420,000 m³/day.',
      },
    ],
    tasksGroup: [
      {
        title: 'Plant Rehabilitation & Heavy Mechanics',
        items: [
          'Directed complete diagnostic teardowns and major overhauls of high-pressure multi-stage pumps, vertical turbine intake systems, and heavy flow split-case pumps.',
          'Enforced critical alignment re-adjustments using laser systems, solving vibration and premature bearing fatigue.',
          'Supervised overhaul of 6 primary screw compressors, including on-site replacement of worn rotor screws and air-end elements.',
          'Coordinated emergency repairs and welding works on damaged superduplex and glass-fiber reinforced pipe (GRP) headers.',
        ],
      },
      {
        title: 'Maintenance Methods & Spares Sourcing',
        items: [
          'Engineered a comprehensive Preventive Maintenance (PM) schedules template with detailed itemized checklists per equipment category.',
          'Drafted clear technical specifications and calls for tender for overhaul services, sealing rings, gasket assemblies, and mechanical parts.',
          'Participated directly in tender evaluation committees to guarantee parts were procured with appropriate API or ISO metallurgy certificates.',
          'Planned short-interval plant shutdowns, coordinating crane rentals, specialized vendors, and parts availability for zero-overhead completions.',
        ],
      },
    ],
    equipments: [
      'Multi-stage high pressure feeding pumps',
      'Rotary tooth compressors',
      'Superduplex manifold piping',
      'Chemical dosing systems',
    ],
    brands: [
      'Sulzer',
      'Grundfos',
      'Torishima',
      'Ingersoll Rand',
      'ARO dosing',
    ],
  },
  {
    company: 'TOSYALI ALGÉRIE',
    period: 'February 2021 — December 2022',
    location: 'Oran, Algeria',
    role: 'Mechanical Technician / Shift Incharge Interim',
    projects: [
      {
        title: 'Heavy Industry Pellet Plant (Iron Ore Processing)',
        details: 'Ensured maximum machinery availability and continuous operation of heavy material-handling and dust extraction facilities. Executed scheduled preventive inspections and immediate reactive maintenance during critical system blockages.',
      },
    ],
    tasksGroup: [
      {
        title: 'Heavy Industrial Maintenance & Operations',
        items: [
          'Maintained high-capacity ore conveyor structures, replacing primary belts, heavy tensioning pulleys (up to Ø1000mm), and cleaning scrapers.',
          'Preformed exact dial-gauge shaft alignment for high-torque engine/reducer couples.',
          'Overhauled industrial vibrating screens, evaluating eccentric weights and replacing damaged spring mounts or screen plates.',
          'Serviced Electrostatic Precipitator (ESP) units, replacing hammer rapping systems and cleaning collection electrodes to sustain dust-control standards.',
          'Supervised hydraulic control circuits, cylinders, and grease distribution manifolds serving iron ore dryers and the burner furnace.',
          'Acted as Shift Incharge Interim, managing shift technicians, prioritizing task queues, and logging handovers.',
        ],
      },
    ],
  },
];

export const Certificates: CertificateItem[] = [
  {
    date: 'March 2020',
    title: 'EF SET Online English Test — Level C2 (Proficient)',
    issuer: 'EF Standard English Test',
  },
  {
    date: 'April 2018',
    title: 'TCF SO (French Proficiency Test) — Level C2 (Proficient)',
    issuer: 'Institut Français (Oran, Algeria)',
  },
  {
    date: 'January 2023',
    title: 'Industrial First Aid Training',
    issuer: 'Chamber of Commerce and Industry (Oran, Algeria)',
  },
  {
    date: 'June 2015',
    title: 'Category B Driving License',
    issuer: 'Algerian Licensing Authority',
  },
  {
    date: 'February 2020',
    title: 'Exempt from National Service',
    issuer: 'People\'s National Army (Algeria)',
  },
];

export const Internships: InternshipItem[] = [
  {
    period: 'May 2020 — August 2020',
    company: 'Arab Petroleum & Gas Academy',
    location: 'Marietta College USA / Future Univ. Egypt (Online)',
    description: '3-month international program covering downstream petrochemicals: refining processes, hydrocarbon transport, reservoirs, well-control, drilling methods, gas processing, and industrial ethics.',
  },
  {
    period: 'March 2019 — April 2019',
    company: 'SONATRACH — LRP Activity',
    location: 'GP1Z Liquefaction Plant (Bethioua, Oran)',
    description: 'Master\'s thesis internship. Conducted deep studies on the thermal and hydraulic efficacy of separator reboilers, analyzing process flows, gas condensation, and mechanical stresses.',
  },
  {
    period: 'December 2016',
    company: 'SONATRACH — Downstream',
    location: 'RA1Z Arzew Oil Refinery (Oran, Algeria)',
    description: 'Acdemic internship. Reviewed core distillation processes (atmospheric & vacuum), examining heat exchangers, hydro-treaters, storage bunds, and safety systems.',
  },
];
