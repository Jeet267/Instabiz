export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductModel {
  name: string;
  specs: ProductSpec[];
}

export interface Product {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  models?: ProductModel[];
  features?: string[];
  specs?: ProductSpec[];
}

export const products: Product[] = [
  {
    id: "busbar-machines",
    title: "Hydraulic Bus Bar Processing Machines",
    subtitle: "Punching, Bending & Cutting Solutions",
    description: "Designed to provide an effective, integrated solution for processing copper and aluminum bus bars. Highly efficient systems designed to minimize setup time and maximize production throughput.",
    image: "/images/product_busbar.jpg",
    features: [
      "Three-in-one stations (shearing, punching, and bending) in a single compact footprint",
      "Squaring arm for high-precision shearing and bending alignment",
      "Fine stroke manual adjustments for exact bend control on manual models",
      "Bending angle numerically controlled (NC) by digital input units for high repeat accuracy",
      "Manual gauge stoppers for rapid positioning at the punching station"
    ],
    models: [
      {
        name: "HMB-303M (Manual)",
        specs: [
          { label: "Punching Capacity", value: "Max 16T x Width 200mm" },
          { label: "Bending Capacity", value: "Max 16T x Width 200mm" },
          { label: "Cutting Capacity", value: "Max 12T x Width 200mm" },
          { label: "Material Compat.", value: "Copper / Aluminum" },
          { label: "Cylinder Stroke", value: "Punch: 60mm | Bend: 60mm | Shear: 80mm" },
          { label: "Motor Power", value: "5 HP" }
        ]
      },
      {
        name: "HMB-303NC (NC Controlled)",
        specs: [
          { label: "Punching Capacity", value: "Max 16T x Width 200mm" },
          { label: "Bending Capacity", value: "Max 16T x Width 200mm" },
          { label: "Cutting Capacity", value: "Max 12T x Width 200mm" },
          { label: "Bending Control", value: "Digital Input unit (NC)" },
          { label: "Cylinder Stroke", value: "Punch: 60mm | Bend: 60mm | Shear: 80mm" },
          { label: "Motor Power", value: "5 HP" }
        ]
      }
    ]
  },
  {
    id: "clinching-machines",
    title: "Hydraulic Clinching Machines",
    subtitle: "Fastener Insertion Technology",
    description: "High-rigidity C-frame structure machines providing energy-efficient fastener insertion and clinching. Rigorous structural testing ensures zero deflection under full loads.",
    image: "/images/product_clinching.jpg",
    features: [
      "Rigid C-frame structure built with ultrasonically & tensile tested IS:2062 Grade Steel",
      "Repeatable force delivery with +/- 2% consistency for reliable quality assurance",
      "Positive stop function comes standard to ensure precise insertion depth",
      "Advanced safety protection system to safeguard the operator",
      "Equipped with anti-rotation die assembly"
    ],
    models: [
      {
        name: "HM-640 (Max 6mm Nut)",
        specs: [
          { label: "Output Pressure", value: "0.5 - 4 Tons" },
          { label: "Throat Depth", value: "450 mm" },
          { label: "Clinching Capacity", value: "6mm Nut (Fasteners below M8 Steel)" },
          { label: "Motor Power", value: "3 HP" },
          { label: "Holding Time", value: "1 - 5 Seconds" },
          { label: "Open Height", value: "250 mm" },
          { label: "Dimensions (LWH)", value: "950 x 950 x 2000 mm" }
        ]
      }
    ]
  },
  {
    id: "section-bending",
    title: "Hydraulic Section Bending Machines",
    subtitle: "Heavy-Duty Pipe & Profile Rolling",
    description: "Robust profile bending machines designed for flexible horizontal and vertical operations. Suitable for shaping square, rectangular, and round tubes alongside standard flat/angle profiles.",
    image: "/images/product_bending.jpg",
    features: [
      "Dual configuration support: operates in both Horizontal and Vertical axes",
      "Standard hardened roll set designed for standard profiles",
      "Precise manual adjustment of upper roll with displacement scale indicator",
      "Ergonomic foot switch control with dual forward/reverse starters",
      "All shafts made of hardened & ground steel, running in heavy roller bearings"
    ],
    models: [
      {
        name: "HM-SB50",
        specs: [
          { label: "Square Pipe", value: "50 x 50 x 3 mm" },
          { label: "Round Pipe", value: "Ø 50 x 3 mm" },
          { label: "Flat Bar", value: "50 x 10 mm" },
          { label: "Angle Iron", value: "50 x 5 mm" },
          { label: "Motor Power", value: "3 HP" }
        ]
      },
      {
        name: "HM-SB75",
        specs: [
          { label: "Square Pipe", value: "75 x 75 x 5 mm" },
          { label: "Round Pipe", value: "Ø 75 x 5 mm" },
          { label: "Flat Bar", value: "60 x 10 mm" },
          { label: "Angle Iron", value: "50 x 6 mm" },
          { label: "Motor Power", value: "5 HP & 1 HP" }
        ]
      }
    ]
  },
  {
    id: "c-h-frame-presses",
    title: "Hydraulic C-Frame & H-Frame Machines",
    subtitle: "Heavy-Duty Press & Molding Systems",
    description: "Custom-built heavy-duty hydraulic press structures tailored for sheet metal deep drawing, punching, alignment, molding, and industrial forming operations.",
    image: "/images/product_presses.jpg",
    features: [
      "Heavy-duty plate-welded structure designed for minimum deflection and high stiffness",
      "Hydraulic valves and logic controls engineered for energy conservation and rapid response",
      "Customizable daylight, stroke length, and table size according to client requirements",
      "Integrated emergency stop, light curtains, and safety interlocks for operator safety"
    ],
    specs: [
      { label: "Frame Variety", value: "C-Frame (Open-back) & H-Frame (Four-column)" },
      { label: "Applications", value: "Forming, Punching, Straightening, Blanking & Drawing" },
      { label: "Hydraulic Systems", value: "Energy-efficient compact powerpack assemblies" },
      { label: "Tooling Compatibility", value: "Standard press brake tools, custom die configurations" }
    ]
  },
  {
    id: "sheet-rolling",
    title: "Hydro-Mechanical Sheet Rolling Machines",
    subtitle: "Three-Roll Asymmetric Bending",
    description: "Compact and powerful slip rolling machines designed for smooth pre-bending and rolling of thin metal sheets with minimal operator effort.",
    image: "/images/product_rolling.jpg",
    features: [
      "Asymmetric 3-roll structural configuration with high-strength carbon steel rolls",
      "Fixed top roller with manual quick release toggle to easily discharge finished cylinders",
      "Independently adjustable lower and rear rollers to set rolling radii",
      "Integrated motor-driven system for smooth, continuous rolling operations",
      "Worm-gear drive mechanics with clear dials for thickness tuning"
    ],
    models: [
      {
        name: "HM-SR212",
        specs: [
          { label: "Max Rolling Width", value: "1200 mm" },
          { label: "Max Rolling Thick", value: "2.0 mm" },
          { label: "Roll Diameter", value: "90 mm" },
          { label: "Min Roll Diameter", value: "110 mm" },
          { label: "Motor Power", value: "2 HP" }
        ]
      },
      {
        name: "HM-SR312",
        specs: [
          { label: "Max Rolling Width", value: "1200 mm" },
          { label: "Max Rolling Thick", value: "3.0 mm" },
          { label: "Roll Diameter", value: "100 mm" },
          { label: "Min Roll Diameter", value: "120 mm" },
          { label: "Motor Power", value: "3 HP" }
        ]
      },
      {
        name: "HM-SR315",
        specs: [
          { label: "Max Rolling Width", value: "1500 mm" },
          { label: "Max Rolling Thick", value: "3.0 mm" },
          { label: "Roll Diameter", value: "115 mm" },
          { label: "Min Roll Diameter", value: "145 mm" },
          { label: "Motor Power", value: "3 HP" }
        ]
      }
    ]
  },
  {
    id: "press-brake-tools",
    title: "CNC Press Brake Tools",
    subtitle: "Precision Tooling & Accessories",
    description: "State-of-the-art hardened bending dies, standard punches, and multi-V die blocks engineered to fit all standard and CNC press brakes for precise metal sheet profiles.",
    image: "/images/product_tooling.jpg",
    features: [
      "Precision-ground standard segment layouts to customize bending lengths",
      "Premium alloy tool steel heat-treated for outstanding wear resistance",
      "Wide selection of punch radii, goose-neck shapes, and acute angle profiles",
      "Multi-V bottom die designs to handle varying metal thickness sheets",
      "Engineered for compatibility with Euro-style, Amada, and custom clamping mechanisms"
    ],
    specs: [
      { label: "Tool Type", value: "Punches, Dies, Adaptors, Custom Bending Forms" },
      { label: "Heat Treatment", value: "Induction hardened to 47-52 HRC on working surfaces" },
      { label: "Tolerance Accuracy", value: "Strict dimensional grinding tolerances of +/- 0.02mm" },
      { label: "Compatible Metals", value: "Stainless Steel, Mild Steel, Copper, Aluminum" }
    ]
  }
];
