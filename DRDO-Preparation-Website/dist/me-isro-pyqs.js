export const meIsroPyqs = [
  {
    "number": 1,
    "topic": "me-renewable",
    "answer": "B — about 767.2 W/m²",
    "steps": [
      "Useful heat equals absorbed sunlight minus the two heat losses. Use absolute temperatures in the radiation term. q_u^{\\prime\\prime}=\\alpha_sG-h(T_s-T_a)-\\varepsilon\\sigma(T_s^4-T_{sky}^4)",
      "Multiply the incident solar irradiation by the solar absorptivity. q_{solar}^{\\prime\\prime}=0.95(1150)=1092.5\\ \\mathrm{W/m^2}",
      "The surface is hotter than both the air and the sky, so both terms remove heat. Use \\(\\sigma=5.67\\times10^{-8}\\ \\mathrm{W/(m^2K^4)}\\). \\begin{aligned}q_{conv}^{\\prime\\prime}&=1(125-30)=95\\ \\mathrm{W/m^2}\\\\q_{rad}^{\\prime\\prime}&=0.2(5.67\\times10^{-8})(398^4-263^4)\\\\&\\approx230.3\\ \\mathrm{W/m^2}\\end{aligned}",
      "Subtract both losses from the absorbed solar energy. This agrees with option B. q_u^{\\prime\\prime}=1092.5-95-230.3\\approx767.2\\ \\mathrm{W/m^2}"
    ],
    "id": "me-i25-1",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q1",
    "prompt": "A flat plate solar collector with no cover plate has a selective absorber of emissivity 0.2 and solar absorptivity 0.95. The absorber surface temperature is 125°C, the solar irradiation is \\(1150\\ \\mathrm{W/m^2}\\), the effective sky temperature is −10°C, and the ambient air temperature is 30°C. The convection coefficient is \\(1\\ \\mathrm{W/(m^2\\,K)}\\). Calculate the useful heat removal rate per unit collector area. Sky radiation is in the same spectral region as the surface emission.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 3,
    "key": "B",
    "figureAlt": "Original ISRO Mechanical 2025 question 1",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "\\(561.3\\ \\mathrm{W/m^2}\\)",
        "\\(767.2\\ \\mathrm{W/m^2}\\)",
        "\\(913.8\\ \\mathrm{W/m^2}\\)",
        "None of the above"
      ]
    },
    "native": true,
    "choices": [
      "\\(561.3\\ \\mathrm{W/m^2}\\)",
      "\\(767.2\\ \\mathrm{W/m^2}\\)",
      "\\(913.8\\ \\mathrm{W/m^2}\\)",
      "None of the above"
    ],
    "diagrams": [],
    "choiceDiagrams": [],
    "solution": {
      "given": [
        "\\(\\alpha_s=0.95,\\quad\\varepsilon=0.2\\)",
        "\\(G=1150\\ \\mathrm{W/m^2},\\quad h=1\\ \\mathrm{W/(m^2\\,K)}\\)",
        "\\(T_s=398\\ \\mathrm K,\\quad T_a=303\\ \\mathrm K,\\quad T_{sky}=263\\ \\mathrm K\\) (using 273 for the Celsius conversion)"
      ],
      "find": "Find the absorbed solar energy left after convection and net radiation losses, per square metre.",
      "principle": "Apply a steady energy balance to the absorber. The selective surface has different absorptivity for sunlight and emissivity for long-wave thermal radiation.",
      "steps": [
        {
          "title": "Write the energy balance",
          "text": "Useful heat equals absorbed sunlight minus the two heat losses. Use absolute temperatures in the radiation term.",
          "equation": "q_u^{\\prime\\prime}=\\alpha_sG-h(T_s-T_a)-\\varepsilon\\sigma(T_s^4-T_{sky}^4)"
        },
        {
          "title": "Calculate absorbed sunlight",
          "text": "Multiply the incident solar irradiation by the solar absorptivity.",
          "equation": "q_{solar}^{\\prime\\prime}=0.95(1150)=1092.5\\ \\mathrm{W/m^2}"
        },
        {
          "title": "Calculate convection and radiation losses",
          "text": "The surface is hotter than both the air and the sky, so both terms remove heat. Use \\(\\sigma=5.67\\times10^{-8}\\ \\mathrm{W/(m^2K^4)}\\).",
          "equation": "\\begin{aligned}q_{conv}^{\\prime\\prime}&=1(125-30)=95\\ \\mathrm{W/m^2}\\\\q_{rad}^{\\prime\\prime}&=0.2(5.67\\times10^{-8})(398^4-263^4)\\\\&\\approx230.3\\ \\mathrm{W/m^2}\\end{aligned}"
        },
        {
          "title": "Subtract the losses",
          "text": "Subtract both losses from the absorbed solar energy. This agrees with option B.",
          "equation": "q_u^{\\prime\\prime}=1092.5-95-230.3\\approx767.2\\ \\mathrm{W/m^2}"
        }
      ],
      "check": "The useful heat is positive and below the absorbed solar flux. Using 273.15 instead of 273 gives about \\(766.9\\ \\mathrm{W/m^2}\\), which selects the same option.",
      "trap": "Do not use Celsius temperatures in a fourth-power radiation calculation, or use solar absorptivity in place of thermal emissivity."
    }
  },
  {
    "number": 2,
    "topic": "me-hydraulic",
    "answer": "D — 22.22 kN",
    "steps": [
      "Pascal’s law gives equal pressure in the ideal communicating fluid: F_ram/A_ram = F_plunger/A_plunger.",
      "The area ratio is the square of the diameter ratio: (30/4.5)² = 44.444.",
      "The lifted weight is 500×44.444=22222 N=22.22 kN. The option with 22.22 N misses the conversion and mechanical advantage."
    ],
    "id": "me-i25-2",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q2",
    "prompt": "Force multiplication in a hydraulic press — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 3,
    "figure": "./me-artwork/ISRO2025-q2.svg",
    "key": "D",
    "figureAlt": "Original ISRO Mechanical 2025 question 2",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 3,
    "topic": "me-fluids",
    "answer": "C — 922.5 kg/m³",
    "steps": [
      "At floating equilibrium, iceberg weight equals buoyancy: ρ_ice Vg = ρ_sea V_submerged g.",
      "The submerged fraction is V_submerged/V=0.90. Therefore ρ_ice=0.90ρ_sea.",
      "Substitute ρ_sea=1025 kg/m³: ρ_ice=922.5 kg/m³. The visible 10% is not the displaced volume."
    ],
    "id": "me-i25-3",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q3",
    "prompt": "Density of a floating iceberg — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 4,
    "figure": "./me-artwork/ISRO2025-q3.svg",
    "key": "C",
    "figureAlt": "Original ISRO Mechanical 2025 question 3",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 4,
    "topic": "me-fluids",
    "answer": "D — 1.46 Pa",
    "steps": [
      "Newton’s viscosity law is τ=μ du/dy. For u=2y−y², du/dy=2−2y.",
      "Convert viscosity: 8.60 poise = 0.860 Pa s. At y=15 cm=0.15 m, the velocity gradient is 2−0.30=1.70 s⁻¹.",
      "Hence τ=0.860×1.70=1.462 Pa≈1.46 Pa. Keeping the viscosity in poise would introduce a factor-of-ten error."
    ],
    "id": "me-i25-4",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q4",
    "prompt": "Newtonian shear stress from a velocity profile — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 4,
    "figure": "./me-artwork/ISRO2025-q4.svg",
    "key": "D",
    "figureAlt": "Original ISRO Mechanical 2025 question 4",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 5,
    "topic": "me-fluids",
    "answer": "B — W ε sinα/(μA)",
    "steps": [
      "At terminal speed, acceleration is zero and the downslope weight component W sinα balances viscous drag.",
      "For a thin uniform oil film of thickness ε and no slip, approximate du/dy=U/ε. The viscous force is μAU/ε.",
      "Set W sinα=μAU/ε and solve: U=Wε sinα/(μA). This assumes a linear Couette profile and neglects additional pressure-driven drag."
    ],
    "id": "me-i25-5",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q5",
    "prompt": "Terminal sliding speed over a lubricating film — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 4,
    "figure": "./me-artwork/ISRO2025-q5.svg",
    "key": "B",
    "figureAlt": "Original ISRO Mechanical 2025 question 5",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 6,
    "topic": "me-fluids",
    "answer": "B — about 0.99 m/s",
    "steps": [
      "The upstream-facing opening brings the flow locally to rest. The excess liquid column measures the velocity head V²/(2g).",
      "Since the same oil occupies the stream and the measuring tube, its density cancels: V=√(2gh). Use h=50 mm=0.050 m.",
      "V=√(2×9.81×0.050)=0.990 m/s. The specific gravity is unnecessary for a head measured in the flowing liquid itself."
    ],
    "id": "me-i25-6",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q6",
    "prompt": "Pitot-tube speed from stagnation head — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 44,
    "figure": "./me-artwork/ISRO2025-q6.svg",
    "key": "B",
    "figureAlt": "Original ISRO Mechanical 2025 question 6",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 7,
    "topic": "me-fluids",
    "answer": "A — about 182 Pa",
    "steps": [
      "A spherical liquid drop has one liquid–air interface. Its excess pressure is Δp=2σ/r=4σ/D.",
      "Insert σ=0.073 N/m and D=1.6 mm=0.0016 m.",
      "Δp=4×0.073/0.0016=182.5 Pa, nearest the listed 182 Pa. A soap bubble would have two interfaces and twice this pressure."
    ],
    "id": "me-i25-7",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q7",
    "prompt": "Laplace pressure inside a liquid drop — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 44,
    "figure": "./me-artwork/ISRO2025-q7.svg",
    "key": "A",
    "figureAlt": "Original ISRO Mechanical 2025 question 7",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 8,
    "topic": "me-rac",
    "answer": "C — 3",
    "steps": [
      "For a Carnot engine, η=1−T_L/T_H. With η=0.25 and T_H=400 K, T_L=0.75×400=300 K.",
      "For a refrigerator between the same reservoirs, COP_R=T_L/(T_H−T_L).",
      "COP_R=300/(400−300)=3. The heat-pump COP would instead be 4."
    ],
    "id": "me-i25-8",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q8",
    "prompt": "Carnot refrigerator COP from engine efficiency — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 44,
    "figure": "./me-artwork/ISRO2025-q8.svg",
    "key": "C",
    "figureAlt": "Original ISRO Mechanical 2025 question 8",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 9,
    "topic": "me-heat",
    "answer": "A — about 10.5 s",
    "steps": [
      "Check lumped-capacitance validity with L_c=V/A=D/6. Bi=hD/(6k)=200×0.001/(6×40)=0.000833, so internal gradients are negligible.",
      "The thermal time constant is τ=ρcD/(6h)=8500×320×0.001/(6×200)=2.2667 s.",
      "Reading 99% of the temperature change leaves 1% of the initial temperature error. From θ/θ_i=e^(−t/τ)=0.01, t=τln100=10.44 s, nearest 10.5 s."
    ],
    "id": "me-i25-9",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q9",
    "prompt": "Response time of a spherical thermocouple — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 44,
    "figure": "./me-artwork/ISRO2025-q9.svg",
    "key": "A",
    "figureAlt": "Original ISRO Mechanical 2025 question 9",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 10,
    "topic": "me-power",
    "answer": "D — 20%",
    "steps": [
      "Net cycle work equals turbine work output minus compressor work input.",
      "w_net=600−400=200 kJ/kg. Both quantities must be on the same mass basis.",
      "Thermal efficiency is w_net/q_in=200/1000=0.20=20%. Using turbine work alone would incorrectly give 60%."
    ],
    "id": "me-i25-10",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q10",
    "prompt": "Thermal efficiency of a gas-turbine cycle — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 44,
    "figure": "./me-artwork/ISRO2025-q10.svg",
    "key": "D",
    "figureAlt": "Original ISRO Mechanical 2025 question 10",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 11,
    "topic": "me-power",
    "answer": "C — 50%",
    "steps": [
      "Use consistent time units for both mass flow rates. \\eta_b=\\frac{\\dot m_w\\Delta h}{\\dot m_f CV}",
      "Multiply the water flow by its specific enthalpy rise. \\dot Q_u=205(115)=23575\\ \\mathrm{kJ/h}",
      "Multiply the coal flow by its calorific value. \\dot Q_f=23(2050)=47150\\ \\mathrm{kJ/h}",
      "The useful heat is exactly half of the supplied fuel energy. \\eta_b=\\frac{23575}{47150}=0.5=50\\%"
    ],
    "id": "me-i25-11",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q11",
    "prompt": "In a boiler, feed water supplied per hour is 205 kg while the coal fired per hour is 23 kg. The net enthalpy rise per kg of water for conversion to steam is \\(115\\ \\mathrm{kJ/kg}\\). The calorific value of coal is \\(2050\\ \\mathrm{kJ/kg}\\). Find the boiler efficiency.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 6,
    "key": "C",
    "figureAlt": "Original ISRO Mechanical 2025 question 11",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "75%",
        "40%",
        "50%",
        "60%"
      ]
    },
    "native": true,
    "choices": [
      "75%",
      "40%",
      "50%",
      "60%"
    ],
    "diagrams": [],
    "choiceDiagrams": [],
    "solution": {
      "given": [
        "\\(\\dot m_w=205\\ \\mathrm{kg/h},\\quad\\Delta h=115\\ \\mathrm{kJ/kg}\\)",
        "\\(\\dot m_f=23\\ \\mathrm{kg/h},\\quad CV=2050\\ \\mathrm{kJ/kg}\\)"
      ],
      "find": "Find the fraction of fuel energy that becomes useful enthalpy rise of the water.",
      "principle": "Boiler efficiency is useful heat transferred to water divided by the chemical energy supplied in the fuel.",
      "steps": [
        {
          "title": "Write the efficiency relation",
          "text": "Use consistent time units for both mass flow rates.",
          "equation": "\\eta_b=\\frac{\\dot m_w\\Delta h}{\\dot m_f CV}"
        },
        {
          "title": "Calculate the useful heat rate",
          "text": "Multiply the water flow by its specific enthalpy rise.",
          "equation": "\\dot Q_u=205(115)=23575\\ \\mathrm{kJ/h}"
        },
        {
          "title": "Calculate the fuel energy rate",
          "text": "Multiply the coal flow by its calorific value.",
          "equation": "\\dot Q_f=23(2050)=47150\\ \\mathrm{kJ/h}"
        },
        {
          "title": "Form the ratio",
          "text": "The useful heat is exactly half of the supplied fuel energy.",
          "equation": "\\eta_b=\\frac{23575}{47150}=0.5=50\\%"
        }
      ],
      "check": "Both heat rates use kJ/h, so their ratio is dimensionless. The result agrees with option C.",
      "trap": "Do not divide the mass flow rates alone: water enthalpy rise and fuel calorific value must also be included."
    }
  },
  {
    "number": 12,
    "topic": "me-engines",
    "answer": "D — about 60%",
    "steps": [
      "The swept volume is V_s=(π/4)D²L. Using centimetres, D=7 cm, L=10 cm and π=22/7 gives V_s=385 cm³.",
      "Compression ratio r=(V_s+V_c)/V_c=(385+42.78)/42.78≈10.",
      "For the ideal constant-specific-heat Otto cycle, η=1−1/r^(γ−1)=1−10^(−0.4). With 10^0.4≈2.5, η≈1−1/2.5=0.60, or 60%."
    ],
    "id": "me-i25-12",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q12",
    "prompt": "Air-standard Otto efficiency from engine geometry — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 44,
    "figure": "./me-artwork/ISRO2025-q12.svg",
    "key": "D",
    "figureAlt": "Original ISRO Mechanical 2025 question 12",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 13,
    "topic": "me-thermo",
    "answer": "B — about 3.12 m³",
    "steps": [
      "Quality x is vapour mass fraction. The mixture specific volume is v=(1−x)v_f+xv_g.",
      "With x=0.8, v_f=0.001 and v_g=1.3 m³/kg: v=0.2×0.001+0.8×1.3=1.0402 m³/kg.",
      "For 3 kg, V=mv=3×1.0402=3.1206 m³≈3.12 m³. Quality is not a vapour volume fraction."
    ],
    "id": "me-i25-13",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q13",
    "prompt": "Volume of a wet-steam mixture — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 44,
    "figure": "./me-artwork/ISRO2025-q13.svg",
    "key": "B",
    "figureAlt": "Original ISRO Mechanical 2025 question 13",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 14,
    "topic": "me-fluids",
    "answer": "B — 3.5",
    "steps": [
      "For a perfect gas, the normal-shock static-pressure ratio is p₂/p₁=1+[2γ/(γ+1)](M₁²−1).",
      "With γ=1.4 and M₁=2, p₂/p₁=1+(2.8/2.4)×3=4.5.",
      "Here shock strength means the relative pressure rise (p₂−p₁)/p₁=p₂/p₁−1=3.5, matching the official answer B. The pressure ratio itself is 4.5; distinguish these two conventions."
    ],
    "id": "me-i25-14",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q14",
    "prompt": "Normal-shock strength at Mach two — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 7,
    "figure": "./me-artwork/ISRO2025-q14.svg",
    "key": "B",
    "figureAlt": "Original ISRO Mechanical 2025 question 14",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 15,
    "topic": "me-fluids",
    "answer": "B — about 3.17 MPa",
    "steps": [
      "For isentropic perfect-gas flow, p₀/p=[1+(γ−1)M²/2]^[γ/(γ−1)].",
      "At the sonic point M=1 with γ=1.4, p₀/p=1.2^3.5. The supplied approximation gives 1.2^7≈1.892², so 1.2^3.5≈1.892.",
      "Therefore p=6/1.892=3.17 MPa. The sonic pressure is lower than stagnation pressure."
    ],
    "id": "me-i25-15",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q15",
    "prompt": "Sonic static pressure from stagnation pressure — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 8,
    "figure": "./me-artwork/ISRO2025-q15.svg",
    "key": "B",
    "figureAlt": "Original ISRO Mechanical 2025 question 15",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 16,
    "topic": "me-power",
    "answer": "C — increased effective exhaust velocity",
    "steps": [
      "Rocket thrust is F=ṁv_e+(p_e−p_a)A_e and specific impulse is I_sp=F/(ṁg₀). The effective exhaust velocity is c_eff=v_e+(p_e−p_a)A_e/ṁ.",
      "Lowering ambient pressure p_a increases the pressure-thrust contribution and therefore c_eff and I_sp, for the same engine operating point.",
      "The official choice C is understood as increased effective exhaust velocity. The actual velocity at a fixed geometric nozzle exit need not increase merely because ambient pressure falls; the increase can be supplied entirely by the pressure term."
    ],
    "id": "me-i25-16",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q16",
    "prompt": "Rocket specific impulse in vacuum — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 8,
    "figure": "./me-artwork/ISRO2025-q16.svg",
    "key": "C",
    "figureAlt": "Original ISRO Mechanical 2025 question 16",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 17,
    "topic": "me-power",
    "answer": "A — about 2886 m/s",
    "steps": [
      "Under the ideal rocket-equation model with no external-force losses, ΔV=v_e ln(m₀/m_f).",
      "The mass lost in 50 s is 100×50=5000 kg, leaving m_f=10000−5000=5000 kg. Thus the mass ratio is 2.",
      "v_e=2000/ln2≈2000/0.693=2886 m/s. This ideal result neglects gravity loss as well as drag and assumes the stated optimum expansion removes pressure-thrust correction."
    ],
    "id": "me-i25-17",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q17",
    "prompt": "Ideal rocket velocity increment and mass ratio — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 8,
    "figure": "./me-artwork/ISRO2025-q17.svg",
    "key": "A",
    "figureAlt": "Original ISRO Mechanical 2025 question 17",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 18,
    "topic": "me-materials",
    "answer": "C · Elastic modulus",
    "steps": [
      "Separate elastic stiffness from the microstructure-sensitive resistance to plastic deformation.",
      "Young’s modulus is governed mainly by interatomic bond stiffness and is comparatively insensitive to conventional heat treatments of a given metal.",
      "Heat treatment can substantially change yield strength, ultimate tensile strength and ductility through phase transformations, precipitation and dislocation behavior.",
      "Among the listed properties, elastic modulus is therefore the one not significantly changed; choose C. This is a comparative statement, not a claim that modulus is absolutely invariant with temperature or phase."
    ],
    "id": "me-i25-18",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q18",
    "prompt": "Heat treatment and elastic modulus — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 9,
    "figure": "./me-artwork/ISRO2025-q18.svg",
    "key": "C",
    "figureAlt": "Original ISRO Mechanical 2025 question 18",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 19,
    "topic": "me-materials",
    "answer": "A · 122 GPa",
    "steps": [
      "Use the stated rule of mixtures in its longitudinal equal-strain form: E_c=V_f E_f+V_m E_m.",
      "Insert the supplied volume fractions: V_f=0.60 and V_m=0.40, which sum to one.",
      "Fiber contribution=0.60×200=120 GPa; matrix contribution=0.40×5=2 GPa.",
      "E_c=120+2=122 GPa, corresponding to A. The axial iso-strain interpretation matters: this is not a universal transverse modulus."
    ],
    "id": "me-i25-19",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q19",
    "prompt": "Longitudinal rule of mixtures — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 9,
    "figure": "./me-artwork/ISRO2025-q19.svg",
    "key": "A",
    "figureAlt": "Original ISRO Mechanical 2025 question 19",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 20,
    "topic": "me-materials",
    "answer": "B · 30 MPa = 30 MJ/m³",
    "steps": [
      "Toughness is the strain-energy density to fracture, the area under the stress–strain curve.",
      "Under the question’s simplified linear-elastic triangular construction, use the given 300 MPa strength as the terminal stress and fracture strain 0.2 as the terminal strain.",
      "Area=½×300×0.2=30 MPa. Since strain is dimensionless and 1 Pa=1 J/m³, this equals 30 MJ/m³.",
      "Choose B. Caution: a general material’s yield stress and fracture strain alone do not determine its actual toughness; the answer relies on the question’s stated linear-elastic idealization."
    ],
    "id": "me-i25-20",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q20",
    "prompt": "Triangular stress–strain energy estimate — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 9,
    "figure": "./me-artwork/ISRO2025-q20.svg",
    "key": "B",
    "figureAlt": "Original ISRO Mechanical 2025 question 20",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 21,
    "topic": "me-heat",
    "answer": "B — Parabolic",
    "steps": [
      "For steady one-dimensional conduction through a plane wall with constant k and uniform volumetric generation q‴, the governing equation is k d²T/dx²+q‴=0.",
      "Twice integrating gives T(x)=−q‴x²/(2k)+C₁x+C₂, with the constants set by the boundary conditions.",
      "The quadratic term produces a parabolic temperature profile. Without generation the second derivative vanishes and the profile becomes linear. Uniform generation is the intended source assumption."
    ],
    "id": "me-i25-21",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q21",
    "prompt": "Steady conduction with volumetric generation — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 10,
    "figure": "./me-artwork/ISRO2025-q21.svg",
    "key": "B",
    "figureAlt": "Original ISRO Mechanical 2025 question 21",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 22,
    "topic": "me-materials",
    "answer": "B · Increase in dislocation density and entanglement",
    "steps": [
      "Cold working produces plastic deformation below the temperature at which recrystallization readily removes the deformation structure.",
      "Dislocations multiply and interact, creating tangles and other obstacles to subsequent dislocation glide.",
      "A larger applied stress is then needed for further plastic deformation, increasing strength and hardness, usually at the expense of ductility.",
      "This is the mechanism described by B. Recrystallization or dislocation removal would generally soften the worked structure rather than explain the strengthening."
    ],
    "id": "me-i25-22",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q22",
    "prompt": "Strain hardening by dislocation interaction — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 10,
    "figure": "./me-artwork/ISRO2025-q22.svg",
    "key": "B",
    "figureAlt": "Original ISRO Mechanical 2025 question 22",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 23,
    "topic": "me-strength",
    "answer": "D — 166.7 GPa",
    "steps": [
      "For an isotropic, linearly elastic material the elastic constants satisfy E=3K(1−2ν).",
      "Rearrange to K=E/[3(1−2ν)]. Substitute E=200 GPa and ν=0.3.",
      "K=200/[3(1−0.6)]=200/1.2=166.67 GPa, matching option D. The value 76.9 GPa would be the shear modulus E/[2(1+ν)], not bulk modulus."
    ],
    "id": "me-i25-23",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q23",
    "prompt": "Bulk modulus from Young’s modulus and Poisson’s ratio — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 10,
    "figure": "./me-artwork/ISRO2025-q23.svg",
    "key": "D",
    "figureAlt": "Original ISRO Mechanical 2025 question 23",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 24,
    "topic": "me-machines",
    "answer": "B — 1 degree of freedom",
    "steps": [
      "Treat the two rods and the disk as three moving planar rigid bodies: before constraints they have 3×3=9 coordinates.",
      "The ground pin, rod-to-rod pin and rod-to-disk-centre pin impose two scalar constraints each, removing six coordinates. The disk-centre height is fixed by contact with the horizontal ground, removing another coordinate.",
      "Rolling without slipping relates the disk’s horizontal displacement to its rotation, removing one further independent coordinate. The mobility is therefore 9−6−1−1=1. Specifying one input determines the remaining motion away from singular configurations."
    ],
    "id": "me-i25-24",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q24",
    "prompt": "Degrees of freedom with a rolling disk constraint — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 11,
    "figure": "./me-artwork/ISRO2025-q24.svg",
    "key": "B",
    "figureAlt": "Original ISRO Mechanical 2025 question 24",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 25,
    "topic": "me-design",
    "answer": "C — 2.5 K",
    "steps": [
      "For a close-coiled helical spring, k=Gd⁴/(8D³n), where n is the number of active coils.",
      "Cutting the same spring leaves G, wire diameter d and mean diameter D unchanged, so k is inversely proportional to n.",
      "The original has 20 coils and the chosen piece has 8: k8/K=20/8=2.5. The stiffness is 2.5K, not 8K/20."
    ],
    "id": "me-i25-25",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q25",
    "prompt": "Spring stiffness after cutting active coils — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 11,
    "figure": "./me-artwork/ISRO2025-q25.svg",
    "key": "C",
    "figureAlt": "Original ISRO Mechanical 2025 question 25",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 26,
    "topic": "me-design",
    "answer": "C — 27 million revolutions",
    "steps": [
      "Use the basic rating-life relation L10=(C/P)^p in millions of revolutions. For ball bearings the exponent p is 3.",
      "The dynamic rating is C=60000 N and the equivalent load is P=20000 N, giving C/P=3.",
      "L10=3³=27 million revolutions. This is the conventional 90%-reliability rating life; the question’s “expected life” wording should not be interpreted as the statistical mean life."
    ],
    "id": "me-i25-26",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q26",
    "prompt": "Ball-bearing rating life in million revolutions — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 11,
    "figure": "./me-artwork/ISRO2025-q26.svg",
    "key": "C",
    "figureAlt": "Original ISRO Mechanical 2025 question 26",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 27,
    "topic": "me-heat",
    "answer": "A — heat transfer relative to fluid thermal capacity",
    "steps": [
      "Stanton number is St=h/(ρUc_p), using the bulk flow speed U and fluid properties.",
      "Equivalently St=Nu/(Re Pr), because Nu=hL/k, Re=ρUL/μ and Pr=μc_p/k.",
      "Thus it compares convective heat-transfer capacity to the fluid heat-capacity flow per unit area. It is not generally Nu/Re or Nu/Pr alone, so only A is correct."
    ],
    "id": "me-i25-27",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q27",
    "prompt": "Physical meaning of Stanton number — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 12,
    "figure": "./me-artwork/ISRO2025-q27.svg",
    "key": "A",
    "figureAlt": "Original ISRO Mechanical 2025 question 27",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 28,
    "topic": "me-strength",
    "answer": "C — 400 MPa",
    "steps": [
      "Let the free-end cable tension at P be T. An ideal frictionless pulley has the same tension in both segments of its own cable.",
      "The lowest movable pulley is supported by a cable of tension 2T, so the cable marked M has tension 2T. The next movable pulley doubles this again, giving tension 4T in L. The cable N has tension T.",
      "The three upward forces on the 70 kN load are L+M+N=(4+2+1)T=7T. Thus T=10 kN and the force in L is 40 kN.",
      "The square cable area is 10×10=100 mm². Stress in L is 40000/100=400 N/mm²=400 MPa. Do not divide the load equally among the three attachment points."
    ],
    "id": "me-i25-28",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q28",
    "prompt": "Cable stress in a cascading pulley system — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 12,
    "figure": "./me-artwork/ISRO2025-q28.svg",
    "key": "C",
    "figureAlt": "Original ISRO Mechanical 2025 question 28",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 29,
    "topic": "me-machines",
    "answer": "B — 15 instantaneous centres",
    "steps": [
      "Count the mechanism’s links, including the fixed frame: the left grounded rod, the short upper connecting rod, the rigid triangular ternary link, the right connecting rod, the slider, and the frame give n=6.",
      "Every unordered pair of links has one relative instantaneous centre, including centres that can lie at infinity.",
      "The total is C(n,2)=n(n−1)/2=6×5/2=15. The triangular member is one rigid link, not three independent bars."
    ],
    "id": "me-i25-29",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q29",
    "prompt": "Counting instantaneous centres in a six-link mechanism — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 13,
    "figure": "./me-artwork/ISRO2025-q29.svg",
    "key": "B",
    "figureAlt": "Original ISRO Mechanical 2025 question 29",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 30,
    "topic": "me-heat",
    "answer": "A — F₁₂=0.5 and F₂₁≈0.707",
    "steps": [
      "The cross-section has a 200 mm horizontal plate A 1, and an inclined plate A 2 joining its right end to point B, 100 mm above A 1’s midpoint. Hence L 1=200 mm and L 2=√(100²+100²)=141.42 mm.",
      "For two infinitely long strips sharing an edge, Hottel’s crossed-string construction reduces to F 12=(L 1+L 2−S)/(2L 1), where S joins their unconnected endpoints. Here S=√(100²+100²)=141.42 mm.",
      "Therefore F 12=(200+141.42−141.42)/(2×200)=0.5. Reciprocity per unit common depth gives L 1F 12=L 2F 21, so F 21=200×0.5/141.42=0.7071. These factors are unequal because the plate areas are unequal."
    ],
    "id": "me-i25-30",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q30",
    "prompt": "View factors between two long inclined plates — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 13,
    "figure": "./me-artwork/ISRO2025-q30.svg",
    "key": "A",
    "figureAlt": "Original ISRO Mechanical 2025 question 30",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 31,
    "topic": "me-mechanics",
    "answer": "D — Maximum altitude 3.125 km; impact 45 s after separation",
    "steps": [
      "Immediately after separation the booster retains the rocket’s upward speed of 200 m/s at altitude y0=1125 m. Its subsequent acceleration is −10 m/s².",
      "At the apex v=0, so the additional height is v0²/(2g)=200²/20=2000 m. Total maximum altitude is 1125+2000=3125 m=3.125 km.",
      "From separation to ground, solve 0=1125+200t−5t². The roots are t=(200±√62500)/10=(200±250)/10.",
      "The physical positive root is t=45 s; the negative root is outside the post-separation motion. Time to apex alone is 20 s and is not the requested impact time."
    ],
    "id": "me-i25-31",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q31",
    "prompt": "Ballistic motion of a separated rocket booster — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 14,
    "figure": "./me-artwork/ISRO2025-q31.svg",
    "key": "D",
    "figureAlt": "Original ISRO Mechanical 2025 question 31",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 32,
    "topic": "me-mechanics",
    "answer": "A — 0.3 rad/s",
    "steps": [
      "Read θ=30° in the original diagram from the northward perpendicular to the boat’s east–west track. Let x be the boat’s eastward distance from the closest point on the track.",
      "The geometry gives x=100tanθ. Differentiate in time: dx/dt=100sec²θ·dθ/dt.",
      "Since dx/dt=40 m/s, angular speed is dθ/dt=(40/100)cos²30°=0.4×3/4=0.3 rad/s. The perpendicular offset 100 m is not the instantaneous line-of-sight distance."
    ],
    "id": "me-i25-32",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q32",
    "prompt": "Angular velocity of a boat seen by a stationary observer — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 14,
    "figure": "./me-artwork/ISRO2025-q32.svg",
    "key": "A",
    "figureAlt": "Original ISRO Mechanical 2025 question 32",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 33,
    "topic": "me-heat",
    "answer": "A — Lewis number",
    "steps": [
      "Thermal diffusivity α measures the rate of temperature diffusion; mass diffusivity D_AB measures species diffusion.",
      "The Lewis number is Le=α/D_AB. Since Pr=ν/α and Sc=ν/D_AB, Le=Sc/Pr.",
      "Reynolds number compares inertia with viscosity, Prandtl compares momentum with thermal diffusion and Schmidt compares momentum with mass diffusion. The requested thermal-to-mass ratio is Lewis number."
    ],
    "id": "me-i25-33",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q33",
    "prompt": "Thermal versus mass diffusivity — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 15,
    "figure": "./me-artwork/ISRO2025-q33.svg",
    "key": "A",
    "figureAlt": "Original ISRO Mechanical 2025 question 33",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 34,
    "topic": "me-design",
    "answer": "C — About 1670 N under the paper’s one-effective-interface convention",
    "steps": [
      "For one effective friction interface, torque capacity is T=μWr_mean, where W is axial force.",
      "Rearrange W=T/(μr_mean)=50/(0.3×0.1)=1666.67 N, approximately 1670 N. This matches the official key C.",
      "Surface count matters: a practical single-plate clutch commonly has two active friction faces, giving T=2μWr_mean and W≈833 N. That value is not offered. The published choices use one effective interface; the stated convention must be retained rather than silently applying a factor of two."
    ],
    "id": "me-i25-34",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q34",
    "prompt": "Axial force from clutch torque and mean radius — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 15,
    "figure": "./me-artwork/ISRO2025-q34.svg",
    "key": "C",
    "figureAlt": "Original ISRO Mechanical 2025 question 34",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 35,
    "topic": "me-strength",
    "answer": "D — Statements 1, 2 and 3",
    "steps": [
      "By definition, a shear component of traction is tangent to the plane on which it acts; statement 1 is correct.",
      "Moment equilibrium of a small stress element requires complementary shear stresses on perpendicular faces, equal in magnitude in the classical Cauchy continuum; statement 2 is correct.",
      "Engineering shear strain is the small change in the angle between initially perpendicular material lines, expressed in radians. Thus statement 3 is also correct and all three statements hold."
    ],
    "id": "me-i25-35",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q35",
    "prompt": "Shear stress, complementary stresses and shear strain — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 15,
    "figure": "./me-artwork/ISRO2025-q35.svg",
    "key": "D",
    "figureAlt": "Original ISRO Mechanical 2025 question 35",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 36,
    "topic": "me-thermo",
    "answer": "D — about 150 kJ/s",
    "steps": [
      "A reversible cycle exchanges entropy reversibly with its reservoirs, so Q̇_H/T_H=Q̇_L/T_L.",
      "Convert to absolute temperature: T_H≈227+273=500 K and T_L≈27+273=300 K.",
      "Q̇_L=250×300/500=150 kJ/s. The rejected heat is a rate here, and Celsius temperatures cannot be used in the ratio."
    ],
    "id": "me-i25-36",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q36",
    "prompt": "Heat rejection of a reversible two-reservoir engine — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 16,
    "figure": "./me-artwork/ISRO2025-q36.svg",
    "key": "D",
    "figureAlt": "Original ISRO Mechanical 2025 question 36",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 37,
    "topic": "me-design",
    "answer": "B — 20.60 mm",
    "steps": [
      "The three rivets are treated as equally loaded in single shear, with total force F=50 kN and allowable shear τ=50 N/mm².",
      "Total shear-resisting area is 3πd²/4. Apply F=τ(3πd²/4).",
      "Therefore d=√[4F/(3πτ)]=√[4×50000/(3π×50)]=20.60 mm. Double-shear area would require a different joint arrangement and is not used by the supplied answer."
    ],
    "id": "me-i25-37",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q37",
    "prompt": "Diameter of three rivets sharing a tensile load — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 16,
    "figure": "./me-artwork/ISRO2025-q37.svg",
    "key": "B",
    "figureAlt": "Original ISRO Mechanical 2025 question 37",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 38,
    "topic": "me-strength",
    "answer": "A — 3/8",
    "steps": [
      "The first case has total uniformly distributed load W over length L, so its intensity is w=W/L. Maximum free-end deflection is δUDL=wL⁴/(8EI)=WL³/(8EI).",
      "The second case places the same total force W at the free end, giving δtip=WL³/(3EI).",
      "Their ratio is δUDL/δtip=[WL³/(8EI)]/[WL³/(3EI)]=3/8. Keep total load W distinct from intensity w."
    ],
    "id": "me-i25-38",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q38",
    "prompt": "Cantilever deflection for distributed versus end loading — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 16,
    "figure": "./me-artwork/ISRO2025-q38.svg",
    "key": "A",
    "figureAlt": "Original ISRO Mechanical 2025 question 38",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 39,
    "topic": "me-strength",
    "answer": "A — 1.067 τ",
    "steps": [
      "For a circular shaft, maximum shear is τmax=Tc/J. Both shafts have the same outer diameter D and applied torque, so T and c=D/2 cancel in the stress ratio.",
      "The solid polar moment is Js=πD⁴/32. For the hollow shaft, Jh=π[D⁴−(D/2)⁴]/32=Js(1−1/16)=15Js/16.",
      "Hence τh/τs=Js/Jh=16/15=1.0667. Hollowing reduces stiffness and increases outer-surface stress for the same outer diameter and torque."
    ],
    "id": "me-i25-39",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q39",
    "prompt": "Torsional stress change when a shaft is hollowed — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 17,
    "figure": "./me-artwork/ISRO2025-q39.svg",
    "key": "A",
    "figureAlt": "Original ISRO Mechanical 2025 question 39",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 40,
    "topic": "me-heat",
    "answer": "C — Biot number much less than one",
    "steps": [
      "Bi=hL_c/k_s compares internal conduction resistance with external convection resistance, using the solid conductivity k_s and characteristic length L_c=V/A_s.",
      "When Bi≪1, internal conduction equalizes the temperature much faster than convection changes the body’s mean temperature.",
      "The sphere may then be modelled by a spatially uniform, time-varying temperature. Nusselt number uses the fluid conductivity and is not the direct lumped-solid criterion."
    ],
    "id": "me-i25-40",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q40",
    "prompt": "Condition for negligible internal temperature gradients — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 17,
    "figure": "./me-artwork/ISRO2025-q40.svg",
    "key": "C",
    "figureAlt": "Original ISRO Mechanical 2025 question 40",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 41,
    "topic": "me-strength",
    "answer": "C — Approximately −0.2 MPa",
    "steps": [
      "The original diagram includes a spring of stiffness k=50 kN/m. The 0.5 m rod has diameter 10 mm, area A=π(0.01)²/4=7.854×10⁻5 m² and E=200 GPa.",
      "Its unconstrained thermal growth would be δthermal=αLΔT=(31.4×10⁻6)(0.5)(20)=0.000314 m. Heating compresses the rod and compresses the spring.",
      "Compatibility gives δthermal=F L/(AE)+F/k. Thus F=δthermal/[L/(AE)+1/k]≈15.68 N.",
      "Rod stress is compressive: σ=−F/A≈−1.996×10⁵ Pa=−0.200 MPa, matching C. Using fully fixed-end stress EαΔT would ignore the explicitly drawn compliant spring."
    ],
    "id": "me-i25-41",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q41",
    "prompt": "Thermal stress in a rod restrained by a compliant spring — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 18,
    "figure": "./me-artwork/ISRO2025-q41.svg",
    "key": "C",
    "figureAlt": "Original ISRO Mechanical 2025 question 41",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 42,
    "topic": "me-vibrations",
    "answer": "D — 2√2 times the original frequency",
    "steps": [
      "For a massless cantilever carrying a tip mass m, the equivalent lateral stiffness is k=3EI/L³.",
      "The natural angular frequency is ωn=√(k/m)=√[3EI/(mL³)], so frequency varies as L^(−3/2).",
      "Halving L multiplies k by 8 and multiplies frequency by √8=2√2. The same factor applies whether frequency is expressed in rad/s or Hz."
    ],
    "id": "me-i25-42",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q42",
    "prompt": "Effect of cantilever length on lumped-tip-mass frequency — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 18,
    "figure": "./me-artwork/ISRO2025-q42.svg",
    "key": "D",
    "figureAlt": "Original ISRO Mechanical 2025 question 42",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 43,
    "topic": "me-machines",
    "answer": "B — Fixing different links of a kinematic chain",
    "steps": [
      "A kinematic chain specifies the connected links and pairs before one link is selected as ground.",
      "Fixing one link makes a mechanism. Choosing a different link as ground gives an inversion of the same chain while retaining its relative joint structure.",
      "Turning a physical drawing upside down or swapping the input and output is not the definition. Therefore the correct description is option B."
    ],
    "id": "me-i25-43",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q43",
    "prompt": "Meaning of mechanism inversion — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 19,
    "figure": "./me-artwork/ISRO2025-q43.svg",
    "key": "B",
    "figureAlt": "Original ISRO Mechanical 2025 question 43",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 44,
    "topic": "me-fluids",
    "answer": "B — 10 m/s",
    "steps": [
      "For the same drag-dominated geometry and incompressible regime, match Reynolds numbers: ρ_a V_a D_a/μ_a=ρ_w V_w D_w/μ_w.",
      "Use ρ_a=ρ_w/750, μ_a=μ_w/60 and D_a=2D_w. The air Reynolds number is (120/750)(ρ_w V_a D_w/μ_w).",
      "Consequently V_a=(750/120)V_w=6.25×1.6=10 m/s. Density, dynamic viscosity and diameter all enter the scale relation."
    ],
    "id": "me-i25-44",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q44",
    "prompt": "Dynamic similarity of sphere flow in air and water — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 19,
    "figure": "./me-artwork/ISRO2025-q44.svg",
    "key": "B",
    "figureAlt": "Original ISRO Mechanical 2025 question 44",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 45,
    "topic": "me-machines",
    "answer": "D — 200",
    "steps": [
      "For the same eccentricity r, centrifugal unbalance-force magnitude is F=mrω².",
      "The first case uses mass m at 3000 rpm. The second uses 0.5m at 300 rpm. RPM may be used directly in the ratio because the common 2π/60 conversion cancels.",
      "F1/F2=[m/(0.5m)](3000/300)²=2×10²=200. The mass factor and the square of speed are both required."
    ],
    "id": "me-i25-45",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q45",
    "prompt": "Unbalance force dependence on mass and speed — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 19,
    "figure": "./me-artwork/ISRO2025-q45.svg",
    "key": "D",
    "figureAlt": "Original ISRO Mechanical 2025 question 45",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 46,
    "topic": "me-vibrations",
    "answer": "C — 140 N s/m",
    "steps": [
      "For a translational viscously damped single-degree-of-freedom system, critical damping is cc=2√(km).",
      "Convert stiffness: 0.49 N/mm=490 N/m. The mass is m=10 kg.",
      "Thus cc=2√(490×10)=2×70=140 N s/m. Failing to convert millimetres to metres gives the wrong dimensions and magnitude."
    ],
    "id": "me-i25-46",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q46",
    "prompt": "Critical damping coefficient of a mass–spring system — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 20,
    "figure": "./me-artwork/ISRO2025-q46.svg",
    "key": "C",
    "figureAlt": "Original ISRO Mechanical 2025 question 46",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 47,
    "topic": "me-vibrations",
    "answer": "C — Forcing-to-natural frequency ratio greater than √2",
    "steps": [
      "For force transmissibility, TR=√[1+(2ζr)²]/√[(1−r²)²+(2ζr)²], with r=ω/ωn.",
      "Require TR<1. Squaring and cancelling the identical damping terms gives 1<(1−r²)².",
      "For r≥0, the isolation region is r²>2, or r>√2. At r=√2 the ratio is exactly one for every finite damping ratio, so equality is not sufficient."
    ],
    "id": "me-i25-47",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q47",
    "prompt": "Isolation threshold independent of damping ratio — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 20,
    "figure": "./me-artwork/ISRO2025-q47.svg",
    "key": "C",
    "figureAlt": "Original ISRO Mechanical 2025 question 47",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 48,
    "topic": "me-vibrations",
    "answer": "D — Number of rotors minus one",
    "steps": [
      "In the ideal discrete chain of n rotors joined by torsionally elastic shaft segments, the highest non-rigid mode can alternate the signs of the angular displacements on neighbouring rotors.",
      "Each sign change gives a zero-displacement node in the intervening shaft segment. There are n−1 such inter-rotor segments.",
      "Thus the maximum node count is n−1. Lower modes have fewer nodes; the rigid-body mode, when present, has no internal twist nodes."
    ],
    "id": "me-i25-48",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q48",
    "prompt": "Maximum nodes in a multi-rotor torsional mode — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 20,
    "figure": "./me-artwork/ISRO2025-q48.svg",
    "key": "D",
    "figureAlt": "Original ISRO Mechanical 2025 question 48",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 49,
    "topic": "me-machines",
    "answer": "B — 1 degree of freedom",
    "steps": [
      "For an ordinary planar mechanism with only one-degree-of-freedom lower pairs, use M=3(n−1)−2j. The fixed frame is included in n.",
      "Here n=8 links and j=10 rotary joints. There are no higher pairs specified.",
      "M=3(8−1)−2(10)=21−20=1. The criterion assumes independent constraints and no special geometric redundancies, as intended by the question."
    ],
    "id": "me-i25-49",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q49",
    "prompt": "Grübler mobility for an eight-link planar mechanism — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 21,
    "figure": "./me-artwork/ISRO2025-q49.svg",
    "key": "B",
    "figureAlt": "Original ISRO Mechanical 2025 question 49",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 50,
    "topic": "me-strength",
    "answer": "B — √(d₁d₂)",
    "steps": [
      "For a bar with linearly varying diameter d(x)=d1+(d2−d1)x/L, extension is δ=∫₀ᴸ P/[E A(x)] dx, with A(x)=πd(x)²/4.",
      "Integrating gives δtaper=4PL/(πE d1d2). A uniform circular bar of diameter d has δuniform=4PL/(πE d²).",
      "Equate the two extensions for identical P, L and E: d²=d1d2. Therefore d=√(d1d2), the geometric mean rather than the arithmetic mean."
    ],
    "id": "me-i25-50",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q50",
    "prompt": "Equivalent uniform diameter of a linearly tapered circular bar — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 21,
    "figure": "./me-artwork/ISRO2025-q50.svg",
    "key": "B",
    "figureAlt": "Original ISRO Mechanical 2025 question 50",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 51,
    "topic": "me-strength",
    "answer": "B — Compressive in copper",
    "steps": [
      "Use the standard composite-bar interpretation: the two materials are bonded so that they share one axial elongation, and the temperature rises uniformly.",
      "Copper has the larger thermal-expansion coefficient and would freely expand more than steel. Compatibility restrains copper below its free thermal extension.",
      "A mechanical compressive strain is therefore induced in copper; steel is pulled into tension in the freely supported composite. The answer assumes the bonded composite arrangement intended by the question; an unbonded pair would not necessarily develop this stress."
    ],
    "id": "me-i25-51",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q51",
    "prompt": "Sign of thermal stress in bonded copper and steel — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 21,
    "figure": "./me-artwork/ISRO2025-q51.svg",
    "key": "B",
    "figureAlt": "Original ISRO Mechanical 2025 question 51",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 52,
    "topic": "me-fluids",
    "answer": "B — proportional to D²",
    "steps": [
      "For creeping flow around a sphere, Stokes drag is F_D=3πμDV. The effective downward force is weight minus buoyancy: (ρ_s−ρ_f)gπD³/6.",
      "At terminal speed these forces balance, giving V_t=(ρ_s−ρ_f)gD²/(18μ).",
      "At fixed fluid and solid properties, V_t∝D². The result assumes sufficiently small particle Reynolds number; outside the Stokes regime the diameter exponent is not generally two."
    ],
    "id": "me-i25-52",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q52",
    "prompt": "Terminal velocity in the Stokes-flow regime — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 22,
    "figure": "./me-artwork/ISRO2025-q52.svg",
    "key": "B",
    "figureAlt": "Original ISRO Mechanical 2025 question 52",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 53,
    "topic": "me-manufacturing",
    "answer": "D · 48%",
    "steps": [
      "Convert cutting speed to SI power units: 90 m/min=90/60=1.5 m/s.",
      "Useful cutting power is force along the motion times speed: P_cut=800×1.5=1200 W=1.2 kW.",
      "Treat the measured 2.5 kW as input power, as implied by the efficiency question.",
      "Mechanical efficiency=P_cut/P_input=1.2/2.5=0.48=48%, which is D."
    ],
    "id": "me-i25-53",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q53",
    "prompt": "Turning power and mechanical efficiency — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 22,
    "figure": "./me-artwork/ISRO2025-q53.svg",
    "key": "D",
    "figureAlt": "Original ISRO Mechanical 2025 question 53",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 54,
    "topic": "me-math",
    "answer": "A — −0.2 °C/s",
    "steps": [
      "Temperature depends on altitude and time: T=T(h,t). Along the balloon trajectory the chain rule gives dT/dt=∂T/∂t+(∂T/∂h)(dh/dt).",
      "The local time term is −0.1 °C/s. The altitude contribution is (−0.01 °C/m)(10 m/s)=−0.1 °C/s.",
      "Add them: dT/dt=−0.1−0.1=−0.2 °C/s. The two effects reinforce rather than cancel."
    ],
    "id": "me-i25-54",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q54",
    "prompt": "Total derivative along a rising balloon trajectory — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 23,
    "figure": "./me-artwork/ISRO2025-q54.svg",
    "key": "A",
    "figureAlt": "Original ISRO Mechanical 2025 question 54",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 55,
    "topic": "me-fluids",
    "answer": "B — 2xy + constant under the key’s stream-function convention",
    "steps": [
      "The source visibly prints ψ=x²−y². The relationship between ψ and the velocity field must be specified before finding the potential.",
      "Using u=−∂ψ/∂y and v=∂ψ/∂x gives u=2y and v=2x. Since u=∂φ/∂x, integrate φ=2xy+f(y). Requiring ∂φ/∂y=v=2x gives f′(y)=0, hence φ=2xy+C, the official option B.",
      "Convention note: the also-common definition u=∂ψ/∂y and v=−∂ψ/∂x instead gives u=−2y, v=−2x and φ=−2xy+C, which is absent from the options. The printed question does not state the stream-function convention; its official key therefore corresponds to the first convention. Do not treat the sign as convention-independent."
    ],
    "id": "me-i25-55",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q55",
    "prompt": "Velocity potential and stream-function sign convention — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 23,
    "figure": "./me-artwork/ISRO2025-q55.svg",
    "key": "B",
    "figureAlt": "Original ISRO Mechanical 2025 question 55",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 56,
    "topic": "me-manufacturing",
    "answer": "A · Approximately 190 rpm",
    "steps": [
      "The cutting speed at cutter diameter D is V=πDN when D is in metres and N in revolutions per second.",
      "Use D=100 mm=0.1 m and V=1 m/s: N=1/(π×0.1)=3.1831 rev/s.",
      "Convert to revolutions per minute: 3.1831×60=190.99 rpm.",
      "The listed approximately matching spindle speed is 190 rpm, A."
    ],
    "id": "me-i25-56",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q56",
    "prompt": "Face-milling peripheral speed and spindle speed — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 24,
    "figure": "./me-artwork/ISRO2025-q56.svg",
    "key": "A",
    "figureAlt": "Original ISRO Mechanical 2025 question 56",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 57,
    "topic": "me-manufacturing",
    "answer": "B · Zinc is prevented from evaporating",
    "steps": [
      "Brass contains zinc, whose loss during heating can cause composition changes and weld porosity.",
      "A suitably oxidizing gas-welding flame promotes a protective surface oxide film, reducing zinc loss from the molten surface.",
      "Oxidation is part of the mechanism, but the question asks why that flame is selected; the intended benefit is suppression of zinc evaporation.",
      "Choose B, the official keyed option. This does not imply complete elimination of zinc vaporization under every welding condition."
    ],
    "id": "me-i25-57",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q57",
    "prompt": "Oxidizing flame for gas welding brass — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 24,
    "figure": "./me-artwork/ISRO2025-q57.svg",
    "key": "B",
    "figureAlt": "Original ISRO Mechanical 2025 question 57",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 58,
    "topic": "me-thermo",
    "answer": "A — Clausius–Clapeyron equation",
    "steps": [
      "At equilibrium between two phases of a pure substance, their specific Gibbs free energies are equal. Along their coexistence curve, dg=−s dT+v dp for each phase.",
      "Subtract the two differentials to obtain dp/dT=Δs/Δv=h_transition/(TΔv), the Clapeyron equation.",
      "For liquid–vapour equilibrium, if vapour is approximated as an ideal gas and liquid volume is negligible, it reduces to d(ln p)/dT≈hfg/(Rv T²), the Clausius–Clapeyron form. Thus the option directly describing a phase-transition coexistence relation is A."
    ],
    "id": "me-i25-58",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q58",
    "prompt": "Phase-transition equilibrium and the Clausius–Clapeyron relation — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 24,
    "figure": "./me-artwork/ISRO2025-q58.svg",
    "key": "A",
    "figureAlt": "Original ISRO Mechanical 2025 question 58",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 59,
    "topic": "me-manufacturing",
    "answer": "B · Approximately 18 min",
    "steps": [
      "Taylor’s relation for the same tool and cutting conditions is V T^n=C.",
      "Eliminate C between the two conditions: T_2=T_1(V_1/V_2)^(1/n).",
      "Convert initial life to minutes: T_1=3×60=180 min, and 1/n=1/0.125=8.",
      "T_2=180×(18/24)^8=180×0.75^8≈18.02 min.",
      "Choose 18 min, B. A modest speed rise can sharply shorten life because the exponent 1/n is large."
    ],
    "id": "me-i25-59",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q59",
    "prompt": "Taylor tool-life speed change — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 25,
    "figure": "./me-artwork/ISRO2025-q59.svg",
    "key": "B",
    "figureAlt": "Original ISRO Mechanical 2025 question 59",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 60,
    "topic": "me-materials",
    "answer": "A · Chromium depletion in the heat-affected zone",
    "steps": [
      "Weld decay is intergranular corrosion associated with sensitization of susceptible stainless steels.",
      "During the weld thermal cycle, chromium-rich carbides can precipitate at grain boundaries.",
      "Adjacent regions become locally depleted of chromium in solid solution, weakening the corrosion-resistant passive behavior.",
      "The correct mechanism among the options is chromium depletion in the heat-affected zone, A; titanium depletion in the weld is not the general weld-decay mechanism."
    ],
    "id": "me-i25-60",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q60",
    "prompt": "Weld decay and chromium depletion — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 25,
    "figure": "./me-artwork/ISRO2025-q60.svg",
    "key": "A",
    "figureAlt": "Original ISRO Mechanical 2025 question 60",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 61,
    "topic": "me-materials",
    "answer": "B — Initial heating to about 850 °C in the textbook sequence",
    "steps": [
      "18–4–1 denotes the conventional tungsten high-speed steel with approximately 18% W,4% Cr and 1% V. Its hardening treatment uses staged heating rather than taking a cold tool directly to the high austenitizing temperature.",
      "In the sequence intended by the paper, the specimen is first preheated to approximately 850 °C, then raised rapidly to the much higher hardening temperature, around 1200 °C or higher as specified for the grade.",
      "The 850 °C stage limits thermal gradients and prepares the tool for high-temperature hardening. The approximately 550 °C region is associated with subsequent tempering/secondary hardening, not this paper’s initial stage. Exact industrial cycles can use multiple preheats and depend on the tool section and supplier; the official choice here is B."
    ],
    "id": "me-i25-61",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q61",
    "prompt": "Preheating before hardening 18–4–1 high-speed steel — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 25,
    "figure": "./me-artwork/ISRO2025-q61.svg",
    "key": "B",
    "figureAlt": "Original ISRO Mechanical 2025 question 61",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 62,
    "topic": "me-manufacturing",
    "answer": "C — Cutting speed and cutting temperature",
    "steps": [
      "The paper spells the name “Salmon”; the conventional machining reference is Carl Salomon’s high-speed-cutting hypothesis.",
      "It proposes a relationship between cutting speed and cutting temperature: temperature initially rises with speed and, in the historical proposed curve, falls after a sufficiently high critical speed.",
      "Consequently the pair of variables asked for is cutting speed and cutting temperature, option C. This is a historical hypothesis, not a universally valid temperature law; measured tool–work interface temperatures need not follow the proposed falling branch."
    ],
    "id": "me-i25-62",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q62",
    "prompt": "Meaning and limitations of Salomon’s cutting-temperature hypothesis — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 26,
    "figure": "./me-artwork/ISRO2025-q62.svg",
    "key": "C",
    "figureAlt": "Original ISRO Mechanical 2025 question 62",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 63,
    "topic": "me-manufacturing",
    "answer": "C · 100%",
    "steps": [
      "The question uses the conventional machinability index scale taking SAE 1112 steel as the reference material.",
      "A reference material has index 100 by normalization: relative index=100×performance measure/reference measure under the specified test convention.",
      "Therefore SAE 1112 itself has machinability index 100%, C.",
      "This is a reference convention, not a statement that every machining operation on the material has the same absolute cutting speed or tool life."
    ],
    "id": "me-i25-63",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q63",
    "prompt": "Reference machinability rating of SAE 1112 — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 26,
    "figure": "./me-artwork/ISRO2025-q63.svg",
    "key": "C",
    "figureAlt": "Original ISRO Mechanical 2025 question 63",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 64,
    "topic": "me-fluids",
    "answer": "A — Statements 1,2 and 3 under the standard textbook assumptions",
    "steps": [
      "For a smooth flat plate with steady external speed U, constant properties and zero pressure gradient, the laminar result is δ≈5x/√Rex. Since Rex=Ux/ν, δ is proportional to x^(1/2), confirming statement 1.",
      "A commonly used turbulent correlation is δ≈0.37x Rex^(−1/5), which makes δ proportional to x^(4/5). Thus statement 2 is correct within that correlation.",
      "The conventional engineering transition estimate is Rex≈5×10⁵, so statement 3 is accepted by the paper and the key is A. This critical value is approximate: freestream turbulence, roughness and pressure gradients can cause transition at other Reynolds numbers, so it is not a universal guarantee of laminar flow."
    ],
    "id": "me-i25-64",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q64",
    "prompt": "Flat-plate boundary-layer thickness scaling — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 26,
    "figure": "./me-artwork/ISRO2025-q64.svg",
    "key": "A",
    "figureAlt": "Original ISRO Mechanical 2025 question 64",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 65,
    "topic": "me-fluids",
    "answer": "C —45.48 kPa",
    "steps": [
      "A Bourdon gauge reads pressure relative to local atmospheric pressure: pg=pabsolute−patmosphere.",
      "Initially the tank’s absolute pressure is 40+95.48=135.48 kPa. Assume the closed tank’s internal absolute pressure remains unchanged during the move, as intended by the problem.",
      "At the higher site, pg,new=135.48−90=45.48 kPa. A lower ambient pressure makes the positive gauge reading larger. Significant temperature or tank-volume changes would require additional data."
    ],
    "id": "me-i25-65",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q65",
    "prompt": "Gauge reading after a change in ambient pressure — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 27,
    "figure": "./me-artwork/ISRO2025-q65.svg",
    "key": "C",
    "figureAlt": "Original ISRO Mechanical 2025 question 65",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 66,
    "topic": "me-manufacturing",
    "answer": "C · Pressure, temperature and time",
    "steps": [
      "Diffusion bonding joins prepared contacting surfaces without requiring bulk melting.",
      "Pressure promotes intimate contact and reduction of interfacial voids; temperature activates diffusion and deformation mechanisms.",
      "Holding time determines how long those processes can progress toward an effective bond.",
      "All three named quantities are governing process variables, so choose C. Surface cleanliness and environment also matter but are not alternatives to these three."
    ],
    "id": "me-i25-66",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q66",
    "prompt": "Process variables in diffusion bonding — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 27,
    "figure": "./me-artwork/ISRO2025-q66.svg",
    "key": "C",
    "figureAlt": "Original ISRO Mechanical 2025 question 66",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 67,
    "topic": "me-manufacturing",
    "answer": "C · Hole tolerance zone starting at the basic size",
    "steps": [
      "In ISO limits and fits notation, an uppercase letter denotes a hole; lowercase denotes a shaft.",
      "The H hole has zero lower deviation, so its lower limit is the basic size and its tolerance zone extends upward.",
      "The number 7 specifies the tolerance grade, setting zone width for the relevant basic-size interval.",
      "Thus H7 represents a hole whose tolerance zone starts at the basic size, C. It does not mean its fundamental lower deviation is strictly above zero."
    ],
    "id": "me-i25-67",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q67",
    "prompt": "Basic-hole tolerance designation H7 — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 28,
    "figure": "./me-artwork/ISRO2025-q67.svg",
    "key": "C",
    "figureAlt": "Original ISRO Mechanical 2025 question 67",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 68,
    "topic": "me-manufacturing",
    "answer": "D · Approximately 4997.50 mm",
    "steps": [
      "A positive indication error means the indicated length exceeds the true length, so the correction must be negative.",
      "The 5 m indication equals 5000 mm. The stated error rate is 0.05/100=0.0005.",
      "To first order, accumulated error is 5000×0.0005=2.5 mm, giving corrected length 5000−2.5=4997.50 mm.",
      "If the scale error is defined as a factor relative to true length, the exact value is 5000/1.0005≈4997.501 mm; both round to the listed 4997.50 mm.",
      "Choose D; adding the positive indication error would apply the correction in the wrong direction."
    ],
    "id": "me-i25-68",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q68",
    "prompt": "Correction for a positive systematic scale error — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 28,
    "figure": "./me-artwork/ISRO2025-q68.svg",
    "key": "D",
    "figureAlt": "Original ISRO Mechanical 2025 question 68",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 69,
    "topic": "me-manufacturing",
    "answer": "A · 0.01 mm",
    "steps": [
      "Pitch is axial travel per complete spindle revolution.",
      "A thimble revolution is divided into 50 equal divisions, so one division corresponds to pitch/50.",
      "Least count=0.5/50=0.01 mm.",
      "Choose A. Least count describes nominal resolution, not the entire instrument accuracy."
    ],
    "id": "me-i25-69",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q69",
    "prompt": "Micrometer least count from pitch and divisions — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 29,
    "figure": "./me-artwork/ISRO2025-q69.svg",
    "key": "A",
    "figureAlt": "Original ISRO Mechanical 2025 question 69",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 70,
    "topic": "me-manufacturing",
    "answer": "D · 0.005 mm",
    "steps": [
      "The screw advances 1 mm in two revolutions, so pitch=1/2=0.5 mm/revolution.",
      "The circular scale contains 100 divisions per revolution.",
      "Least count=pitch/division count=0.5/100=0.005 mm.",
      "Choose D. Using the 1 mm two-revolution movement as the one-revolution pitch would introduce a factor-of-two error."
    ],
    "id": "me-i25-70",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q70",
    "prompt": "Screw-gauge pitch from two revolutions — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 29,
    "figure": "./me-artwork/ISRO2025-q70.svg",
    "key": "D",
    "figureAlt": "Original ISRO Mechanical 2025 question 70",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 71,
    "topic": "me-heat",
    "answer": "D — All of the above under the intended fully developed assumptions",
    "steps": [
      "For steady constant-property flow in a tube of constant perimeter P, an energy balance on dx gives ṁcp dTm/dx=qʺP. With uniform applied heat flux, dTm/dx is constant and mean fluid temperature varies linearly with x.",
      "In a thermally fully developed region with constant properties, the heat-transfer coefficient h is constant for the specified flow and boundary condition. Newton’s relation gives Ts−Tm=qʺ/h, a constant.",
      "It follows that wall temperature Ts has the same linear axial slope as Tm. All three statements are then true, matching the official answer D. The wording omits the fully developed qualification: in a thermal entrance region h varies with x, so statements 2 and 3 are not generally true “throughout” the whole tube."
    ],
    "id": "me-i25-71",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q71",
    "prompt": "Constant-flux tube heating in the fully developed limit — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 30,
    "figure": "./me-artwork/ISRO2025-q71.svg",
    "key": "D",
    "figureAlt": "Original ISRO Mechanical 2025 question 71",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 72,
    "topic": "me-mechatronics",
    "answer": "B · Solenoid actuator",
    "steps": [
      "The required action is simple on/off engagement rather than precise continuous positioning.",
      "A solenoid converts coil excitation into a short linear stroke and can conveniently move a locking plunger.",
      "A stepper motor or proportional hydraulic actuator adds positioning or proportional-control capability not needed for the stated simple application.",
      "The most suitable listed actuator is therefore the solenoid, B."
    ],
    "id": "me-i25-72",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q72",
    "prompt": "Actuator selection for binary door-lock motion — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 30,
    "figure": "./me-artwork/ISRO2025-q72.svg",
    "key": "B",
    "figureAlt": "Original ISRO Mechanical 2025 question 72",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 73,
    "topic": "me-mechatronics",
    "answer": "C · Damping coefficient",
    "steps": [
      "A rigid body’s intrinsic mass properties include mass, the location of its center of mass or gravity under uniform gravity, and its inertia tensor.",
      "Those parameters determine translational and rotational inertia.",
      "A damping coefficient instead describes a dissipative force or torque law, usually associated with a joint, contact, bushing or other modeled interaction.",
      "It is not normally classified as an intrinsic rigid-body mass parameter, so choose C."
    ],
    "id": "me-i25-73",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q73",
    "prompt": "Rigid-body properties versus dissipative model parameters — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 31,
    "figure": "./me-artwork/ISRO2025-q73.svg",
    "key": "C",
    "figureAlt": "Original ISRO Mechanical 2025 question 73",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 74,
    "topic": "me-manufacturing",
    "answer": "D · Powdered polymers or metals",
    "steps": [
      "Selective laser sintering is a powder-bed additive process: a laser scans selected regions of a powder layer.",
      "Successive layers form a three-dimensional part as powder particles are thermally consolidated.",
      "Among the options, powdered polymers or metals identifies the powder feedstock family, D.",
      "Liquid photopolymer or UV-curable resin belongs to photopolymerization routes, while thermoplastic filament characterizes filament extrusion. Metal process names distinguish sintering and melting more carefully in detailed practice."
    ],
    "id": "me-i25-74",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q74",
    "prompt": "Feedstock in selective laser sintering — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 31,
    "figure": "./me-artwork/ISRO2025-q74.svg",
    "key": "D",
    "figureAlt": "Original ISRO Mechanical 2025 question 74",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 75,
    "topic": "me-manufacturing",
    "answer": "C · Stereolithography (SLA)",
    "steps": [
      "Identify both feedstock and physical mechanism: the material is a liquid resin and the UV laser cures it through photopolymerization.",
      "Stereolithography selectively solidifies liquid photosensitive resin layer by layer.",
      "FDM extrudes thermoplastic material, SLS processes a powder bed and EBM uses an electron beam to melt conductive powder.",
      "Therefore the described process is SLA, C."
    ],
    "id": "me-i25-75",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q75",
    "prompt": "UV-laser curing of liquid resin — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 31,
    "figure": "./me-artwork/ISRO2025-q75.svg",
    "key": "C",
    "figureAlt": "Original ISRO Mechanical 2025 question 75",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 76,
    "topic": "me-industrial",
    "answer": "D · 500 units",
    "steps": [
      "Contribution per unit is selling price minus variable cost: ₹300−₹200=₹100/unit.",
      "At break-even, total contribution exactly covers fixed cost: Q×₹100=₹50000.",
      "Q=50000/100=500 units.",
      "Choose D. The formula assumes the stated costs and price remain constant over the relevant volume range."
    ],
    "id": "me-i25-76",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q76",
    "prompt": "Break-even production quantity — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 32,
    "figure": "./me-artwork/ISRO2025-q76.svg",
    "key": "D",
    "figureAlt": "Original ISRO Mechanical 2025 question 76",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 77,
    "topic": "me-industrial",
    "answer": "C · ₹1000",
    "steps": [
      "Depreciable amount is purchase cost minus salvage value: ₹11000−₹2000=₹9000.",
      "For a 9-year life, the sum of year digits is 9×10/2=45.",
      "The fifth-year numerator is remaining life at the start of that year: 9−5+1=5.",
      "Fifth-year depreciation=₹9000×5/45=₹1000, C. Do not use the original purchase cost without removing salvage value."
    ],
    "id": "me-i25-77",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q77",
    "prompt": "Sum-of-years-digits depreciation in year five — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 32,
    "figure": "./me-artwork/ISRO2025-q77.svg",
    "key": "C",
    "figureAlt": "Original ISRO Mechanical 2025 question 77",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 78,
    "topic": "me-or",
    "answer": "B · 10.33 min",
    "steps": [
      "PERT expected duration uses the weighted three-point estimate t_e=(a+4m+b)/6.",
      "Substitute optimistic a=8, most likely m=10 and pessimistic b=14 min.",
      "t_e=(8+4×10+14)/6=62/6=10.3333 min.",
      "The listed rounded answer is 10.33 min, B; a simple unweighted mean is not the PERT formula."
    ],
    "id": "me-i25-78",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q78",
    "prompt": "PERT expected activity time — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 32,
    "figure": "./me-artwork/ISRO2025-q78.svg",
    "key": "B",
    "figureAlt": "Original ISRO Mechanical 2025 question 78",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 79,
    "topic": "me-machines",
    "answer": "B —80 teeth",
    "steps": [
      "For two standard external spur gears, pitch diameters are d 1=mz 1 and d 2=mz 2, with common module m.",
      "The centre distance is a=(d 1+d 2)/2=m(z 1+z 2)/2.",
      "Therefore z 1+z 2=2a/m=2×200/5=80. This result assumes the standard unmodified external pair intended by the question; internal gearing uses a diameter difference instead."
    ],
    "id": "me-i25-79",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q79",
    "prompt": "Tooth-count sum from module and centre distance — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 33,
    "figure": "./me-artwork/ISRO2025-q79.svg",
    "key": "B",
    "figureAlt": "Original ISRO Mechanical 2025 question 79",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 80,
    "topic": "me-heat",
    "answer": "B —720 parallel water passages (the official count)",
    "steps": [
      "The condensation duty is Q=ṁsteam hfg=2.73×2.34×10⁶=6.3882 MW. The largest allowed water temperature rise is 30−15=15 K; using that full rise minimizes the required water flow.",
      "The water mass-flow requirement is ṁwater=Q/[cp(30−15)]=6.3882×10⁶/(4181×15)=101.86 kg/s.",
      "One 19 mm diameter water passage at 0.5 m/s carries ρVA=998×0.5×π(0.019)²/4≈0.14148 kg/s. The number of simultaneous parallel passages is 101.86/0.14148=719.96, so round up to 720. This is the count used by the official key B.",
      "The two-pass wording creates a counting ambiguity:720 parallel passages per pass correspond to 1440 straight tube legs if each straight leg is counted separately, or 720 U-tubes if each tube supplies one leg to each pass. The listed answer 720 therefore uses the effective parallel-passage/U-tube convention; a two-pass straight-tube bundle’s total straight-tube count should not silently be called 720. The external h, viscosity and conductivity are not needed for this flow-area count, although they would enter a tube-length or surface-area design."
    ],
    "id": "me-i25-80",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q80",
    "prompt": "Cooling-water flow and the tube-count convention — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 33,
    "figure": "./me-artwork/ISRO2025-q80.svg",
    "key": "B",
    "figureAlt": "Original ISRO Mechanical 2025 question 80",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 81,
    "topic": "me-apt",
    "answer": "D · Sunday",
    "steps": [
      "Use Gregorian Zeller congruence h=[q+floor(13(m+1)/5)+K+floor(K/4)+floor(J/4)+5J] mod 7, with 0=Saturday and 1=Sunday.",
      "For 28 May 2006, q=28, m=5, K=6 and J=20; no January/February year adjustment is needed.",
      "The sum is 28+15+6+1+5+100=155, and 155 mod 7=1.",
      "Hence the day is Sunday, D."
    ],
    "id": "me-i25-81",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q81",
    "prompt": "Gregorian weekday calculation — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 34,
    "figure": "./me-artwork/ISRO2025-q81.svg",
    "key": "D",
    "figureAlt": "Original ISRO Mechanical 2025 question 81",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 83,
    "topic": "me-apt",
    "answer": "B — seventh floors have lifts",
    "steps": [
      "The stated implication is: if a building has more than three floors, then it has a lift.",
      "A seventh floor can occur only in a building with at least seven floors. Such a building satisfies the more-than-three-floor condition, so the conclusion about a lift applies.",
      "The implication does not say that shorter buildings lack lifts, nor that every floor of every building is lift-served. Under the ordinary intended reading of the options, only B must hold."
    ],
    "id": "me-i25-83",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q83",
    "prompt": "Applying a sufficient condition for a lift — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 35,
    "figure": "./me-artwork/ISRO2025-q83.svg",
    "key": "B",
    "figureAlt": "Original ISRO Mechanical 2025 question 83",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 84,
    "topic": "me-apt",
    "answer": "C · 64 m³",
    "steps": [
      "If every linear dimension scales by factor k, volume scales by k³.",
      "Each side is doubled, so k=2 and the volume multiplier is 2³=8.",
      "New volume=8×8=64 m³.",
      "Choose C. Doubling a side does not merely double the volume."
    ],
    "id": "me-i25-84",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q84",
    "prompt": "Volume scaling of a cube — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 35,
    "figure": "./me-artwork/ISRO2025-q84.svg",
    "key": "C",
    "figureAlt": "Original ISRO Mechanical 2025 question 84",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 85,
    "topic": "me-apt",
    "answer": "B · 45 litres",
    "steps": [
      "The original 45 litres is divided in sugar-solution:salt-solution ratio 1:2, giving 15 litres and 30 litres.",
      "Let x litres of sugar solution be added. Salt solution stays at 30 litres.",
      "The target ratio requires (15+x)/30=2/1, so 15+x=60.",
      "x=45 litres, B. The required addition differs from the final sugar-solution quantity of 60 litres."
    ],
    "id": "me-i25-85",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q85",
    "prompt": "Mixture ratio after adding one component — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 36,
    "figure": "./me-artwork/ISRO2025-q85.svg",
    "key": "B",
    "figureAlt": "Original ISRO Mechanical 2025 question 85",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 86,
    "topic": "me-apt",
    "answer": "B · Poisson distribution",
    "steps": [
      "A discrete random variable takes a countable set of values and is described by a probability mass function.",
      "The Poisson variable counts 0,1,2,… events, with probabilities P(X=k)=e^(−λ)λ^k/k!.",
      "Gaussian, Rayleigh and exponential distributions in their standard forms are continuous.",
      "Choose B. The paper uses “density function” loosely here; the precise discrete term is probability mass function."
    ],
    "id": "me-i25-86",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q86",
    "prompt": "Identifying a discrete probability distribution — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 36,
    "figure": "./me-artwork/ISRO2025-q86.svg",
    "key": "B",
    "figureAlt": "Original ISRO Mechanical 2025 question 86",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 87,
    "topic": "me-apt",
    "answer": "D · 210 pounds",
    "steps": [
      "Let the four weights be A, B, C and D. Total weight is A+B+C+D=450 and A+C+D=360.",
      "Subtract the second equation from the first to obtain B=90 pounds.",
      "Then A=150−90=60 and C=180−90=90 pounds.",
      "D=450−(60+90+90)=210 pounds, D. Check: A+C+D=60+90+210=360."
    ],
    "id": "me-i25-87",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q87",
    "prompt": "Solving coupled weight equations — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 37,
    "figure": "./me-artwork/ISRO2025-q87.svg",
    "key": "D",
    "figureAlt": "Original ISRO Mechanical 2025 question 87",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 88,
    "topic": "me-apt",
    "answer": "C · Either I or II follows, in the keyed syllogism convention",
    "steps": [
      "The two premises establish some book–table overlap and some table–mirror overlap, but do not determine whether those overlaps involve the same objects.",
      "A model with disjoint book and mirror groups satisfies the premises and makes conclusion II true; a model with a book that is also a mirror can also satisfy the premises and makes conclusion I true.",
      "Thus neither conclusion alone is forced by the premises, and both cannot be true together.",
      "However, “some mirrors are books” and “no book is a mirror” are exact logical complements: their disjunction is necessarily true.",
      "Accordingly, the keyed “either I or II” option is C. It should be understood as the complementary disjunction, not as a claim that one specified conclusion has independently been proved."
    ],
    "id": "me-i25-88",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q88",
    "prompt": "Complementary conclusions in a syllogism — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 37,
    "figure": "./me-artwork/ISRO2025-q88.svg",
    "key": "C",
    "figureAlt": "Original ISRO Mechanical 2025 question 88",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 89,
    "topic": "me-apt",
    "answer": "D · Neither I nor II follows",
    "steps": [
      "No woman teacher can play, and some woman teachers are athletes.",
      "The known overlap therefore gives some athletes who cannot play, not some athletes who can play.",
      "The premises say nothing establishing that male athletes can play.",
      "Neither positive conclusion is necessary, so choose D. An assertion may be possible in the real world without being logically supported by these premises."
    ],
    "id": "me-i25-89",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q89",
    "prompt": "Avoiding unsupported positive conclusions — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 38,
    "figure": "./me-artwork/ISRO2025-q89.svg",
    "key": "D",
    "figureAlt": "Original ISRO Mechanical 2025 question 89",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 90,
    "topic": "me-apt",
    "answer": "C — 39",
    "steps": [
      "Read clockwise from the printed 3: 3, 5, 8, 13, 22, ?. The successive increases so far are 2, 3, 5 and 9.",
      "The increases themselves grow by 1, 2 and 4, doubling each time. The next increase is therefore 9+8=17.",
      "The missing entry is 22+17=39. Equivalently, successive terms obey a_next=2a_current−k with k=1,2,3,4,5, which gives the same next value."
    ],
    "id": "me-i25-90",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q90",
    "prompt": "Number pattern around a divided circle — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 38,
    "figure": "./me-artwork/ISRO2025-q90.svg",
    "key": "C",
    "figureAlt": "Original ISRO Mechanical 2025 question 90",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 91,
    "topic": "me-apt",
    "answer": "B",
    "steps": [
      "The source string is ANS43Q12. Reflection in a vertical mirror reverses the left-to-right order of the characters: start from the original rightmost 2 and proceed through 1, Q, 3, 4, S, N, A.",
      "Each glyph must also be reflected horizontally; reversing the character order without mirroring the shapes is insufficient. In particular, check the handedness of the 2 and 3 and the side on which the Q tail appears.",
      "Comparing both reversed order and reflected glyphs with the original artwork identifies option B. There is no top-to-bottom inversion in a vertical mirror."
    ],
    "id": "me-i25-91",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q91",
    "prompt": "Mirror image of an alphanumeric string — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 39,
    "figure": "./me-artwork/ISRO2025-q91.svg",
    "key": "B",
    "figureAlt": "Original ISRO Mechanical 2025 question 91",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 92,
    "topic": "me-apt",
    "answer": "D — 50 players",
    "steps": [
      "Use the source diagram’s exclusive overlap counts: Football∩Cricket only=14; Football∩Basketball only=7; Cricket∩Basketball only=9; all three=5.",
      "Football only is 50−14−7−5=24. Cricket only is 40−14−9−5=12.",
      "Players in Football or Cricket but not Basketball consist of Football only, Cricket only and their overlap outside Basketball: 24+12+14=50. Do not count any of the three regions inside the Basketball circle."
    ],
    "id": "me-i25-92",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q92",
    "prompt": "Venn-diagram union excluding a third set — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 39,
    "figure": "./me-artwork/ISRO2025-q92.svg",
    "key": "D",
    "figureAlt": "Original ISRO Mechanical 2025 question 92",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 93,
    "topic": "me-apt",
    "answer": "D",
    "steps": [
      "Number the rows and columns of each small 3×3 grid from the top-left. Across each matrix row, the circle moves through columns 1, 2 and 3. Its inner row is top in the first matrix row, bottom in the second, and middle in the third.",
      "Thus the missing third-row, third-column box needs its circle at inner cell (2,3). Track the star independently: in the third matrix row it moves from (3,1) to (2,1), so the next star is at (1,1).",
      "Option D has a star at the top-left inner cell and a circle at the middle-right inner cell. Option C puts the circle on the top row, and B puts the star on the right, so neither fits both rules."
    ],
    "id": "me-i25-93",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q93",
    "prompt": "Independent circle and star motion in a matrix — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 40,
    "figure": "./me-artwork/ISRO2025-q93.svg",
    "key": "D",
    "figureAlt": "Original ISRO Mechanical 2025 question 93",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 94,
    "topic": "me-apt",
    "answer": "C",
    "steps": [
      "Each little box contains a 3-row, 4-column grid. Read the large matrix row by row. The filled square alternates between middle-row column 2 and middle-row column 3; the missing seventh box therefore needs column 2.",
      "The crossed square advances two perimeter cells anticlockwise each step. The visible sequence is top column 2, middle-left, bottom column 2, bottom-right, top-right, then top column 2 again.",
      "The missing next position is consequently the middle-left perimeter cell. Option C combines that cross position with a filled square in middle-row column 2 and also allows the following two supplied boxes to continue the same cycle."
    ],
    "id": "me-i25-94",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q94",
    "prompt": "Cross movement and alternating filled square — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 41,
    "figure": "./me-artwork/ISRO2025-q94.svg",
    "key": "C",
    "figureAlt": "Original ISRO Mechanical 2025 question 94",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  },
  {
    "number": 95,
    "topic": "me-apt",
    "answer": "A",
    "steps": [
      "The first frame contains a three-square vertical chain on the left. Each new frame adds one square at the chain’s advancing end: first bottom-middle, then bottom-right, then middle-right.",
      "At every step the colours of all existing squares reverse. Thus the frame after the fourth needs the existing left column to become black–white–black, the bottom-middle to become white, and middle-right to become white.",
      "The next added square is top-right and is black, extending the alternating chain upward on the right. This seven-square arrangement matches option A; option C incorrectly adds a central square and changes the chain geometry."
    ],
    "id": "me-i25-95",
    "exam": "isro",
    "paperId": "me-isro-2025",
    "ref": "ISRO Mechanical 2025 · Series A · Q95",
    "prompt": "Growing perimeter chain with alternating colours — solve the original question reproduced below.",
    "file": "me/ISRO-ME2025.pdf",
    "page": 41,
    "figure": "./me-artwork/ISRO2025-q95.svg",
    "key": "A",
    "figureAlt": "Original ISRO Mechanical 2025 question 95",
    "figureCaption": "Original English question artwork · open full size to zoom",
    "sources": [
      "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_Dec/mechanical02_291225.pdf"
    ],
    "response": {
      "type": "MCQ",
      "choices": [
        "Option A in source",
        "Option B in source",
        "Option C in source",
        "Option D in source"
      ]
    }
  }
];
export const meIsroKeys = {"1": "B", "2": "D", "3": "C", "4": "D", "5": "B", "6": "B", "7": "A", "8": "C", "9": "A", "10": "D", "11": "C", "12": "D", "13": "B", "14": "B", "15": "B", "16": "C", "17": "A", "18": "C", "19": "A", "20": "B", "21": "B", "22": "B", "23": "D", "24": "B", "25": "C", "26": "C", "27": "A", "28": "C", "29": "B", "30": "A", "31": "D", "32": "A", "33": "A", "34": "C", "35": "D", "36": "D", "37": "B", "38": "A", "39": "A", "40": "C", "41": "C", "42": "D", "43": "B", "44": "B", "45": "D", "46": "C", "47": "C", "48": "D", "49": "B", "50": "B", "51": "B", "52": "B", "53": "D", "54": "A", "55": "B", "56": "A", "57": "B", "58": "A", "59": "B", "60": "A", "61": "B", "62": "C", "63": "C", "64": "A", "65": "C", "66": "C", "67": "C", "68": "D", "69": "A", "70": "D", "71": "D", "72": "B", "73": "C", "74": "D", "75": "C", "76": "D", "77": "C", "78": "B", "79": "B", "80": "B", "81": "D", "82": "X", "83": "B", "84": "C", "85": "B", "86": "B", "87": "D", "88": "C", "89": "D", "90": "C", "91": "B", "92": "D", "93": "D", "94": "C", "95": "A"};
