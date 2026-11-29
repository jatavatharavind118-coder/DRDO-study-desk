export const subjects = [
  {
    "id": "me-math",
    "name": "Engineering Mathematics",
    "scope": "Linear algebra; calculus and vector analysis; differential equations; complex variables; probability; numerical methods",
    "sources": [
      "https://gate2026.iitg.ac.in/doc/GATE2026_Syllabus/ME_2026_Syllabus.pdf"
    ],
    "topics": [
      {
        "title": "Matrices, rank and eigenvalues",
        "theory": "A matrix represents a linear map. Row reduction identifies independent equations and the rank; a linear system is consistent only when its coefficient and augmented matrices have equal rank. Full column rank gives a unique solution when consistent. An eigenvector retains its direction under the map, scaled by its eigenvalue. Similar matrices share eigenvalues but need not share entries. Symmetric real matrices have real eigenvalues and orthogonal eigenvectors for distinct eigenvalues.",
        "formula": "det(A − λI)=0; rank(A)=rank([A|b])",
        "symbols": "A: square matrix; λ: eigenvalue; I: identity; b: forcing vector",
        "derivation": "Av=λv implies (A−λI)v=0. A nonzero v exists only if A−λI is singular, so its determinant vanishes. For a 2×2 matrix the characteristic polynomial is λ²−tr(A)λ+det(A).",
        "example": {
          "problem": "Find the eigenvalues of A=[[2,1],[1,2]].",
          "steps": [
            "Form det(A−λI)=(2−λ)²−1",
            "Set λ²−4λ+3=0",
            "Factor (λ−1)(λ−3)=0"
          ],
          "answer": "1 and 3"
        },
        "trap": "A zero determinant signals at least one zero eigenvalue; it does not mean every eigenvalue is zero.",
        "terms": [
          [
            "Rank",
            "Number of independent rows or columns"
          ],
          [
            "Eigenvector",
            "Nonzero vector whose direction is preserved by a linear map"
          ],
          [
            "Trace",
            "Sum of diagonal entries"
          ]
        ],
        "quiz": [
          {
            "question": "A diagonal matrix has entries 2, 5, 7. Its determinant is?",
            "correct": "70",
            "distractors": [
              "14",
              "35",
              "0"
            ],
            "reason": "The determinant of a diagonal matrix is the product 2×5×7.",
            "difficulty": "Foundation"
          },
          {
            "question": "Which condition gives a unique solution to n consistent equations in n unknowns?",
            "correct": "rank(A)=n",
            "distractors": [
              "rank(A)=0",
              "det(A)=0",
              "rank(A)<n"
            ],
            "reason": "Full rank makes A invertible.",
            "difficulty": "Foundation"
          },
          {
            "question": "Eigenvalues of a triangular matrix are?",
            "correct": "Its diagonal entries",
            "distractors": [
              "Its row sums always",
              "Its off-diagonal entries",
              "Always zero"
            ],
            "reason": "The characteristic determinant is the product of the diagonal factors.",
            "difficulty": "Application"
          },
          {
            "question": "If eigenvalues are 2 and 3, what is tr(A²)?",
            "correct": "13",
            "distractors": [
              "5",
              "6",
              "25"
            ],
            "reason": "Eigenvalues of A² are 4 and 9, whose sum is its trace.",
            "difficulty": "Application"
          },
          {
            "question": "A has rank 2 and [A with b appended] has rank 3. The system is?",
            "correct": "Inconsistent",
            "distractors": [
              "Uniquely solvable",
              "Infinitely solvable",
              "Homogeneous"
            ],
            "reason": "An added independent constraint contradicts the original coefficient space.",
            "difficulty": "Challenge"
          }
        ]
      },
      {
        "title": "Differential, integral and multivariable calculus",
        "theory": "A derivative measures local change; an integral accumulates signed contributions. At an interior stationary point all first partial derivatives vanish. For two variables, the Hessian determinant classifies nondegenerate stationary points: positive with fxx positive gives a minimum, positive with fxx negative a maximum, and negative a saddle. Taylor expansion approximates a smooth function locally, with a remainder that limits accuracy. Fourier series represents periodic functions using orthogonal harmonics; even functions need cosine terms and odd functions need sine terms.",
        "formula": "df=fx dx+fy dy; D=fxx fyy−fxy²; f(a+h)=f(a)+hf′(a)+h²f″(a)/2+…",
        "symbols": "fx: partial derivative; D: Hessian determinant; h: small increment",
        "derivation": "The total differential follows by independently perturbing both coordinates and discarding terms of second and higher order. The Hessian quadratic form determines whether every small displacement raises or lowers f.",
        "example": {
          "problem": "Classify f(x,y)=x²+2y²−4x+8y.",
          "steps": [
            "Solve fx=2x−4=0 and fy=4y+8=0",
            "The stationary point is (2,−2)",
            "fxx=2, fyy=4, fxy=0, giving D=8>0",
            "Since fxx>0, the point is a strict minimum"
          ],
          "answer": "Minimum at (2,−2), value −12"
        },
        "trap": "A vanishing first derivative alone does not prove a maximum or minimum; D=0 needs further analysis.",
        "terms": [
          [
            "Stationary point",
            "Point with zero first partial derivatives"
          ],
          [
            "Hessian",
            "Matrix of second partial derivatives"
          ],
          [
            "Fourier coefficient",
            "Projection of a periodic function onto a harmonic"
          ]
        ],
        "quiz": [
          {
            "question": "What is the derivative of ln x for x>0?",
            "correct": "1/x",
            "distractors": [
              "x",
              "ln x",
              "−1/x²"
            ],
            "reason": "Differentiate the natural logarithm.",
            "difficulty": "Foundation"
          },
          {
            "question": "An odd function on a symmetric interval has which Fourier harmonics?",
            "correct": "Sine terms",
            "distractors": [
              "Cosine terms only",
              "Only a constant",
              "No representation"
            ],
            "reason": "Its product with a cosine is odd, so cosine coefficients vanish.",
            "difficulty": "Foundation"
          },
          {
            "question": "Evaluate the integral of 3x² from 0 to 2.",
            "correct": "8",
            "distractors": [
              "4",
              "12",
              "6"
            ],
            "reason": "An antiderivative is x³, giving 8−0.",
            "difficulty": "Application"
          },
          {
            "question": "For f=x²−y² at the origin, the stationary point is a?",
            "correct": "Saddle",
            "distractors": [
              "Minimum",
              "Maximum",
              "Flat minimum"
            ],
            "reason": "The Hessian determinant is 2×(−2)=−4.",
            "difficulty": "Application"
          },
          {
            "question": "For f=x²y, what is df at (2,3)?",
            "correct": "12 dx+4 dy",
            "distractors": [
              "4 dx+12 dy",
              "6 dx+2 dy",
              "12 dx+6 dy"
            ],
            "reason": "fx=2xy=12 and fy=x²=4 at the specified point.",
            "difficulty": "Challenge"
          }
        ]
      },
      {
        "title": "Vector calculus and integral theorems",
        "theory": "The gradient points toward the fastest increase of a scalar field. Divergence measures local outward flux density and curl measures local circulation. Gauss converts a closed-surface flux integral to a volume integral of divergence. Stokes converts circulation around an oriented boundary into the flux of curl through its spanning surface. Green is the planar circulation form. Orient the boundary by the right-hand rule. These relations require sufficiently smooth fields on the relevant region.",
        "formula": "∇·F=∂Fx/∂x+∂Fy/∂y+∂Fz/∂z; ∮ F·n dS=∫∇·F dV",
        "symbols": "F: vector field; n: outward unit normal; ∇: spatial derivative operator",
        "derivation": "Divide a volume into small cells. Fluxes on shared interior faces cancel because the normals oppose. Only the outside flux survives, while each cell contribution tends to divergence times volume.",
        "example": {
          "problem": "Find outward flux of F=(x,y,z) through a sphere of radius 2.",
          "steps": [
            "Compute divergence as 1+1+1=3",
            "Sphere volume is (4/3)π(2³)=32π/3",
            "Apply Gauss to obtain 3×32π/3"
          ],
          "answer": "32π"
        },
        "trap": "Gauss requires a closed surface. For an open surface include the missing closure or integrate directly.",
        "terms": [
          [
            "Gradient",
            "Vector of scalar-field spatial derivatives"
          ],
          [
            "Divergence",
            "Local net outward flux per unit volume"
          ],
          [
            "Curl",
            "Local circulation density"
          ]
        ],
        "quiz": [
          {
            "question": "The gradient of x²+y² is?",
            "correct": "2x i+2y j",
            "distractors": [
              "x i+y j",
              "2 i+2 j",
              "0"
            ],
            "reason": "Differentiate with respect to each coordinate.",
            "difficulty": "Foundation"
          },
          {
            "question": "Which theorem relates closed-surface flux to volume divergence?",
            "correct": "Gauss",
            "distractors": [
              "Stokes only",
              "Rolle",
              "Cauchy integral formula"
            ],
            "reason": "Gauss is the divergence theorem.",
            "difficulty": "Foundation"
          },
          {
            "question": "For F=(−y,x,0), the z component of curl is?",
            "correct": "2",
            "distractors": [
              "0",
              "1",
              "−2"
            ],
            "reason": "Compute ∂Fy/∂x−∂Fx/∂y=1−(−1).",
            "difficulty": "Application"
          },
          {
            "question": "A constant vector field has divergence?",
            "correct": "0",
            "distractors": [
              "1",
              "Its magnitude",
              "Infinity"
            ],
            "reason": "Every spatial derivative of its components is zero.",
            "difficulty": "Application"
          },
          {
            "question": "For φ=x²+y²+z², the outward normal derivative on a sphere of radius R is?",
            "correct": "2R",
            "distractors": [
              "R²",
              "0",
              "6R"
            ],
            "reason": "The gradient is 2r and its dot product with radial unit normal is 2R.",
            "difficulty": "Challenge"
          }
        ]
      },
      {
        "title": "Ordinary and partial differential equations",
        "theory": "A differential equation relates a function to its derivatives. First-order linear equations use an integrating factor. Constant-coefficient homogeneous equations use roots of a characteristic polynomial; repeated roots require a polynomial multiplier. Initial values set constants at one independent-variable point; boundary values constrain different positions. A Cauchy–Euler equation is reduced by x=eᵗ. Separation of variables turns heat, wave and Laplace equations into ordinary equations linked by boundary conditions.",
        "formula": "y′+p(x)y=q(x); μ=e^(∫p dx); (μy)′=μq; ℒ[y′]=sY−y(0)",
        "symbols": "μ: integrating factor; Y: Laplace transform; s: transform variable",
        "derivation": "Multiplying by μ works because μ′=pμ. The left side becomes the derivative of μy by the product rule, allowing a direct integral. In Laplace form derivatives become algebraic terms plus initial data.",
        "example": {
          "problem": "Solve y′+2y=4 with y(0)=0.",
          "steps": [
            "Use integrating factor e^(2t)",
            "Integrate (e^(2t)y)′=4e^(2t)",
            "Obtain y=2+Ce^(−2t)",
            "Apply y(0)=0 to find C=−2"
          ],
          "answer": "y=2(1−e^(−2t))"
        },
        "trap": "Do not omit the initial-value terms when transforming a derivative.",
        "terms": [
          [
            "Integrating factor",
            "Multiplier converting a first-order linear equation to an exact product derivative"
          ],
          [
            "Characteristic root",
            "Exponent rate in a homogeneous constant-coefficient solution"
          ],
          [
            "Boundary condition",
            "Constraint imposed at a domain boundary"
          ]
        ],
        "quiz": [
          {
            "question": "The general solution of y′=3y is?",
            "correct": "Ce^(3x)",
            "distractors": [
              "3x+C",
              "Cx³",
              "Ce^(−3x)"
            ],
            "reason": "Exponential differentiation reproduces 3y.",
            "difficulty": "Foundation"
          },
          {
            "question": "A repeated root r of multiplicity 2 produces which independent pair?",
            "correct": "e^(rx), x e^(rx)",
            "distractors": [
              "e^(rx), 2e^(rx)",
              "sin rx, cos rx always",
              "1, x always"
            ],
            "reason": "The factor x supplies the second independent solution.",
            "difficulty": "Foundation"
          },
          {
            "question": "What is ℒ[1] for positive real s?",
            "correct": "1/s",
            "distractors": [
              "s",
              "1",
              "1/s²"
            ],
            "reason": "Integrate e^(−st) from 0 to infinity.",
            "difficulty": "Application"
          },
          {
            "question": "For u_t=αu_xx, α has units?",
            "correct": "m²/s",
            "distractors": [
              "m/s²",
              "1/s",
              "m² s"
            ],
            "reason": "Both sides must have matching time and space dimensions.",
            "difficulty": "Application"
          },
          {
            "question": "Solve y″+4y=0 with y(0)=1 and y′(0)=0.",
            "correct": "cos 2t",
            "distractors": [
              "sin 2t",
              "e^(−2t)",
              "cos 4t"
            ],
            "reason": "The roots are ±2i; the initial slope eliminates the sine term.",
            "difficulty": "Challenge"
          }
        ]
      },
      {
        "title": "Complex variables, probability and statistics",
        "theory": "Analytic complex functions are differentiable throughout a neighbourhood. For f=u+iv, the Cauchy–Riemann equations with continuous first partial derivatives provide a local analytic test. Taylor series uses nonnegative powers near regular points; Laurent series also admits negative powers near isolated singularities. Conditional probability restricts the sample space. Independent repeated Bernoulli trials produce a binomial distribution; rare independent arrivals at constant mean rate are modeled by Poisson. A normal variable is standardized by subtracting its mean and dividing by standard deviation.",
        "formula": "ux=vy, uy=−vx; P(A|B)=P(A∩B)/P(B); Var(X)=E[X²]−E[X]²",
        "symbols": "u,v: real and imaginary parts; E: expectation; Var: variance",
        "derivation": "Conditional probability renormalizes probabilities within B. For independent Bernoulli indicators Xi, the sum has mean np and variance np(1−p) because covariance terms vanish.",
        "example": {
          "problem": "A fair coin is tossed three times. Find the probability of exactly two heads and the variance of head count.",
          "steps": [
            "There are C(3,2)=3 favourable sequences",
            "Each sequence has probability (1/2)³=1/8",
            "Use np(1−p)=3×1/2×1/2 for variance"
          ],
          "answer": "P=3/8; variance=3/4"
        },
        "trap": "Independence and mutual exclusivity are different; two nonzero disjoint events cannot be independent.",
        "terms": [
          [
            "Analytic function",
            "Complex function differentiable in a neighbourhood"
          ],
          [
            "Conditional probability",
            "Probability after restricting to a specified event"
          ],
          [
            "Variance",
            "Expected squared deviation from the mean"
          ]
        ],
        "quiz": [
          {
            "question": "For f(z)=z², u(x,y) equals?",
            "correct": "x²−y²",
            "distractors": [
              "x²+y²",
              "2xy",
              "x+y"
            ],
            "reason": "Expand (x+iy)²=x²−y²+2ixy.",
            "difficulty": "Foundation"
          },
          {
            "question": "A Poisson variable with mean 4 has variance?",
            "correct": "4",
            "distractors": [
              "2",
              "16",
              "0.25"
            ],
            "reason": "Poisson mean and variance are both λ.",
            "difficulty": "Foundation"
          },
          {
            "question": "If independent P(A)=0.2 and P(B)=0.3, P(A∩B) is?",
            "correct": "0.06",
            "distractors": [
              "0.5",
              "0.1",
              "0.6"
            ],
            "reason": "Multiply probabilities for independent events.",
            "difficulty": "Application"
          },
          {
            "question": "For X normal with mean 10 and standard deviation 2, X=14 has standardized value?",
            "correct": "2",
            "distractors": [
              "4",
              "7",
              "−2"
            ],
            "reason": "Use (14−10)/2.",
            "difficulty": "Application"
          },
          {
            "question": "For equally likely values 1 and 3, what is Var(X)?",
            "correct": "1",
            "distractors": [
              "2",
              "4",
              "0"
            ],
            "reason": "Mean is 2 and squared deviations are both 1.",
            "difficulty": "Challenge"
          }
        ]
      },
      {
        "title": "Numerical roots, quadrature and ODE integration",
        "theory": "Numerical methods approximate solutions with explicit error and stability limits. Bisection keeps a sign-changing bracket and converges linearly for continuous functions. Newton uses a local tangent and may fail near a zero derivative or with a poor initial guess. Trapezoidal quadrature replaces each panel by a straight line; Simpson uses quadratic interpolation and requires an even number of equal panels in its composite form. Explicit Euler advances an ODE with the slope at the start of the step.",
        "formula": "x(n+1)=xn−f(xn)/f′(xn); I≈h(f0+4f1+f2)/3; y(n+1)=yn+h f(tn,yn)",
        "symbols": "h: step or panel width; xn: current root estimate; f: residual or ODE slope as appropriate",
        "derivation": "Newton follows from 0≈f(xn)+f′(xn)(x(n+1)−xn). Simpson weights arise by integrating the quadratic interpolating three equally spaced samples. Euler truncates the Taylor expansion after its first derivative term.",
        "example": {
          "problem": "Apply one Newton iteration to x²−2=0 starting at x0=1.5.",
          "steps": [
            "Evaluate f(1.5)=0.25",
            "Evaluate f′(1.5)=3",
            "Compute x1=1.5−0.25/3"
          ],
          "answer": "x1=1.4166667"
        },
        "trap": "A small Newton step does not by itself guarantee a small residual; inspect f and convergence.",
        "terms": [
          [
            "Bisection",
            "Bracket-halving root method"
          ],
          [
            "Truncation error",
            "Error caused by dropping terms in an approximation"
          ],
          [
            "Step stability",
            "Bounded error amplification under repeated numerical steps"
          ]
        ],
        "quiz": [
          {
            "question": "One bisection step changes the bracket width by a factor of?",
            "correct": "1/2",
            "distractors": [
              "2",
              "1/4",
              "1"
            ],
            "reason": "The midpoint retains one half of the old bracket.",
            "difficulty": "Foundation"
          },
          {
            "question": "Composite Simpson 1/3 rule requires how many equal panels?",
            "correct": "An even number",
            "distractors": [
              "An odd number only",
              "Exactly one",
              "Any fractional number"
            ],
            "reason": "Each quadratic panel spans two subintervals.",
            "difficulty": "Foundation"
          },
          {
            "question": "A trapezoid for ∫0¹ x dx gives?",
            "correct": "0.5",
            "distractors": [
              "1",
              "0",
              "0.25"
            ],
            "reason": "Use (1−0)(f(0)+f(1))/2.",
            "difficulty": "Application"
          },
          {
            "question": "Euler with h=0.1 for y′=y and y0=1 gives y1=?",
            "correct": "1.1",
            "distractors": [
              "e^0.1 exactly",
              "0.9",
              "1.01"
            ],
            "reason": "Advance y1=1+0.1×1.",
            "difficulty": "Application"
          },
          {
            "question": "For Euler on y′=−10y, which positive step is asymptotically stable?",
            "correct": "0<h<0.2",
            "distractors": [
              "h>0.2",
              "Any h>0",
              "h=1 only"
            ],
            "reason": "The amplification factor 1−10h must have magnitude below 1.",
            "difficulty": "Challenge"
          }
        ]
      },
      {
        "title": "Fourier series, heat equation and wave modes",
        "theory": "Orthogonal sine and cosine functions decompose a periodic load or an initial temperature distribution into independent spatial harmonics. Boundary conditions select admissible modes: a rod held at zero temperature at both ends has sine modes, while insulated ends select zero-gradient modes. Diffusion smooths spatial variations because high-wavenumber temperature modes decay fastest. The wave equation instead has oscillating time factors. Laplace’s equation describes steady conduction and other source-free potentials.",
        "formula": "uheat=Σbn sin(nπx/L)e^(−α(nπ/L)²t); uwave,n=sin(nπx/L)[An cos(cnπt/L)+Bn sin(cnπt/L)]",
        "symbols": "α: thermal diffusivity; c: wave speed; n: positive mode integer; L: length",
        "derivation": "Set u=X(x)T(t) in ut=αuxx. Divide by αXT to obtain T′/(αT)=X″/X=−λ. Zero endpoint temperatures give X=sin(nπx/L), λ=(nπ/L)² and T=e^(−αλt).",
        "example": {
          "problem": "For a zero-end-temperature rod with L=1 m and α=0.01 m²/s, find the e-folding time of its second temperature mode.",
          "steps": [
            "The second wavenumber is 2π/L=2π",
            "Decay rate is α(2π)²=0.04π² per second",
            "E-folding time is inverse decay rate"
          ],
          "answer": "2.533 s"
        },
        "trap": "Do not impose zero temperature when the actual boundary is insulated; insulated boundaries require zero normal gradient.",
        "terms": [
          [
            "Eigenmode",
            "Spatial pattern satisfying homogeneous boundary conditions"
          ],
          [
            "Diffusivity",
            "Coefficient controlling the rate of temperature smoothing"
          ],
          [
            "Orthogonality",
            "Zero inner product between distinct basis modes"
          ]
        ],
        "quiz": [
          {
            "question": "For zero temperatures at x=0,L, which spatial mode fits?",
            "correct": "sin(nπx/L)",
            "distractors": [
              "cos(nπx/L) alone",
              "e^x alone",
              "A nonzero constant"
            ],
            "reason": "The sine vanishes at both endpoints for integer n.",
            "difficulty": "Foundation"
          },
          {
            "question": "Higher heat-equation modes decay how relative to lower modes?",
            "correct": "Faster",
            "distractors": [
              "Slower",
              "At the same rate always",
              "They grow"
            ],
            "reason": "Decay rate scales as n².",
            "difficulty": "Foundation"
          },
          {
            "question": "The steady source-free heat equation in two dimensions is?",
            "correct": "uxx+uyy=0",
            "distractors": [
              "ut=0 only with no spatial condition",
              "utt=ux",
              "ux+uy=1"
            ],
            "reason": "Steady diffusion reduces to Laplace equation.",
            "difficulty": "Application"
          },
          {
            "question": "For a string wave speed c and length L fixed at both ends, fundamental frequency is?",
            "correct": "c/(2L)",
            "distractors": [
              "c/L",
              "2c/L",
              "L/c"
            ],
            "reason": "The fundamental wavelength is 2L.",
            "difficulty": "Application"
          },
          {
            "question": "Doubling the heat-mode integer n changes its e-folding time by factor?",
            "correct": "1/4",
            "distractors": [
              "1/2",
              "2",
              "4"
            ],
            "reason": "The time constant is inverse α(nπ/L)².",
            "difficulty": "Challenge"
          }
        ]
      },
      {
        "title": "Complex integration, series and numerical linear algebra",
        "theory": "Complex integration depends on analyticity in the enclosed region. Cauchy’s theorem makes a closed contour integral zero for analytic functions on a simply connected region; isolated poles change the result. The Cauchy integral formula recovers a function value from a contour that winds once counterclockwise about a regular point. A Laurent coefficient of (z−a)⁻¹ is the residue, allowing contour integrals to be found from enclosed singularities. In numerical linear algebra, partial pivoting avoids dividing by unnecessarily small pivots, although conditioning remains a property of the problem itself.",
        "formula": "∮f(z)/(z−a) dz=2πi f(a); ∮g dz=2πi ΣRes(g); Ax=b",
        "symbols": "a: point inside contour; Res: residue; A: coefficient matrix; b: right-hand side",
        "derivation": "Expand an analytic f around a. Integrating powers around a closed circle makes every integer-power term vanish except (z−a)⁻¹, whose integral is 2πi. This identifies the residue contribution. Gaussian elimination creates an upper triangular system by row operations and back substitution.",
        "example": {
          "problem": "Evaluate ∮ dz/(z−2) around |z|=3 counterclockwise.",
          "steps": [
            "The simple pole at z=2 lies inside the contour",
            "Its residue is 1",
            "Counterclockwise winding is +1",
            "Multiply by 2πi"
          ],
          "answer": "2πi"
        },
        "trap": "A pole outside the contour contributes nothing; clockwise orientation reverses the sign.",
        "terms": [
          [
            "Residue",
            "Coefficient of inverse first power in a local Laurent expansion"
          ],
          [
            "Pivoting",
            "Reordering rows or columns to improve numerical elimination"
          ],
          [
            "Condition number",
            "Sensitivity measure for a problem under perturbation"
          ]
        ],
        "quiz": [
          {
            "question": "For analytic f inside a simple closed contour, ∮f(z) dz equals?",
            "correct": "0",
            "distractors": [
              "2π always",
              "1",
              "Infinity"
            ],
            "reason": "Cauchy theorem applies when there are no enclosed singularities.",
            "difficulty": "Foundation"
          },
          {
            "question": "The residue of 3/(z−1) at z=1 is?",
            "correct": "3",
            "distractors": [
              "1",
              "0",
              "−3"
            ],
            "reason": "It is the coefficient of (z−1)⁻¹.",
            "difficulty": "Foundation"
          },
          {
            "question": "Changing contour orientation from counterclockwise to clockwise does what to its integral?",
            "correct": "Reverses its sign",
            "distractors": [
              "Leaves it unchanged always",
              "Squares it",
              "Makes every integral zero"
            ],
            "reason": "Traversal direction changes the line-element sign.",
            "difficulty": "Application"
          },
          {
            "question": "Partial row pivoting chooses a pivot based on which criterion in its column?",
            "correct": "A large available absolute value",
            "distractors": [
              "The smallest nonzero magnitude",
              "The first row always",
              "An arbitrary complex phase only"
            ],
            "reason": "Avoiding tiny divisors reduces roundoff amplification.",
            "difficulty": "Application"
          },
          {
            "question": "Can pivoting eliminate an intrinsically ill-conditioned system’s sensitivity?",
            "correct": "No",
            "distractors": [
              "Yes in every case",
              "Only by changing its solution to zero",
              "Conditioning is unrelated to data"
            ],
            "reason": "Pivoting improves algorithmic stability but cannot change the underlying sensitivity without reformulation.",
            "difficulty": "Challenge"
          }
        ]
      }
    ],
    "interview": [
      {
        "prompt": "Why can a nonsymmetric matrix have complex eigenvalues even when its entries are real?",
        "answer": "Its characteristic polynomial has real coefficients, so nonreal roots occur in conjugate pairs. Real entries alone do not impose the symmetric-matrix spectral theorem. A planar rotation is a simple example.",
        "follow": "What property makes all eigenvalues of a real symmetric matrix real?"
      },
      {
        "prompt": "How do you decide whether a numerical answer is trustworthy?",
        "answer": "Check dimensions, residuals, convergence under step refinement and an independent limiting case. A solver success flag or many printed digits do not establish accuracy.",
        "follow": "What happens if roundoff dominates as the step becomes too small?"
      }
    ]
  },
  {
    "id": "me-mechanics",
    "name": "Engineering Mechanics",
    "scope": "Free-body diagrams; equilibrium; friction; trusses; particle and rigid-body dynamics; work, momentum and generalized coordinates",
    "sources": [
      "https://gate2026.iitg.ac.in/doc/GATE2026_Syllabus/ME_2026_Syllabus.pdf"
    ],
    "topics": [
      {
        "title": "Free-body diagrams, equilibrium and centroids",
        "theory": "A free-body diagram isolates one body and replaces every contact by the appropriate reaction. A planar rigid body has three independent equilibrium equations. A pin can transmit two force components; an ideal roller transmits one normal force; a fixed support also transmits a couple. Couples have the same moment about every point. Distributed loads are replaced by their resultant acting through the load centroid. Geometric centroids equal mass centres only at uniform density.",
        "formula": "ΣFx=0; ΣFy=0; ΣMz=0; x̄=∫x dA/A",
        "symbols": "F: force; M: moment; A: area; x̄: centroid coordinate",
        "derivation": "Taking moments about a support eliminates its unknown reactions and reduces the equation count. A distributed load w(x) has resultant ∫w dx and line of action xR=∫xw dx/∫w dx.",
        "example": {
          "problem": "A 4 m simply supported beam carries 12 kN at 1 m from its left end. Find the reactions.",
          "steps": [
            "Moment balance about the left support gives RB×4=12×1",
            "Therefore RB=3 kN",
            "Vertical balance gives RA+3=12"
          ],
          "answer": "RA=9 kN upward, RB=3 kN upward"
        },
        "trap": "Do not add internal action–reaction pairs to an isolated whole-body diagram.",
        "terms": [
          [
            "Free-body diagram",
            "Isolated body showing all external forces and couples"
          ],
          [
            "Couple",
            "Equal opposite parallel forces with a pure moment"
          ],
          [
            "Centroid",
            "First-moment weighted geometric centre"
          ]
        ],
        "quiz": [
          {
            "question": "An ideal planar roller support supplies how many reaction unknowns?",
            "correct": "1",
            "distractors": [
              "2",
              "3",
              "0"
            ],
            "reason": "A frictionless roller resists only motion normal to its support.",
            "difficulty": "Foundation"
          },
          {
            "question": "A pure couple moment depends on the reference point how?",
            "correct": "It is independent",
            "distractors": [
              "It scales with distance",
              "It vanishes at the centroid",
              "It reverses at the origin"
            ],
            "reason": "Net force is zero, so shifting the reference does not change the moment.",
            "difficulty": "Foundation"
          },
          {
            "question": "A uniform 6 kN/m load over 2 m has resultant?",
            "correct": "12 kN at its midpoint",
            "distractors": [
              "3 kN at an end",
              "6 kN at its midpoint",
              "12 kN at an end"
            ],
            "reason": "Integrate the constant load and locate its centroid.",
            "difficulty": "Application"
          },
          {
            "question": "A triangular load increasing from zero to w0 over L acts where from the zero end?",
            "correct": "2L/3",
            "distractors": [
              "L/3",
              "L/2",
              "L"
            ],
            "reason": "The area centroid is closer to the larger end.",
            "difficulty": "Application"
          },
          {
            "question": "A force (3i+4j) N acts at r=2i m. Its moment about the origin is?",
            "correct": "8 k N·m",
            "distractors": [
              "6 k N·m",
              "−8 k N·m",
              "10 k N·m"
            ],
            "reason": "The cross product r×F is 2×4 in the positive k direction.",
            "difficulty": "Challenge"
          }
        ]
      },
      {
        "title": "Dry friction, belts and screw jacks",
        "theory": "Static friction is a reaction that adjusts up to μsN; it reaches this limit only at impending slip. Kinetic friction opposes relative sliding. The friction angle satisfies tan φ=μ. Belt tension changes continuously over a rough pulley; at incipient slipping a flat belt obeys Ttight/Tslack=e^(μθ), with θ in radians and centrifugal effects neglected. A square-thread screw acts like an inclined plane wrapped around a cylinder; self-locking occurs when the friction angle exceeds the lead angle.",
        "formula": "|Fs|≤μsN; Ttight/Tslack=e^(μθ); raising torque=Wr tan(φ+α)",
        "symbols": "N: normal reaction; μ: friction coefficient; θ: wrap in radians; W: axial load; r: mean thread radius; α: lead angle",
        "derivation": "For a small belt element dθ, radial equilibrium gives dN≈T dθ. Tangential balance at limiting friction gives dT=μT dθ. Integrating dT/T yields the exponential tension ratio.",
        "example": {
          "problem": "A flat belt has wrap π rad, μ=0.2 and slack tension 100 N. Find the limiting tight tension.",
          "steps": [
            "Use Ttight/Tslack=e^(μθ)",
            "Substitute e^(0.2π)=1.8745",
            "Multiply by 100 N"
          ],
          "answer": "187.45 N"
        },
        "trap": "Friction is not automatically μN; below impending motion solve for the required value first.",
        "terms": [
          [
            "Impending motion",
            "State immediately before relative sliding begins"
          ],
          [
            "Friction angle",
            "Angle whose tangent is the friction coefficient"
          ],
          [
            "Self-locking screw",
            "Screw that does not lower its load without applied torque"
          ]
        ],
        "quiz": [
          {
            "question": "A block at rest requires 5 N friction, while μsN=8 N. Actual friction is?",
            "correct": "5 N",
            "distractors": [
              "8 N",
              "0 N",
              "13 N"
            ],
            "reason": "Static friction supplies the value required for equilibrium within its limit.",
            "difficulty": "Foundation"
          },
          {
            "question": "The belt-wrap angle must be entered in?",
            "correct": "Radians",
            "distractors": [
              "Degrees directly",
              "Revolutions directly",
              "Metres"
            ],
            "reason": "The exponential belt relation uses a dimensionless radian angle.",
            "difficulty": "Foundation"
          },
          {
            "question": "For μ=0.5, limiting friction angle has tangent?",
            "correct": "0.5",
            "distractors": [
              "2",
              "30",
              "1"
            ],
            "reason": "By definition tan φ=μ.",
            "difficulty": "Application"
          },
          {
            "question": "A horizontal 10 kg block has μs=0.3. Take g=10. Largest force before sliding is?",
            "correct": "30 N",
            "distractors": [
              "3 N",
              "100 N",
              "300 N"
            ],
            "reason": "N=mg=100 N and limiting friction is 0.3×100.",
            "difficulty": "Application"
          },
          {
            "question": "A square-thread screw is self-locking, neglecting collar friction, when?",
            "correct": "φ>α",
            "distractors": [
              "α>φ",
              "μ=0 always",
              "α=90 degrees"
            ],
            "reason": "The friction angle must exceed the lead angle to prevent back-driving.",
            "difficulty": "Challenge"
          }
        ]
      },
      {
        "title": "Trusses, frames and virtual work",
        "theory": "An ideal truss has straight two-force members, frictionless pins and loads applied at joints. Joint equilibrium determines axial forces; assume tension and interpret a negative result as compression. A section through at most three suitably arranged unknown member forces often solves a target member directly. Frames contain multi-force members and require separate free-body diagrams. Virtual work tests equilibrium using an imagined compatible infinitesimal displacement; ideal constraint reactions do no work in allowed directions.",
        "formula": "ΣFx=ΣFy=0 at each joint; δW=ΣF·δr+ΣMδθ=0",
        "symbols": "δr: compatible virtual displacement; δθ: virtual rotation",
        "derivation": "For ideal constraints, internal force pairs cancel in a system work sum and reactions do zero work. Thus external work vanishes for every compatible virtual displacement at equilibrium.",
        "example": {
          "problem": "Two identical pin-jointed members support a 10 kN load at their common lower joint. Each member is inclined 30° above horizontal. Find member force.",
          "steps": [
            "Use symmetry to cancel horizontal components",
            "Vertical balance is 2T sin30°=10",
            "Solve T=10/(2×0.5)"
          ],
          "answer": "10 kN tension in each member"
        },
        "trap": "The count m+r=2j is a necessary counting test for a planar determinate truss, not proof of geometric stability.",
        "terms": [
          [
            "Two-force member",
            "Member whose end forces are equal opposite and collinear"
          ],
          [
            "Method of sections",
            "Truss analysis by equilibrium of a cut portion"
          ],
          [
            "Virtual displacement",
            "Imagined infinitesimal motion compatible with constraints"
          ]
        ],
        "quiz": [
          {
            "question": "An ideal unloaded truss member carries primarily?",
            "correct": "Axial force",
            "distractors": [
              "Bending moment only",
              "Torsion only",
              "Uniform shear only"
            ],
            "reason": "Its only external forces act at the two pin ends.",
            "difficulty": "Foundation"
          },
          {
            "question": "At an unloaded joint with two noncollinear members, their forces are?",
            "correct": "Both zero",
            "distractors": [
              "Both tensile",
              "Both compressive",
              "Equal to weight"
            ],
            "reason": "Two noncollinear forces cannot balance without a third force.",
            "difficulty": "Foundation"
          },
          {
            "question": "A negative result after assuming member tension means?",
            "correct": "Compression",
            "distractors": [
              "An impossible truss",
              "Zero force",
              "A numerical unit error always"
            ],
            "reason": "The actual direction reverses the assumed tension arrows.",
            "difficulty": "Application"
          },
          {
            "question": "In virtual work, an ideal fixed support reaction does what work?",
            "correct": "Zero",
            "distractors": [
              "Always positive",
              "Always negative",
              "Equal to strain energy"
            ],
            "reason": "Its point has no compatible displacement.",
            "difficulty": "Application"
          },
          {
            "question": "For a planar truss with j=5 and r=3, a necessary determinacy count is m=?",
            "correct": "7",
            "distractors": [
              "8",
              "10",
              "3"
            ],
            "reason": "The count gives m=2j−r=10−3.",
            "difficulty": "Challenge"
          }
        ]
      },
      {
        "title": "Particle kinematics and rigid-body plane motion",
        "theory": "Velocity is the derivative of position and acceleration the derivative of velocity. Curved motion has tangential acceleration from changing speed and normal acceleration v²/ρ toward the curvature centre. For a rigid body, two points have a relative velocity perpendicular to their joining line. Acceleration includes tangential and centripetal terms. The instantaneous centre can simplify velocity calculations but is generally accelerating, so it must not be treated as a fixed acceleration centre.",
        "formula": "vB=vA+ω×rBA; aB=aA+α×rBA−ω²rBA",
        "symbols": "ω: angular velocity; α: angular acceleration; rBA: vector from A to B",
        "derivation": "Differentiate the fixed-length rotating vector rBA once to get ω×rBA and twice to obtain α×rBA+ω×(ω×rBA). In planar motion the last term is −ω²rBA.",
        "example": {
          "problem": "A wheel of radius 0.2 m rolls without slip at centre speed 2 m/s. Find angular speed and top-point speed.",
          "steps": [
            "No slip gives vC=ωR",
            "Compute ω=2/0.2=10 rad/s",
            "The top point adds rotational speed 2 m/s to centre speed 2 m/s"
          ],
          "answer": "ω=10 rad/s; top speed=4 m/s"
        },
        "trap": "The contact point has zero instantaneous velocity in pure rolling, but generally nonzero acceleration.",
        "terms": [
          [
            "Normal acceleration",
            "Speed-squared divided by curvature radius"
          ],
          [
            "Instantaneous centre",
            "Point about which the velocity field is instantaneously a pure rotation"
          ],
          [
            "Pure rolling",
            "Rolling with zero relative velocity at the contact"
          ]
        ],
        "quiz": [
          {
            "question": "Uniform circular motion has which acceleration?",
            "correct": "v²/R toward the centre",
            "distractors": [
              "Zero",
              "v/R outward",
              "Tangential only"
            ],
            "reason": "Speed is constant but direction changes.",
            "difficulty": "Foundation"
          },
          {
            "question": "For constant angular velocity, angular acceleration is?",
            "correct": "0",
            "distractors": [
              "ω²",
              "ω/R",
              "Rω"
            ],
            "reason": "Angular acceleration is dω/dt.",
            "difficulty": "Foundation"
          },
          {
            "question": "A point 0.5 m from a fixed pivot rotates at 4 rad/s. Its speed is?",
            "correct": "2 m/s",
            "distractors": [
              "8 m/s",
              "0.125 m/s",
              "4.5 m/s"
            ],
            "reason": "Tangential speed is ωr.",
            "difficulty": "Application"
          },
          {
            "question": "The centripetal acceleration of that point is?",
            "correct": "8 m/s²",
            "distractors": [
              "2 m/s²",
              "4 m/s²",
              "16 m/s²"
            ],
            "reason": "Use ω²r=16×0.5.",
            "difficulty": "Application"
          },
          {
            "question": "For pure rolling at centre speed v, the wheel bottom point speed relative to ground is?",
            "correct": "0",
            "distractors": [
              "v",
              "2v",
              "v/2"
            ],
            "reason": "Translational and rotational velocities cancel at contact.",
            "difficulty": "Challenge"
          }
        ]
      },
      {
        "title": "Work, energy, impulse and momentum",
        "theory": "Newton’s law can be integrated over displacement to obtain work–energy, or over time to obtain impulse–momentum. Energy is useful when displacement is known and time is unnecessary. Momentum is useful during short impacts when external impulses are negligible. For planar rigid motion kinetic energy splits into centre-of-mass translation and rotation about the mass centre. Restitution relates separation and approach speeds along the impact normal; kinetic energy is conserved only for a perfectly elastic isolated impact.",
        "formula": "T=mvG²/2+IGω²/2; W=ΔT; ∫F dt=Δ(mv)",
        "symbols": "m: mass; IG: mass moment about centre; W: work; T: kinetic energy",
        "derivation": "Dot ΣF=ma with velocity and integrate in time to obtain work equal to kinetic-energy change. Integrating force directly in time instead yields momentum change. These are different integral projections of the same equation.",
        "example": {
          "problem": "A 2 kg block moving at 3 m/s is stopped by a constant 6 N opposing force. Find stopping distance and time.",
          "steps": [
            "Initial kinetic energy is 0.5×2×3²=9 J",
            "Work of resistance is −6s, so s=9/6",
            "Impulse magnitude 6t equals initial momentum 2×3"
          ],
          "answer": "Distance 1.5 m; time 1 s"
        },
        "trap": "Conservation of linear momentum during an impact does not imply conservation of kinetic energy.",
        "terms": [
          [
            "Impulse",
            "Time integral of force"
          ],
          [
            "Restitution coefficient",
            "Ratio of normal separation speed to approach speed"
          ],
          [
            "Kinetic energy",
            "Energy associated with translational and rotational motion"
          ]
        ],
        "quiz": [
          {
            "question": "A force-time area has units of?",
            "correct": "N·s",
            "distractors": [
              "N/m",
              "J/s",
              "N·m²"
            ],
            "reason": "Impulse is force integrated over time.",
            "difficulty": "Foundation"
          },
          {
            "question": "If speed doubles, translational kinetic energy changes by factor?",
            "correct": "4",
            "distractors": [
              "2",
              "1/2",
              "8"
            ],
            "reason": "Kinetic energy is proportional to speed squared.",
            "difficulty": "Foundation"
          },
          {
            "question": "Two masses stick together after impact. Restitution coefficient is?",
            "correct": "0",
            "distractors": [
              "1",
              "2",
              "−1"
            ],
            "reason": "Their separation speed is zero.",
            "difficulty": "Application"
          },
          {
            "question": "A 5 N force acts for 0.2 s. Impulse magnitude is?",
            "correct": "1 N·s",
            "distractors": [
              "25 N·s",
              "0.04 N·s",
              "5.2 N·s"
            ],
            "reason": "For constant force multiply F by duration.",
            "difficulty": "Application"
          },
          {
            "question": "A freely translating body has mass 2 kg and momentum 6 kg·m/s. Its kinetic energy is?",
            "correct": "9 J",
            "distractors": [
              "6 J",
              "18 J",
              "3 J"
            ],
            "reason": "Use p²/(2m)=36/4.",
            "difficulty": "Challenge"
          }
        ]
      },
      {
        "title": "Rigid-body dynamics and Lagrange formulation",
        "theory": "For a rigid body, resultant force governs centre-of-mass acceleration and resultant moment about the mass centre governs angular acceleration. Taking moments about an arbitrary accelerating point requires extra care. Generalized coordinates encode independent motions; holonomic constraints can reduce their number. Lagrange’s equation combines kinetic and potential energy and automatically eliminates ideal constraint reactions. Nonconservative generalized forces are obtained from virtual work.",
        "formula": "ΣF=maG; ΣMG=IGα; d/dt(∂L/∂q̇)−∂L/∂q=Q; L=T−V",
        "symbols": "q: generalized coordinate; Q: nonconservative generalized force; T,V: kinetic and potential energy",
        "derivation": "Apply virtual work to Newton’s equations with compatible displacements. Express velocity and displacement through independent q. Rearrangement of inertial work gives the time derivative of ∂T/∂q̇ minus ∂T/∂q. Conservative forces enter through V.",
        "example": {
          "problem": "Derive the small-angle equation for a pendulum of mass m and length l.",
          "steps": [
            "Choose angle θ as coordinate",
            "T=ml²θ̇²/2 and V=mgl(1−cosθ)",
            "Lagrange gives ml²θ̈+mgl sinθ=0",
            "For small θ use sinθ≈θ"
          ],
          "answer": "θ̈+(g/l)θ=0"
        },
        "trap": "Angles must be in radians for sinθ≈θ; this approximation is a small-angle model.",
        "terms": [
          [
            "Generalized coordinate",
            "Independent coordinate describing configuration"
          ],
          [
            "Lagrangian",
            "Kinetic energy minus potential energy"
          ],
          [
            "Generalized force",
            "Coefficient of a coordinate variation in virtual work"
          ]
        ],
        "quiz": [
          {
            "question": "The planar moment equation about the mass centre is?",
            "correct": "ΣMG=IGα",
            "distractors": [
              "ΣMG=mα",
              "ΣMG=IGω",
              "ΣMG=0 always"
            ],
            "reason": "Angular acceleration is proportional to moment through mass moment of inertia.",
            "difficulty": "Foundation"
          },
          {
            "question": "The Lagrangian is defined as?",
            "correct": "T−V",
            "distractors": [
              "T+V",
              "V−T",
              "T/V"
            ],
            "reason": "The standard conservative Lagrangian subtracts potential energy.",
            "difficulty": "Foundation"
          },
          {
            "question": "A pendulum constrained to a fixed-length plane has how many configuration coordinates?",
            "correct": "1",
            "distractors": [
              "2",
              "3",
              "0"
            ],
            "reason": "Its angle alone locates the mass.",
            "difficulty": "Application"
          },
          {
            "question": "For a spring-mass system, V equals?",
            "correct": "kx²/2",
            "distractors": [
              "kx",
              "mx²/2",
              "k/x"
            ],
            "reason": "Integrate spring restoring-force magnitude kx over displacement.",
            "difficulty": "Application"
          },
          {
            "question": "A pendulum length is quadrupled. Its small-angle natural frequency becomes?",
            "correct": "Half",
            "distractors": [
              "Double",
              "One quarter",
              "Unchanged"
            ],
            "reason": "Natural frequency is sqrt(g/l).",
            "difficulty": "Challenge"
          }
        ]
      },
      {
        "title": "Wedges, braking friction and vehicle limits",
        "theory": "A wedge converts a small horizontal displacement into a vertical lift; friction directions oppose the impending relative slip at each contact. Draw separate bodies because each contact can have its own normal and limiting friction. A brake can be self-energizing when friction assists its operating moment; excessive assistance may cause self-locking. In a turning vehicle, tyre-road friction supplies lateral acceleration on a level road. At the limit, lateral friction magnitude equals μmg, giving a radius-speed limit independent of mass in the ideal point-mass model.",
        "formula": "Flat-road limit v²/R≤μg; incline impending slip tanθ=μ; braking distance v0²/(2μg)",
        "symbols": "R: turn radius; μ: limiting friction coefficient; v0: initial braking speed",
        "derivation": "For a level turn, radial Newton balance requires mv²/R. Available limiting lateral contact force is μmg. Cancel mass. For level braking with locked sliding tyres and constant μ, acceleration magnitude is μg; integrate v dv=−μg dx to obtain stopping distance.",
        "example": {
          "problem": "Estimate ideal level-road stopping distance from 20 m/s with μ=0.5 and g=10 m/s².",
          "steps": [
            "Maximum constant deceleration is μg=5 m/s²",
            "Apply 0=v0²−2as",
            "Solve s=400/(2×5)"
          ],
          "answer": "40 m, excluding reaction distance"
        },
        "trap": "Available tyre friction may be shared between lateral and longitudinal forces; do not allocate its full limit to both simultaneously.",
        "terms": [
          [
            "Self-energizing brake",
            "Brake whose friction moment assists the actuating moment"
          ],
          [
            "Impending slip",
            "Limit state at which static friction reaches its bound"
          ],
          [
            "Friction circle",
            "Ideal combined lateral and longitudinal tyre-force limit"
          ]
        ],
        "quiz": [
          {
            "question": "A level-road point vehicle has lateral acceleration limit approximately?",
            "correct": "μg",
            "distractors": [
              "mg",
              "g/μ",
              "μ/m"
            ],
            "reason": "Lateral friction μmg divided by mass gives μg.",
            "difficulty": "Foundation"
          },
          {
            "question": "Doubling entry speed changes constant-friction stopping distance by factor?",
            "correct": "4",
            "distractors": [
              "2",
              "1/2",
              "8"
            ],
            "reason": "Stopping distance is proportional to v0².",
            "difficulty": "Foundation"
          },
          {
            "question": "For μ=0.4 and g=10 m/s², ideal maximum deceleration is?",
            "correct": "4 m/s²",
            "distractors": [
              "25 m/s²",
              "0.04 m/s²",
              "40 m/s²"
            ],
            "reason": "At limiting tyre friction, ma=μmg. Cancel mass and substitute μ=0.4 and g=10 m/s²: a=0.4×10=4 m/s². This assumes a level road and no other limiting force.",
            "difficulty": "Application"
          },
          {
            "question": "A resting block is about to slide down a simple inclined plane when?",
            "correct": "tanθ=μs",
            "distractors": [
              "sinθ=μs always",
              "cosθ=μs always",
              "θ=μs in degrees"
            ],
            "reason": "Balance mg sinθ with μs mg cosθ.",
            "difficulty": "Application"
          },
          {
            "question": "In a wedge diagram, friction direction should oppose what?",
            "correct": "The intended relative slip at each contact",
            "distractors": [
              "The normal force",
              "Gravity in every case",
              "All motion in the laboratory frame only"
            ],
            "reason": "Friction responds to relative tangential motion at the interface.",
            "difficulty": "Challenge"
          }
        ]
      },
      {
        "title": "Mass moments, composite bodies and angular impulse",
        "theory": "Mass moment of inertia quantifies rotational inertia about a specified axis and depends on the squared distance of every mass element. It is distinct from the area moment used in beam bending. The parallel-axis theorem transfers a centroidal mass moment to a parallel axis by adding md². Composite-body moments add after referencing every contribution to the same axis. Angular impulse equals angular momentum change when both are evaluated consistently; about a fixed axis with fixed I this becomes ∫M dt=IΔω.",
        "formula": "I=∫r² dm; IO=IG+md²; ∫M dt=ΔH",
        "symbols": "I: mass moment in kg·m²; d: distance between parallel axes; H: angular momentum",
        "derivation": "Write each point position relative to a shifted axis as the sum of a centroidal position and a fixed offset. Expanding squared distance gives a cross term whose integral vanishes at the mass centre, leaving IG+md².",
        "example": {
          "problem": "A slender 3 kg rod of length 2 m rotates about one end perpendicular to its plane. Find its inertia.",
          "steps": [
            "Centroidal inertia is mL²/12=3×4/12=1 kg·m²",
            "Offset from centre to end is L/2=1 m",
            "Add md²=3×1²"
          ],
          "answer": "Iend=4 kg·m²"
        },
        "trap": "The parallel-axis theorem uses the centroidal axis as its reference; adding md² between arbitrary axes is invalid.",
        "terms": [
          [
            "Mass moment of inertia",
            "Integral of mass times squared perpendicular radius"
          ],
          [
            "Parallel-axis theorem",
            "Centroidal mass moment plus mass times squared axis offset"
          ],
          [
            "Angular impulse",
            "Time integral of moment"
          ]
        ],
        "quiz": [
          {
            "question": "A point mass m at radius r has mass moment?",
            "correct": "mr²",
            "distractors": [
              "mr",
              "m/r",
              "mr³"
            ],
            "reason": "The definition weights mass by squared distance.",
            "difficulty": "Foundation"
          },
          {
            "question": "For a slender rod about an end, perpendicular to the rod, I is?",
            "correct": "mL²/3",
            "distractors": [
              "mL²/12",
              "mL/3",
              "mL²"
            ],
            "reason": "Add m(L/2)² to the centroidal mL²/12.",
            "difficulty": "Foundation"
          },
          {
            "question": "Mass moment of inertia has units?",
            "correct": "kg·m²",
            "distractors": [
              "m⁴",
              "kg/m²",
              "N/m"
            ],
            "reason": "It is mass times length squared.",
            "difficulty": "Application"
          },
          {
            "question": "A fixed-axis rotor with I=2 kg·m² receives constant 4 N·m for 3 s. Speed change is?",
            "correct": "6 rad/s",
            "distractors": [
              "12 rad/s",
              "2 rad/s",
              "1.5 rad/s"
            ],
            "reason": "IΔω=MΔt, so Δω=12/2.",
            "difficulty": "Application"
          },
          {
            "question": "Moving the same mass distribution farther from an axis does what to I?",
            "correct": "Increases it",
            "distractors": [
              "Decreases it always",
              "Leaves it unchanged",
              "Sets it to zero"
            ],
            "reason": "The squared-radius weighting grows.",
            "difficulty": "Challenge"
          }
        ]
      }
    ],
    "interview": [
      {
        "prompt": "Why begin an analysis with a free-body diagram?",
        "answer": "It defines the chosen system, reveals every external interaction and prevents mixing internal forces with external loads. The support model determines which reactions may exist; equations cannot repair a wrong physical model.",
        "follow": "How would a pin and a fixed support differ?"
      },
      {
        "prompt": "When would you choose impulse–momentum instead of work–energy?",
        "answer": "Use impulse–momentum for force-time information or impacts with negligible external impulse. Use work–energy for force-displacement information. Neither automatically supplies the other quantity, and impact energy may be lost.",
        "follow": "Can momentum be conserved in an inelastic collision?"
      }
    ]
  },
  {
    "id": "me-strength",
    "name": "Strength of Materials",
    "scope": "Elasticity; stress transformation; pressure vessels; beam forces, bending and deflection; torsion; columns and energy methods",
    "sources": [
      "https://gate2026.iitg.ac.in/doc/GATE2026_Syllabus/ME_2026_Syllabus.pdf"
    ],
    "topics": [
      {
        "title": "Stress, strain, elastic constants and thermal restraint",
        "theory": "Normal stress is force per original area in elementary small-strain analysis, while engineering strain is extension divided by original length. A linear elastic isotropic material needs two independent elastic constants. Poisson contraction couples longitudinal and transverse strains. Thermal expansion is a free strain αΔT; stress develops only when compatibility restrains this strain. A tensile test identifies elastic stiffness, yield and ultimate strength; hardness measures resistance to local indentation, while impact tests probe energy absorbed during rapid fracture.",
        "formula": "σ=P/A; ε=δ/L; E=2G(1+ν)=3K(1−2ν); σthermal=−EαΔT for full axial restraint",
        "symbols": "E: Young modulus; G: shear modulus; K: bulk modulus; ν: Poisson ratio; α: expansion coefficient",
        "derivation": "For an axially restrained bar, total strain is elastic strain σ/E plus thermal strain αΔT. Enforce zero total strain to obtain compression σ=−EαΔT during heating. This assumes uniform temperature, small strain and elastic behaviour.",
        "example": {
          "problem": "A steel bar is fully restrained and heated 50 K. Given E=200 GPa and α=12×10⁻⁶/K, find stress.",
          "steps": [
            "Free thermal strain would be 12×10⁻⁶×50=0.0006",
            "Restraint requires elastic strain −0.0006",
            "Multiply by E=200000 MPa"
          ],
          "answer": "120 MPa compression"
        },
        "trap": "A freely expanding bar has thermal strain but no thermal stress.",
        "terms": [
          [
            "Young modulus",
            "Slope of uniaxial linear elastic stress–strain response"
          ],
          [
            "Poisson ratio",
            "Negative transverse strain divided by axial strain in uniaxial loading"
          ],
          [
            "Yield strength",
            "Stress associated with onset of specified permanent deformation"
          ]
        ],
        "quiz": [
          {
            "question": "A 10 kN axial load acts on 100 mm². Normal stress is?",
            "correct": "100 MPa",
            "distractors": [
              "10 MPa",
              "1000 MPa",
              "1 MPa"
            ],
            "reason": "N/mm² equals MPa; 10000/100=100.",
            "difficulty": "Foundation"
          },
          {
            "question": "A free uniform bar is heated. Thermal stress is?",
            "correct": "Zero",
            "distractors": [
              "EαΔT tensile",
              "EαΔT compressive always",
              "Infinite"
            ],
            "reason": "No constraint means no elastic stress is required.",
            "difficulty": "Foundation"
          },
          {
            "question": "For E=210 GPa and ν=0.3, shear modulus is approximately?",
            "correct": "80.77 GPa",
            "distractors": [
              "136.5 GPa",
              "273 GPa",
              "70 GPa"
            ],
            "reason": "Use G=E/[2(1+ν)].",
            "difficulty": "Application"
          },
          {
            "question": "A 1 m bar extends 1 mm. Engineering strain is?",
            "correct": "0.001",
            "distractors": [
              "1",
              "0.1",
              "1000"
            ],
            "reason": "Use matching units: 1/1000.",
            "difficulty": "Application"
          },
          {
            "question": "Which test directly measures resistance to localized indentation?",
            "correct": "Hardness test",
            "distractors": [
              "Creep rupture test",
              "Impact test",
              "Euler buckling test"
            ],
            "reason": "Hardness is based on an indenter contact response.",
            "difficulty": "Challenge"
          }
        ]
      },
      {
        "title": "Plane stress, Mohr circle, gauges and thin vessels",
        "theory": "Stress components depend on the orientation of a plane although the physical stress state does not. Principal planes have zero shear; principal stresses are the extrema of normal stress. Mohr’s circle uses twice the physical rotation angle. Thin closed-end cylinders carry hoop and longitudinal membrane stresses; radial stress is neglected relative to these only when wall thickness is small compared with radius. Strain rosettes measure normal strain in several directions, allowing reconstruction of in-plane normal and shear strains.",
        "formula": "σ1,2=(σx+σy)/2 ± sqrt(((σx−σy)/2)²+τxy²); σh=pd/(2t); σl=pd/(4t)",
        "symbols": "p: gauge pressure; d: internal diameter; t: thickness; τxy: in-plane shear stress",
        "derivation": "Cut a thin cylinder along a diametral plane: pressure force p d L balances two wall forces 2σh t L. End pressure pπd²/4 balances axial membrane force σlπdt, giving the longitudinal expression.",
        "example": {
          "problem": "A thin closed cylinder has p=2 MPa, d=200 mm and t=5 mm. Find membrane stresses.",
          "steps": [
            "Hoop stress is pd/(2t)=2×200/(2×5)",
            "Longitudinal stress is pd/(4t)=2×200/(4×5)",
            "Confirm thickness is small compared with diameter"
          ],
          "answer": "Hoop 40 MPa; longitudinal 20 MPa"
        },
        "trap": "The cylinder hoop formula is twice the closed-end longitudinal formula; do not use either for a thick cylinder without checking validity.",
        "terms": [
          [
            "Principal stress",
            "Normal stress on a plane with zero shear"
          ],
          [
            "Mohr radius",
            "Maximum in-plane shear stress magnitude"
          ],
          [
            "Strain rosette",
            "Multiple oriented gauges used to reconstruct an in-plane strain state"
          ]
        ],
        "quiz": [
          {
            "question": "Pure shear τ=30 MPa has in-plane principal stresses?",
            "correct": "+30 and −30 MPa",
            "distractors": [
              "30 and 0 MPa",
              "60 and 0 MPa",
              "Both 30 MPa"
            ],
            "reason": "The Mohr circle is centred at zero with radius 30.",
            "difficulty": "Foundation"
          },
          {
            "question": "For a thin closed cylinder, hoop stress divided by longitudinal stress is?",
            "correct": "2",
            "distractors": [
              "1/2",
              "1",
              "4"
            ],
            "reason": "Their denominators are 2t and 4t.",
            "difficulty": "Foundation"
          },
          {
            "question": "A physical rotation of 20 degrees appears as how much on Mohr circle?",
            "correct": "40 degrees",
            "distractors": [
              "10 degrees",
              "20 degrees",
              "80 degrees"
            ],
            "reason": "Mohr circle uses double angles.",
            "difficulty": "Application"
          },
          {
            "question": "For σx=80, σy=20 and τxy=0 MPa, maximum in-plane shear is?",
            "correct": "30 MPa",
            "distractors": [
              "60 MPa",
              "50 MPa",
              "80 MPa"
            ],
            "reason": "Half the principal stress difference is (80−20)/2.",
            "difficulty": "Application"
          },
          {
            "question": "For a 0–45–90 degree strain rosette, engineering shear strain γxy equals?",
            "correct": "2ε45−ε0−ε90",
            "distractors": [
              "ε45−ε0−ε90",
              "ε0+ε90",
              "2ε0−ε45"
            ],
            "reason": "At 45 degrees the transformation gives ε45=(εx+εy)/2+γxy/2.",
            "difficulty": "Challenge"
          }
        ]
      },
      {
        "title": "Beam shear force, bending and shear centre",
        "theory": "Cutting a beam exposes internal shear and bending moment needed to balance the external loads on one side. With downward load intensity positive and the usual sagging convention, dV/dx=−w and dM/dx=V. Point loads jump the shear diagram; point couples jump the moment diagram. Simple bending assumes a slender, initially straight beam, small deflection and plane sections remaining plane. Transverse shear is nonuniform over a cross-section. The shear centre is the load location that produces bending without twist; for unsymmetric open sections it need not coincide with the centroid.",
        "formula": "σx=−My/I; τ=VQ/(Ib); dM/dx=V; dV/dx=−w",
        "symbols": "M: bending moment; I: second area moment; y: distance from neutral axis; Q: first area moment; b: local width",
        "derivation": "A linear strain distribution εx=−yκ gives σx=−Eyκ. Integrating the stress moment gives M=EIκ. Substitution eliminates curvature to produce σx=−My/I.",
        "example": {
          "problem": "A simply supported 4 m beam carries a central 10 kN load. Find maximum moment and extreme stress for Z=100000 mm³.",
          "steps": [
            "Each reaction is 5 kN",
            "Maximum moment at midspan is 5×2=10 kN·m",
            "Convert to 10⁷ N·mm",
            "Use σmax=M/Z"
          ],
          "answer": "Mmax=10 kN·m; σmax=100 MPa"
        },
        "trap": "Area moment I has units of length to the fourth power; it is different from mass moment of inertia.",
        "terms": [
          [
            "Neutral axis",
            "Cross-sectional line with zero bending normal stress"
          ],
          [
            "Section modulus",
            "Second area moment divided by extreme-fibre distance"
          ],
          [
            "Shear centre",
            "Load location causing bending without twisting"
          ]
        ],
        "quiz": [
          {
            "question": "For a simply supported span L with central load P, Mmax is?",
            "correct": "PL/4",
            "distractors": [
              "PL/2",
              "PL",
              "PL/8"
            ],
            "reason": "Each reaction P/2 acts through distance L/2.",
            "difficulty": "Foundation"
          },
          {
            "question": "A point load causes which diagram discontinuity?",
            "correct": "Shear force jump",
            "distractors": [
              "Slope of shear stays zero always",
              "Bending moment jump always",
              "No change"
            ],
            "reason": "The integral of concentrated load produces a shear jump.",
            "difficulty": "Foundation"
          },
          {
            "question": "For a rectangular cross-section, maximum transverse shear is?",
            "correct": "1.5 V/A",
            "distractors": [
              "V/A",
              "2 V/A",
              "Zero"
            ],
            "reason": "Apply VQ/(Ib) at the neutral axis.",
            "difficulty": "Application"
          },
          {
            "question": "In a pure-bending region, shear force is?",
            "correct": "Zero",
            "distractors": [
              "M/L always",
              "Maximum",
              "Equal to the load"
            ],
            "reason": "Moment is constant and V=dM/dx.",
            "difficulty": "Application"
          },
          {
            "question": "For a symmetric I-section bent about its strong axis, most bending resistance comes from?",
            "correct": "Flanges far from the neutral axis",
            "distractors": [
              "Web centre alone",
              "Material exactly at the neutral axis",
              "Bolt heads only"
            ],
            "reason": "Bending stress and contribution to I grow with distance from the neutral axis.",
            "difficulty": "Challenge"
          }
        ]
      },
      {
        "title": "Beam deflection and strain-energy methods",
        "theory": "Deflection follows by integrating curvature, with support and continuity conditions fixing constants. For small slopes, curvature is approximately y″ and EI y″=M under a consistent sign convention. Superposition applies only in a linear elastic model with unchanged boundary conditions. Castigliano gives a displacement from the derivative of strain energy with respect to its corresponding load. Dummy loads recover displacements where no real load acts. Axial, bending, torsion and shear energy contributions can be combined when significant.",
        "formula": "EI y″=M(x); Ub=∫M²/(2EI) dx; δP=∂U/∂P",
        "symbols": "U: elastic strain energy; EI: flexural rigidity; δP: displacement in direction of P",
        "derivation": "For bending, energy density is σ²/(2E). Integrating over cross-section using σ=My/I produces M²/(2EI) per unit length. Differentiating total energy with respect to a load gives the work-conjugate displacement in a linear elastic structure.",
        "example": {
          "problem": "Find tip deflection of a 1 m cantilever with P=100 N and EI=2000 N·m².",
          "steps": [
            "Use δ=PL³/(3EI) for an end-loaded prismatic cantilever",
            "Substitute 100×1³/(3×2000)",
            "Convert metres to millimetres"
          ],
          "answer": "0.016667 m = 16.667 mm"
        },
        "trap": "Use the correct end conditions: a cantilever result cannot be reused for a simply supported beam.",
        "terms": [
          [
            "Flexural rigidity",
            "Product EI governing bending curvature"
          ],
          [
            "Castigliano theorem",
            "Load derivative of elastic strain energy gives conjugate displacement"
          ],
          [
            "Compatibility",
            "Displacement conditions required by supports and connectivity"
          ]
        ],
        "quiz": [
          {
            "question": "Cantilever tip deflection under an end force scales with length as?",
            "correct": "L³",
            "distractors": [
              "L",
              "L²",
              "1/L"
            ],
            "reason": "The formula is PL³/(3EI).",
            "difficulty": "Foundation"
          },
          {
            "question": "Doubling E with all else fixed changes linear elastic beam deflection by factor?",
            "correct": "1/2",
            "distractors": [
              "2",
              "4",
              "1"
            ],
            "reason": "Deflection is inversely proportional to EI.",
            "difficulty": "Foundation"
          },
          {
            "question": "At an ideal fixed beam end, deflection and slope are?",
            "correct": "Both zero",
            "distractors": [
              "Both arbitrary",
              "Deflection zero only",
              "Slope zero only"
            ],
            "reason": "A clamp prevents both translation and rotation.",
            "difficulty": "Application"
          },
          {
            "question": "Strain energy in a linear axial spring carrying P is?",
            "correct": "P²/(2k)",
            "distractors": [
              "P/k",
              "Pk/2",
              "P²k"
            ],
            "reason": "Since δ=P/k, U=Pδ/2.",
            "difficulty": "Application"
          },
          {
            "question": "A load P is absent at the point where displacement is needed. In Castigliano analysis use?",
            "correct": "A dummy load, then set it to zero",
            "distractors": [
              "No boundary conditions",
              "Plastic work only",
              "A zero stiffness"
            ],
            "reason": "Introduce the work-conjugate load before differentiating energy.",
            "difficulty": "Challenge"
          }
        ]
      },
      {
        "title": "Circular-shaft torsion and combined loading",
        "theory": "A uniform circular shaft in Saint-Venant torsion has shear stress varying linearly with radius and an angle of twist proportional to length. The elementary circular formula assumes linear elasticity and an unconstrained warping pattern appropriate to circular sections. A hollow shaft can use material efficiently by placing it far from the centre. Under combined bending and torsion, calculate surface normal and shear stresses then apply the selected failure criterion rather than simply adding stress magnitudes.",
        "formula": "τ=Tr/J; θ=TL/(GJ); Jsolid=πd⁴/32; Jhollow=π(do⁴−di⁴)/32",
        "symbols": "T: torque; J: polar second area moment; G: shear modulus; θ: twist in radians",
        "derivation": "A cross-section rotated by θ relative to another at distance L has shear strain γ=rθ/L. Hooke shear law gives τ=Grθ/L. Torque T=∫τr dA=(Gθ/L)J, yielding the torsion relations.",
        "example": {
          "problem": "A 20 mm solid shaft carries 100 N·m. Find maximum shear stress.",
          "steps": [
            "Convert torque to 100000 N·mm",
            "Use τmax=16T/(πd³)",
            "Substitute 16×100000/(π×20³)"
          ],
          "answer": "63.66 MPa"
        },
        "trap": "The circular torsion formula does not directly apply to noncircular sections; warping changes the solution.",
        "terms": [
          [
            "Polar second moment",
            "Integral of radius squared over cross-sectional area"
          ],
          [
            "Angle of twist",
            "Relative axial rotation of two cross-sections"
          ],
          [
            "Torque",
            "Moment that tends to twist a shaft"
          ]
        ],
        "quiz": [
          {
            "question": "For a solid circular shaft τmax equals?",
            "correct": "16T/(πd³)",
            "distractors": [
              "32T/(πd³)",
              "T/(πd²)",
              "TL/G"
            ],
            "reason": "Use τ=Tr/J with r=d/2 and J=πd⁴/32.",
            "difficulty": "Foundation"
          },
          {
            "question": "Doubling shaft diameter changes twist under fixed T,L,G by factor?",
            "correct": "1/16",
            "distractors": [
              "1/8",
              "1/4",
              "2"
            ],
            "reason": "Twist is inversely proportional to J, which scales as d⁴.",
            "difficulty": "Foundation"
          },
          {
            "question": "Where is shear stress largest in a solid circular shaft under torsion?",
            "correct": "Outer surface",
            "distractors": [
              "Centre",
              "Half radius always",
              "Everywhere equally"
            ],
            "reason": "Shear stress varies linearly with radius.",
            "difficulty": "Application"
          },
          {
            "question": "A shaft transmits 1000 W at 100 rad/s. Torque is?",
            "correct": "10 N·m",
            "distractors": [
              "100000 N·m",
              "0.1 N·m",
              "100 N·m"
            ],
            "reason": "Power is Tω.",
            "difficulty": "Application"
          },
          {
            "question": "For equal outer diameter and torque, making a concentric hole increases maximum shear stress because?",
            "correct": "J decreases",
            "distractors": [
              "Radius decreases",
              "Torque becomes zero",
              "G increases"
            ],
            "reason": "The same outer radius acts with a smaller polar moment.",
            "difficulty": "Challenge"
          }
        ]
      },
      {
        "title": "Euler buckling, column conditions and eccentric loading",
        "theory": "A slender column can fail by instability before material yielding. Euler theory assumes an initially straight, slender, elastic prismatic column with concentric loading and ideal end conditions. The effective length represents the buckled shape through the distance between equivalent inflection points. Buckling occurs about the axis of minimum flexural rigidity. Short and intermediate columns need other models. Eccentric loading introduces bending; the amplified bending response matters near the critical load.",
        "formula": "Pcr=π²EI/(KL)²; slenderness=KL/r; r=sqrt(I/A)",
        "symbols": "K: effective-length factor; r: radius of gyration; L: physical length",
        "derivation": "For a pin-ended column, EI y″+Py=0 with y(0)=y(L)=0 admits nonzero modes only when sqrt(P/EI)L=nπ. The first mode n=1 gives the smallest critical load. Other supports change the admissible wavelength.",
        "example": {
          "problem": "A pin-ended column has E=200 GPa, I=10⁶ mm⁴ and L=2000 mm. Find Euler load.",
          "steps": [
            "Use K=1 and E=200000 N/mm²",
            "Pcr=π²×200000×10⁶/(2000²)",
            "Convert N to kN"
          ],
          "answer": "493.48 kN"
        },
        "trap": "Check that the corresponding stress remains elastic and the column is sufficiently slender before relying on Euler.",
        "terms": [
          [
            "Buckling",
            "Loss of stability under compressive loading"
          ],
          [
            "Effective length",
            "Equivalent pin-ended length for a buckling mode"
          ],
          [
            "Radius of gyration",
            "Square root of I divided by cross-sectional area"
          ]
        ],
        "quiz": [
          {
            "question": "The effective-length factor for an ideal fixed-free column is?",
            "correct": "2",
            "distractors": [
              "1",
              "0.5",
              "0.7"
            ],
            "reason": "Its first buckling half-wave corresponds to a pin-ended length 2L.",
            "difficulty": "Foundation"
          },
          {
            "question": "Doubling an ideal column length changes Euler load by factor?",
            "correct": "1/4",
            "distractors": [
              "1/2",
              "2",
              "4"
            ],
            "reason": "Critical load varies inversely with effective length squared.",
            "difficulty": "Foundation"
          },
          {
            "question": "A column buckles first about which section axis?",
            "correct": "The one with smaller I",
            "distractors": [
              "The one with larger I",
              "Either regardless of I",
              "Only the centroidal horizontal axis"
            ],
            "reason": "Lower EI gives the smaller critical load.",
            "difficulty": "Application"
          },
          {
            "question": "A fixed-fixed ideal column has K approximately?",
            "correct": "0.5",
            "distractors": [
              "1",
              "2",
              "4"
            ],
            "reason": "Its effective pin-ended length is L/2.",
            "difficulty": "Application"
          },
          {
            "question": "Why is Euler unsuitable for a stocky column that yields first?",
            "correct": "Elastic instability assumptions fail before its predicted load",
            "distractors": [
              "Euler ignores length entirely",
              "Young modulus is zero",
              "Stocky columns cannot compress"
            ],
            "reason": "Yielding invalidates the purely elastic buckling model.",
            "difficulty": "Challenge"
          }
        ]
      },
      {
        "title": "Strain-gauge reconstruction and plane strain",
        "theory": "A bonded resistance gauge measures normal strain along its own axis; it does not directly read shear strain. Several orientations reconstruct the in-plane strain tensor. Engineering shear strain γxy is twice the tensor off-diagonal component, so transformation formulas include γxy/2. Plane stress imposes σz=0, while plane strain imposes εz=0; these are different models. In an isotropic material with plane strain, an out-of-plane stress can exist because transverse Poisson contraction is constrained.",
        "formula": "εθ=(εx+εy)/2+(εx−εy)cos2θ/2+γxy sin2θ/2; plane strain σz=ν(σx+σy)",
        "symbols": "εθ: gauge strain at angle θ; γxy: engineering shear strain; ν: Poisson ratio",
        "derivation": "Project the small-strain tensor onto a unit direction n=(cosθ,sinθ). The scalar strain nᵀεn expands into the double-angle formula. Set εz=[σz−ν(σx+σy)]/E=0 to obtain plane-strain σz.",
        "example": {
          "problem": "A 0–45–90 rosette reads 100, 200 and −100 microstrain. Find εx, εy and γxy.",
          "steps": [
            "The 0-degree reading gives εx=100 microstrain",
            "The 90-degree reading gives εy=−100 microstrain",
            "Use γxy=2ε45−ε0−ε90",
            "Compute 400−100−(−100)"
          ],
          "answer": "εx=100, εy=−100, γxy=400 microstrain"
        },
        "trap": "Microstrain means 10⁻⁶ strain; do not multiply gauge readings by stress units without the constitutive relation.",
        "terms": [
          [
            "Gauge factor",
            "Resistance-change sensitivity per unit measured strain"
          ],
          [
            "Plane strain",
            "Model in which out-of-plane strain components vanish"
          ],
          [
            "Engineering shear strain",
            "Change in the right angle between initially orthogonal material lines"
          ]
        ],
        "quiz": [
          {
            "question": "Plane stress sets which component to zero in the elementary model?",
            "correct": "σz",
            "distractors": [
              "εz necessarily",
              "σx",
              "εx"
            ],
            "reason": "A thin free surface cannot sustain significant through-thickness traction.",
            "difficulty": "Foundation"
          },
          {
            "question": "Plane strain sets which component to zero?",
            "correct": "εz",
            "distractors": [
              "σz necessarily",
              "σx always",
              "ν"
            ],
            "reason": "Confinement suppresses out-of-plane deformation.",
            "difficulty": "Foundation"
          },
          {
            "question": "For equal biaxial strains εx=εy and γxy=0, every in-plane gauge reads?",
            "correct": "The same normal strain",
            "distractors": [
              "Zero",
              "Opposite values",
              "An infinite value"
            ],
            "reason": "The orientation-dependent terms vanish.",
            "difficulty": "Application"
          },
          {
            "question": "A 0–90 pair alone determines engineering shear strain?",
            "correct": "No",
            "distractors": [
              "Yes always",
              "Only by adding the readings",
              "It is necessarily zero"
            ],
            "reason": "A third independent orientation is needed.",
            "difficulty": "Application"
          },
          {
            "question": "In plane strain with ν=0.3, σx=100 MPa and σy=0, σz is?",
            "correct": "30 MPa",
            "distractors": [
              "0 MPa",
              "100 MPa",
              "−30 MPa"
            ],
            "reason": "Use σz=ν(σx+σy).",
            "difficulty": "Challenge"
          }
        ]
      },
      {
        "title": "Thin spheres, pressure work and resilient energy",
        "theory": "A thin spherical vessel has equal membrane stresses in every tangent direction because its geometry is isotropic. Its membrane stress is half the hoop stress of a cylindrical vessel with the same pressure, diameter and thickness. Elastic strain energy is recoverable only while the model stays elastic; resilience measures this stored energy before yielding. Complementary energy equals strain energy for a linear elastic system but differs in nonlinear systems. A transverse load through an open section’s centroid may twist it if it misses the shear centre.",
        "formula": "σsphere=pd/(4t); Uaxial=P²L/(2AE); resilience density at uniaxial yield=Sy²/(2E)",
        "symbols": "p: internal gauge pressure; d: diameter; t: wall thickness; Sy: yield strength",
        "derivation": "Cut a sphere into hemispheres. Pressure resultant is pπd²/4 and membrane resisting force around the cut is σπdt. Equating them gives σ=pd/(4t). Uniaxial strain-energy density is area under σ=Eε, namely σ²/(2E).",
        "example": {
          "problem": "A thin spherical vessel has p=1 MPa, d=400 mm and t=4 mm. Find tangential stress.",
          "steps": [
            "Pressure force on projected area is pπd²/4",
            "Equate to stress times cut-wall area πdt",
            "Simplify σ=pd/(4t)=1×400/(4×4)"
          ],
          "answer": "25 MPa in both tangent directions"
        },
        "trap": "The thin-vessel approximation assumes membrane action and small thickness; local nozzles and supports need separate stress analysis.",
        "terms": [
          [
            "Resilience",
            "Recoverable elastic energy before a specified limit"
          ],
          [
            "Membrane stress",
            "In-plane wall stress averaged across a thin shell thickness"
          ],
          [
            "Complementary energy",
            "Integral of deformation with respect to load"
          ]
        ],
        "quiz": [
          {
            "question": "A thin sphere stress compared with cylinder hoop stress at equal p,d,t is?",
            "correct": "One half",
            "distractors": [
              "Double",
              "Equal",
              "One quarter"
            ],
            "reason": "Sphere uses denominator 4t; cylinder hoop uses 2t.",
            "difficulty": "Foundation"
          },
          {
            "question": "Uniaxial linear elastic energy density is?",
            "correct": "σ²/(2E)",
            "distractors": [
              "σ/E",
              "2Eσ²",
              "σ²E"
            ],
            "reason": "Integrate stress over strain from zero to σ/E.",
            "difficulty": "Foundation"
          },
          {
            "question": "If axial load doubles in a linear elastic bar, its strain energy changes by factor?",
            "correct": "4",
            "distractors": [
              "2",
              "1/2",
              "Unchanged"
            ],
            "reason": "U is proportional to P².",
            "difficulty": "Application"
          },
          {
            "question": "Recoverable energy up to yield is conventionally called?",
            "correct": "Resilience",
            "distractors": [
              "Hardness",
              "Ductility",
              "Creep rate"
            ],
            "reason": "It is elastic energy capacity before permanent deformation.",
            "difficulty": "Application"
          },
          {
            "question": "A centroidal transverse load on an unsymmetric open section may cause twist when?",
            "correct": "It misses the shear centre",
            "distractors": [
              "It passes through any point",
              "The material is isotropic only",
              "Young modulus is infinite"
            ],
            "reason": "The shear centre, not the centroid generally, defines the no-twist load position.",
            "difficulty": "Challenge"
          }
        ]
      }
    ],
    "interview": [
      {
        "prompt": "Why does heating cause stress in one bar but not another?",
        "answer": "Uniform heating creates a free thermal strain. A freely moving bar expands without stress. A restraint forces an incompatible displacement, requiring an elastic stress that cancels some or all of the thermal strain.",
        "follow": "What changes if the support itself expands?"
      },
      {
        "prompt": "How do yielding and buckling differ?",
        "answer": "Yielding is material inelasticity governed by stress state. Buckling is structural instability governed by stiffness, length and boundary conditions; it can occur below yield stress in a slender column.",
        "follow": "What imperfections reduce the ideal Euler capacity?"
      }
    ]
  },
  {
    "id": "me-machines",
    "name": "Theory of Machines",
    "scope": "Mechanism mobility; linkage velocity and acceleration; cams; gears; flywheels and governors; balancing and gyroscopes",
    "sources": [
      "https://gate2026.iitg.ac.in/doc/GATE2026_Syllabus/ME_2026_Syllabus.pdf"
    ],
    "topics": [
      {
        "title": "Mechanism mobility and linkage kinematics",
        "theory": "A mechanism constrains relative motions of links to transform an input into a desired output. In a planar lower pair, a pin or slider imposes two constraints and permits one relative motion. A higher pair has point or line contact and ordinarily imposes one constraint. The mobility count assumes independent constraints and needs inspection for special geometry or redundant constraints. A four-bar link can fully rotate according to its length ordering and inversion; Grashof alone does not identify which fixed link gives a crank-rocker.",
        "formula": "M=3(n−1)−2j1−j2; Grashof: s+l≤p+q",
        "symbols": "n: links including ground; j1: one-DOF lower pairs; j2: higher pairs; s,l: shortest and longest lengths",
        "derivation": "Each free planar link starts with three coordinates. Subtract three for the grounded link, two for each lower-pair constraint set and one for each higher pair. Special dependencies can make the count misleading.",
        "example": {
          "problem": "Find mobility of a conventional four-bar chain with four pin joints.",
          "steps": [
            "Count n=4 links including ground",
            "Count j1=4 pins and j2=0",
            "Substitute 3(4−1)−2×4"
          ],
          "answer": "M=1"
        },
        "trap": "A zero mobility count can hide special overconstrained mechanisms; always inspect geometry.",
        "terms": [
          [
            "Link",
            "Rigid or idealized rigid body in a mechanism"
          ],
          [
            "Lower pair",
            "Joint with surface contact imposing two planar constraints"
          ],
          [
            "Grashof condition",
            "Four-bar length inequality permitting at least one relative full rotation"
          ]
        ],
        "quiz": [
          {
            "question": "A planar rigid link has how many unconstrained coordinates?",
            "correct": "3",
            "distractors": [
              "2",
              "1",
              "6"
            ],
            "reason": "Two translations and one rotation describe its plane configuration.",
            "difficulty": "Foundation"
          },
          {
            "question": "A revolute lower pair permits which relative motion?",
            "correct": "One rotation",
            "distractors": [
              "Two independent translations",
              "No motion",
              "One rotation and one independent translation"
            ],
            "reason": "The pin fixes the relative position of its connected points.",
            "difficulty": "Foundation"
          },
          {
            "question": "A four-bar with s=1,l=4,p=2,q=2 satisfies Grashof?",
            "correct": "No",
            "distractors": [
              "Yes strictly",
              "It is the equality case",
              "Lengths do not matter"
            ],
            "reason": "s+l=5 exceeds p+q=4.",
            "difficulty": "Application"
          },
          {
            "question": "For a conventional slider-crank, mobility is?",
            "correct": "1",
            "distractors": [
              "0",
              "2",
              "3"
            ],
            "reason": "With four links and four lower pairs, M=9−8.",
            "difficulty": "Application"
          },
          {
            "question": "A cam-follower contact is usually modeled as a?",
            "correct": "Higher pair",
            "distractors": [
              "Fixed pair",
              "Screw lower pair",
              "Welded pair"
            ],
            "reason": "Its ideal contact is along a line or at a point.",
            "difficulty": "Challenge"
          }
        ]
      },
      {
        "title": "Velocity, acceleration and dynamic forces in linkages",
        "theory": "A rotating link gives a point velocity perpendicular to its radius. Relative velocity polygons enforce both the rigid-link condition and slider direction. Relative acceleration contains tangential and centripetal terms; a slider moving on a rotating link adds Coriolis acceleration. Dynamic analysis augments force balance with translational and rotational inertia, often expressed through D’Alembert inertia forces. Near dead centre a slider-crank has poor force-to-motion leverage even though its displacement is smooth.",
        "formula": "vB=vA+ω×rBA; aCor=2ω×vrel; inertia force=−maG",
        "symbols": "vrel: velocity relative to rotating link; ω: link angular velocity; aG: mass-centre acceleration",
        "derivation": "Differentiate a vector expressed in a rotating frame using (d/dt)inertial=(d/dt)rotating+ω×. Applying it twice generates two identical mixed terms, giving the factor 2 in Coriolis acceleration.",
        "example": {
          "problem": "A slider moves radially outward at 3 m/s on a link rotating anticlockwise at 2 rad/s. Find Coriolis acceleration.",
          "steps": [
            "Use magnitude aCor=2ωvrel for perpendicular ω and vrel",
            "Calculate 2×2×3",
            "Use the cross product to orient it 90° anticlockwise from outward radial motion"
          ],
          "answer": "12 m/s² tangentially anticlockwise"
        },
        "trap": "Coriolis acceleration is needed only for relative motion within a rotating frame, not every slider motion.",
        "terms": [
          [
            "Coriolis acceleration",
            "Twice the cross product of frame angular velocity and relative velocity"
          ],
          [
            "Dead centre",
            "Configuration with vanishing first-order transmission from crank rotation to slider motion"
          ],
          [
            "D’Alembert force",
            "Fictitious −ma term used to write dynamic equilibrium"
          ]
        ],
        "quiz": [
          {
            "question": "Velocity of a point on a link rotating about a fixed pivot is directed?",
            "correct": "Perpendicular to its radius",
            "distractors": [
              "Along its radius",
              "Always vertically",
              "Along the link axis"
            ],
            "reason": "For a point fixed in a rigid link rotating about a stationary pivot, velocity is the cross product ω×r. A cross product is perpendicular to r, so the instantaneous velocity is tangential to the circular path.",
            "difficulty": "Foundation"
          },
          {
            "question": "For constant ω, centripetal acceleration points?",
            "correct": "Toward the pivot",
            "distractors": [
              "Away from the pivot",
              "Along velocity",
              "Zero"
            ],
            "reason": "It is −ω²r.",
            "difficulty": "Foundation"
          },
          {
            "question": "Coriolis acceleration vanishes if relative sliding speed is?",
            "correct": "Zero",
            "distractors": [
              "Maximum",
              "Twice ω",
              "Equal to radius"
            ],
            "reason": "The cross product contains vrel.",
            "difficulty": "Application"
          },
          {
            "question": "A 2 kg link centre accelerates at 4 m/s². D’Alembert force magnitude is?",
            "correct": "8 N",
            "distractors": [
              "2 N",
              "0.5 N",
              "6 N"
            ],
            "reason": "Its magnitude is ma and direction opposes acceleration.",
            "difficulty": "Application"
          },
          {
            "question": "A slider-crank at dead centre has instantaneous slider velocity?",
            "correct": "Zero for finite crank speed",
            "distractors": [
              "Always maximum",
              "Infinite",
              "Equal to crank-tip speed"
            ],
            "reason": "The slider displacement is stationary to first order in crank angle.",
            "difficulty": "Challenge"
          }
        ]
      },
      {
        "title": "Cam motion laws, pressure angle and undercutting",
        "theory": "A cam specifies follower displacement as a function of cam angle. Velocity and acceleration follow by time differentiation, with angular speed factors for constant-speed rotation. A dwell holds displacement constant. Simple harmonic rise gives zero endpoint velocity but a jump in acceleration at a dwell transition; cycloidal rise gives zero endpoint acceleration but finite jerk discontinuities. Pressure angle is the angle between follower motion and the common normal, so large values create side thrust. Too small a cam base circle can produce an impractical profile or undercutting.",
        "formula": "v=ω ds/dθ; a=ω² d²s/dθ²; SHM rise s=h[1−cos(πθ/β)]/2",
        "symbols": "h: lift; β: rise angle in radians; θ: angle during rise; ω: constant cam angular speed",
        "derivation": "The chain rule gives ds/dt=(ds/dθ)ω. With constant ω, differentiate again to get a=ω²s″. Substituting the SHM lift law gives vmax=πhω/(2β).",
        "example": {
          "problem": "An SHM follower rises 20 mm over π rad at cam speed 10 rad/s. Find peak velocity.",
          "steps": [
            "Use vmax=πhω/(2β)",
            "Substitute h=0.020 m, ω=10 and β=π",
            "Simplify π×0.020×10/(2π)"
          ],
          "answer": "0.1 m/s"
        },
        "trap": "Use radians when differentiating cam laws; degrees introduce a conversion factor.",
        "terms": [
          [
            "Dwell",
            "Cam interval with constant follower displacement"
          ],
          [
            "Pressure angle",
            "Angle between follower travel and contact common normal"
          ],
          [
            "Jerk",
            "Time derivative of acceleration"
          ]
        ],
        "quiz": [
          {
            "question": "For constant cam speed, follower acceleration is proportional to?",
            "correct": "ω²",
            "distractors": [
              "ω",
              "1/ω",
              "ω³ always"
            ],
            "reason": "a=ω² d²s/dθ².",
            "difficulty": "Foundation"
          },
          {
            "question": "During a perfect dwell, follower velocity is?",
            "correct": "Zero",
            "distractors": [
              "Constant nonzero",
              "Maximum",
              "Negative always"
            ],
            "reason": "Displacement is constant with cam angle.",
            "difficulty": "Foundation"
          },
          {
            "question": "Large pressure angle mainly increases?",
            "correct": "Follower side thrust",
            "distractors": [
              "Lift automatically",
              "Base circle diameter automatically",
              "Number of cam lobes"
            ],
            "reason": "The normal force becomes less aligned with follower travel.",
            "difficulty": "Application"
          },
          {
            "question": "For SHM rise, maximum velocity occurs approximately at?",
            "correct": "Mid-rise",
            "distractors": [
              "Start",
              "End",
              "Every angle equally"
            ],
            "reason": "The sine velocity reaches its maximum at θ=β/2.",
            "difficulty": "Application"
          },
          {
            "question": "Which endpoint quantity is zero for a cycloidal rise and fall into a dwell?",
            "correct": "Acceleration",
            "distractors": [
              "Jerk necessarily",
              "Contact force necessarily",
              "Pressure angle necessarily"
            ],
            "reason": "The cycloidal law provides zero velocity and zero acceleration at its endpoints.",
            "difficulty": "Challenge"
          }
        ]
      },
      {
        "title": "Gears, involute action and epicyclic trains",
        "theory": "Conjugate gear profiles maintain a constant angular velocity ratio. For an involute tooth, the common normal is tangent to the base circles and its fixed line of action maintains the ratio despite small centre-distance changes. Module sets pitch diameter per tooth. Interference occurs when contact extends into a noninvolute root portion. In simple external gear meshes directions reverse; idlers change direction and spacing but not the magnitude ratio of first and last gears. Epicyclic analysis subtracts carrier speed before applying tooth ratios.",
        "formula": "d=mZ; ω1/ω2=−Z2/Z1 for external gears; (ωs−ωc)/(ωr−ωc)=−Zr/Zs",
        "symbols": "Z: tooth count; m: module; s,r,c: sun, ring and carrier",
        "derivation": "In a frame rotating with the carrier, planet axes are stationary. Apply ordinary gear mesh ratios there, then add carrier speed back. The sun-ring relative-speed ratio is negative because their carrier-relative rotations oppose.",
        "example": {
          "problem": "An epicyclic train has 20-tooth sun, 60-tooth fixed ring and sun speed 120 rpm. Find carrier speed.",
          "steps": [
            "Use (120−ωc)/(0−ωc)=−60/20=−3",
            "Therefore 120−ωc=3ωc",
            "Solve 4ωc=120"
          ],
          "answer": "Carrier speed 30 rpm in sun direction"
        },
        "trap": "Absolute-speed ratios cannot be applied directly to moving-axis epicyclic gears.",
        "terms": [
          [
            "Module",
            "Pitch-circle diameter divided by tooth count"
          ],
          [
            "Line of action",
            "Common normal along which tooth contact force acts"
          ],
          [
            "Carrier",
            "Member that carries moving planet axes"
          ]
        ],
        "quiz": [
          {
            "question": "A module 2 mm gear with 30 teeth has pitch diameter?",
            "correct": "60 mm",
            "distractors": [
              "15 mm",
              "32 mm",
              "30 mm"
            ],
            "reason": "Gear module is defined as pitch diameter divided by tooth count: m=d/Z. Rearrange to d=mZ and substitute 2 mm×30=60 mm. Module and diameter must use matching length units.",
            "difficulty": "Foundation"
          },
          {
            "question": "Two external gears rotate in what relative direction?",
            "correct": "Opposite",
            "distractors": [
              "Same always",
              "Both stationary",
              "Direction independent of mesh"
            ],
            "reason": "Contact velocities at the pitch point must agree.",
            "difficulty": "Foundation"
          },
          {
            "question": "A 20-tooth driver at 300 rpm drives a 60-tooth external gear. Driven speed magnitude is?",
            "correct": "100 rpm",
            "distractors": [
              "900 rpm",
              "300 rpm",
              "200 rpm"
            ],
            "reason": "Speed ratio is inverse tooth ratio.",
            "difficulty": "Application"
          },
          {
            "question": "Adding a simple idler between driver and driven changes primarily?",
            "correct": "Rotation direction and spacing",
            "distractors": [
              "Magnitude of overall tooth ratio",
              "Driver tooth count",
              "Module automatically"
            ],
            "reason": "The intermediate tooth count cancels from the ratio product.",
            "difficulty": "Application"
          },
          {
            "question": "The involute common normal is tangent to which circles?",
            "correct": "Base circles",
            "distractors": [
              "Addendum circles",
              "Root circles",
              "Any arbitrary circles"
            ],
            "reason": "The involute is generated from its base circle.",
            "difficulty": "Challenge"
          }
        ]
      },
      {
        "title": "Flywheels, energy fluctuation and centrifugal governors",
        "theory": "A flywheel stores kinetic energy to smooth cyclic speed fluctuations within an operating cycle. A governor adjusts input power to control mean speed when load changes; the two functions are different. For small speed fluctuations, the energy swing is Iωmean²Cs. A centrifugal governor balances centrifugal effects against gravity or a spring. Sensitivity describes the operating speed range. Isochronism means one equilibrium speed for all sleeve positions in the ideal model; stability requires equilibrium speed to increase appropriately with radius.",
        "formula": "ΔE=Iωmean²Cs; Cs=(ωmax−ωmin)/ωmean; Watt governor ω²=g/h",
        "symbols": "I: flywheel inertia; Cs: coefficient of speed fluctuation; h: governor height",
        "derivation": "Kinetic-energy change is I(ωmax²−ωmin²)/2. Factor the squared-speed difference and use mean speed (ωmax+ωmin)/2 to obtain ΔE=Iωmean(ωmax−ωmin).",
        "example": {
          "problem": "A flywheel must absorb 200 J energy fluctuation at mean speed 100 rad/s with Cs=0.02. Find I.",
          "steps": [
            "Rearrange I=ΔE/(ωmean²Cs)",
            "Compute denominator 100²×0.02=200",
            "Divide 200/200"
          ],
          "answer": "I=1 kg·m²"
        },
        "trap": "A flywheel cannot restore the long-term mean speed after a sustained load change without a governor or other controller.",
        "terms": [
          [
            "Flywheel",
            "Rotating energy store smoothing cyclic speed variation"
          ],
          [
            "Governor",
            "Device adjusting power input in response to mean speed"
          ],
          [
            "Isochronous governor",
            "Ideal governor with the same equilibrium speed at all sleeve positions"
          ]
        ],
        "quiz": [
          {
            "question": "A flywheel mainly controls?",
            "correct": "Cyclic speed fluctuation",
            "distractors": [
              "Mean speed after a sustained load change by itself",
              "Fuel chemical composition",
              "Bearing clearance"
            ],
            "reason": "Its energy storage exchanges energy within a cycle.",
            "difficulty": "Foundation"
          },
          {
            "question": "Which device changes input power as load changes?",
            "correct": "Governor",
            "distractors": [
              "Flywheel alone",
              "Rigid coupling",
              "Keyway"
            ],
            "reason": "A governor responds to speed and adjusts supply.",
            "difficulty": "Foundation"
          },
          {
            "question": "At fixed ΔE and Cs, doubling mean speed changes required flywheel inertia by factor?",
            "correct": "1/4",
            "distractors": [
              "1/2",
              "2",
              "4"
            ],
            "reason": "I is inversely proportional to ωmean².",
            "difficulty": "Application"
          },
          {
            "question": "A Watt governor has h=0.25 m and g=10 m/s². Angular speed is?",
            "correct": "sqrt(40) rad/s",
            "distractors": [
              "40 rad/s",
              "2.5 rad/s",
              "0.025 rad/s"
            ],
            "reason": "Use ω=sqrt(g/h).",
            "difficulty": "Application"
          },
          {
            "question": "An ideal isochronous governor has what equilibrium speed range?",
            "correct": "Zero",
            "distractors": [
              "Infinite",
              "Twice its mean speed",
              "Equal to flywheel speed fluctuation"
            ],
            "reason": "All equilibrium sleeve positions correspond to the same speed.",
            "difficulty": "Challenge"
          }
        ]
      },
      {
        "title": "Rotating and reciprocating balance, gyroscopic couples",
        "theory": "A rotating unbalance produces a centrifugal-force vector mrω². Static balance requires the vector sum mr to vanish; dynamic balance additionally requires cancellation of the associated couples in different planes. Reciprocating inertia contains primary and secondary harmonics; balancing one component with rotating masses generally introduces another direction of force. A gyroscope changes angular momentum direction under an applied torque. For perpendicular spin and precession, torque magnitude is IωΩ; use vector directions to determine the reaction on supports.",
        "formula": "Σmr vectors=0; Σmrl vectors=0; Frec≈mrω²[cosθ+(r/l)cos2θ]; Mgyro=IωΩ",
        "symbols": "r: crank or eccentric radius; l: connecting-rod length or balance-plane distance as specified; Ω: precession speed",
        "derivation": "A rotating vector position has acceleration −ω²r. Multiplying by mass gives unbalance force. Gyroscopic torque follows from dH/dt=Ω×H with spin angular momentum H=Iω along the spin axis.",
        "example": {
          "problem": "A rotor has I=2 kg·m², spin 100 rad/s and perpendicular precession 3 rad/s. Find gyroscopic torque magnitude.",
          "steps": [
            "Use M=IωΩ",
            "Substitute 2×100×3",
            "Determine sign separately from Ω×H"
          ],
          "answer": "600 N·m"
        },
        "trap": "Static balance alone does not guarantee dynamic balance when unbalances lie in different planes.",
        "terms": [
          [
            "Static balance",
            "Zero resultant rotating unbalance vector"
          ],
          [
            "Dynamic balance",
            "Zero resultant unbalance force and couple"
          ],
          [
            "Precession",
            "Rotation of a spin axis about another direction"
          ]
        ],
        "quiz": [
          {
            "question": "A rotating unbalance force scales with spin speed as?",
            "correct": "ω²",
            "distractors": [
              "ω",
              "1/ω",
              "ω³"
            ],
            "reason": "Centripetal acceleration is rω².",
            "difficulty": "Foundation"
          },
          {
            "question": "Static balance requires which vector sum to vanish?",
            "correct": "Σmr",
            "distractors": [
              "Σm only",
              "Σr only",
              "Σml only"
            ],
            "reason": "Centrifugal-force factors share ω².",
            "difficulty": "Foundation"
          },
          {
            "question": "Dynamic balance adds which requirement to static balance?",
            "correct": "Zero resultant unbalance couple",
            "distractors": [
              "Zero total rotor mass",
              "Zero shaft length",
              "Zero polar inertia"
            ],
            "reason": "Separated balance planes can form a couple even with zero force.",
            "difficulty": "Application"
          },
          {
            "question": "A reciprocating secondary inertia component varies with?",
            "correct": "cos 2θ",
            "distractors": [
              "cos θ only",
              "A constant only",
              "sin 3θ only"
            ],
            "reason": "Connecting-rod obliquity generates the second harmonic.",
            "difficulty": "Application"
          },
          {
            "question": "If perpendicular precession rate doubles, gyroscopic torque magnitude changes by factor?",
            "correct": "2",
            "distractors": [
              "4",
              "1/2",
              "Unchanged"
            ],
            "reason": "M=IωΩ is linear in precession rate.",
            "difficulty": "Challenge"
          }
        ]
      },
      {
        "title": "Gear contact ratio, interference and helical geometry",
        "theory": "Continuous power transmission requires the next tooth pair to engage before the previous pair leaves. Contact ratio is the path of contact divided by base pitch; values above one permit overlap in ideal spur gearing. Tooth interference occurs when the involute contact path enters a noninvolute region below the base circle. Increasing pinion tooth count or modifying addendum and pressure angle can help, subject to strength and packaging tradeoffs. Helical teeth engage progressively but introduce axial thrust that bearings must carry.",
        "formula": "Contact ratio=path of contact/base pitch; base pitch=πm cosφ; Fa=Ft tanβ",
        "symbols": "m: transverse module for the stated spur base pitch; φ: pressure angle; β: helix angle; Fa,Ft: axial and tangential forces",
        "derivation": "The involute line of action is tangent to each base circle. Successive involute teeth repeat along that line at the base pitch. Dividing available contact length by this spacing counts average simultaneously engaged pairs. Resolving helical contact geometry gives Fa/Ft=tanβ.",
        "example": {
          "problem": "A spur pair has path of contact 15 mm, module 2 mm and pressure angle 20°. Find contact ratio.",
          "steps": [
            "Base pitch is π×2×cos20°=5.9043 mm",
            "Divide path of contact by base pitch",
            "Evaluate 15/5.9043"
          ],
          "answer": "Contact ratio≈2.541"
        },
        "trap": "Do not confuse circular pitch πm with base pitch πm cosφ.",
        "terms": [
          [
            "Contact ratio",
            "Average number of tooth pairs sharing contact in ideal geometry"
          ],
          [
            "Interference",
            "Contact in a region incompatible with the intended involute profile"
          ],
          [
            "Axial thrust",
            "Force along the shaft axis caused by a helical mesh"
          ]
        ],
        "quiz": [
          {
            "question": "For spur gears, base pitch equals?",
            "correct": "πm cosφ",
            "distractors": [
              "πm/cosφ",
              "m/π",
              "πm sinφ"
            ],
            "reason": "Project circular pitch onto the line of action.",
            "difficulty": "Foundation"
          },
          {
            "question": "A contact ratio below one implies what in the ideal model?",
            "correct": "Possible loss of continuous tooth contact",
            "distractors": [
              "Guaranteed two-pair contact",
              "Zero pressure angle",
              "No torque transfer at any instant"
            ],
            "reason": "A pair can leave before its successor engages.",
            "difficulty": "Foundation"
          },
          {
            "question": "An ordinary helical gear generates which added force compared with a spur gear?",
            "correct": "Axial thrust",
            "distractors": [
              "No tangential force",
              "Only gravity",
              "No radial force"
            ],
            "reason": "The helix inclines the contact geometry axially.",
            "difficulty": "Application"
          },
          {
            "question": "If Ft=1000 N and β=45 degrees, axial thrust magnitude is?",
            "correct": "1000 N",
            "distractors": [
              "500 N",
              "0 N",
              "2000 N"
            ],
            "reason": "Fa=Ft tanβ and tan45°=1.",
            "difficulty": "Application"
          },
          {
            "question": "Increasing small-pinion tooth count generally helps reduce what risk?",
            "correct": "Involute interference",
            "distractors": [
              "All friction to zero",
              "All contact stress to zero",
              "Need for bearings"
            ],
            "reason": "A larger pinion is less prone to contact below its base circle for comparable proportions.",
            "difficulty": "Challenge"
          }
        ]
      },
      {
        "title": "Connecting-rod inertia and shaking-force harmonics",
        "theory": "A connecting rod both translates and rotates. Dynamic equivalence by two point masses must preserve total mass, centre of mass and mass moment if it is to reproduce complete planar inertia. A convenient split into crankpin and wristpin masses often preserves only the first two, requiring an inertia correction. Slider acceleration contains a primary crank-frequency term and a secondary twice-frequency term when expanded for a long connecting rod. Multicylinder layouts can cancel selected harmonic forces and couples, but force balance alone does not imply couple balance.",
        "formula": "arec≈rω²[cosθ+(r/l)cos2θ]; m1+m2=m; m1a=m2b",
        "symbols": "r: crank radius; l: rod length; a,b: offsets of replacement masses from rod centre; ω: crank speed",
        "derivation": "Slider position is x=r cosθ+sqrt(l²−r² sin²θ). Expand the square root for r/l small, then differentiate twice with constant ω. The first two harmonic acceleration terms follow; neglected terms grow as the rod becomes short.",
        "example": {
          "problem": "A mechanism has r=0.05 m, l=0.20 m, ω=20 rad/s. Find approximate primary and secondary acceleration amplitudes.",
          "steps": [
            "Primary amplitude is rω²=0.05×400=20 m/s²",
            "Rod ratio r/l=0.25",
            "Secondary amplitude is 20×0.25"
          ],
          "answer": "Primary 20 m/s²; secondary 5 m/s²"
        },
        "trap": "The long-rod harmonic formula is an approximation; do not claim exactness for large r/l.",
        "terms": [
          [
            "Primary inertia",
            "Reciprocating inertia component at crank frequency"
          ],
          [
            "Secondary inertia",
            "Component at twice crank frequency"
          ],
          [
            "Dynamic equivalence",
            "Replacement preserving the inertia properties required by the motion"
          ]
        ],
        "quiz": [
          {
            "question": "Secondary reciprocating inertia oscillates at what frequency?",
            "correct": "Twice crank frequency",
            "distractors": [
              "Half crank frequency",
              "Crank frequency only",
              "Zero frequency"
            ],
            "reason": "It multiplies cos2θ.",
            "difficulty": "Foundation"
          },
          {
            "question": "As connecting-rod length tends to infinity at fixed crank radius, the secondary term tends to?",
            "correct": "Zero",
            "distractors": [
              "Primary amplitude",
              "Infinity",
              "Twice primary"
            ],
            "reason": "Its amplitude contains r/l.",
            "difficulty": "Foundation"
          },
          {
            "question": "A two-point dynamic replacement must preserve which additional property beyond mass and centre?",
            "correct": "Mass moment of inertia",
            "distractors": [
              "Colour",
              "Surface area only",
              "Young modulus only"
            ],
            "reason": "Rotational dynamics require the same inertia about the mass centre.",
            "difficulty": "Application"
          },
          {
            "question": "For r/l=0.2, secondary-to-primary acceleration amplitude ratio is approximately?",
            "correct": "0.2",
            "distractors": [
              "5",
              "0.04",
              "2"
            ],
            "reason": "The secondary amplitude is primary times r/l.",
            "difficulty": "Application"
          },
          {
            "question": "Zero resultant shaking force guarantees zero shaking couple?",
            "correct": "No",
            "distractors": [
              "Yes always",
              "Only by removing the frame",
              "It guarantees no inertia anywhere"
            ],
            "reason": "Separated inertia forces may cancel force while leaving a moment.",
            "difficulty": "Challenge"
          }
        ]
      }
    ],
    "interview": [
      {
        "prompt": "Why are a governor and a flywheel both useful on an engine?",
        "answer": "The flywheel exchanges energy over the engine cycle and reduces instantaneous speed variation. The governor changes energy input after a change in average load and regulates mean speed. One cannot generally replace the other.",
        "follow": "Would a very large flywheel correct a permanent power deficit?"
      },
      {
        "prompt": "How do you analyze an epicyclic gear train without memorizing every layout?",
        "answer": "Subtract carrier speed from every member, apply ordinary fixed-axis gear ratios in that relative frame, impose the fixed-member or input conditions, then add carrier speed back.",
        "follow": "Why does using the absolute sun/ring tooth ratio fail?"
      }
    ]
  },
  {
    "id": "me-vibrations",
    "name": "Mechanical Vibrations",
    "scope": "SDOF free response; damping; forced vibration; base excitation and isolation; rotating unbalance; critical shaft speeds",
    "sources": [
      "https://gate2026.iitg.ac.in/doc/GATE2026_Syllabus/ME_2026_Syllabus.pdf"
    ],
    "topics": [
      {
        "title": "Undamped free vibration and equivalent stiffness",
        "theory": "A linear single-degree system has one independent displacement. Its inertia and restoring force exchange energy in free oscillation. Frequency depends on stiffness and mass, not initial amplitude within the linear model. Springs in parallel share displacement and add stiffness; springs in series carry the same force and add compliance. Choose the static equilibrium as origin for a vertical spring so that gravity disappears from the incremental equation. Equivalent mass or stiffness must be referred to the same coordinate.",
        "formula": "m ẍ+kx=0; ωn=sqrt(k/m); fn=ωn/(2π); T=2πsqrt(m/k)",
        "symbols": "m: equivalent mass; k: equivalent stiffness; ωn: natural angular frequency; T: period",
        "derivation": "Newton gives m ẍ=−kx. Trying x=Ae^(st) yields s²+k/m=0, so s=±iωn. The real response is A cosωnt+B sinωnt, with constants fixed by initial displacement and velocity.",
        "example": {
          "problem": "A 2 kg mass is connected to a 200 N/m spring. Find natural frequency and period.",
          "steps": [
            "Compute ωn=sqrt(200/2)=10 rad/s",
            "Convert fn=10/(2π)",
            "Compute T=2π/10"
          ],
          "answer": "fn=1.5915 Hz; T=0.6283 s"
        },
        "trap": "Do not report rad/s as Hz; divide angular frequency by 2π.",
        "terms": [
          [
            "Natural frequency",
            "Free oscillation frequency set by inertia and stiffness"
          ],
          [
            "Equivalent stiffness",
            "Restoring-force change per unit chosen coordinate"
          ],
          [
            "Compliance",
            "Inverse stiffness"
          ]
        ],
        "quiz": [
          {
            "question": "Two springs k each act in parallel. Equivalent stiffness is?",
            "correct": "2k",
            "distractors": [
              "k/2",
              "k²",
              "k"
            ],
            "reason": "Their forces add at the same displacement.",
            "difficulty": "Foundation"
          },
          {
            "question": "Two identical springs k in series have equivalent stiffness?",
            "correct": "k/2",
            "distractors": [
              "2k",
              "k",
              "0"
            ],
            "reason": "Their deflections add under the same force.",
            "difficulty": "Foundation"
          },
          {
            "question": "Quadrupling mass with stiffness unchanged changes natural frequency by factor?",
            "correct": "1/2",
            "distractors": [
              "2",
              "1/4",
              "4"
            ],
            "reason": "ωn is proportional to 1/sqrt(m).",
            "difficulty": "Application"
          },
          {
            "question": "For ωn=20 rad/s, period is?",
            "correct": "π/10 s",
            "distractors": [
              "20 s",
              "10π s",
              "1/20 s"
            ],
            "reason": "One free-vibration cycle advances phase by 2π radians. Therefore period T=2π/ωn=2π/20=π/10 seconds, approximately 0.314 s. Frequency in hertz would instead be ωn/(2π).",
            "difficulty": "Application"
          },
          {
            "question": "Why does gravity not appear in the vertical small-oscillation equation about equilibrium?",
            "correct": "Static spring force already balances weight",
            "distractors": [
              "Gravity becomes zero",
              "Mass is weightless",
              "Spring force is absent"
            ],
            "reason": "Subtracting the equilibrium force balance cancels constant mg.",
            "difficulty": "Challenge"
          }
        ]
      },
      {
        "title": "Viscous damping and logarithmic decrement",
        "theory": "Viscous damping force is proportional to velocity and opposes it. The damping ratio compares actual damping to the critical value. Underdamping gives decaying oscillation, critical damping gives the repeated-root fastest nonoscillatory response for standard initial conditions, and overdamping gives two decaying real modes. Damping lowers the free oscillation frequency. Logarithmic decrement estimates damping from successive peak amplitudes in a linear viscously damped underdamped response.",
        "formula": "cC=2sqrt(km); ζ=c/cC; ωd=ωn sqrt(1−ζ²); δ=ln(xn/x(n+1))=2πζ/sqrt(1−ζ²)",
        "symbols": "c: viscous coefficient; ζ: damping ratio; ωd: damped angular frequency; δ: logarithmic decrement",
        "derivation": "The characteristic roots of ms²+cs+k=0 are −ζωn±ωn sqrt(ζ²−1). For ζ<1, the envelope decays by exp(−ζωnTd) each damped period Td=2π/ωd; taking its logarithm gives δ.",
        "example": {
          "problem": "Successive positive peaks are 10 mm and 8 mm. Estimate damping ratio.",
          "steps": [
            "Compute δ=ln(10/8)=0.22314",
            "Rearrange ζ=δ/sqrt(4π²+δ²)",
            "Substitute the decrement"
          ],
          "answer": "ζ≈0.03549"
        },
        "trap": "Use successive peaks of the same sign one full damped period apart for the stated decrement formula.",
        "terms": [
          [
            "Critical damping",
            "Boundary between oscillatory and nonoscillatory free response"
          ],
          [
            "Damping ratio",
            "Actual damping divided by critical damping"
          ],
          [
            "Logarithmic decrement",
            "Log ratio of successive same-sign free-response peaks"
          ]
        ],
        "quiz": [
          {
            "question": "A damping ratio ζ=0.2 is?",
            "correct": "Underdamped",
            "distractors": [
              "Critically damped",
              "Overdamped",
              "Undamped"
            ],
            "reason": "Oscillation persists while the envelope decays when 0<ζ<1.",
            "difficulty": "Foundation"
          },
          {
            "question": "At critical damping, ζ equals?",
            "correct": "1",
            "distractors": [
              "0",
              "2",
              "1/2"
            ],
            "reason": "The repeated characteristic root occurs at c=2sqrt(km).",
            "difficulty": "Foundation"
          },
          {
            "question": "For ζ=0.6, ωd/ωn is?",
            "correct": "0.8",
            "distractors": [
              "0.6",
              "1.6",
              "0.4"
            ],
            "reason": "sqrt(1−0.36)=0.8.",
            "difficulty": "Application"
          },
          {
            "question": "If c doubles while m and k stay fixed, ζ changes by factor?",
            "correct": "2",
            "distractors": [
              "4",
              "1/2",
              "Unchanged"
            ],
            "reason": "Critical damping is unchanged and ζ=c/cC.",
            "difficulty": "Application"
          },
          {
            "question": "The amplitude envelope for underdamped free vibration is proportional to?",
            "correct": "e^(−ζωnt)",
            "distractors": [
              "e^(+ζωnt)",
              "cosωnt only",
              "t²"
            ],
            "reason": "The real part of the characteristic roots is −ζωn.",
            "difficulty": "Challenge"
          }
        ]
      },
      {
        "title": "Harmonic force, resonance and phase",
        "theory": "Under sinusoidal excitation, the complete linear response is a decaying transient plus a steady harmonic response. Dynamic stiffness combines elastic, inertial and damping effects. At low frequency displacement follows the force; at high frequency inertia dominates and phase approaches 180°. The displacement resonance peak shifts below ωn when damping is present and exists as a distinct nonzero-frequency peak only for ζ<1/sqrt(2). At r=1, displacement phase is 90° and the amplitude ratio is 1/(2ζ).",
        "formula": "X/(F0/k)=1/sqrt((1−r²)²+(2ζr)²); φ=atan2(2ζr,1−r²)",
        "symbols": "F0: force amplitude; X: displacement amplitude; r=ω/ωn; φ: displacement lag",
        "derivation": "Substitute complex x=Xe^(iωt) into m ẍ+c ẋ+kx=F0e^(iωt). The complex stiffness is k−mω²+icω. Its magnitude sets X and its argument sets phase.",
        "example": {
          "problem": "For ζ=0.1 at r=1 and static deflection F0/k=2 mm, find X.",
          "steps": [
            "At r=1, magnification is 1/(2ζ)",
            "Compute 1/0.2=5",
            "Multiply by 2 mm"
          ],
          "answer": "X=10 mm; phase lag 90°"
        },
        "trap": "The displacement resonance frequency is not exactly ωn once damping is nonzero.",
        "terms": [
          [
            "Frequency ratio",
            "Excitation frequency divided by natural frequency"
          ],
          [
            "Dynamic magnification",
            "Steady amplitude divided by static deflection under the force amplitude"
          ],
          [
            "Phase lag",
            "Angular delay of response relative to excitation"
          ]
        ],
        "quiz": [
          {
            "question": "At r approaching zero, displacement magnification tends to?",
            "correct": "1",
            "distractors": [
              "0",
              "Infinity",
              "ζ"
            ],
            "reason": "Inertia and damping vanish in the static limit.",
            "difficulty": "Foundation"
          },
          {
            "question": "At r=1 with ζ=0.25, magnification is?",
            "correct": "2",
            "distractors": [
              "4",
              "0.5",
              "1"
            ],
            "reason": "Use 1/(2ζ).",
            "difficulty": "Foundation"
          },
          {
            "question": "For positive damping, phase lag at r=1 is?",
            "correct": "90 degrees",
            "distractors": [
              "0 degrees",
              "180 degrees",
              "45 degrees always"
            ],
            "reason": "The real dynamic-stiffness component vanishes.",
            "difficulty": "Application"
          },
          {
            "question": "For undamped forcing at exactly ωn, the steady bounded-amplitude assumption fails because?",
            "correct": "Resonant amplitude grows with time",
            "distractors": [
              "The force vanishes",
              "Mass becomes infinite",
              "Stiffness becomes zero physically"
            ],
            "reason": "The resonant particular solution contains a factor of time.",
            "difficulty": "Application"
          },
          {
            "question": "A displacement resonance peak occurs at r=sqrt(1−2ζ²) only when?",
            "correct": "ζ<1/sqrt(2)",
            "distractors": [
              "ζ>1",
              "ζ=2",
              "Every positive ζ"
            ],
            "reason": "The squared peak frequency must be positive.",
            "difficulty": "Challenge"
          }
        ]
      },
      {
        "title": "Base excitation and vibration isolation",
        "theory": "A vibrating support can move a mounted mass even with no direct applied force. Use absolute mass displacement x, base displacement y and relative displacement z=x−y consistently. The spring and damper act through relative motion. Displacement transmissibility for base motion and force transmissibility for force-excited mounts have the same standard expression, but the input and output meanings differ. Isolation begins beyond r=sqrt(2) for the ideal linear viscous model. More damping limits resonance but can worsen high-frequency isolation.",
        "formula": "X/Y=sqrt(1+(2ζr)²)/sqrt((1−r²)²+(2ζr)²); m z̈+c ż+kz=−m ÿ",
        "symbols": "X,Y: absolute mass and base amplitudes; z: relative displacement; r: frequency ratio",
        "derivation": "Start from m ẍ+c(ẋ−ẏ)+k(x−y)=0. Harmonic substitution gives X/Y=(k+icω)/(k−mω²+icω). Magnitudes yield transmissibility; compare numerator and denominator to find isolation condition r²>2.",
        "example": {
          "problem": "For an undamped isolator at r=3 with base amplitude 1 mm, find absolute mass amplitude.",
          "steps": [
            "With ζ=0, X/Y=1/|1−r²|",
            "Substitute r=3 to obtain 1/8",
            "Multiply by 1 mm"
          ],
          "answer": "X=0.125 mm"
        },
        "trap": "A small absolute response can coexist with substantial relative spring travel; check available mount deflection.",
        "terms": [
          [
            "Transmissibility",
            "Ratio of transmitted response amplitude to specified input amplitude"
          ],
          [
            "Base excitation",
            "Vibration entering through support motion"
          ],
          [
            "Relative displacement",
            "Mass displacement measured from the moving base"
          ]
        ],
        "quiz": [
          {
            "question": "Ideal isolation begins when frequency ratio exceeds?",
            "correct": "sqrt(2)",
            "distractors": [
              "1/2",
              "1 exactly",
              "0"
            ],
            "reason": "Transmissibility falls below 1 for r>sqrt(2).",
            "difficulty": "Foundation"
          },
          {
            "question": "Spring force in a base-excited mount depends on?",
            "correct": "x−y",
            "distractors": [
              "x alone always",
              "y alone always",
              "x+y"
            ],
            "reason": "Only relative deformation stretches the spring.",
            "difficulty": "Foundation"
          },
          {
            "question": "At r=0, absolute displacement transmissibility tends to?",
            "correct": "1",
            "distractors": [
              "0",
              "Infinity",
              "2"
            ],
            "reason": "The mass follows a slowly moving base.",
            "difficulty": "Application"
          },
          {
            "question": "Increasing damping near resonance generally does what?",
            "correct": "Reduces the peak",
            "distractors": [
              "Raises the peak always",
              "Eliminates mass",
              "Makes stiffness zero"
            ],
            "reason": "Damping dissipates resonant energy.",
            "difficulty": "Application"
          },
          {
            "question": "At high r, large damping can worsen isolation because?",
            "correct": "The damper transmits more high-frequency motion",
            "distractors": [
              "The spring disappears",
              "Gravity increases",
              "The mass becomes rigidly fixed at every frequency"
            ],
            "reason": "The viscous transmitted term increases with excitation frequency.",
            "difficulty": "Challenge"
          }
        ]
      },
      {
        "title": "Rotating unbalance response and vibration measurement",
        "theory": "A rotating eccentric mass generates a harmonic excitation proportional to speed squared. The rotor-bearing response is therefore not the same as response to a constant-amplitude force. In a simple translational model, displacement relative to the unbalance ratio approaches a finite high-speed limit. A seismic instrument uses the relative motion of an internal mass and housing: a sufficiently high natural frequency suits accelerometer operation, while a sufficiently low natural frequency supports displacement measurement over a higher-frequency band.",
        "formula": "X/(me e/M)=r²/sqrt((1−r²)²+(2ζr)²)",
        "symbols": "me: eccentric mass; e: eccentricity; M: vibrating assembly mass; r=ω/ωn",
        "derivation": "The excitation is F0=me e ω². Substitute it into the harmonic-force amplitude and use k=Mωn² to produce the numerator r². For a seismic mass, base acceleration acts as an equivalent inertial excitation.",
        "example": {
          "problem": "A 10 kg assembly carries unbalance me e=0.01 kg·m. With ζ=0 and r=2, find response amplitude.",
          "steps": [
            "Compute unbalance ratio me e/M=0.001 m",
            "Dynamic factor is r²/|1−r²|=4/3",
            "Multiply 0.001×4/3"
          ],
          "answer": "X=1.333 mm"
        },
        "trap": "Unbalance force rises with ω², so increasing speed does not necessarily make displacement approach zero.",
        "terms": [
          [
            "Unbalance",
            "Mass-centre offset producing a rotating inertial force"
          ],
          [
            "Accelerometer",
            "Sensor using calibrated inertial response to measure acceleration"
          ],
          [
            "Seismic mass",
            "Inertial reference mass inside a vibration sensor"
          ]
        ],
        "quiz": [
          {
            "question": "Unbalance excitation force is proportional to?",
            "correct": "ω²",
            "distractors": [
              "ω",
              "1/ω",
              "A speed-independent constant"
            ],
            "reason": "Centripetal force is me e ω².",
            "difficulty": "Foundation"
          },
          {
            "question": "For the ideal unbalance model as r approaches infinity, X tends to?",
            "correct": "me e/M",
            "distractors": [
              "Zero always",
              "Infinity always",
              "M/(me e)"
            ],
            "reason": "The r² numerator and denominator cancel asymptotically.",
            "difficulty": "Foundation"
          },
          {
            "question": "For accelerometer operation, excitation frequency should usually be?",
            "correct": "Well below sensor natural frequency",
            "distractors": [
              "Exactly at resonance",
              "Always infinite",
              "Well above natural frequency only"
            ],
            "reason": "Then relative deflection is proportional to base acceleration.",
            "difficulty": "Application"
          },
          {
            "question": "Doubling eccentricity with all else fixed changes response amplitude by factor?",
            "correct": "2",
            "distractors": [
              "4",
              "1/2",
              "Unchanged"
            ],
            "reason": "The model is linear in me e.",
            "difficulty": "Application"
          },
          {
            "question": "A displacement-type seismic pickup is operated in which ideal band?",
            "correct": "Well above its natural frequency",
            "distractors": [
              "Only at zero frequency",
              "At resonance only",
              "Where its mass is zero"
            ],
            "reason": "The mass remains approximately inertially fixed while the housing moves.",
            "difficulty": "Challenge"
          }
        ]
      },
      {
        "title": "Shaft whirling and critical speed estimates",
        "theory": "A rotating shaft can whirl when lateral deformation and inertial forces interact. The simplest Jeffcott model treats a flexible shaft with a concentrated disc; its first critical speed equals the lateral natural frequency in the undamped idealization. Static deflection under the disc’s weight offers a convenient estimate. Real rotors have multiple modes, bearing flexibility, gyroscopic splitting and damping, so one critical speed formula is only a model. Rayleigh uses an assumed mode shape; Dunkerley combines separate mass effects conservatively under its usual assumptions.",
        "formula": "ωcr≈sqrt(g/δstatic); 1/ωD²≈Σ1/ωi²",
        "symbols": "δstatic: lateral sag under gravity; ωi: separate critical-speed estimates; ωD: Dunkerley estimate",
        "derivation": "For a lumped mass M on lateral stiffness k, δstatic=Mg/k. The lateral frequency sqrt(k/M) then equals sqrt(g/δstatic). This connection uses the same stiffness and mass in the static and dynamic models.",
        "example": {
          "problem": "A disc produces 1 mm static shaft sag. With g=9.81 m/s², estimate first critical speed.",
          "steps": [
            "Convert sag to 0.001 m",
            "Compute ωcr=sqrt(9.81/0.001)=99.045 rad/s",
            "Convert rpm=ω×60/(2π)"
          ],
          "answer": "Approximately 946 rpm"
        },
        "trap": "Use metres for sag with g in m/s², and do not confuse angular critical speed with rpm.",
        "terms": [
          [
            "Whirling",
            "Lateral orbital motion of a rotating shaft"
          ],
          [
            "Critical speed",
            "Rotation rate associated with a rotor resonance"
          ],
          [
            "Rayleigh estimate",
            "Energy-based frequency estimate using an assumed mode shape"
          ]
        ],
        "quiz": [
          {
            "question": "In the simplest disc-on-shaft model, increasing lateral stiffness raises critical speed how?",
            "correct": "As sqrt(k)",
            "distractors": [
              "As k²",
              "It lowers it always",
              "It does not matter"
            ],
            "reason": "ωcr=sqrt(k/M).",
            "difficulty": "Foundation"
          },
          {
            "question": "If static sag increases fourfold, estimated critical speed changes by factor?",
            "correct": "1/2",
            "distractors": [
              "2",
              "1/4",
              "4"
            ],
            "reason": "ωcr is proportional to 1/sqrt(δstatic).",
            "difficulty": "Foundation"
          },
          {
            "question": "Shaft whirling is primarily which motion?",
            "correct": "Lateral orbital motion",
            "distractors": [
              "Axial extension only",
              "Uniform thermal expansion",
              "Tooth sliding only"
            ],
            "reason": "The shaft centreline moves laterally around its equilibrium axis.",
            "difficulty": "Application"
          },
          {
            "question": "A critical speed of 10 rad/s equals approximately?",
            "correct": "95.49 rpm",
            "distractors": [
              "10 rpm",
              "600 rpm",
              "1.047 rpm"
            ],
            "reason": "Multiply rad/s by 60/(2π).",
            "difficulty": "Application"
          },
          {
            "question": "Why may an actual rotor have several critical speeds?",
            "correct": "It has multiple lateral modes and bearing interactions",
            "distractors": [
              "Only one mass can ever vibrate",
              "Gravity disappears at speed",
              "Shaft stiffness is always infinite"
            ],
            "reason": "Distributed inertia and stiffness support several mode shapes.",
            "difficulty": "Challenge"
          }
        ]
      },
      {
        "title": "Equivalent rotational systems and Rayleigh energy",
        "theory": "A rotational oscillator follows the same mathematics as a translational one after replacing mass with mass moment, stiffness with torsional stiffness and force with torque. When translating elements move through a lever, reflect their mass and stiffness to one common generalized coordinate by equating energies. Rayleigh’s method estimates natural frequency from peak potential energy divided by peak kinetic-energy coefficient for an assumed mode. A compatible shape improves the estimate; an arbitrary static-deflection shape is an approximation, not an exact mode.",
        "formula": "I θ̈+kt θ=0; ωn=sqrt(kt/I); ωR²=∫EI(y″)² dx/∫ρA y² dx",
        "symbols": "I: rotational inertia; kt: torsional stiffness; y: assumed mode shape; ρA: mass per unit length",
        "derivation": "For harmonic motion y(x,t)=Y(x)cosωt, maximum bending energy is ∫EI(Y″)²dx/2 and maximum kinetic energy is ω²∫ρAY²dx/2. Equate them in undamped free motion to obtain the Rayleigh quotient.",
        "example": {
          "problem": "A torsional oscillator has I=0.5 kg·m² and kt=200 N·m/rad. Find natural frequency.",
          "steps": [
            "Use ωn=sqrt(kt/I)",
            "Compute sqrt(200/0.5)=20 rad/s",
            "Divide by 2π for Hz"
          ],
          "answer": "20 rad/s = 3.183 Hz"
        },
        "trap": "An assumed Rayleigh shape must satisfy essential displacement boundary conditions.",
        "terms": [
          [
            "Torsional stiffness",
            "Torque per unit twist angle"
          ],
          [
            "Rayleigh quotient",
            "Energy ratio estimating a modal frequency squared"
          ],
          [
            "Reflected mass",
            "Equivalent inertia referred to a chosen generalized coordinate"
          ]
        ],
        "quiz": [
          {
            "question": "A translational mass m at lever radius a reflects rotational inertia of?",
            "correct": "ma²",
            "distractors": [
              "ma",
              "m/a²",
              "a/m"
            ],
            "reason": "Its kinetic energy is m(aθ̇)²/2.",
            "difficulty": "Foundation"
          },
          {
            "question": "A spring k attached at lever radius a gives torsional stiffness?",
            "correct": "ka²",
            "distractors": [
              "ka",
              "k/a²",
              "k/a"
            ],
            "reason": "Spring extension is aθ and potential energy is k(aθ)²/2.",
            "difficulty": "Foundation"
          },
          {
            "question": "The torsional natural frequency equals?",
            "correct": "sqrt(kt/I)",
            "distractors": [
              "kt/I",
              "sqrt(I/kt)",
              "ktI"
            ],
            "reason": "Compare the rotational equation with the SDOF oscillator.",
            "difficulty": "Application"
          },
          {
            "question": "Rayleigh method compares which energy maxima?",
            "correct": "Potential and kinetic",
            "distractors": [
              "Chemical and thermal",
              "Electrical and nuclear",
              "Dissipation and gravity only"
            ],
            "reason": "Undamped modal motion exchanges elastic and kinetic energy.",
            "difficulty": "Application"
          },
          {
            "question": "A uniform scale multiplier applied to an assumed mode shape changes its Rayleigh quotient how?",
            "correct": "It cancels",
            "distractors": [
              "It doubles it",
              "It squares the frequency always",
              "It makes the result zero"
            ],
            "reason": "Numerator and denominator are both quadratic in amplitude.",
            "difficulty": "Challenge"
          }
        ]
      },
      {
        "title": "Transient response, resonance crossing and model checks",
        "theory": "Steady-state amplitude formulas omit start-up and initial-condition terms. A damped linear system’s complete response superposes a particular forced response and a homogeneous transient. A sudden step force excites its natural mode as it approaches static displacement. In a rotor run-up, finite acceleration limits residence time near a critical speed, but peak response depends on sweep rate and damping. Verify a vibration model by checking zero-frequency static response, high-frequency inertia limits, dimensions and measured frequencies; a good numerical fit at one speed does not establish physical validity.",
        "formula": "Undamped step response x(t)=(F0/k)[1−cos(ωnt)]; complete response=transient+particular",
        "symbols": "F0: suddenly applied constant force; k: stiffness; ωn: natural frequency",
        "derivation": "For a suddenly applied constant force, a particular solution is F0/k. The homogeneous part is A cosωnt+B sinωnt. With zero initial displacement and velocity, A=−F0/k and B=0, giving the step response and peak twice static displacement.",
        "example": {
          "problem": "An initially resting undamped spring-mass system has F0/k=3 mm under a sudden force. Find the first maximum displacement.",
          "steps": [
            "Use x=(F0/k)(1−cosωnt)",
            "First peak occurs at ωnt=π, where cosine is −1",
            "Peak is twice the static deflection"
          ],
          "answer": "6 mm"
        },
        "trap": "A slowly ramped force and a sudden step do not produce the same dynamic peak.",
        "terms": [
          [
            "Transient",
            "Initial-condition response that decays in a stable damped system"
          ],
          [
            "Step load",
            "Input force changing abruptly to a constant value"
          ],
          [
            "Resonance crossing",
            "Passage of excitation frequency through a modal frequency"
          ]
        ],
        "quiz": [
          {
            "question": "The first undamped displacement peak under a suddenly applied force is how many times static deflection?",
            "correct": "2",
            "distractors": [
              "1",
              "1/2",
              "4"
            ],
            "reason": "At half a natural period, 1−cosπ=2.",
            "difficulty": "Foundation"
          },
          {
            "question": "With positive damping, a stable free transient eventually does what?",
            "correct": "Decays",
            "distractors": [
              "Grows without bound",
              "Becomes a permanent linear ramp",
              "Always remains unchanged"
            ],
            "reason": "Energy is dissipated by the damper.",
            "difficulty": "Foundation"
          },
          {
            "question": "A slowly applied static force mainly produces which displacement?",
            "correct": "F0/k",
            "distractors": [
              "2F0/k necessarily",
              "Zero",
              "Infinite"
            ],
            "reason": "Quasistatic loading minimizes inertial excitation.",
            "difficulty": "Application"
          },
          {
            "question": "Which check should harmonic displacement satisfy as frequency tends to zero?",
            "correct": "Static force–deflection limit",
            "distractors": [
              "Infinite inertia response",
              "Zero stiffness",
              "Always 90-degree phase"
            ],
            "reason": "At low frequency, spring force balances applied force.",
            "difficulty": "Application"
          },
          {
            "question": "Why does steady resonance amplitude alone not determine a fast run-up peak?",
            "correct": "Transient history and sweep rate matter",
            "distractors": [
              "Damping stops existing",
              "Initial conditions never matter",
              "Rotating force becomes constant"
            ],
            "reason": "A nonstationary input need not reach the fixed-frequency steady state.",
            "difficulty": "Challenge"
          }
        ]
      }
    ],
    "interview": [
      {
        "prompt": "Why can adding damping improve one vibration problem but worsen another?",
        "answer": "Damping suppresses resonance by dissipating energy, but a damper also transmits force proportional to relative velocity. In a high-frequency isolation band that extra transmission can raise the output. Choose damping against the actual operating spectrum.",
        "follow": "Where does the ideal isolation boundary r=sqrt(2) come from?"
      },
      {
        "prompt": "Why do engineers avoid continuous operation near a shaft critical speed?",
        "answer": "Unbalance can excite a lateral mode and create large orbit amplitudes and bearing loads. The safe operating band depends on damping, balance, support stiffness and the full rotor model, not speed alone.",
        "follow": "How could a run-up vibration plot help identify resonance?"
      }
    ]
  },
  {
    "id": "me-design",
    "name": "Machine Design",
    "scope": "Failure criteria; fatigue; shafts and keys; threaded and welded joints; springs; gears, bearings, brakes and clutches",
    "sources": [
      "https://gate2026.iitg.ac.in/doc/GATE2026_Syllabus/ME_2026_Syllabus.pdf"
    ],
    "topics": [
      {
        "title": "Static failure theories and factor of safety",
        "theory": "A factor of safety separates allowable operating stress from a selected limiting material strength while accounting for uncertainty. Ductile yielding is commonly checked by maximum shear (Tresca) or distortion energy (von Mises); brittle fracture is more sensitive to principal normal stresses and tension–compression asymmetry. Use the material behaviour and loading state to choose a criterion. Stress concentration is a local elastic effect from geometry and is distinct from the nominal stress used in elementary formulas.",
        "formula": "σv=sqrt(σ1²+σ2²+σ3²−σ1σ2−σ2σ3−σ3σ1); max|σi−σj|≤Sy/n",
        "symbols": "σi: principal stresses; Sy: yield strength; n: factor of safety",
        "derivation": "Von Mises equates distortion-energy density in a general stress state to that at uniaxial yielding. Hydrostatic stress contributes no distortion energy. Tresca instead limits the largest principal-stress difference to the uniaxial yield strength.",
        "example": {
          "problem": "A ductile component carries pure shear 100 MPa and has Sy=300 MPa. Find safety factors by von Mises and Tresca.",
          "steps": [
            "Pure shear principal stresses are +100,−100,0 MPa",
            "Von Mises equivalent is sqrt(3)×100=173.205 MPa",
            "Tresca equivalent is 200 MPa",
            "Divide yield strength by each equivalent stress"
          ],
          "answer": "nVM=1.732; nTresca=1.5"
        },
        "trap": "Do not apply a uniaxial normal-stress allowable directly to a multiaxial shear state without a failure model.",
        "terms": [
          [
            "Factor of safety",
            "Limiting strength divided by relevant equivalent demand"
          ],
          [
            "Von Mises stress",
            "Equivalent stress based on distortion energy"
          ],
          [
            "Stress concentration",
            "Local elastic stress amplification caused by geometry"
          ]
        ],
        "quiz": [
          {
            "question": "For pure shear τ, von Mises equivalent stress is?",
            "correct": "sqrt(3)τ",
            "distractors": [
              "τ",
              "2τ",
              "τ/2"
            ],
            "reason": "Substitute principal stresses τ,−τ,0.",
            "difficulty": "Foundation"
          },
          {
            "question": "For pure shear τ, Tresca equivalent stress is?",
            "correct": "2τ",
            "distractors": [
              "sqrt(3)τ",
              "τ",
              "0"
            ],
            "reason": "The largest principal-stress difference is τ−(−τ).",
            "difficulty": "Foundation"
          },
          {
            "question": "Pure hydrostatic stress gives von Mises stress?",
            "correct": "Zero",
            "distractors": [
              "Three times pressure",
              "Pressure",
              "Infinite"
            ],
            "reason": "All three principal stresses are equal, so distortion energy vanishes.",
            "difficulty": "Application"
          },
          {
            "question": "For Sy=240 MPa and required n=2, allowable von Mises stress is?",
            "correct": "120 MPa",
            "distractors": [
              "480 MPa",
              "242 MPa",
              "60 MPa"
            ],
            "reason": "The allowable is Sy/n.",
            "difficulty": "Application"
          },
          {
            "question": "Which criterion is usually more conservative for ductile pure shear?",
            "correct": "Tresca",
            "distractors": [
              "Von Mises",
              "They differ by factor 4",
              "Neither detects shear"
            ],
            "reason": "Tresca predicts yield at Sy/2 versus Sy/sqrt(3).",
            "difficulty": "Challenge"
          }
        ]
      },
      {
        "title": "Fatigue, mean stress and notch sensitivity",
        "theory": "Repeated stress can initiate and grow cracks at nominal stresses below static yield. An S–N curve connects alternating stress to cycles for a specified test condition; component endurance strength needs surface, size, reliability and other corrections. Mean tensile stress usually reduces usable alternating stress. The Goodman line is a common conservative engineering approximation involving ultimate strength; the Soderberg line uses yield strength. Fatigue concentration Kf includes notch sensitivity and need not equal theoretical elastic Kt.",
        "formula": "σa=(σmax−σmin)/2; σm=(σmax+σmin)/2; σa/Se+σm/Sut≤1/n; Kf=1+q(Kt−1)",
        "symbols": "Se: corrected endurance limit; Sut: ultimate tensile strength; q: notch sensitivity",
        "derivation": "Alternating and mean stress are the half-range and centre of the loading cycle. Goodman linearly interpolates between zero-mean endurance Se and zero-alternating ultimate strength Sut. For safety-factor scaling, both stress coordinates are multiplied by n.",
        "example": {
          "problem": "A component has σmax=150 MPa, σmin=50 MPa, Se=200 MPa and Sut=500 MPa. Find Goodman safety factor.",
          "steps": [
            "Compute σa=(150−50)/2=50 MPa",
            "Compute σm=(150+50)/2=100 MPa",
            "Sum 50/200+100/500=0.45",
            "Use n=1/0.45"
          ],
          "answer": "n≈2.222"
        },
        "trap": "A published specimen endurance limit is not automatically the component endurance limit.",
        "terms": [
          [
            "Alternating stress",
            "Half the stress-cycle range"
          ],
          [
            "Mean stress",
            "Average of cycle maximum and minimum"
          ],
          [
            "Notch sensitivity",
            "Degree to which an elastic notch concentration appears in fatigue"
          ]
        ],
        "quiz": [
          {
            "question": "A fully reversed cycle has mean stress?",
            "correct": "Zero",
            "distractors": [
              "Equal to its maximum",
              "Half its maximum",
              "Infinite"
            ],
            "reason": "Its maximum and minimum are equal and opposite.",
            "difficulty": "Foundation"
          },
          {
            "question": "For stress ranging from 20 to 100 MPa, alternating stress is?",
            "correct": "40 MPa",
            "distractors": [
              "60 MPa",
              "80 MPa",
              "120 MPa"
            ],
            "reason": "Half the range is (100−20)/2.",
            "difficulty": "Foundation"
          },
          {
            "question": "If q=0 and Kt=3, Kf equals?",
            "correct": "1",
            "distractors": [
              "3",
              "0",
              "2"
            ],
            "reason": "An insensitive material has no fatigue notch amplification in this model.",
            "difficulty": "Application"
          },
          {
            "question": "Which strength appears on the mean-stress intercept of Goodman?",
            "correct": "Ultimate tensile strength",
            "distractors": [
              "Shear modulus",
              "Bulk modulus",
              "Endurance limit only"
            ],
            "reason": "Goodman uses Sut, while Soderberg uses Sy.",
            "difficulty": "Application"
          },
          {
            "question": "Why should surface finish be considered in fatigue design?",
            "correct": "Surface imperfections promote crack initiation",
            "distractors": [
              "It changes gravity",
              "It removes every mean stress",
              "It guarantees infinite life"
            ],
            "reason": "Cyclic cracks often initiate at local surface stress raisers.",
            "difficulty": "Challenge"
          }
        ]
      },
      {
        "title": "Shafts, keys, bolts, rivets and welded joints",
        "theory": "Shafts require both strength and rigidity checks, with bending, torsion, shoulders and fatigue included. A key transmits torque through bearing and shear; it also introduces a shaft stress raiser. Bolted joints use preload to maintain clamping and limit cyclic bolt load. The extra external separating load splits between bolt and members according to stiffness before joint separation. Rivets and welds may be checked for direct shear, bearing and eccentric-load effects; a fillet weld’s effective throat is approximately 0.707 times equal leg size.",
        "formula": "σb=32M/(πd³); τt=16T/(πd³); ΔFb=C P; C=kb/(kb+km); tweld=0.707s",
        "symbols": "M,T: shaft bending and torque; kb,km: bolt/member stiffness; P: separating load; s: fillet leg",
        "derivation": "Before separation, bolt extension and member unloading are compatible. Treat them as linear springs; the load fraction entering the bolt is kb/(kb+km). For a 45° equal-leg fillet, shortest throat thickness is s cos45°.",
        "example": {
          "problem": "A preloaded bolt joint has kb=100 MN/m, km=300 MN/m and external separating load 8 kN. Find added bolt load before separation.",
          "steps": [
            "Compute C=100/(100+300)=0.25",
            "Added bolt tension is CP",
            "Multiply 0.25×8 kN"
          ],
          "answer": "2 kN added bolt tension; members lose 6 kN clamp"
        },
        "trap": "The stiffness split applies only while the members remain in contact; verify preload prevents separation.",
        "terms": [
          [
            "Preload",
            "Initial bolt tension used to clamp members"
          ],
          [
            "Weld throat",
            "Shortest effective section across a fillet weld"
          ],
          [
            "Key",
            "Element transmitting shaft–hub torque by contact and shear"
          ]
        ],
        "quiz": [
          {
            "question": "An equal-leg fillet weld of leg 10 mm has throat approximately?",
            "correct": "7.07 mm",
            "distractors": [
              "10 mm",
              "14.14 mm",
              "5 mm"
            ],
            "reason": "The 45-degree throat is 10/sqrt(2).",
            "difficulty": "Foundation"
          },
          {
            "question": "For kb=km, the external load fraction entering the bolt before separation is?",
            "correct": "1/2",
            "distractors": [
              "1",
              "0",
              "2"
            ],
            "reason": "C=kb/(kb+km).",
            "difficulty": "Foundation"
          },
          {
            "question": "A shaft under bending has nominal stress proportional to diameter as?",
            "correct": "1/d³",
            "distractors": [
              "1/d²",
              "d³",
              "1/d"
            ],
            "reason": "σb=32M/(πd³).",
            "difficulty": "Application"
          },
          {
            "question": "A key transmits torque mainly through which actions?",
            "correct": "Shear and bearing",
            "distractors": [
              "Pure axial tension only",
              "Hydrostatic pressure only",
              "Thermal expansion only"
            ],
            "reason": "The key is sheared across its section and bears against keyway faces.",
            "difficulty": "Application"
          },
          {
            "question": "Why can high bolt preload reduce bolt fatigue loading?",
            "correct": "It keeps contact and limits the bolt share of external load variation",
            "distractors": [
              "It makes bolt stiffness zero",
              "It removes all bolt stress",
              "It guarantees no yielding regardless of preload"
            ],
            "reason": "Before separation, members absorb most unloading when km is large.",
            "difficulty": "Challenge"
          }
        ]
      },
      {
        "title": "Helical springs and energy storage",
        "theory": "A close-coiled helical compression spring carries wire predominantly in torsion under axial load. Deflection grows with active turns and mean coil diameter cubed, while wire diameter strongly increases stiffness through its fourth power. Direct shear and wire curvature increase stress beyond the simple torsional value; a Wahl correction is commonly used. Check solid height, buckling, surge and fatigue as well as static stress. Spring index D/d influences manufacturability and curvature stress.",
        "formula": "k=Gd⁴/(8D³Na); τmax≈Kw 8FD/(πd³); U=F²/(2k)",
        "symbols": "D: mean coil diameter; d: wire diameter; Na: active turns; Kw: Wahl factor; F: axial load",
        "derivation": "Each coil wire segment carries torque approximately FD/2. Torsional strain energy integrated over wire length πDNa gives U=4F²D³Na/(Gd⁴). Castigliano gives deflection 8FD³Na/(Gd⁴), whose inverse load ratio is stiffness.",
        "example": {
          "problem": "A spring has G=80000 N/mm², wire d=4 mm, D=40 mm and 8 active turns. Find stiffness and deflection under 50 N.",
          "steps": [
            "Compute d⁴=256 mm⁴",
            "k=80000×256/(8×40³×8)=5 N/mm",
            "Deflection is F/k=50/5"
          ],
          "answer": "k=5 N/mm; deflection=10 mm"
        },
        "trap": "Mean coil diameter differs from outer coil diameter; using the latter directly misstates stress and stiffness.",
        "terms": [
          [
            "Spring index",
            "Mean coil diameter divided by wire diameter"
          ],
          [
            "Active turns",
            "Coils that contribute to elastic deflection"
          ],
          [
            "Surge",
            "Dynamic resonance of the spring itself"
          ]
        ],
        "quiz": [
          {
            "question": "Doubling wire diameter at fixed D,Na,G multiplies stiffness by?",
            "correct": "16",
            "distractors": [
              "2",
              "4",
              "8"
            ],
            "reason": "Spring stiffness scales with d⁴.",
            "difficulty": "Foundation"
          },
          {
            "question": "Doubling active turns changes stiffness by factor?",
            "correct": "1/2",
            "distractors": [
              "2",
              "4",
              "Unchanged"
            ],
            "reason": "Deflection is proportional to active turn count.",
            "difficulty": "Foundation"
          },
          {
            "question": "A linear spring stores energy equal to?",
            "correct": "Fδ/2",
            "distractors": [
              "Fδ",
              "2Fδ",
              "F/δ"
            ],
            "reason": "The force–deflection diagram is a triangle.",
            "difficulty": "Application"
          },
          {
            "question": "For D=30 mm and d=5 mm, spring index is?",
            "correct": "6",
            "distractors": [
              "150",
              "25",
              "0.167"
            ],
            "reason": "Spring index compares mean coil diameter to wire diameter. Substitute the matching units C=30/5=6. This ratio is dimensionless and uses the mean, rather than outside, coil diameter.",
            "difficulty": "Application"
          },
          {
            "question": "Why is a curvature correction needed in spring stress design?",
            "correct": "The curved wire has nonuniform local stress beyond straight-wire torsion",
            "distractors": [
              "The load is always zero",
              "Steel has no shear modulus",
              "The spring is hydrostatic"
            ],
            "reason": "Coil curvature concentrates stress near the inner wire surface.",
            "difficulty": "Challenge"
          }
        ]
      },
      {
        "title": "Gear strength, contact and bearing life",
        "theory": "Gear teeth need bending-strength and surface-contact checks. Lewis approximates a tooth as a cantilever with a shape factor; real gear ratings add dynamic, size, load-distribution and reliability effects. Contact stress governs pitting resistance and is not the same as tooth-root bending stress. Rolling-bearing basic rating life is a statistical fatigue measure with 90% survival under specified conditions; actual service life also depends on lubrication, contamination, alignment and installation. Sliding bearings require a lubricant film, and the Sommerfeld parameter groups viscosity, speed, pressure and clearance geometry.",
        "formula": "Ft=2T/d; Ft,allow≈σallow b m Y; L10=(C/P)^p million rev",
        "symbols": "b: face width; m: module; Y: Lewis factor under the stated convention; C: dynamic bearing rating; P: equivalent load; p=3 for balls, 10/3 for rollers",
        "derivation": "Torque balance at the pitch circle gives Ft=T/(d/2). Lewis equates tooth-root bending demand to allowable stress. Bearing rating life follows an empirical inverse power of equivalent dynamic load, with a different exponent for balls and rollers.",
        "example": {
          "problem": "A ball bearing has C=20 kN and P=10 kN at 1000 rpm. Find basic rating life.",
          "steps": [
            "Use exponent p=3",
            "L10=(20/10)³=8 million revolutions",
            "Convert hours as 8×10⁶/(60×1000)"
          ],
          "answer": "L10=133.33 h"
        },
        "trap": "L10 is a probabilistic fatigue rating, not a guarantee that every bearing lasts that long.",
        "terms": [
          [
            "Lewis factor",
            "Tooth-shape factor in an approximate root-bending model"
          ],
          [
            "Pitting",
            "Surface fatigue damage under repeated contact stress"
          ],
          [
            "Basic rating life",
            "Life associated with 90% survival in a standard rolling-bearing model"
          ]
        ],
        "quiz": [
          {
            "question": "For a ball bearing, rating-life exponent p is?",
            "correct": "3",
            "distractors": [
              "1",
              "2",
              "10/3"
            ],
            "reason": "The conventional ball-bearing dynamic-life exponent is 3.",
            "difficulty": "Foundation"
          },
          {
            "question": "Doubling equivalent load on a ball bearing changes L10 revolutions by factor?",
            "correct": "1/8",
            "distractors": [
              "1/2",
              "2",
              "8"
            ],
            "reason": "Life scales as P⁻³.",
            "difficulty": "Foundation"
          },
          {
            "question": "Torque 100 N·m on pitch diameter 0.2 m gives tangential force?",
            "correct": "1000 N",
            "distractors": [
              "500 N",
              "20 N",
              "2000 N"
            ],
            "reason": "Ft=2T/d=200/0.2.",
            "difficulty": "Application"
          },
          {
            "question": "Gear pitting is primarily associated with?",
            "correct": "Repeated contact fatigue",
            "distractors": [
              "Only tooth-root static tension",
              "Zero lubrication pressure",
              "Only shaft thermal expansion"
            ],
            "reason": "Repeated Hertzian contact stresses can nucleate surface damage.",
            "difficulty": "Application"
          },
          {
            "question": "An L10 statement corresponds to what nominal survival fraction?",
            "correct": "90%",
            "distractors": [
              "10%",
              "100%",
              "50%"
            ],
            "reason": "The rating permits 10% fatigue failures by that life under its reference conditions.",
            "difficulty": "Challenge"
          }
        ]
      },
      {
        "title": "Brakes, clutches and frictional torque capacity",
        "theory": "A clutch couples rotating members to transmit torque; a brake absorbs mechanical energy to reduce or hold motion. Friction torque depends on normal force, coefficient, number of interfaces and effective friction radius. Uniform-pressure assumptions suit an unworn ideal annular interface; uniform-wear assumes pressure times radius is constant after run-in under its model. Braking design must also check heat rejection, temperature fade and operating energy. Self-energizing geometry can reduce actuation force, but unstable self-locking is undesirable in many applications.",
        "formula": "T=n μ W Rm; Rm,wear=(ro+ri)/2; Rm,pressure=(2/3)(ro³−ri³)/(ro²−ri²)",
        "symbols": "n: active friction interfaces; W: axial force per interface stack; ro,ri: friction radii; μ: coefficient",
        "derivation": "For an annular ring, dW=p 2πr dr and dT=μr dW. Constant p gives the uniform-pressure radius after integration. Under uniform wear, pr is constant and integrating gives arithmetic mean radius.",
        "example": {
          "problem": "A single interface clutch has μ=0.3, W=1000 N, ro=0.1 m and ri=0.05 m. Find torque under uniform wear.",
          "steps": [
            "Compute Rm=(0.1+0.05)/2=0.075 m",
            "Use n=1 and T=μWRm",
            "Multiply 0.3×1000×0.075"
          ],
          "answer": "22.5 N·m"
        },
        "trap": "Count actual active friction interfaces, not just the number of plates.",
        "terms": [
          [
            "Uniform wear",
            "Ideal model with pressure proportional to inverse radius"
          ],
          [
            "Friction interface",
            "Contact surface pair contributing to transmitted torque"
          ],
          [
            "Brake fade",
            "Loss of frictional braking effectiveness as temperature rises"
          ]
        ],
        "quiz": [
          {
            "question": "Under uniform wear, pressure varies with radius approximately as?",
            "correct": "1/r",
            "distractors": [
              "r",
              "r²",
              "A constant always"
            ],
            "reason": "Equal wear gives pr=constant in the ideal model.",
            "difficulty": "Foundation"
          },
          {
            "question": "Doubling active friction interfaces at fixed W,μ,Rm changes torque by factor?",
            "correct": "2",
            "distractors": [
              "4",
              "1/2",
              "Unchanged"
            ],
            "reason": "Each active interface contributes μWRm.",
            "difficulty": "Foundation"
          },
          {
            "question": "For uniform wear with ro=100 mm and ri=50 mm, effective radius is?",
            "correct": "75 mm",
            "distractors": [
              "50 mm",
              "100 mm",
              "150 mm"
            ],
            "reason": "Take the arithmetic mean.",
            "difficulty": "Application"
          },
          {
            "question": "An ideal brake stopping a rotor from ω to rest must absorb rotational energy of?",
            "correct": "Iω²/2",
            "distractors": [
              "Iω",
              "Iω²",
              "I/ω"
            ],
            "reason": "The change in rotational kinetic energy becomes heat or other dissipated energy.",
            "difficulty": "Application"
          },
          {
            "question": "Why is torque capacity alone insufficient for repeated braking design?",
            "correct": "Thermal accumulation can overheat and fade the friction material",
            "distractors": [
              "Energy is always zero",
              "Speed never affects heat",
              "Normal force eliminates all heat"
            ],
            "reason": "Repeated energy dissipation requires adequate heat capacity and cooling.",
            "difficulty": "Challenge"
          }
        ]
      },
      {
        "title": "Sliding bearings, lubricant films and design checks",
        "theory": "A hydrodynamic journal bearing supports load through pressure generated by a converging viscous film as the journal moves. External pressurization is instead hydrostatic lubrication. Film formation requires viscosity, relative motion and a suitable wedge; low-speed start-up can involve boundary lubrication. Higher viscosity can increase film capacity but also frictional heating. Design must consider minimum film thickness, temperature-dependent viscosity, supply, cavitation, alignment and stability rather than load capacity alone.",
        "formula": "S=(μN/p)(r/c)²; p=W/(LD); friction power≈friction torque×ω",
        "symbols": "S: Sommerfeld parameter under the stated N-in-rev/s convention; μ: dynamic viscosity; N: speed; p: projected pressure; c: radial clearance",
        "derivation": "Lubricant shear entrains fluid into a narrowing gap. Conservation of mass and viscous-flow momentum balance create the Reynolds pressure field. Dimensional grouping compares viscous pressure generation with applied bearing pressure through μN/p and the squared clearance ratio.",
        "example": {
          "problem": "A journal carries 10 kN with diameter 50 mm and length 40 mm. Find mean projected pressure.",
          "steps": [
            "Projected area is LD=40×50=2000 mm²",
            "Divide load 10000 N by projected area",
            "Use N/mm²=MPa"
          ],
          "answer": "5 MPa"
        },
        "trap": "Projected area LD is used for mean bearing pressure; do not substitute the full cylindrical surface area πDL.",
        "terms": [
          [
            "Hydrodynamic bearing",
            "Bearing supported by a motion-generated lubricant pressure film"
          ],
          [
            "Hydrostatic bearing",
            "Bearing supported by externally pressurized lubricant"
          ],
          [
            "Boundary lubrication",
            "Regime where surface interactions remain important due to limited film separation"
          ]
        ],
        "quiz": [
          {
            "question": "Mean projected journal-bearing pressure is based on area?",
            "correct": "LD",
            "distractors": [
              "πDL",
              "πD²/4",
              "L²"
            ],
            "reason": "The conventional projected load area is length times diameter.",
            "difficulty": "Foundation"
          },
          {
            "question": "Hydrodynamic film pressure is generated mainly by?",
            "correct": "Relative motion in a converging viscous film",
            "distractors": [
              "Gravity alone",
              "A dry rolling element",
              "Zero clearance everywhere"
            ],
            "reason": "The moving journal entrains lubricant into a wedge.",
            "difficulty": "Foundation"
          },
          {
            "question": "Hydrostatic lubrication differs by using?",
            "correct": "External pressure supply",
            "distractors": [
              "No lubricant",
              "Only air at zero pressure",
              "A zero load always"
            ],
            "reason": "Pressurized supply can support load even without journal motion.",
            "difficulty": "Application"
          },
          {
            "question": "Raising oil temperature generally reduces typical lubricant viscosity and may do what?",
            "correct": "Reduce film thickness",
            "distractors": [
              "Guarantee thicker film",
              "Remove every friction loss",
              "Increase stiffness infinitely"
            ],
            "reason": "Lower viscosity reduces pressure-generation capability under comparable conditions.",
            "difficulty": "Application"
          },
          {
            "question": "Why are start-stop duties challenging for a purely hydrodynamic bearing?",
            "correct": "The speed-generated film may be insufficient near zero speed",
            "distractors": [
              "The film is thickest only at zero speed",
              "Load vanishes at start",
              "Viscosity becomes infinite in every start"
            ],
            "reason": "Boundary or mixed lubrication may occur before adequate entrainment speed.",
            "difficulty": "Challenge"
          }
        ]
      },
      {
        "title": "Design workflow, fits, stiffness and reliability",
        "theory": "Mechanical design starts with function, load cases and constraints, then translates them into failure and serviceability checks. Strength alone does not guarantee acceptable deflection, alignment, temperature, vibration or manufacturability. A clearance fit permits assembly and motion; an interference fit develops contact pressure for retention or torque transmission. Tolerance stacks control worst-case or statistical assembly variation. Reliability considers the distributions of strength and demand; a nominal safety factor is not automatically a quantified failure probability.",
        "formula": "Clearance=hole size−shaft size; torsional stiffness=GJ/L; safety margin depends on strength minus demand",
        "symbols": "GJ/L: shaft torque per twist angle; clearance: signed size difference",
        "derivation": "For toleranced dimensions, largest clearance uses largest hole minus smallest shaft and smallest clearance uses smallest hole minus largest shaft. For a linear elastic shaft T=GJθ/L, so rigidity is distinct from yield capacity.",
        "example": {
          "problem": "A hole is 20.000–20.020 mm and a shaft is 19.980–19.990 mm. Find clearance limits.",
          "steps": [
            "Smallest clearance is minimum hole minus maximum shaft=20.000−19.990",
            "Largest clearance is maximum hole minus minimum shaft=20.020−19.980",
            "Both limits are positive"
          ],
          "answer": "0.010 to 0.040 mm clearance"
        },
        "trap": "A nominal clearance does not guarantee every assembly clears; evaluate tolerance extremes.",
        "terms": [
          [
            "Clearance fit",
            "Fit whose permitted size limits maintain nonnegative clearance"
          ],
          [
            "Serviceability",
            "Limits on deflection, vibration or other function before failure"
          ],
          [
            "Tolerance stack",
            "Combined variation of dimensions affecting an assembly"
          ]
        ],
        "quiz": [
          {
            "question": "A negative hole-minus-shaft size implies?",
            "correct": "Interference",
            "distractors": [
              "Clearance",
              "Zero preload necessarily",
              "No contact force ever"
            ],
            "reason": "The shaft is larger than the hole before assembly deformation.",
            "difficulty": "Foundation"
          },
          {
            "question": "For fixed G,J, doubling shaft length changes torsional stiffness by factor?",
            "correct": "1/2",
            "distractors": [
              "2",
              "4",
              "Unchanged"
            ],
            "reason": "Stiffness is GJ/L.",
            "difficulty": "Foundation"
          },
          {
            "question": "A component meeting yield limits may still fail its function due to?",
            "correct": "Excessive deflection",
            "distractors": [
              "Dimensions being exact always",
              "All loads being absent",
              "Young modulus being infinite"
            ],
            "reason": "Serviceability can govern before material strength.",
            "difficulty": "Application"
          },
          {
            "question": "Maximum assembly clearance is computed from?",
            "correct": "Largest hole minus smallest shaft",
            "distractors": [
              "Smallest hole minus largest shaft",
              "Largest hole plus largest shaft",
              "Mean hole minus mean shaft only"
            ],
            "reason": "Choose the extreme sizes that maximize the gap.",
            "difficulty": "Application"
          },
          {
            "question": "Does a safety factor of 2 alone specify a failure probability?",
            "correct": "No",
            "distractors": [
              "Yes, exactly 50%",
              "Yes, exactly 2%",
              "Yes, zero"
            ],
            "reason": "Probability also requires uncertainty distributions and a failure model.",
            "difficulty": "Challenge"
          }
        ]
      }
    ],
    "interview": [
      {
        "prompt": "Why can a shaft pass a static strength check and still fail in service?",
        "answer": "Rotating bending or fluctuating torque creates cyclic stresses. Surface finish, shoulders, keyways, size and mean stress can lower fatigue resistance. Excessive deflection, critical speed or poor alignment can also cause failure before static yield.",
        "follow": "How would you distinguish fatigue fracture from a one-time overload?"
      },
      {
        "prompt": "How would you select between a rolling bearing and a hydrodynamic journal bearing?",
        "answer": "Compare load, speed, start-stop behaviour, lubrication reliability, space, friction, stiffness, noise and maintenance. A hydrodynamic bearing depends on a generated film and may have high start-up contact; a rolling bearing has standardized ratings but is sensitive to contamination and alignment.",
        "follow": "What does L10 mean and what does it omit?"
      }
    ]
  },
  {
    "id": "me-fluids",
    "name": "Fluid Mechanics",
    "scope": "Fluid properties, hydrostatics, conservation laws, internal and external flow, dimensional analysis and compressible flow",
    "sources": [
      "https://gate2026.iitg.ac.in/doc/GATE2026_Syllabus/ME_2026_Syllabus.pdf",
      "https://rac.gov.in/download/syllabus-drdo-mech.pdf",
      "https://www.isro.gov.in/ICRB_Recruitment13.html"
    ],
    "topics": [
      {
        "title": "Fluid properties and hydrostatics",
        "theory": "A fluid continuously deforms under shear stress. A Newtonian fluid has shear stress proportional to the local velocity gradient, with dynamic viscosity as the proportionality constant. Kinematic viscosity is viscosity divided by density. In a stationary fluid the pressure gradient balances gravity, so pressure increases with depth. Absolute pressure is measured from vacuum; gauge pressure is measured from local atmospheric pressure. Hydrostatic force on a plane equals pressure at its centroid times area, but the resultant acts below the centroid on an inclined or vertical submerged surface because pressure is greater at depth. Buoyancy equals the weight of displaced fluid.",
        "formula": "τ = μ du/dy; ν = μ/ρ; p = p₀ + ρgh; F = ρgAh̄; h_CP = h̄ + I_G sin²θ/(A h̄)",
        "symbols": "μ: Pa·s; ν: m²/s; ρ: kg/m³; h̄: centroid depth; I_G: area second moment about the centroidal axis parallel to free surface; θ: plane angle to horizontal.",
        "derivation": "Force balance on a differential static column gives dp/dz = −ρg. Integrating at constant density gives the pressure-depth law. Integrating pressure over area gives F; equating its moment to the moment of the resultant gives the center-of-pressure formula.",
        "example": {
          "problem": "A vertical rectangular gate 2 m wide extends from the water surface to 3 m depth. Find hydrostatic force and center of pressure; take ρ=1000 kg/m³ and g=9.81 m/s².",
          "steps": [
            "Area = 2×3 = 6 m² and centroid depth = 1.5 m.",
            "Force = 1000×9.81×6×1.5 = 88,290 N.",
            "I_G = 2×3³/12 = 4.5 m⁴; h_CP = 1.5 + 4.5/(6×1.5) = 2 m."
          ],
          "answer": "88.29 kN at 2 m below the surface."
        },
        "trap": "Do not use centroid depth as center-of-pressure depth. Convert gauge pressure to absolute pressure before using an equation of state.",
        "quiz": [
          {
            "question": "Oil has dynamic viscosity 0.08 Pa·s and density 800 kg/m³. What is its kinematic viscosity?",
            "correct": "0.0001 m²/s",
            "distractors": [
              "0.1 m²/s",
              "64 m²/s",
              "0.00001 m²/s"
            ],
            "reason": "ν = μ/ρ = 0.08/800 = 10⁻⁴ m²/s.",
            "difficulty": "Medium"
          },
          {
            "question": "Where is the center of pressure of a vertical rectangular plate whose upper edge is at a liquid free surface?",
            "correct": "Two-thirds of the depth below the surface",
            "distractors": [
              "At half the depth",
              "At one-third of the depth",
              "At the bottom edge"
            ],
            "reason": "The triangular pressure distribution has its centroid at two-thirds of its height.",
            "difficulty": "Easy"
          },
          {
            "question": "A fully submerged body displaces 0.2 m³ of water. What is the buoyant force at g=9.81 m/s²?",
            "correct": "1962 N",
            "distractors": [
              "196.2 N",
              "200 N",
              "9810 N"
            ],
            "reason": "Buoyancy = ρgV = 1000×9.81×0.2 N.",
            "difficulty": "Medium"
          },
          {
            "question": "For a Newtonian fluid, which relation describes shear stress?",
            "correct": "It is proportional to velocity gradient",
            "distractors": [
              "It is proportional to velocity alone",
              "It is independent of deformation rate",
              "It equals hydrostatic pressure"
            ],
            "reason": "The constitutive law is τ = μ du/dy.",
            "difficulty": "Easy"
          },
          {
            "question": "A pressure gauge reads −20 kPa while atmosphere is 100 kPa. What is absolute pressure?",
            "correct": "80 kPa",
            "distractors": [
              "120 kPa",
              "−20 kPa",
              "20 kPa"
            ],
            "reason": "Absolute pressure equals atmospheric plus gauge pressure: 100−20 = 80 kPa.",
            "difficulty": "Medium"
          }
        ],
        "terms": [
          [
            "Dynamic viscosity",
            "Coefficient relating shear stress to velocity gradient"
          ],
          [
            "Center of pressure",
            "Point of action of resultant hydrostatic force"
          ],
          [
            "Buoyancy",
            "Upward force equal to displaced-fluid weight"
          ],
          [
            "Gauge pressure",
            "Pressure relative to the local atmosphere"
          ]
        ]
      },
      {
        "title": "Continuity, Bernoulli and energy accounting",
        "theory": "Continuity expresses mass conservation. In steady one-dimensional flow, mass flow is density times area times mean velocity. For an incompressible fluid, area and velocity are inversely related. Bernoulli relates pressure, kinetic and elevation energy along a streamline when flow is steady, incompressible and inviscid and no shaft work or heat transfer changes mechanical energy. A practical energy equation adds pump head, turbine extraction and irreversible head loss. Static pressure can rise through a diffuser while total mechanical head falls because of loss. A stagnation point converts local kinetic energy to pressure under ideal deceleration.",
        "formula": "ṁ = ρAV; p/(ρg) + αV²/(2g) + z + h_p = p₂/(ρg) + α₂V₂²/(2g) + z₂ + h_t + h_L",
        "symbols": "ṁ: mass flow kg/s; V: area mean velocity; α: kinetic-energy correction factor; h_p: added pump head; h_t: extracted turbine head; h_L: loss in metres.",
        "derivation": "Integrating continuity over a steady control volume gives equal inlet and outlet mass rates. Integrating the inviscid momentum equation along a streamline gives Bernoulli; the control-volume first law introduces shaft-work and loss terms. In the displayed equation the unnumbered p,V,z refer to station 1.",
        "example": {
          "problem": "Water flows horizontally from a 0.10 m² section at 2 m/s into a 0.05 m² section. Inlet gauge pressure is 100 kPa, and head loss is 0.5 m. Find outlet pressure with α=1.",
          "steps": [
            "Continuity gives Q=0.10×2=0.20 m³/s and V₂=0.20/0.05=4 m/s.",
            "The pressure drop is ρ(V₂²−V₁²)/2 + ρgh_L.",
            "Drop = 1000(16−4)/2 + 1000×9.81×0.5 = 10,905 Pa."
          ],
          "answer": "Outlet gauge pressure is 89.095 kPa."
        },
        "trap": "Bernoulli cannot silently discard losses or pumps. Use mean-velocity correction factors when a nonuniform profile matters.",
        "quiz": [
          {
            "question": "An incompressible steady stream moves through a pipe whose diameter halves. What happens to mean velocity?",
            "correct": "It becomes four times as large",
            "distractors": [
              "It doubles",
              "It halves",
              "It remains unchanged"
            ],
            "reason": "Area varies with diameter squared, so continuity requires a fourfold velocity.",
            "difficulty": "Easy"
          },
          {
            "question": "Which pressure is measured by an ideal Pitot opening facing a low-speed stream?",
            "correct": "Stagnation pressure",
            "distractors": [
              "Static pressure only",
              "Vapour pressure",
              "Gauge pressure only"
            ],
            "reason": "The flow decelerates to rest at the opening, converting dynamic to static pressure.",
            "difficulty": "Medium"
          },
          {
            "question": "At 10 m/s, what is the ideal dynamic pressure of air with density 1.2 kg/m³?",
            "correct": "60 Pa",
            "distractors": [
              "6 Pa",
              "120 Pa",
              "600 Pa"
            ],
            "reason": "Dynamic pressure = ρV²/2 = 1.2×100/2.",
            "difficulty": "Medium"
          },
          {
            "question": "A pump adds 15 m of head and a pipe loses 4 m. With equal inlet/outlet velocity and elevation, what pressure-head increase remains?",
            "correct": "11 m",
            "distractors": [
              "19 m",
              "4 m",
              "15 m"
            ],
            "reason": "Energy accounting gives Δ(p/ρg)=15−4 = 11 m.",
            "difficulty": "Medium"
          },
          {
            "question": "Can Bernoulli be applied between arbitrary points on different streamlines in a rotational inviscid flow?",
            "correct": "Not generally; the streamline constant can differ",
            "distractors": [
              "Always, without restriction",
              "Only if the flow is viscous",
              "Only if velocity is zero"
            ],
            "reason": "For steady inviscid rotational flow Bernoulli holds along each streamline; an irrotational region has one shared constant.",
            "difficulty": "Hard"
          }
        ],
        "terms": [
          [
            "Continuity",
            "Conservation of mass"
          ],
          [
            "Stagnation pressure",
            "Pressure after ideal deceleration to rest"
          ],
          [
            "Head loss",
            "Irrecoverable decrease of mechanical energy per unit weight"
          ],
          [
            "Pump head",
            "Mechanical energy added per unit fluid weight"
          ]
        ]
      },
      {
        "title": "Linear momentum, jets and control volumes",
        "theory": "The momentum equation relates resultant external force on a control volume to momentum storage and net momentum flux. For steady flow with uniform port velocities, use signed vector sums of mass flow times velocity. Pressure forces act inward on the control surface and must be included alongside wall reactions and weight. Gauge pressure is convenient when atmospheric pressure acts on the rest of the boundary. The force exerted by the fluid on a bend or vane is opposite to the wall force on the fluid. For moving vanes, distinguish absolute velocity, relative velocity and blade velocity; the relative inlet speed determines intercepted mass flow.",
        "formula": "ΣF = d/dt ∫CV ρV dV + Σout ṁV − Σin ṁV; F_jet = ṁ(V_in − V_out)",
        "symbols": "V: velocity vector in inertial coordinates; ṁ: kg/s. The second formula is force of fluid on a stationary device when pressure/weight contributions are absent.",
        "derivation": "Apply Newton’s second law to the material inside a control volume and use the transport theorem to replace material acceleration by storage and flux. For a free jet striking a normal plate, its normal outlet component is zero, so plate force is ρAV².",
        "example": {
          "problem": "A 20 mm diameter water jet at 15 m/s strikes a fixed normal plate and spreads sideways. Find normal force, neglecting pressure and gravity effects.",
          "steps": [
            "Area = π(0.020)²/4 = 0.00031416 m².",
            "Mass flow = 1000×0.00031416×15 = 4.7124 kg/s.",
            "Normal outlet velocity is zero, so force on plate = 4.7124×15 = 70.686 N."
          ],
          "answer": "70.7 N in the incoming-jet direction."
        },
        "trap": "The reaction on the fluid is opposite to force on the support. A 180° velocity reversal changes momentum by twice the incoming component, not zero.",
        "quiz": [
          {
            "question": "A 2 kg/s jet turns from +10 m/s to −10 m/s. What force does it exert on a stationary vane in the original flow direction?",
            "correct": "40 N",
            "distractors": [
              "0 N",
              "20 N",
              "−40 N"
            ],
            "reason": "Force on vane = ṁ(Vin−Vout)=2[10−(−10)]=40 N.",
            "difficulty": "Medium"
          },
          {
            "question": "For a fixed normal plate and fixed jet area, doubling jet velocity changes jet force by what factor?",
            "correct": "Four",
            "distractors": [
              "Two",
              "One-half",
              "Eight"
            ],
            "reason": "Mass flow doubles and momentum change per unit mass doubles, giving V² scaling.",
            "difficulty": "Medium"
          },
          {
            "question": "Why must pressure forces be included when finding a pipe-bend reaction?",
            "correct": "They are external forces on the chosen fluid control volume",
            "distractors": [
              "They are always zero in pipes",
              "They replace momentum flux",
              "They act only in liquids"
            ],
            "reason": "Pressure tractions act on inlet and outlet faces and affect the required wall reaction.",
            "difficulty": "Easy"
          },
          {
            "question": "A free jet at atmospheric pressure strikes a plate. What gauge pressure force is applied at the free-jet inlet section?",
            "correct": "Zero",
            "distractors": [
              "Atmospheric pressure times area",
              "Vapour pressure times area",
              "Dynamic pressure times area"
            ],
            "reason": "Atmospheric contributions cancel when the whole boundary uses gauge pressure.",
            "difficulty": "Medium"
          },
          {
            "question": "A plate moves in the jet direction at u. For jet speed V and area A, what normal force is exerted on that plate?",
            "correct": "ρA(V−u)²",
            "distractors": [
              "ρAV²",
              "ρA(V+u)²",
              "ρAu²"
            ],
            "reason": "The intercepted flow is ρA(V−u); its normal velocity changes by V−u in the plate frame.",
            "difficulty": "Hard"
          }
        ],
        "terms": [
          [
            "Momentum flux",
            "Rate of momentum carried through a surface"
          ],
          [
            "Control volume",
            "Selected region used for conservation balances"
          ],
          [
            "Relative velocity",
            "Fluid velocity measured with respect to a moving blade"
          ],
          [
            "Reaction",
            "Force equal and opposite to the force on the fluid"
          ]
        ]
      },
      {
        "title": "Laminar pipe flow, losses and pipe networks",
        "theory": "Reynolds number compares inertia to viscous forces. Fully developed laminar flow in a circular pipe has a parabolic velocity profile with centerline velocity twice the mean. Darcy friction factor is 64/Re for this flow; its value is four times the Fanning factor. Turbulent friction depends on Reynolds number and relative roughness. Darcy–Weisbach expresses head loss using mean velocity. Minor losses are K times velocity head, with the reference velocity specified. Pipes in series carry the same discharge, whereas parallel branches have equal head drop between common junctions. Entrance and development effects may invalidate a fully developed formula in short tubes.",
        "formula": "Re = ρVD/μ; Δp = 32μLV/D²; h_f = f_D(L/D)V²/(2g); f_D = 64/Re for fully developed laminar flow",
        "symbols": "D: pipe internal diameter; L: length; f_D: Darcy friction factor; K: minor-loss coefficient.",
        "derivation": "Balancing pressure force and wall shear on a cylinder gives τ(r)=−r(dp/dx)/2. Combining Newtonian shear with no slip gives u(r)=Δp(R²−r²)/(4μL). Area integration yields mean velocity ΔpD²/(32μL).",
        "example": {
          "problem": "An oil with μ=0.1 Pa·s and density 900 kg/m³ flows at mean speed 0.5 m/s through a 20 mm pipe of length 4 m. Find pressure drop.",
          "steps": [
            "Re = 900×0.5×0.02/0.1 = 90, so laminar flow is consistent.",
            "Use Δp = 32μLV/D².",
            "Δp = 32×0.1×4×0.5/0.020² = 16,000 Pa."
          ],
          "answer": "16 kPa; entrance losses are neglected."
        },
        "trap": "Do not substitute a Fanning factor into Darcy–Weisbach without converting it. For a fixed laminar pressure drop, discharge scales as D⁴.",
        "quiz": [
          {
            "question": "In fully developed circular-pipe laminar flow, what is centerline velocity divided by mean velocity?",
            "correct": "2",
            "distractors": [
              "1",
              "1.5",
              "4"
            ],
            "reason": "Area averaging a parabolic profile gives mean velocity equal to half its centerline value.",
            "difficulty": "Easy"
          },
          {
            "question": "At Re=800 in a circular pipe, what is Darcy friction factor?",
            "correct": "0.08",
            "distractors": [
              "0.02",
              "0.8",
              "0.008"
            ],
            "reason": "f_D=64/800=0.08.",
            "difficulty": "Medium"
          },
          {
            "question": "For the same laminar pressure drop, viscosity and length, doubling circular-pipe diameter changes discharge by what factor?",
            "correct": "16",
            "distractors": [
              "2",
              "4",
              "8"
            ],
            "reason": "Hagen–Poiseuille discharge is proportional to D⁴.",
            "difficulty": "Medium"
          },
          {
            "question": "What quantity is equal in parallel pipe branches connected to the same two nodes?",
            "correct": "Total head loss between those nodes",
            "distractors": [
              "Discharge in every branch",
              "Velocity in every branch",
              "Diameter"
            ],
            "reason": "Each path has the same endpoint head difference, although its flow can differ.",
            "difficulty": "Medium"
          },
          {
            "question": "A pipe has V=2 m/s and a valve loss coefficient K=3. What is valve head loss at g=10 m/s²?",
            "correct": "0.6 m",
            "distractors": [
              "6 m",
              "0.3 m",
              "1.2 m"
            ],
            "reason": "h_L=KV²/(2g)=3×4/20=0.6 m.",
            "difficulty": "Medium"
          }
        ],
        "terms": [
          [
            "Darcy factor",
            "Friction coefficient used in Darcy–Weisbach"
          ],
          [
            "Fully developed flow",
            "Velocity-profile shape no longer changes downstream"
          ],
          [
            "Relative roughness",
            "Roughness height divided by pipe diameter"
          ],
          [
            "Parallel network",
            "Branches with common inlet and outlet hydraulic nodes"
          ]
        ]
      },
      {
        "title": "Boundary layers, drag and dimensional similarity",
        "theory": "The no-slip condition produces a thin viscous boundary layer when a fluid moves over a surface. Velocity rises from wall speed to the outer-flow speed across this layer. Laminar and turbulent layers have different shear and mixing; an adverse pressure gradient can slow near-wall fluid until separation occurs. Drag has skin-friction and pressure contributions. Dimensional analysis groups variables into independent nondimensional parameters. Geometrically similar incompressible viscous flows use Reynolds similarity; free-surface flows often require Froude similarity. A model cannot generally match every dimensionless group with the same fluid, so state which physical effect dominates.",
        "formula": "C_D = F_D/(½ρU²A_ref); Re = ρUL/μ; Fr = U/√(gL); δ_laminar ≈ 5x/√Re_x",
        "symbols": "A_ref: declared reference area; U: free-stream speed; L: characteristic length; δ: approximate 99% boundary-layer thickness for a zero-pressure-gradient laminar flat plate.",
        "derivation": "Normalizing inertia ρU²/L against viscous stress scale μU/L² produces Re. Normalizing inertia against gravitational force density ρg produces Fr². The laminar boundary-layer scale follows δ² ~ νx/U; the coefficient 5 comes from the flat-plate similarity solution.",
        "example": {
          "problem": "A 1:25 ship model is tested under Froude similarity. If full-scale speed is 10 m/s, find model speed and model/full-scale time ratio.",
          "steps": [
            "Geometric scale λ = Lm/Lp = 1/25.",
            "Equal Froude numbers require Um/Up=√λ=1/5, so Um=2 m/s.",
            "Time scales as L/U, giving tm/tp=λ/√λ=√λ=1/5."
          ],
          "answer": "2 m/s; time ratio 1:5."
        },
        "trap": "Always declare reference area for a drag coefficient. Equal Froude number does not automatically mean equal Reynolds number.",
        "quiz": [
          {
            "question": "Which pressure-gradient condition promotes boundary-layer separation?",
            "correct": "Pressure increasing downstream",
            "distractors": [
              "Pressure decreasing downstream",
              "Constant external pressure alone",
              "Zero viscosity"
            ],
            "reason": "An adverse gradient decelerates the low-momentum near-wall fluid.",
            "difficulty": "Easy"
          },
          {
            "question": "For a 1:16 free-surface model under Froude similarity, what is model/prototype speed ratio?",
            "correct": "1:4",
            "distractors": [
              "1:16",
              "1:256",
              "4:1"
            ],
            "reason": "Equal Fr requires speed ratio equal to square root of length ratio.",
            "difficulty": "Medium"
          },
          {
            "question": "A body has CD=0.5, area 2 m², ρ=1 kg/m³ and U=10 m/s. What is drag?",
            "correct": "50 N",
            "distractors": [
              "5 N",
              "100 N",
              "200 N"
            ],
            "reason": "F=CD×½ρU²A = 0.5×0.5×1×100×2.",
            "difficulty": "Medium"
          },
          {
            "question": "With the same fluid, matching Reynolds number in a half-scale model requires which speed?",
            "correct": "Twice prototype speed",
            "distractors": [
              "Half prototype speed",
              "Equal prototype speed",
              "Four times prototype speed"
            ],
            "reason": "Re∝UL; halving L requires doubling U.",
            "difficulty": "Medium"
          },
          {
            "question": "For a laminar zero-pressure-gradient flat plate, how does local boundary-layer thickness scale with distance x?",
            "correct": "Approximately √x",
            "distractors": [
              "Approximately x²",
              "Independent of x",
              "Approximately 1/x"
            ],
            "reason": "δ≈5√(νx/U), as long as the laminar assumptions hold.",
            "difficulty": "Medium"
          }
        ],
        "terms": [
          [
            "Boundary layer",
            "Near-wall region with strong velocity gradients"
          ],
          [
            "Separation",
            "Detachment associated with reversed near-wall flow"
          ],
          [
            "Reynolds similarity",
            "Matching inertia-to-viscosity ratio"
          ],
          [
            "Froude similarity",
            "Matching inertia-to-gravity ratio"
          ]
        ]
      },
      {
        "title": "Compressible flow and isentropic nozzles",
        "theory": "Compressibility becomes important when density changes significantly; Mach number compares local speed to acoustic speed. For a perfect gas, sound speed depends on temperature and heat-capacity ratio. In adiabatic reversible flow, stagnation temperature and stagnation pressure are constant. A converging nozzle accelerates a subsonic stream; a diverging portion accelerates a supersonic stream. A throat reaches Mach one when the back pressure is sufficiently low. Below the critical pressure ratio, mass flow through a fixed converging throat is choked at fixed upstream stagnation conditions. Shocks are irreversible, increase entropy and reduce stagnation pressure even though stagnation temperature stays constant in an adiabatic no-work shock.",
        "formula": "a = √(γRT); M=V/a; T₀/T=1+(γ−1)M²/2; p₀/p=(T₀/T)^[γ/(γ−1)]; p*/p₀=(2/(γ+1))^[γ/(γ−1)]",
        "symbols": "a: sound speed m/s; T: static K; subscript 0: stagnation state; *: sonic throat; R: J/(kg·K).",
        "derivation": "Steady adiabatic energy conservation gives cpT+V²/2=cpT₀. Substitute V²=M²γRT and cp=γR/(γ−1). The pressure relation follows from p/ρ^γ=constant and the ideal-gas law.",
        "example": {
          "problem": "Air with γ=1.4 has stagnation temperature 360 K. At a nozzle station Mach number is 1. Find static temperature and critical static/stagnation pressure ratio.",
          "steps": [
            "T₀/T = 1 + 0.4/2 = 1.2.",
            "T = 360/1.2 = 300 K.",
            "p*/p₀ = (2/2.4)^(1.4/0.4) = (5/6)^3.5 ≈ 0.5283."
          ],
          "answer": "300 K and p*/p₀≈0.528."
        },
        "trap": "Isentropic pressure relations do not cross a shock. Use absolute temperatures and pressures.",
        "quiz": [
          {
            "question": "What is Mach number?",
            "correct": "Local velocity divided by local sound speed",
            "distractors": [
              "Sound speed divided by velocity",
              "Density divided by pressure",
              "Velocity divided by gravity"
            ],
            "reason": "M=V/a at the same local state.",
            "difficulty": "Easy"
          },
          {
            "question": "Which passage accelerates a subsonic stream under ideal quasi-one-dimensional conditions?",
            "correct": "A converging passage",
            "distractors": [
              "A diverging passage",
              "Only a constant-area passage",
              "Any passage independent of area"
            ],
            "reason": "The area-velocity relation is dA/A=(M²−1)dV/V.",
            "difficulty": "Medium"
          },
          {
            "question": "Air has T₀=600 K and M=2 with γ=1.4. What is static temperature?",
            "correct": "333.3 K",
            "distractors": [
              "500 K",
              "1080 K",
              "150 K"
            ],
            "reason": "T=T₀/[1+0.2M²]=600/1.8.",
            "difficulty": "Medium"
          },
          {
            "question": "In a fixed converging nozzle at fixed inlet stagnation conditions, what happens to mass flow after choking as back pressure is reduced further?",
            "correct": "It remains at its maximum value",
            "distractors": [
              "It rises without limit",
              "It becomes zero",
              "It halves each time pressure halves"
            ],
            "reason": "The sonic throat limits information propagation and maximum mass flux.",
            "difficulty": "Medium"
          },
          {
            "question": "Across an adiabatic normal shock with no shaft work, which is true?",
            "correct": "Stagnation temperature is unchanged and stagnation pressure falls",
            "distractors": [
              "Both stagnation quantities rise",
              "Entropy falls",
              "Stagnation pressure is unchanged"
            ],
            "reason": "Total enthalpy is conserved while irreversibility increases entropy.",
            "difficulty": "Hard"
          }
        ],
        "terms": [
          [
            "Mach number",
            "Ratio of speed to local acoustic speed"
          ],
          [
            "Choking",
            "Sonic restriction limiting mass flux"
          ],
          [
            "Stagnation state",
            "State obtained by ideally bringing flow to rest"
          ],
          [
            "Normal shock",
            "Thin compressive discontinuity normal to the flow"
          ]
        ]
      }
    ],
    "interview": [
      {
        "prompt": "Why can a diffuser have pressure recovery and still incur a loss?",
        "answer": "Slowing the stream transfers kinetic energy to static pressure, but viscous dissipation reduces total mechanical energy. Compare stagnation pressures, not static pressures alone, to quantify the loss.",
        "follow": "What changes if the diffuser separates?"
      },
      {
        "prompt": "How would you choose a model-similarity criterion?",
        "answer": "Identify dominant competing effects. Match Reynolds number for viscous-inertial pipe or external flow, Froude number for gravity-driven free surfaces, and Mach number for compressible flow. State geometric similarity and the limitations of unmatched groups.",
        "follow": "Can one water model match Re and Fr simultaneously at every scale?"
      }
    ]
  },
  {
    "id": "me-hydraulic",
    "name": "Hydraulic Machines",
    "scope": "Velocity triangles, turbines, centrifugal and reciprocating pumps, similarity and cavitation",
    "sources": [
      "https://gate2026.iitg.ac.in/doc/GATE2026_Syllabus/ME_2026_Syllabus.pdf",
      "https://rac.gov.in/download/syllabus-drdo-mech.pdf",
      "https://www.isro.gov.in/ICRB_Recruitment13.html"
    ],
    "topics": [
      {
        "title": "Euler equation and velocity triangles",
        "theory": "A rotor transfers angular momentum between a fluid and shaft. Absolute velocity is the vector sum of blade velocity and relative velocity. Its tangential component is called whirl velocity and governs torque; the meridional component governs throughflow. The Euler equation supplies ideal specific work even when inlet and outlet radii differ. For a turbine use fluid-to-rotor work as positive; a pump uses the reverse sign. Draw both velocity triangles before assigning signs, and distinguish blade angle from the absolute flow angle. Hydraulic and mechanical losses reduce useful output from the ideal transfer.",
        "formula": "w_t=u₁Vw₁−u₂Vw₂; T=ṁ(r₁Vw₁−r₂Vw₂); u=ωr",
        "symbols": "w_t: turbine work J/kg; Vw: absolute tangential velocity; u: blade speed.",
        "derivation": "Moment of momentum gives torque equal to mass flow times change in rVw. Multiplication by angular speed converts torque to power, yielding the work equation.",
        "example": {
          "problem": "A turbine admits 10 kg/s with u₁=20 m/s and Vw₁=30 m/s. Outlet u₂=10 m/s and Vw₂=5 m/s. Find ideal power.",
          "steps": [
            "Specific work=20×30−10×5=550 J/kg.",
            "Power=ṁw=10×550=5500 W.",
            "Positive sign denotes work delivered to the rotor."
          ],
          "answer": "5.5 kW."
        },
        "trap": "Relative tangential velocity is not the whirl component in Euler’s equation.",
        "quiz": [
          {
            "question": "Which velocity component directly controls rotor torque?",
            "correct": "Absolute tangential velocity",
            "distractors": [
              "Relative speed alone",
              "Axial speed alone",
              "Radial speed alone"
            ],
            "reason": "Angular momentum per unit mass is rVw.",
            "difficulty": "Easy"
          },
          {
            "question": "If both inlet and outlet absolute whirl are zero, what ideal rotor torque follows?",
            "correct": "Zero",
            "distractors": [
              "Maximum positive",
              "Maximum negative",
              "Infinite"
            ],
            "reason": "No angular-momentum change means zero torque.",
            "difficulty": "Medium"
          },
          {
            "question": "A pump has u₂=25 m/s and Vw₂=12 m/s, with zero inlet whirl. What is ideal specific work input?",
            "correct": "300 J/kg",
            "distractors": [
              "37 J/kg",
              "2.08 J/kg",
              "600 J/kg"
            ],
            "reason": "Pump input is u₂Vw₂−u₁Vw₁=300 J/kg.",
            "difficulty": "Medium"
          },
          {
            "question": "Which vector relation defines relative fluid velocity W?",
            "correct": "V=u+W",
            "distractors": [
              "W=u+V",
              "u=V+W",
              "V=u−W always"
            ],
            "reason": "Absolute velocity equals moving-blade velocity plus velocity relative to the blade.",
            "difficulty": "Medium"
          },
          {
            "question": "A rotor delivers 4 kW at 200 rad/s. What is torque?",
            "correct": "20 N·m",
            "distractors": [
              "800 kN·m",
              "50 N·m",
              "0.05 N·m"
            ],
            "reason": "P=Tω, so T=4000/200=20 N·m.",
            "difficulty": "Medium"
          }
        ],
        "terms": [
          [
            "Whirl velocity",
            "Tangential component of absolute velocity"
          ],
          [
            "Blade velocity",
            "Local circumferential rotor speed"
          ],
          [
            "Euler work",
            "Ideal work from change in angular momentum"
          ],
          [
            "Velocity triangle",
            "Vector construction linking absolute, relative and blade velocities"
          ]
        ]
      },
      {
        "title": "Pelton wheel and impulse turbines",
        "theory": "An impulse turbine converts available head to a high-speed jet before it reaches the runner. In a Pelton wheel the jet strikes a splitter and reverses direction around double-cup buckets. Pressure remains approximately atmospheric through the runner. The useful tangential force follows the change of absolute whirl, while bucket friction lowers relative outlet speed. An ideal stationary jet has speed √(2gH); nozzle efficiency introduces a velocity coefficient. Maximum ideal runner power occurs at bucket speed half the jet speed for a frictionless 180-degree deflection. Actual optimum speed is smaller and depends on losses and outlet angle.",
        "formula": "V=Cv√(2gH); P=ρQ(V−u)(1+k cosβ)u",
        "symbols": "β: relative outlet departure angle from the negative tangent; k: ratio of outlet/inlet relative speeds.",
        "derivation": "Relative inlet speed is V−u. Relative outlet tangential component is −k(V−u)cosβ. Add u to obtain absolute outlet whirl and substitute momentum force times blade speed.",
        "example": {
          "problem": "For an ideal Pelton runner with V=40 m/s, Q=0.1 m³/s, u=20 m/s and full 180° reversal, find power.",
          "steps": [
            "k=1 and β=0, so tangential force=1000×0.1×(40−20)×2=4000 N.",
            "Power=Fu=4000×20=80,000 W.",
            "Jet kinetic power=½ρQV²=80,000 W, matching ideal transfer."
          ],
          "answer": "80 kW under ideal assumptions."
        },
        "trap": "The whole jet flow ρQ feeds a continuous runner; do not use a single moving-plate intercepted-flow formula for the entire wheel.",
        "quiz": [
          {
            "question": "A Pelton runner is principally which type?",
            "correct": "Impulse turbine",
            "distractors": [
              "Reaction turbine",
              "Centrifugal pump",
              "Positive-displacement pump"
            ],
            "reason": "Its pressure head is converted in a nozzle before runner interaction.",
            "difficulty": "Easy"
          },
          {
            "question": "For an ideal jet at 30 m/s and frictionless 180° turning, what runner speed maximizes power?",
            "correct": "15 m/s",
            "distractors": [
              "30 m/s",
              "7.5 m/s",
              "60 m/s"
            ],
            "reason": "P∝u(V−u), whose maximum is at u=V/2.",
            "difficulty": "Medium"
          },
          {
            "question": "What happens to runner power as bucket speed approaches jet speed?",
            "correct": "It approaches zero",
            "distractors": [
              "It becomes maximum",
              "It becomes infinite",
              "It is unchanged"
            ],
            "reason": "Relative inlet speed and momentum change approach zero.",
            "difficulty": "Medium"
          },
          {
            "question": "At H=80 m and g=10 m/s² with Cv=1, what is ideal jet speed?",
            "correct": "40 m/s",
            "distractors": [
              "20 m/s",
              "80 m/s",
              "160 m/s"
            ],
            "reason": "√(2gH)=√1600=40 m/s.",
            "difficulty": "Medium"
          },
          {
            "question": "Why is a casing used around a Pelton runner?",
            "correct": "To collect splash and discharge safely rather than sustain runner pressure",
            "distractors": [
              "To convert it into a reaction turbine",
              "To maintain vacuum around all buckets",
              "To increase water density"
            ],
            "reason": "Runner pressure remains near atmospheric; the casing contains and guides discharge.",
            "difficulty": "Medium"
          }
        ],
        "terms": [
          [
            "Impulse turbine",
            "Runner driven by a preformed high-speed jet"
          ],
          [
            "Splitter",
            "Bucket ridge dividing the incoming Pelton jet"
          ],
          [
            "Speed ratio",
            "Runner peripheral speed relative to ideal jet speed"
          ],
          [
            "Nozzle coefficient",
            "Actual jet speed divided by ideal jet speed"
          ]
        ]
      },
      {
        "title": "Francis, Kaplan and draft tubes",
        "theory": "Reaction turbines have a pressure change through the runner and operate fully filled. Francis turbines use mixed flow and suit intermediate head and specific speed. Kaplan turbines are axial-flow machines with adjustable runner blades, suited to high discharge and low head. Guide vanes set inlet whirl and regulate flow. The draft tube is a diffuser connecting the runner outlet to the tailrace: it recovers part of exit kinetic head and permits the runner to stand above tailwater. Low pressure near the runner outlet can cause cavitation, limiting installation elevation. Draft-tube efficiency measures recovered pressure head against inlet kinetic head, not total turbine efficiency.",
        "formula": "P_out=η_oρgQH; η_d=[(V_in²−V_out²)/(2g)−h_loss]/[V_in²/(2g)]",
        "symbols": "η_o: overall efficiency; η_d: draft-tube recovery efficiency for equal reference terms.",
        "derivation": "The steady energy balance through a diffuser converts decreasing velocity head to pressure/elevation head minus irreversible losses. Overall turbine output is the hydraulic power multiplied by overall efficiency.",
        "example": {
          "problem": "A reaction turbine receives 5 m³/s at net head 30 m and overall efficiency 0.9. Find shaft power at g=9.81.",
          "steps": [
            "Hydraulic input=1000×9.81×5×30=1,471,500 W.",
            "Shaft output=0.9×1,471,500=1,324,350 W.",
            "Net head already excludes upstream conduit loss; do not subtract it twice."
          ],
          "answer": "1.324 MW."
        },
        "trap": "A draft tube recovers part of existing kinetic energy; it creates no energy.",
        "quiz": [
          {
            "question": "Which turbine is generally suited to low head and large discharge?",
            "correct": "Kaplan",
            "distractors": [
              "Pelton",
              "Single-jet impulse wheel",
              "De Laval steam turbine"
            ],
            "reason": "Kaplan is an axial reaction turbine with high specific speed.",
            "difficulty": "Easy"
          },
          {
            "question": "What is the main energy function of a draft tube?",
            "correct": "Recover runner-exit kinetic head",
            "distractors": [
              "Add shaft energy",
              "Increase exit velocity intentionally",
              "Maintain atmospheric pressure everywhere"
            ],
            "reason": "A diffuser decelerates flow and recovers pressure head.",
            "difficulty": "Medium"
          },
          {
            "question": "A turbine hydraulic input is 500 kW and shaft output is 425 kW. What is overall efficiency?",
            "correct": "85%",
            "distractors": [
              "75%",
              "117.6%",
              "15%"
            ],
            "reason": "η=425/500=0.85.",
            "difficulty": "Medium"
          },
          {
            "question": "Why can excessive runner elevation above tailwater be harmful?",
            "correct": "Runner-outlet absolute pressure can approach vapour pressure",
            "distractors": [
              "It makes gravity zero",
              "It prevents all pressure recovery",
              "It makes discharge independent of head"
            ],
            "reason": "Low suction pressure promotes cavitation.",
            "difficulty": "Medium"
          },
          {
            "question": "How does a reaction runner differ from an impulse runner?",
            "correct": "Pressure changes within its passages",
            "distractors": [
              "It has no momentum change",
              "It cannot turn a shaft",
              "All its pressure head is removed before entry"
            ],
            "reason": "Reaction runners exchange both pressure and kinetic energy.",
            "difficulty": "Medium"
          }
        ],
        "terms": [
          [
            "Francis turbine",
            "Mixed-flow reaction turbine"
          ],
          [
            "Kaplan turbine",
            "Axial reaction turbine with adjustable blades"
          ],
          [
            "Draft tube",
            "Diffuser between runner exit and tailrace"
          ],
          [
            "Guide vanes",
            "Adjustable passages controlling runner inlet flow"
          ]
        ]
      },
      {
        "title": "Centrifugal pumps and operating point",
        "theory": "A centrifugal pump impeller imparts angular momentum to liquid; its diffuser or volute converts velocity to static pressure. Backward-curved blades usually give a falling theoretical head-discharge curve and stable operation. Real head is reduced by slip, leakage and hydraulic loss. The operating point is the intersection of the pump characteristic and system head curve. Series pumps add heads at equal flow; parallel pumps add flows at equal head, with interaction through the system curve. A pump must be primed if it cannot evacuate air sufficiently to establish liquid flow. Throttling changes the system curve; changing speed shifts the pump curve.",
        "formula": "H_E=(u₂Vw₂−u₁Vw₁)/g; P_shaft=ρgQH/η_o; H_system=H_static+KQ²",
        "symbols": "H_E: Euler head; η_o: overall pump efficiency; K: system resistance coefficient.",
        "derivation": "Euler work divided by g gives ideal head. Conservation of power gives shaft input from delivered hydraulic power. Pipe losses at roughly constant friction factor scale with V² and hence Q².",
        "example": {
          "problem": "A pump delivers Q=0.04 m³/s at 25 m head with 80% overall efficiency. Find shaft input at g=9.81.",
          "steps": [
            "Hydraulic output=1000×9.81×0.04×25=9810 W.",
            "Shaft input=9810/0.8=12,262.5 W.",
            "Losses account for the difference between shaft input and liquid output."
          ],
          "answer": "12.26 kW."
        },
        "trap": "Do not multiply hydraulic output by efficiency when asked for pump input; divide it.",
        "quiz": [
          {
            "question": "Where is the steady operating point of a pump-system combination?",
            "correct": "Intersection of pump and system curves",
            "distractors": [
              "At the pump shutoff head always",
              "At zero static head always",
              "At maximum pump flow regardless of pipes"
            ],
            "reason": "Both pump head and required system head must agree at the same flow.",
            "difficulty": "Medium"
          },
          {
            "question": "Two identical pumps in series approximately add which quantity at the same flow?",
            "correct": "Head",
            "distractors": [
              "Density",
              "Efficiency",
              "Pipe diameter"
            ],
            "reason": "The same flow passes through each pump and receives both head rises.",
            "difficulty": "Easy"
          },
          {
            "question": "A pump delivers 10 kW hydraulic power at η=0.5. What shaft input is required?",
            "correct": "20 kW",
            "distractors": [
              "5 kW",
              "10 kW",
              "15 kW"
            ],
            "reason": "Input=output/η=10/0.5.",
            "difficulty": "Medium"
          },
          {
            "question": "What is priming?",
            "correct": "Filling the pump and suction path with liquid before starting",
            "distractors": [
              "Heating the impeller",
              "Closing every valve permanently",
              "Removing liquid from casing"
            ],
            "reason": "A standard liquid centrifugal pump cannot generate its designed pressure rise while filled mainly with air.",
            "difficulty": "Easy"
          },
          {
            "question": "Why does throttling a discharge valve usually reduce pump flow?",
            "correct": "It raises system resistance and moves the intersection",
            "distractors": [
              "It lowers the static liquid density",
              "It increases impeller diameter",
              "It eliminates friction"
            ],
            "reason": "The system-head curve becomes steeper; its new intersection is at lower discharge.",
            "difficulty": "Medium"
          }
        ],
        "terms": [
          [
            "Volute",
            "Expanding collector around a pump impeller"
          ],
          [
            "Slip",
            "Finite-blade reduction of exit whirl from ideal guidance"
          ],
          [
            "Operating point",
            "Common head-flow condition of pump and system"
          ],
          [
            "Priming",
            "Filling the liquid circuit needed to establish pumping"
          ]
        ]
      },
      {
        "title": "Similarity, affinity laws and specific speed",
        "theory": "Geometrically similar turbomachines at corresponding operating points share dimensionless flow and head coefficients. At fixed diameter, discharge varies with rotational speed, head with speed squared and power with speed cubed if efficiency is unchanged. Diameter changes give additional powers, but trimming an impeller is not exact geometric scaling of an entire machine. Specific speed combines speed, flow or power and head to identify families of machine shapes. Its numerical value depends on the stated unit convention. Use dimensionless specific speed for cross-system comparisons. Similarity laws assume comparable Reynolds effects, roughness, cavitation state and efficiency.",
        "formula": "Q∝ND³; H∝N²D²; P∝ρN³D⁵; N_s,pump=N√Q/H^(3/4)",
        "symbols": "N: speed in a consistent convention; D: characteristic diameter; pump N_s uses specified dimensional units.",
        "derivation": "Equal flow coefficient Q/(ND³) and head coefficient gH/(N²D²) follow from nondimensional governing equations. Multiplying ρgQH yields the power scaling.",
        "example": {
          "problem": "A fixed-diameter pump runs at 1000 rpm delivering 0.05 m³/s, 20 m head and consuming 15 kW. Estimate values at 1200 rpm.",
          "steps": [
            "Speed ratio=1.2.",
            "Q₂=0.05×1.2=0.06 m³/s; H₂=20×1.2²=28.8 m.",
            "P₂=15×1.2³=25.92 kW assuming unchanged efficiency."
          ],
          "answer": "0.06 m³/s, 28.8 m, 25.92 kW."
        },
        "trap": "Do not apply affinity-law estimates across a major efficiency or cavitation change without qualification.",
        "quiz": [
          {
            "question": "At fixed diameter and corresponding operation, doubling pump speed multiplies head by what factor?",
            "correct": "4",
            "distractors": [
              "2",
              "8",
              "16"
            ],
            "reason": "Head scales with N².",
            "difficulty": "Easy"
          },
          {
            "question": "Under the same assumptions, doubling speed multiplies shaft power by what factor?",
            "correct": "8",
            "distractors": [
              "2",
              "4",
              "16"
            ],
            "reason": "Power scales with N³ when efficiency is unchanged.",
            "difficulty": "Medium"
          },
          {
            "question": "For fully geometrically similar machines at equal speed, how does discharge scale with diameter?",
            "correct": "D³",
            "distractors": [
              "D",
              "D²",
              "D⁵"
            ],
            "reason": "Q/(ND³) is the dimensionless flow coefficient.",
            "difficulty": "Medium"
          },
          {
            "question": "Why must units be stated for a dimensional specific-speed value?",
            "correct": "Its numerical value changes with the unit convention",
            "distractors": [
              "Specific speed is always a pure rpm value",
              "Head is dimensionless",
              "It is independent of flow units"
            ],
            "reason": "Conventional N√Q/H^(3/4) is not dimensionless.",
            "difficulty": "Medium"
          },
          {
            "question": "A pump head is 16 m at N. What head is predicted at 0.75N with fixed diameter?",
            "correct": "9 m",
            "distractors": [
              "12 m",
              "21.33 m",
              "6.75 m"
            ],
            "reason": "H₂=16×0.75²=9 m.",
            "difficulty": "Medium"
          }
        ],
        "terms": [
          [
            "Affinity laws",
            "Corresponding-point speed and size scaling laws"
          ],
          [
            "Flow coefficient",
            "Nondimensional Q/(ND³)"
          ],
          [
            "Head coefficient",
            "Nondimensional gH/(N²D²)"
          ],
          [
            "Specific speed",
            "Index relating speed, capacity and head to machine shape"
          ]
        ]
      },
      {
        "title": "Cavitation, NPSH and reciprocating pumps",
        "theory": "Cavitation begins when local absolute pressure falls near the liquid vapour pressure, producing bubbles that can collapse in higher-pressure regions and cause noise, erosion and performance loss. Available NPSH is the inlet total absolute head above vapour-pressure head; it must exceed the manufacturer’s required value with a suitable margin. A reciprocating pump is positive displacement: a piston or plunger displaces a nearly fixed volume per cycle. Valve dynamics, leakage and acceleration affect actual delivery. Air vessels smooth discharge and reduce acceleration/friction fluctuations. A relief path is essential because a positive-displacement pump can develop excessive pressure against a closed delivery line.",
        "formula": "NPSH_A=p_s,abs/(ρg)+V_s²/(2g)−p_v/(ρg); Q_th=ALN/60 for single acting; slip=Q_th−Q_actual",
        "symbols": "A: piston area; L: stroke; N: rpm; suction quantities are taken at the specified pump datum.",
        "derivation": "Subtract the vapour pressure from inlet total absolute pressure and divide by weight density to obtain the available cavitation margin. A single-acting piston delivers one swept volume AL per revolution.",
        "example": {
          "problem": "A single-acting pump has A=0.01 m², stroke 0.2 m and speed 60 rpm. Actual flow is 0.0018 m³/s. Find theoretical flow and percentage slip.",
          "steps": [
            "Q_th=0.01×0.2×60/60=0.002 m³/s.",
            "Slip=0.002−0.0018=0.0002 m³/s.",
            "Percentage slip=100×0.0002/0.002=10%."
          ],
          "answer": "0.002 m³/s theoretical delivery; 10% slip."
        },
        "trap": "NPSH uses absolute pressure. Vapour pressure rises with temperature, reducing available margin at other conditions unchanged.",
        "quiz": [
          {
            "question": "At fixed inlet pressure, heating a liquid usually changes NPSH available how?",
            "correct": "It reduces it as vapour pressure rises",
            "distractors": [
              "It always increases it",
              "It makes vapour pressure zero",
              "It has no effect on cavitation margin"
            ],
            "reason": "NPSH subtracts vapour-pressure head.",
            "difficulty": "Medium"
          },
          {
            "question": "Which pump is positive displacement?",
            "correct": "Reciprocating piston pump",
            "distractors": [
              "Standard centrifugal pump",
              "Axial-flow propeller pump",
              "Mixed-flow impeller pump"
            ],
            "reason": "A piston displaces a definite swept volume each cycle.",
            "difficulty": "Easy"
          },
          {
            "question": "What theoretical flow results from swept volume 0.003 m³ at 100 rpm in a single-acting pump?",
            "correct": "0.005 m³/s",
            "distractors": [
              "0.3 m³/s",
              "0.00003 m³/s",
              "5 m³/s"
            ],
            "reason": "Q=0.003×100/60=0.005 m³/s.",
            "difficulty": "Medium"
          },
          {
            "question": "What is the main purpose of an air vessel on a reciprocating-pump line?",
            "correct": "Smooth pulsations and reduce fluctuating acceleration effects",
            "distractors": [
              "Increase liquid vapour pressure",
              "Eliminate all leakage",
              "Convert it into a turbine"
            ],
            "reason": "The compressible air cushion stores and releases flow.",
            "difficulty": "Medium"
          },
          {
            "question": "Why is closing the delivery valve unsafe for a running positive-displacement pump without relief?",
            "correct": "Pressure can rise until the drive or system fails",
            "distractors": [
              "The pump automatically produces zero torque",
              "All liquid instantly evaporates",
              "It becomes a safe no-load condition"
            ],
            "reason": "The pump continues attempting to displace fluid into the blocked path.",
            "difficulty": "Medium"
          }
        ],
        "terms": [
          [
            "Cavitation",
            "Vapour formation and collapse due to low local pressure"
          ],
          [
            "NPSH",
            "Inlet total absolute head above vapour-pressure head"
          ],
          [
            "Slip",
            "Difference between theoretical and actual displacement delivery"
          ],
          [
            "Air vessel",
            "Gas-cushioned chamber that smooths pulsating flow"
          ]
        ]
      }
    ],
    "interview": [
      {
        "prompt": "How would you diagnose a noisy centrifugal pump with falling flow?",
        "answer": "Check suction pressure, liquid temperature, blocked strainers, suction leaks, speed and operating point. Cavitation is possible if available NPSH is insufficient; entrained air, mechanical faults and off-design recirculation can also create noise, so compare measured conditions with the pump curve.",
        "follow": "Which corrective actions increase NPSH available?"
      },
      {
        "prompt": "Why do we not run a reciprocating pump against a closed discharge?",
        "answer": "It continues displacing a swept volume and can raise pressure to a damaging level. Provide a correctly rated relief or bypass system and follow the operating procedure.",
        "follow": "How is a centrifugal pump’s shutoff behavior different?"
      }
    ]
  },
  {
    "id": "me-thermo",
    "name": "Thermodynamics",
    "scope": "Properties, ideal gases, first and second laws, entropy, exergy, pure substances and thermodynamic relations",
    "sources": [
      "https://gate2026.iitg.ac.in/doc/GATE2026_Syllabus/ME_2026_Syllabus.pdf",
      "https://rac.gov.in/download/syllabus-drdo-mech.pdf",
      "https://www.isro.gov.in/ICRB_Recruitment13.html"
    ],
    "topics": [
      {
        "title": "Systems, properties, ideal gases and processes",
        "theory": "A closed system exchanges energy but no mass; a control volume allows mass to cross its boundary. Intensive properties do not scale with system mass, whereas extensive properties do. A state property has an exact differential and returns to its original value after a cycle; heat and work are path-dependent transfers. For an ideal gas, pressure, specific volume and absolute temperature obey pv=RT, and internal energy depends on temperature alone. A quasi-static process passes through near-equilibrium states, but need not be reversible if friction or finite temperature differences remain. A polytropic ideal-gas path pv^n=constant gives a useful work integral when the exponent is specified.",
        "formula": "pv=RT; cp−cv=R; W₁₂=(p₂V₂−p₁V₁)/(1−n) for n≠1; W_iso=mRT ln(V₂/V₁)",
        "symbols": "R,cp,cv: consistent mass-specific units; W positive for work done by system.",
        "derivation": "Boundary work is ∫p_ext dV; for a quasi-equilibrium path use system pressure. Substitute p=C/V^n and integrate. At n=1 the integral becomes logarithmic.",
        "example": {
          "problem": "One kg of air expands isothermally at 300 K from 0.5 to 1.0 m³. R=0.287 kJ/(kg·K). Find work.",
          "steps": [
            "Temperature is constant, so pV=mRT=86.1 kJ.",
            "W=mRT ln(V₂/V₁)=86.1 ln 2.",
            "W=59.68 kJ; ideal-gas internal-energy change is zero."
          ],
          "answer": "59.68 kJ output."
        },
        "trap": "Use kelvin in gas relations and absolute pressure; quasi-static does not itself mean reversible.",
        "quiz": [
          {
            "question": "Which quantity is a state property?",
            "correct": "Internal energy",
            "distractors": [
              "Heat",
              "Boundary work",
              "Shaft work"
            ],
            "reason": "Internal energy depends on state, while heat and work describe transfers.",
            "difficulty": "Easy"
          },
          {
            "question": "A 2 kg ideal gas at 300 K has R=0.3 kJ/(kg·K) and occupies 1 m³. What is pressure?",
            "correct": "180 kPa",
            "distractors": [
              "90 kPa",
              "600 kPa",
              "1.8 kPa"
            ],
            "reason": "p=mRT/V=2×0.3×300/1.",
            "difficulty": "Medium"
          },
          {
            "question": "For an ideal gas, which identity holds?",
            "correct": "cp−cv=R",
            "distractors": [
              "cp+cv=R",
              "cp=cv always",
              "cp/cv=R"
            ],
            "reason": "Mayer’s relation follows from h=u+RT.",
            "difficulty": "Medium"
          },
          {
            "question": "What is ideal-gas boundary work in a rigid tank?",
            "correct": "Zero",
            "distractors": [
              "mRT",
              "pV ln 2",
              "Equal to all heat added"
            ],
            "reason": "Boundary work is ∫p dV and volume is fixed.",
            "difficulty": "Medium"
          },
          {
            "question": "A polytropic exponent n approaches 1 for an ideal gas. Which process results?",
            "correct": "Isothermal",
            "distractors": [
              "Isochoric",
              "Isobaric",
              "Necessarily adiabatic"
            ],
            "reason": "pv=constant and pv=RT imply constant temperature for fixed gas mass.",
            "difficulty": "Medium"
          }
        ],
        "terms": [
          [
            "Closed system",
            "Fixed mass with possible energy exchange"
          ],
          [
            "State property",
            "Quantity determined by equilibrium state"
          ],
          [
            "Polytropic process",
            "Process satisfying pV^n=constant"
          ],
          [
            "Intensive property",
            "Property independent of system size"
          ]
        ]
      },
      {
        "title": "First law for closed and steady-flow systems",
        "theory": "Energy is conserved even when its form changes. For a closed system, energy includes internal, kinetic and potential terms; heat into the system and work out give ΔE=Q−W. A steady-flow device has constant stored energy, so incoming flow enthalpy, kinetic and potential energy plus heat must balance outgoing flow energy and shaft work. Enthalpy includes flow work pv. Turbines usually convert enthalpy drop to shaft work; compressors require input; nozzles convert enthalpy drop to kinetic energy; throttling valves are approximately isenthalpic when heat, work and kinetic changes are negligible.",
        "formula": "ΔU+ΔKE+ΔPE=Q−W; q−w_s=h₂−h₁+(V₂²−V₁²)/2+g(z₂−z₁)",
        "symbols": "q,w_s: energy per unit mass; h in J/kg when velocities are m/s.",
        "derivation": "The first law applied to a flowing control volume includes pressure work at the ports. Grouping u+pv gives enthalpy. With one inlet and outlet and steady mass flow, divide power terms by mass rate.",
        "example": {
          "problem": "An adiabatic turbine receives 3 kg/s at h₁=3200 kJ/kg and discharges at h₂=2700 kJ/kg. Kinetic and elevation changes are negligible. Find power.",
          "steps": [
            "Steady flow and adiabatic operation give w_s=h₁−h₂.",
            "Specific output=3200−2700=500 kJ/kg.",
            "Power=3×500=1500 kW."
          ],
          "answer": "1.5 MW shaft output."
        },
        "trap": "A throttle conserves enthalpy under the stated approximation, not necessarily temperature or entropy.",
        "quiz": [
          {
            "question": "A closed system receives 100 kJ heat and does 35 kJ work. What is internal-energy rise if other energy changes vanish?",
            "correct": "65 kJ",
            "distractors": [
              "135 kJ",
              "35 kJ",
              "−65 kJ"
            ],
            "reason": "ΔU=Q−W=100−35.",
            "difficulty": "Medium"
          },
          {
            "question": "An adiabatic nozzle has negligible inlet speed and enthalpy drop 50 kJ/kg. Find exit speed.",
            "correct": "316.2 m/s",
            "distractors": [
              "10 m/s",
              "100 m/s",
              "223.6 m/s"
            ],
            "reason": "V₂=√(2×50,000)=316.2 m/s.",
            "difficulty": "Medium"
          },
          {
            "question": "Which property is approximately constant across an insulated throttling valve?",
            "correct": "Enthalpy",
            "distractors": [
              "Entropy",
              "Temperature always",
              "Pressure"
            ],
            "reason": "No shaft work and negligible kinetic changes reduce the first law to h₁=h₂.",
            "difficulty": "Easy"
          },
          {
            "question": "Why does steady-flow energy use enthalpy rather than internal energy alone?",
            "correct": "It includes pressure work needed to push mass through ports",
            "distractors": [
              "It excludes all thermal energy",
              "It makes heat zero",
              "It removes kinetic energy"
            ],
            "reason": "h=u+pv groups internal and flow energy.",
            "difficulty": "Medium"
          },
          {
            "question": "An adiabatic compressor raises ideal-gas temperature by 100 K with cp=1 kJ/(kg·K). What is input per kg, neglecting speed changes?",
            "correct": "100 kJ/kg",
            "distractors": [
              "1 kJ/kg",
              "0 kJ/kg",
              "−100 kJ/kg input"
            ],
            "reason": "Required positive input is h₂−h₁=cpΔT=100 kJ/kg.",
            "difficulty": "Medium"
          }
        ],
        "terms": [
          [
            "Enthalpy",
            "Internal energy plus flow work pv"
          ],
          [
            "Steady flow",
            "Control-volume stored properties do not change with time"
          ],
          [
            "Throttle",
            "Pressure-reducing device with approximately constant enthalpy"
          ],
          [
            "Nozzle",
            "Passage converting enthalpy into kinetic energy"
          ]
        ]
      },
      {
        "title": "Second law, heat engines and refrigerators",
        "theory": "The second law sets direction and limits on energy conversion. A cyclic heat engine cannot convert heat from a single reservoir entirely to work. A refrigerator requires work or another external driving effect to transfer heat from cold to hot. Reversible devices between two reservoirs have the maximum possible efficiency or coefficient of performance; their limits depend on absolute reservoir temperatures. Engine thermal efficiency measures desired work divided by heat input. Refrigerator COP measures cooling divided by work, while heat-pump COP measures heating divided by work. COP may exceed one because the output includes transferred heat rather than work converted to heat alone.",
        "formula": "η=1−Q_L/Q_H; η_C=1−T_L/T_H; COP_R=Q_L/W; COP_HP=COP_R+1; COP_R,C=T_L/(T_H−T_L)",
        "symbols": "All reservoir temperatures are kelvin; heat and work here are positive magnitudes.",
        "derivation": "For a reversible cycle, Q_H/T_H=Q_L/T_L. Combine that relation with W=Q_H−Q_L to obtain Carnot efficiency and refrigerator COP.",
        "example": {
          "problem": "A reversible refrigerator operates between 270 K and 300 K and removes 6 kW. Find minimum work and heat rejected.",
          "steps": [
            "COP_C=270/(300−270)=9.",
            "Minimum work=6/9=0.6667 kW.",
            "Heat rejected=6+0.6667=6.6667 kW."
          ],
          "answer": "0.667 kW minimum input; 6.667 kW rejection."
        },
        "trap": "Do not insert Celsius values into Carnot ratios. A high COP does not violate energy conservation.",
        "quiz": [
          {
            "question": "A Carnot engine operates between 600 K and 300 K. What is efficiency?",
            "correct": "50%",
            "distractors": [
              "100%",
              "25%",
              "200%"
            ],
            "reason": "η=1−300/600=0.5.",
            "difficulty": "Easy"
          },
          {
            "question": "A refrigerator has COP=4 and uses 2 kW. What heat does it reject?",
            "correct": "10 kW",
            "distractors": [
              "8 kW",
              "6 kW",
              "0.5 kW"
            ],
            "reason": "Cooling is 4×2=8 kW; rejection is cooling plus input =10 kW.",
            "difficulty": "Medium"
          },
          {
            "question": "Can a cyclic engine convert heat from only one reservoir completely to work with no other effect?",
            "correct": "No",
            "distractors": [
              "Yes, if frictionless",
              "Yes, if sufficiently large",
              "Only with an ideal gas"
            ],
            "reason": "The Kelvin–Planck statement forbids that cyclic conversion.",
            "difficulty": "Medium"
          },
          {
            "question": "A heat pump delivers 12 kW using 3 kW work. What is its heating COP?",
            "correct": "4",
            "distractors": [
              "3",
              "0.25",
              "9"
            ],
            "reason": "COP_HP=12/3=4.",
            "difficulty": "Medium"
          },
          {
            "question": "For fixed cold-reservoir temperature, raising hot-reservoir temperature changes maximum refrigerator COP how?",
            "correct": "It decreases",
            "distractors": [
              "It increases",
              "It stays constant",
              "It becomes negative always"
            ],
            "reason": "TL/(TH−TL) decreases as the required temperature lift grows.",
            "difficulty": "Medium"
          }
        ],
        "terms": [
          [
            "Thermal efficiency",
            "Engine work output per heat input"
          ],
          [
            "COP",
            "Desired heat-transfer effect per work input"
          ],
          [
            "Reversible cycle",
            "Ideal cycle with no entropy generation"
          ],
          [
            "Reservoir",
            "Body modeled as maintaining constant temperature during heat transfer"
          ]
        ]
      },
      {
        "title": "Entropy balances and isentropic relations",
        "theory": "Entropy is a property that tracks thermal energy dispersal and irreversibility. Heat transfers entropy at the boundary temperature, while friction, mixing and finite-temperature heat transfer generate entropy. For an isolated system total entropy cannot decrease. An adiabatic process is isentropic only if it is also internally reversible. For an ideal gas, entropy change can be calculated from temperature and pressure or temperature and specific volume. The familiar pV^γ relations require a calorically perfect ideal gas undergoing an isentropic process. A turbine’s isentropic efficiency compares actual work to ideal work for the same inlet and exit pressure; a compressor reverses that ratio.",
        "formula": "Δs=cp ln(T₂/T₁)−R ln(p₂/p₁); ΔS=∫δQ/T_b+S_gen; T₂/T₁=(p₂/p₁)^[(γ−1)/γ] for isentropic ideal gas",
        "symbols": "s: kJ/(kg·K) with cp,R in corresponding units; T_b: boundary temperature.",
        "derivation": "Start from Gibbs relation Tds=dh−vdp. Substitute dh=cp dT and v=RT/p and integrate at constant cp. Setting ds=0 gives the isentropic pressure-temperature relation.",
        "example": {
          "problem": "Air expands isentropically from 800 kPa and 600 K to 100 kPa with γ=1.4. Find outlet temperature.",
          "steps": [
            "Pressure ratio=100/800=1/8.",
            "Exponent=(1.4−1)/1.4=2/7.",
            "T₂=600(1/8)^(2/7)≈331.2 K."
          ],
          "answer": "Approximately 331 K."
        },
        "trap": "Entropy transfer can be negative while entropy generation is always nonnegative. An insulated real turbine generally has rising entropy.",
        "quiz": [
          {
            "question": "Which condition makes an adiabatic process isentropic?",
            "correct": "Internal reversibility",
            "distractors": [
              "A pressure drop alone",
              "Constant enthalpy alone",
              "A large temperature change"
            ],
            "reason": "With no heat entropy transfer, zero generation gives constant entropy.",
            "difficulty": "Medium"
          },
          {
            "question": "Two reservoirs at 400 K and 300 K exchange 120 kJ heat. What is total entropy generation?",
            "correct": "0.1 kJ/K",
            "distractors": [
              "0.4 kJ/K",
              "0 kJ/K",
              "−0.1 kJ/K"
            ],
            "reason": "ΔS_total=120/300−120/400=0.1 kJ/K.",
            "difficulty": "Medium"
          },
          {
            "question": "An isolated system has which entropy restriction?",
            "correct": "Its total entropy cannot decrease",
            "distractors": [
              "Its entropy must always remain constant",
              "Its entropy must decrease",
              "Its temperature cannot change"
            ],
            "reason": "The entropy balance reduces to ΔS=Sgen≥0.",
            "difficulty": "Easy"
          },
          {
            "question": "A turbine ideal enthalpy drop is 200 kJ/kg and actual drop is 160 kJ/kg. What is isentropic efficiency?",
            "correct": "80%",
            "distractors": [
              "125%",
              "20%",
              "60%"
            ],
            "reason": "For turbines η_t=actual/isentropic work=160/200.",
            "difficulty": "Medium"
          },
          {
            "question": "In ideal-gas isothermal expansion to twice volume, what is specific entropy change?",
            "correct": "R ln 2",
            "distractors": [
              "0",
              "−R ln 2",
              "2R"
            ],
            "reason": "At fixed T, Δs=R ln(v₂/v₁).",
            "difficulty": "Medium"
          }
        ],
        "terms": [
          [
            "Entropy generation",
            "Nonnegative entropy produced by irreversibility"
          ],
          [
            "Isentropic",
            "Constant entropy"
          ],
          [
            "Gibbs relation",
            "Property relation connecting entropy, enthalpy and pressure"
          ],
          [
            "Isentropic efficiency",
            "Actual performance relative to a specified reversible adiabatic benchmark"
          ]
        ]
      },
      {
        "title": "Pure substances, phase change and steam tables",
        "theory": "A pure substance has fixed chemical composition and can exist in multiple phases. At saturation, liquid and vapour coexist at a linked pressure and temperature. Quality is the vapour mass fraction in a saturated two-phase mixture; it is not defined for compressed liquid or superheated vapour. A mixture property is obtained by mass weighting saturated-liquid and saturated-vapour values. The critical point is where liquid and vapour become indistinguishable. During constant-pressure boiling below the critical point, temperature stays at saturation while enthalpy increases through latent heat. In compressed-liquid approximations, internal energy and specific volume are close to saturated-liquid values at the same temperature.",
        "formula": "x=m_g/(m_f+m_g); h=h_f+xh_fg; v=v_f+xv_fg; s=s_f+xs_fg",
        "symbols": "f: saturated liquid; g: saturated vapour; fg: g minus f; x: quality from 0 to 1 only within the mixture region.",
        "derivation": "Add total extensive enthalpy m_f h_f+m_g h_g and divide by total mass. The same mixture rule applies to other mass-specific extensive properties.",
        "example": {
          "problem": "At a given saturation pressure, h_f=500 and h_g=2700 kJ/kg. Find enthalpy at x=0.8 and quality if h=1600 kJ/kg.",
          "steps": [
            "h_fg=2700−500=2200 kJ/kg.",
            "At x=0.8, h=500+0.8×2200=2260 kJ/kg.",
            "For h=1600, x=(1600−500)/2200=0.5."
          ],
          "answer": "2260 kJ/kg and quality 0.5."
        },
        "trap": "A computed quality outside 0–1 signals that the state is not a saturated mixture; use the correct property region.",
        "quiz": [
          {
            "question": "Quality of a saturated mixture means what?",
            "correct": "Vapour mass fraction",
            "distractors": [
              "Vapour volume fraction",
              "Liquid pressure fraction",
              "Temperature divided by critical temperature"
            ],
            "reason": "Quality is defined using vapour mass over total mass.",
            "difficulty": "Easy"
          },
          {
            "question": "With h_f=400, h_fg=2000 kJ/kg and x=0.25, what is mixture enthalpy?",
            "correct": "900 kJ/kg",
            "distractors": [
              "500 kJ/kg",
              "2400 kJ/kg",
              "600 kJ/kg"
            ],
            "reason": "h=400+0.25×2000=900.",
            "difficulty": "Medium"
          },
          {
            "question": "Can quality be assigned to superheated steam?",
            "correct": "No, it is outside the two-phase definition",
            "distractors": [
              "Yes, always x=1.2",
              "Yes, always x=1",
              "Only if pressure exceeds critical"
            ],
            "reason": "Quality is a saturated liquid-vapour mixture property.",
            "difficulty": "Medium"
          },
          {
            "question": "At constant-pressure vaporization of a pure substance below its critical point, what happens to temperature?",
            "correct": "It stays at saturation temperature during phase change",
            "distractors": [
              "It rises linearly with quality",
              "It becomes zero",
              "It necessarily falls"
            ],
            "reason": "Pressure fixes the saturation temperature in the two-phase region.",
            "difficulty": "Medium"
          },
          {
            "question": "What is latent enthalpy of vaporization?",
            "correct": "h_g−h_f",
            "distractors": [
              "h_g+h_f",
              "h_f/h_g",
              "Pressure times temperature"
            ],
            "reason": "It is the enthalpy increase from saturated liquid to saturated vapour at that pressure.",
            "difficulty": "Medium"
          }
        ],
        "terms": [
          [
            "Quality",
            "Mass fraction of vapour in a saturated mixture"
          ],
          [
            "Saturation",
            "Liquid-vapour equilibrium state"
          ],
          [
            "Latent heat",
            "Enthalpy change associated with phase conversion"
          ],
          [
            "Critical point",
            "Endpoint of the liquid-vapour coexistence curve"
          ]
        ]
      },
      {
        "title": "Availability, exergy and thermodynamic relations",
        "theory": "Exergy measures maximum useful work relative to a stated environment, not total stored energy. Energy is conserved, whereas exergy is destroyed by irreversibility. The dead state is equilibrium with the environment. For a stream, physical exergy combines enthalpy departure and entropy departure from environmental values plus kinetic and potential terms. Exergy associated with heat depends on the boundary temperature, so equal heat amounts have different work potential. Maxwell relations follow from exact thermodynamic potentials and connect measurable property derivatives. The Clapeyron equation relates saturation-pressure slope to latent enthalpy and phase-volume change. Joule–Thomson cooling or heating depends on real-fluid properties; ideal-gas enthalpy depends only on temperature, so ideal throttling has zero temperature change.",
        "formula": "ψ=(h−h₀)−T₀(s−s₀)+V²/2+gz; X_dest=T₀S_gen; dpsat/dT=h_fg/[T(v_g−v_f)]",
        "symbols": "T₀: environment K; ψ: flow exergy; X_dest: destroyed exergy; consistent energy units are essential.",
        "derivation": "Combine the first law with the entropy inequality and environmental heat rejection at T₀. The nonnegative entropy-generation term becomes lost work T₀Sgen. Equality of phase Gibbs energies and differentiation gives Clapeyron.",
        "example": {
          "problem": "A process generates 0.5 kJ/K entropy with environment 300 K. It also receives 600 kJ heat reversibly from a 600 K reservoir. Find destruction and heat exergy.",
          "steps": [
            "Destroyed exergy=300×0.5=150 kJ.",
            "Heat exergy=(1−T₀/T_H)Q=(1−300/600)×600.",
            "The heat has 300 kJ maximum work potential relative to the environment."
          ],
          "answer": "150 kJ destroyed; 300 kJ heat exergy."
        },
        "trap": "Do not call energy destroyed. The exergy reference environment must be specified.",
        "quiz": [
          {
            "question": "A process generates 2 kJ/K entropy at T₀=290 K. What is exergy destruction?",
            "correct": "580 kJ",
            "distractors": [
              "0.0069 kJ",
              "292 kJ",
              "145 kJ"
            ],
            "reason": "Gouy–Stodola gives Xdest=T₀Sgen.",
            "difficulty": "Medium"
          },
          {
            "question": "Heat of 100 kJ is supplied reversibly at the environmental temperature. What is its heat-transfer exergy?",
            "correct": "Zero",
            "distractors": [
              "100 kJ",
              "50 kJ",
              "Infinite"
            ],
            "reason": "(1−T₀/T)Q=0 when T=T₀.",
            "difficulty": "Medium"
          },
          {
            "question": "Which quantity is conserved in an irreversible isolated process?",
            "correct": "Total energy",
            "distractors": [
              "Exergy",
              "Available work",
              "Total entropy"
            ],
            "reason": "Energy is conserved; entropy rises and exergy is destroyed.",
            "difficulty": "Easy"
          },
          {
            "question": "For an ideal gas throttling adiabatically with negligible kinetic changes, what happens to temperature?",
            "correct": "It remains constant",
            "distractors": [
              "It always falls",
              "It always rises",
              "It becomes the saturation temperature"
            ],
            "reason": "h stays constant and ideal-gas h depends only on T.",
            "difficulty": "Medium"
          },
          {
            "question": "Which variables appear in the Clapeyron saturation slope?",
            "correct": "Latent enthalpy, absolute temperature and phase-volume difference",
            "distractors": [
              "Only viscosity and density",
              "Only cp and cv",
              "Only ambient pressure"
            ],
            "reason": "dpsat/dT=hfg/[T(vg−vf)].",
            "difficulty": "Medium"
          }
        ],
        "terms": [
          [
            "Exergy",
            "Maximum useful work relative to an environment"
          ],
          [
            "Dead state",
            "Equilibrium with the chosen environment"
          ],
          [
            "Exergy destruction",
            "Lost work potential equal to T₀Sgen"
          ],
          [
            "Clapeyron equation",
            "Saturation-pressure slope relation"
          ]
        ]
      }
    ],
    "interview": [
      {
        "prompt": "Is an adiabatic process necessarily isentropic?",
        "answer": "No. Adiabatic means no heat transfer. Friction, shocks, mixing or other internal irreversibility generate entropy, so an adiabatic process is isentropic only when it is internally reversible.",
        "follow": "Give one adiabatic process in which entropy rises."
      },
      {
        "prompt": "Why is enthalpy constant across a throttle but pressure falls?",
        "answer": "With negligible heat, shaft work and kinetic or potential changes, the steady-flow first law requires h₁=h₂. The irreversible pressure decrease increases entropy; real-fluid temperature can rise or fall depending on its Joule–Thomson coefficient.",
        "follow": "What temperature change does an ideal gas show?"
      }
    ]
  },
  {
    "id": "me-heat",
    "name": "Heat Transfer",
    "scope": "Conduction, fins, transient response, convection, boiling/condensation, radiation and heat exchangers",
    "sources": [
      "https://gate2026.iitg.ac.in/doc/GATE2026_Syllabus/ME_2026_Syllabus.pdf",
      "https://rac.gov.in/download/syllabus-drdo-mech.pdf",
      "https://www.isro.gov.in/ICRB_Recruitment13.html"
    ],
    "topics": [
      {
        "title": "Steady conduction and thermal resistance",
        "theory": "Conduction transports energy through a stationary medium under a temperature gradient. Fourier’s law relates heat flux to the gradient with thermal conductivity. In steady one-dimensional conduction without generation, heat rate is constant through layers in series. Plane walls, cylinders and spheres have different resistance expressions because conduction area changes with position. Contact resistances and surface convection may be added when their area basis is consistent. For a cylinder with outside convection, adding insulation initially increases loss if outer radius is below the critical radius k/h, because increased outside area outweighs added conduction resistance.",
        "formula": "q_x=−kA dT/dx; R_wall=L/(kA); R_cyl=ln(r₂/r₁)/(2πkL); R_conv=1/(hA); Q=ΔT/ΣR",
        "symbols": "k: W/(m·K); h: W/(m²·K); thermal resistance K/W.",
        "derivation": "Integrate Fourier’s law for constant k and constant heat rate. For a cylinder use A(r)=2πrL, producing a logarithm. Resistances add because each layer carries the same heat rate.",
        "example": {
          "problem": "A 0.1 m thick wall of area 2 m² and k=0.5 W/(m·K) separates surfaces at 100°C and 20°C. Find heat rate.",
          "steps": [
            "R=L/(kA)=0.1/(0.5×2)=0.1 K/W.",
            "Surface temperature difference is 80 K.",
            "Q=80/0.1=800 W."
          ],
          "answer": "800 W from hot to cold surface."
        },
        "trap": "Use the correct area at each convecting cylindrical surface; a plane-wall resistance is not valid for a thick cylinder.",
        "quiz": [
          {
            "question": "A plane wall doubles in thickness with unchanged area, k and surface temperatures. What happens to heat rate?",
            "correct": "It halves",
            "distractors": [
              "It doubles",
              "It stays unchanged",
              "It quadruples"
            ],
            "reason": "For one-dimensional steady conduction without heat generation, Q=kAΔT/L. All numerator quantities stay fixed while L doubles, so the new rate is one half of the original. Convection boundary conditions would require a separate resistance model.",
            "difficulty": "Easy"
          },
          {
            "question": "Two thermal resistances 0.2 and 0.3 K/W are in series across 100 K. Find heat rate.",
            "correct": "200 W",
            "distractors": [
              "500 W",
              "50 W",
              "20 W"
            ],
            "reason": "Q=100/(0.2+0.3)=200 W.",
            "difficulty": "Medium"
          },
          {
            "question": "What sign in Fourier’s law indicates heat flows down temperature gradient?",
            "correct": "The minus sign",
            "distractors": [
              "The area term",
              "The positive k alone",
              "The length term"
            ],
            "reason": "Heat flux points from high to low temperature.",
            "difficulty": "Medium"
          },
          {
            "question": "For a cylinder insulated with k=0.04 W/(m·K), outside h=8 W/(m²·K), find critical radius.",
            "correct": "0.005 m",
            "distractors": [
              "0.32 m",
              "200 m",
              "0.05 m"
            ],
            "reason": "rcrit=k/h=0.04/8=0.005 m.",
            "difficulty": "Medium"
          },
          {
            "question": "A surface has h=20 W/(m²·K) and area 0.5 m². Find convection resistance.",
            "correct": "0.1 K/W",
            "distractors": [
              "10 K/W",
              "0.025 K/W",
              "40 K/W"
            ],
            "reason": "R=1/(hA)=1/10=0.1 K/W.",
            "difficulty": "Medium"
          }
        ],
        "terms": [
          [
            "Fourier law",
            "Heat flux proportional to negative temperature gradient"
          ],
          [
            "Thermal resistance",
            "Temperature drop per unit heat-transfer rate"
          ],
          [
            "Critical radius",
            "Insulation radius giving maximum cylindrical heat loss"
          ],
          [
            "Contact resistance",
            "Additional interface resistance between contacting solids"
          ]
        ]
      },
      {
        "title": "Heat generation and extended surfaces",
        "theory": "Internal electrical, chemical or nuclear generation makes heat rate vary with position. In a plane slab with uniform generation and symmetric cooling, temperature is parabolic and its maximum occurs at the midplane. A fin extends surface area to improve convection, but temperature falls along it because conduction supplies heat continuously lost to the surroundings. A straight uniform fin has a hyperbolic temperature profile under constant properties and h. Fin efficiency compares actual transfer to that if the whole fin were at base temperature; effectiveness compares actual fin heat to transfer from the base area displaced by the fin.",
        "formula": "d²T/dx²+q‴/k=0; m=√(hP/(kA_c)); Q_fin=√(hPkA_c)θ_b tanh(mL); η_fin=tanh(mL)/(mL)",
        "symbols": "q‴: W/m³; P: fin perimeter; A_c: fin cross-section; θ_b=T_base−T∞. Fin expressions assume an adiabatic tip.",
        "derivation": "A differential fin balance equates conduction decrease to local convection, giving d²θ/dx²−m²θ=0. Apply θ(0)=θb and dθ/dx(L)=0 to obtain the adiabatic-tip solution.",
        "example": {
          "problem": "A uniform adiabatic-tip fin has mL=1 and √(hPkA_c)=2 W/K with base excess 50 K. Find heat transfer and efficiency.",
          "steps": [
            "tanh(1)=0.7616.",
            "Q=2×50×0.7616=76.16 W.",
            "η=tanh(1)/1=0.7616."
          ],
          "answer": "76.16 W and 76.16% efficiency."
        },
        "trap": "A longer fin can increase total transfer while lowering efficiency; efficiency alone is not the design objective.",
        "quiz": [
          {
            "question": "Where is maximum temperature in a uniformly heated slab cooled identically on both faces?",
            "correct": "At its midplane",
            "distractors": [
              "At either cooled face",
              "Everywhere equally",
              "Outside the slab"
            ],
            "reason": "Symmetry gives zero gradient at the midplane and generation gives a concave-down temperature profile.",
            "difficulty": "Medium"
          },
          {
            "question": "For an adiabatic-tip fin at mL=2 with tanh(2)=0.964, what is efficiency?",
            "correct": "0.482",
            "distractors": [
              "0.964",
              "1.928",
              "0.25"
            ],
            "reason": "η=tanh(mL)/(mL)=0.964/2.",
            "difficulty": "Medium"
          },
          {
            "question": "What does fin efficiency compare?",
            "correct": "Actual heat to heat if the whole fin were at base temperature",
            "distractors": [
              "Actual heat to base-area heat without a fin",
              "Tip temperature to ambient temperature",
              "Conduction to radiation only"
            ],
            "reason": "The denominator is hAfinθb; effectiveness uses the displaced base area.",
            "difficulty": "Easy"
          },
          {
            "question": "Increasing thermal conductivity of an otherwise unchanged fin generally does what?",
            "correct": "Reduces temperature drop along the fin",
            "distractors": [
              "Eliminates all convection",
              "Makes efficiency zero",
              "Reverses the heat flow"
            ],
            "reason": "Larger k improves conduction to outer portions of the fin.",
            "difficulty": "Medium"
          },
          {
            "question": "In a symmetric slab of half-thickness a with uniform generation and prescribed surface temperature, what is center-to-surface rise?",
            "correct": "q‴a²/(2k)",
            "distractors": [
              "q‴a/k",
              "2k/(q‴a²)",
              "q‴a²/k"
            ],
            "reason": "Integrating d²T/dx²=−q‴/k with zero center gradient gives ΔT=q‴a²/(2k).",
            "difficulty": "Medium"
          }
        ],
        "terms": [
          [
            "Fin efficiency",
            "Actual fin transfer relative to an isothermal-base-temperature fin"
          ],
          [
            "Fin effectiveness",
            "Fin transfer relative to convection from its base area"
          ],
          [
            "Volumetric generation",
            "Heat produced per unit volume"
          ],
          [
            "Adiabatic tip",
            "Fin end modeled with zero heat flux"
          ]
        ]
      },
      {
        "title": "Transient conduction and lumped capacitance",
        "theory": "Transient conduction stores or releases internal energy as temperature changes with time. The Biot number compares internal conduction resistance with surface convection resistance. When Bi based on V/A_s is sufficiently small, commonly below 0.1 for engineering estimates, the body is approximately uniform in temperature and a lumped energy balance gives an exponential response. Fourier number measures elapsed time relative to a diffusion time. For larger Bi, spatial temperature gradients matter and plane-wall, cylinder or sphere eigenfunction solutions or validated charts are needed. The characteristic length used in a chart may differ from V/A_s, so follow its convention.",
        "formula": "Bi=hL_c/k; Fo=αt/L²; (T−T∞)/(T_i−T∞)=exp[−hA_st/(ρVc)]; α=k/(ρc)",
        "symbols": "L_c=V/A_s for lumped assessment; α: thermal diffusivity m²/s; c: specific heat.",
        "derivation": "A uniform-temperature body has stored-energy rate ρVc dT/dt. Equate it to −hA_s(T−T∞), separate variables and integrate for constant h and properties.",
        "example": {
          "problem": "A lumped body has thermal capacity ρVc=1000 J/K and hA_s=10 W/K. Initially 120°C in a 20°C fluid. Find temperature after 100 s.",
          "steps": [
            "Time constant τ=ρVc/(hA_s)=100 s.",
            "Excess temperature after 100 s is 100 exp(−1)=36.79 K.",
            "T=20+36.79=56.79°C."
          ],
          "answer": "56.8°C."
        },
        "trap": "Small size alone does not prove lumped behavior; compare hL_c with k.",
        "quiz": [
          {
            "question": "What Biot number suggests lumped-capacitance modeling is reasonable?",
            "correct": "Bi below about 0.1",
            "distractors": [
              "Bi above 100",
              "Bi exactly 1 only",
              "Any Bi"
            ],
            "reason": "Small Bi implies internal temperature gradients are small.",
            "difficulty": "Easy"
          },
          {
            "question": "A body has time constant 50 s. What excess-temperature fraction remains after 100 s?",
            "correct": "e⁻² ≈ 0.1353",
            "distractors": [
              "e⁻¹ ≈ 0.3679",
              "0.5",
              "0"
            ],
            "reason": "The lumped ratio is exp(−t/τ).",
            "difficulty": "Medium"
          },
          {
            "question": "What is thermal diffusivity?",
            "correct": "k/(ρc)",
            "distractors": [
              "ρc/k",
              "h/k",
              "kρc"
            ],
            "reason": "It compares conduction capacity with volumetric heat storage.",
            "difficulty": "Medium"
          },
          {
            "question": "For a lumped sphere, what characteristic length is used in Bi=hLc/k?",
            "correct": "Radius divided by 3",
            "distractors": [
              "Radius",
              "Diameter",
              "Three times radius"
            ],
            "reason": "V/A=(4πr³/3)/(4πr²)=r/3.",
            "difficulty": "Medium"
          },
          {
            "question": "If h doubles while lumped assumptions remain valid, how does time constant change?",
            "correct": "It halves",
            "distractors": [
              "It doubles",
              "It quadruples",
              "It stays unchanged"
            ],
            "reason": "τ=ρVc/(hA_s).",
            "difficulty": "Medium"
          }
        ],
        "terms": [
          [
            "Biot number",
            "Internal-conduction to surface-convection resistance ratio"
          ],
          [
            "Fourier number",
            "Nondimensional diffusion time"
          ],
          [
            "Lumped capacitance",
            "Uniform-body-temperature transient approximation"
          ],
          [
            "Time constant",
            "Time for temperature excess to fall to 1/e"
          ]
        ]
      },
      {
        "title": "Convection and dimensionless correlations",
        "theory": "Convection couples fluid motion with thermal diffusion. Forced convection uses an externally driven flow; natural convection arises from buoyancy created by density differences. The Nusselt number expresses heat-transfer coefficient as conduction-scaled transfer; Reynolds and Prandtl numbers characterize momentum and thermal transport. Rayleigh number combines buoyancy and diffusion for natural convection. A correlation is empirical or semiempirical and applies only within its geometry, boundary-condition and parameter range. Fully developed laminar circular-tube flow has Nu=3.66 for constant wall temperature and 4.36 for constant wall heat flux, with constant properties and negligible axial conduction. Thermal entrance regions have different behavior.",
        "formula": "Nu=hL/k_f; Pr=ν/α; Re=VL/ν; Ra=Gr Pr; Q=hA(T_s−T∞)",
        "symbols": "k_f: fluid conductivity; L: correlation-specific characteristic length.",
        "derivation": "Nondimensionalizing the energy equation produces Re and Pr and the wall-gradient measure Nu. Newton’s cooling law defines h from heat rate and the declared temperature difference.",
        "example": {
          "problem": "Fully developed laminar water flow in a 10 mm circular tube has constant wall temperature. With k_f=0.6 W/(m·K), estimate h.",
          "steps": [
            "Use Nu=3.66 for the specified wall condition.",
            "h=Nu k_f/D=3.66×0.6/0.01.",
            "h=219.6 W/(m²·K)."
          ],
          "answer": "219.6 W/(m²·K)."
        },
        "trap": "Do not choose Nu=3.66 merely because Re is low; full development and wall condition also matter.",
        "quiz": [
          {
            "question": "What dimensionless group is hL/k?",
            "correct": "Nusselt number",
            "distractors": [
              "Reynolds number",
              "Prandtl number",
              "Mach number"
            ],
            "reason": "Nu scales convection coefficient by fluid conduction.",
            "difficulty": "Easy"
          },
          {
            "question": "What drives natural convection?",
            "correct": "Buoyancy due to density differences",
            "distractors": [
              "An external pump necessarily",
              "Surface radiation alone",
              "A vacuum pressure wave"
            ],
            "reason": "Thermal density differences in gravity create buoyant motion.",
            "difficulty": "Medium"
          },
          {
            "question": "Which fully developed laminar circular-tube Nu applies at uniform wall heat flux?",
            "correct": "4.36",
            "distractors": [
              "3.66",
              "0.023",
              "64"
            ],
            "reason": "Nu=4.36 is the constant-flux result under the standard assumptions.",
            "difficulty": "Medium"
          },
          {
            "question": "If Nu=20, fluid k=0.03 W/(m·K) and L=0.1 m, find h.",
            "correct": "6 W/(m²·K)",
            "distractors": [
              "0.06 W/(m²·K)",
              "60 W/(m²·K)",
              "0.15 W/(m²·K)"
            ],
            "reason": "h=Nu k/L=20×0.03/0.1.",
            "difficulty": "Medium"
          },
          {
            "question": "Why must a convection-correlation validity range be checked?",
            "correct": "Flow regime, geometry and thermal conditions determine its applicability",
            "distractors": [
              "Every correlation is exact for all fluids",
              "Only units matter",
              "It changes conservation of energy"
            ],
            "reason": "A fit outside its derivation or data range can give unreliable h.",
            "difficulty": "Medium"
          }
        ],
        "terms": [
          [
            "Forced convection",
            "Heat transfer with externally driven fluid motion"
          ],
          [
            "Natural convection",
            "Heat transfer with buoyancy-driven flow"
          ],
          [
            "Nusselt number",
            "Convection relative to fluid conduction scale"
          ],
          [
            "Prandtl number",
            "Momentum diffusivity divided by thermal diffusivity"
          ]
        ]
      },
      {
        "title": "Thermal radiation and surface exchange",
        "theory": "All matter above absolute zero emits thermal radiation. A blackbody absorbs all incident radiation and emits the maximum possible energy at its temperature. Emissivity is emission relative to a blackbody; for a diffuse gray opaque surface it is modeled independent of direction and wavelength. Kirchhoff’s relation links emissivity and absorptivity at equilibrium under matching spectral conditions. View factor describes the fraction of radiation leaving one surface that reaches another and depends only on geometry. Reciprocity and enclosure summation simplify networks. Two large parallel gray plates exchange radiation through surface resistances and a geometric resistance; a radiation shield inserts additional resistances.",
        "formula": "E_b=σT⁴; A_iF_ij=A_jF_ji; Σ_jF_ij=1; Q/A=σ(T₁⁴−T₂⁴)/(1/ε₁+1/ε₂−1)",
        "symbols": "σ=5.670374419×10⁻⁸ W/(m²·K⁴); all radiation temperatures are K.",
        "derivation": "The blackbody emission law gives σT⁴. For infinite parallel diffuse-gray plates, combine two surface resistances and the unit-view-factor space resistance in a radiosity network.",
        "example": {
          "problem": "Two large black plates at 400 K and 300 K face each other. Find net radiation per area.",
          "steps": [
            "T₁⁴−T₂⁴=400⁴−300⁴=17.5×10⁹ K⁴.",
            "For black plates ε₁=ε₂=1, denominator is 1.",
            "q=5.6704×10⁻⁸×17.5×10⁹≈992.3 W/m²."
          ],
          "answer": "992 W/m² from the hotter plate."
        },
        "trap": "Use kelvin to the fourth power. View factor is not emissivity.",
        "quiz": [
          {
            "question": "If a blackbody temperature doubles, how does emissive power change?",
            "correct": "It increases sixteenfold",
            "distractors": [
              "It doubles",
              "It quadruples",
              "It increases eightfold"
            ],
            "reason": "The Stefan–Boltzmann law gives blackbody emissive power E_b=σT⁴. Doubling absolute temperature multiplies E_b by 2⁴=16. The ratio must use kelvin temperatures, not Celsius readings.",
            "difficulty": "Easy"
          },
          {
            "question": "For A₁=2 m², A₂=4 m² and F₁₂=0.6, find F₂₁.",
            "correct": "0.3",
            "distractors": [
              "1.2",
              "0.6",
              "0.15"
            ],
            "reason": "Reciprocity gives F₂₁=A₁F₁₂/A₂=0.3.",
            "difficulty": "Medium"
          },
          {
            "question": "Can a convex isolated surface see itself directly?",
            "correct": "Its self-view factor is zero",
            "distractors": [
              "Its self-view factor is one",
              "Its emissivity is zero",
              "Its temperature is zero"
            ],
            "reason": "No outgoing ray from a convex exterior hits that same surface again.",
            "difficulty": "Medium"
          },
          {
            "question": "For two infinite parallel plates each with emissivity 0.5, what denominator multiplies the blackbody exchange expression?",
            "correct": "3",
            "distractors": [
              "1",
              "2",
              "4"
            ],
            "reason": "1/ε₁+1/ε₂−1=2+2−1=3.",
            "difficulty": "Medium"
          },
          {
            "question": "What is the main purpose of a low-emissivity radiation shield?",
            "correct": "Add radiative resistance and reduce exchange",
            "distractors": [
              "Increase the Stefan–Boltzmann constant",
              "Remove view-factor reciprocity",
              "Stop all conduction automatically"
            ],
            "reason": "The shield introduces additional low-emissivity surfaces in the radiation network.",
            "difficulty": "Medium"
          }
        ],
        "terms": [
          [
            "Emissivity",
            "Emission relative to a blackbody at the same temperature"
          ],
          [
            "View factor",
            "Geometric fraction of outgoing radiation reaching a surface"
          ],
          [
            "Radiosity",
            "Total radiation leaving a surface"
          ],
          [
            "Radiation shield",
            "Intermediate surface used to reduce radiative exchange"
          ]
        ]
      },
      {
        "title": "Heat exchangers, boiling and condensation",
        "theory": "A heat exchanger transfers energy between streams without mixing them in a conventional recuperator. Energy balances give equal hot-side loss and cold-side gain when external loss is negligible. The log-mean temperature difference accounts for changing local driving force; shell-and-tube arrangements may require a correction factor. The effectiveness–NTU method is useful when outlet temperatures are unknown. Boiling involves vapour formation at a heated surface; nucleate boiling gives high heat transfer until critical heat flux, after which an insulating vapour layer can sharply raise wall temperature. Condensation may be filmwise or dropwise; a continuous condensate film adds thermal resistance.",
        "formula": "Q=ṁc_pΔT=UA FΔT_lm; ΔT_lm=(ΔT_a−ΔT_b)/ln(ΔT_a/ΔT_b); ε=Q/[C_min(T_h,in−T_c,in)]; NTU=UA/C_min",
        "symbols": "C=ṁcp: heat-capacity rate W/K; F: configuration correction factor.",
        "derivation": "Integrate dQ=UΔT dA with stream energy balances for constant U and heat-capacity rates to obtain the LMTD relation. Maximum possible transfer is limited by Cmin and inlet temperature difference.",
        "example": {
          "problem": "A counterflow exchanger has hot water 100→60°C and cold water 20→50°C. U=500 W/(m²·K), Q=20 kW. Find area.",
          "steps": [
            "Terminal differences are 100−50=50 K and 60−20=40 K.",
            "LMTD=(50−40)/ln(50/40)=44.81 K.",
            "A=20,000/(500×44.81)=0.8926 m²."
          ],
          "answer": "0.893 m², with F=1."
        },
        "trap": "Use terminal differences that pair physically adjacent ends. Critical heat flux is an operating limit, not the maximum possible wall temperature.",
        "quiz": [
          {
            "question": "In an insulated two-stream exchanger, what energy balance applies?",
            "correct": "Heat lost by hot stream equals heat gained by cold stream",
            "distractors": [
              "Both streams lose equal heat",
              "Outlet temperatures must match",
              "Heat transfer is always zero"
            ],
            "reason": "External heat loss is neglected and stored energy is steady.",
            "difficulty": "Medium"
          },
          {
            "question": "If Cmin=2 kW/K and inlet temperature difference is 80 K, what is maximum possible heat transfer?",
            "correct": "160 kW",
            "distractors": [
              "40 kW",
              "82 kW",
              "0.025 kW"
            ],
            "reason": "Qmax=CminΔTin=2×80.",
            "difficulty": "Medium"
          },
          {
            "question": "With UA=6 kW/K and Cmin=2 kW/K, what is NTU?",
            "correct": "3",
            "distractors": [
              "12",
              "0.333",
              "8"
            ],
            "reason": "NTU=UA/Cmin=6/2.",
            "difficulty": "Medium"
          },
          {
            "question": "What is a danger of exceeding critical heat flux during boiling?",
            "correct": "A vapour blanket can sharply increase wall temperature",
            "distractors": [
              "Water pressure must become zero",
              "Heat transfer becomes infinitely large",
              "The wall necessarily cools to freezing"
            ],
            "reason": "Transition to a poorly conducting vapour layer can cause burnout.",
            "difficulty": "Medium"
          },
          {
            "question": "Why is dropwise condensation often more effective than filmwise condensation?",
            "correct": "It avoids a continuous insulating liquid film",
            "distractors": [
              "It eliminates latent heat",
              "It requires zero surface area",
              "It stops all vapour arrival"
            ],
            "reason": "Drop shedding exposes more surface and reduces condensate-film resistance.",
            "difficulty": "Medium"
          }
        ],
        "terms": [
          [
            "LMTD",
            "Logarithmic mean of terminal temperature differences"
          ],
          [
            "Effectiveness",
            "Actual heat transfer divided by maximum possible transfer"
          ],
          [
            "Critical heat flux",
            "Boiling threshold beyond which surface overheating can occur"
          ],
          [
            "Filmwise condensation",
            "Condensation producing a continuous liquid film"
          ]
        ]
      }
    ],
    "interview": [
      {
        "prompt": "What decides whether a metal part can be modeled as lumped during cooling?",
        "answer": "Compute Bi=h(V/A)/k and verify properties and boundary conditions. Small Bi means internal conduction equalizes temperature much faster than surface convection removes energy; if Bi is not small, use a spatial transient solution.",
        "follow": "Why does a highly conducting thin part often satisfy this?"
      },
      {
        "prompt": "When would you choose effectiveness–NTU rather than LMTD?",
        "answer": "Use effectiveness–NTU when inlet conditions, flow rates and exchanger UA are known but outlet temperatures are unknown. LMTD is direct when terminal temperatures and duty are specified; configuration corrections may still be needed.",
        "follow": "What is the physical meaning of Cmin?"
      }
    ]
  },
  {
    "id": "me-rac",
    "name": "Refrigeration and Air Conditioning",
    "scope": "Vapour-compression and absorption cycles, refrigerants, gas refrigeration, psychrometrics and air-conditioning processes",
    "sources": [
      "https://gate2026.iitg.ac.in/doc/GATE2026_Syllabus/ME_2026_Syllabus.pdf",
      "https://rac.gov.in/download/syllabus-drdo-mech.pdf",
      "https://www.isro.gov.in/ICRB_Recruitment13.html"
    ],
    "topics": [
      {
        "title": "Vapour-compression refrigeration cycle",
        "theory": "A basic vapour-compression refrigerator evaporates low-pressure refrigerant to absorb cooling load, compresses vapour to a higher pressure, condenses it to reject heat, and throttles liquid back to low pressure. The ideal compressor is isentropic, the condenser and evaporator have negligible pressure drops, and expansion is isenthalpic. Actual compression generates entropy and raises required work. Refrigerating effect is the evaporator enthalpy rise per kg; compressor work is the enthalpy rise through the compressor. A p–h diagram makes the throttle vertical and constant-pressure heat-transfer legs horizontal. Saturated-vapour suction and saturated-liquid condenser exit are idealizations.",
        "formula": "q_L=h₁−h₄; w_c=h₂−h₁; h₄=h₃; COP_R=(h₁−h₃)/(h₂−h₁)",
        "symbols": "1: compressor inlet; 2: compressor outlet; 3: condenser outlet; 4: expansion-valve outlet.",
        "derivation": "Apply the steady-flow first law to each component: evaporator has heat input, compressor work input, condenser heat output, and throttle equal enthalpies.",
        "example": {
          "problem": "A cycle has h₁=400, h₂=440, h₃=250 kJ/kg. Find COP and mass flow for 30 kW cooling.",
          "steps": [
            "h₄=h₃=250 kJ/kg; qL=400−250=150 kJ/kg.",
            "wc=440−400=40 kJ/kg; COP=150/40=3.75.",
            "ṁ=30/150=0.2 kg/s and compressor power=0.2×40=8 kW."
          ],
          "answer": "COP 3.75, flow 0.2 kg/s, input 8 kW."
        },
        "trap": "Expansion-valve cooling is not turbine work extraction; it is an irreversible isenthalpic pressure reduction.",
        "quiz": [
          {
            "question": "Which component absorbs the refrigeration load?",
            "correct": "Evaporator",
            "distractors": [
              "Compressor",
              "Condenser",
              "Expansion valve alone"
            ],
            "reason": "Low-pressure refrigerant evaporates while absorbing heat.",
            "difficulty": "Easy"
          },
          {
            "question": "With h₁=390, h₂=430 and h₃=h₄=230 kJ/kg, find COP.",
            "correct": "4",
            "distractors": [
              "2.5",
              "0.25",
              "5"
            ],
            "reason": "COP=(390−230)/(430−390)=160/40.",
            "difficulty": "Medium"
          },
          {
            "question": "What is the idealized expansion-valve process?",
            "correct": "Isenthalpic",
            "distractors": [
              "Isentropic",
              "Isothermal always",
              "Constant pressure"
            ],
            "reason": "With no work or heat and negligible speed changes, h₃=h₄.",
            "difficulty": "Medium"
          },
          {
            "question": "A unit cools at 18 kW with refrigerating effect 120 kJ/kg. Find refrigerant mass flow.",
            "correct": "0.15 kg/s",
            "distractors": [
              "6.67 kg/s",
              "2160 kg/s",
              "1.5 kg/s"
            ],
            "reason": "ṁ=QL/qL=18/120.",
            "difficulty": "Medium"
          },
          {
            "question": "At the same pressures, lower compressor isentropic efficiency usually changes COP how?",
            "correct": "It reduces COP",
            "distractors": [
              "It always doubles COP",
              "It leaves work unchanged",
              "It eliminates condenser load"
            ],
            "reason": "Actual compression work increases while cooling per kg is approximately unchanged.",
            "difficulty": "Medium"
          }
        ],
        "terms": [
          [
            "Evaporator",
            "Component where refrigerant absorbs cooling load"
          ],
          [
            "Condenser",
            "Component rejecting heat to a warmer sink"
          ],
          [
            "Refrigerating effect",
            "Cooling absorbed per kilogram of refrigerant"
          ],
          [
            "Expansion valve",
            "Flow restriction producing an isenthalpic pressure drop"
          ]
        ]
      },
      {
        "title": "Cycle modifications, subcooling and multistage systems",
        "theory": "Liquid subcooling lowers condenser-exit enthalpy and can increase evaporator refrigerating effect at fixed suction state. Suction superheating ensures dry vapour at the compressor, but its effect on COP depends on where heat is absorbed, refrigerant properties and added compressor work. Flash intercooling and multistage compression can reduce work for large pressure ratios and control discharge temperature. Cascade refrigeration couples separate cycles through an intermediate heat exchanger and permits different refrigerants for very low temperatures. An ideal-gas compressor with perfect intercooling between equal-ratio stages has minimum work at equal stage pressure ratios; refrigerant-cycle optimization may differ.",
        "formula": "q_L=h₁−h₃,sub; η_is,c=(h₂s−h₁)/(h₂−h₁); p_intermediate≈√(p_low p_high) under ideal equal-stage assumptions",
        "symbols": "h₂s: isentropic compressor outlet enthalpy at the discharge pressure.",
        "derivation": "Subcooling lowers h₃ and hence h₄ through an isenthalpic valve. Equal pressure-ratio optimum follows by differentiating summed ideal-gas stage work at fixed overall pressure ratio and equal inlet temperatures.",
        "example": {
          "problem": "At fixed suction h₁=410 and h₂=450 kJ/kg, subcooling lowers liquid h₃ from 260 to 250 kJ/kg. Find COP before and after, neglecting added subcooling power.",
          "steps": [
            "Compressor work remains 40 kJ/kg.",
            "Initial qL=410−260=150; COP=3.75.",
            "Subcooled qL=410−250=160; COP=4.00."
          ],
          "answer": "COP rises from 3.75 to 4.00 under the specified assumptions."
        },
        "trap": "Do not claim every suction-superheating arrangement improves COP; external suction-line heat adds no useful evaporator cooling.",
        "quiz": [
          {
            "question": "At fixed compressor inlet/outlet enthalpies, lowering liquid enthalpy before expansion does what?",
            "correct": "Increases refrigerating effect",
            "distractors": [
              "Decreases refrigerating effect",
              "Makes compressor work zero",
              "Raises expansion-valve work"
            ],
            "reason": "h₄ follows h₃, so h₁−h₄ increases.",
            "difficulty": "Medium"
          },
          {
            "question": "If ideal compressor enthalpy rise is 30 kJ/kg and actual rise is 40, find isentropic efficiency.",
            "correct": "75%",
            "distractors": [
              "133.3%",
              "25%",
              "70%"
            ],
            "reason": "Compressor isentropic efficiency is the minimum isentropic enthalpy rise divided by the actual enthalpy rise at the same outlet pressure. Thus η=30/40=0.75=75%. The inverse ratio would incorrectly exceed one.",
            "difficulty": "Medium"
          },
          {
            "question": "For ideal two-stage gas compression from 1 to 16 bar with perfect intercooling, what intermediate pressure minimizes work?",
            "correct": "4 bar",
            "distractors": [
              "8 bar",
              "2 bar",
              "15 bar"
            ],
            "reason": "pint=√(1×16)=4 bar.",
            "difficulty": "Medium"
          },
          {
            "question": "What connects two cycles in a cascade refrigerator?",
            "correct": "An intermediate heat exchanger",
            "distractors": [
              "A shared expansion valve necessarily",
              "A common refrigerant necessarily",
              "An open air duct"
            ],
            "reason": "The low-temperature condenser rejects heat to the high-temperature evaporator.",
            "difficulty": "Medium"
          },
          {
            "question": "Why is liquid carryover into a compressor undesirable?",
            "correct": "It can damage a compressor designed to compress vapour",
            "distractors": [
              "It always improves volumetric efficiency safely",
              "It removes all lubrication needs",
              "It makes pressure ratio zero"
            ],
            "reason": "Liquid is nearly incompressible and can cause slugging or mechanical damage.",
            "difficulty": "Medium"
          }
        ],
        "terms": [
          [
            "Subcooling",
            "Liquid cooling below its saturation temperature at pressure"
          ],
          [
            "Superheating",
            "Vapour heating above saturation temperature"
          ],
          [
            "Intercooling",
            "Cooling between compression stages"
          ],
          [
            "Cascade cycle",
            "Separate refrigeration cycles thermally coupled"
          ]
        ]
      },
      {
        "title": "Refrigerants, capacity and practical performance",
        "theory": "A refrigerant must suit the operating temperatures, pressures, compressor and materials. Latent heat, vapour density and transport properties affect equipment size and performance; safety classification, toxicity, flammability, environmental impact and regulation affect selection. A refrigerant’s name alone does not determine efficiency. A tonne of refrigeration is a rate of cooling, conventionally about 3.517 kW. Compressor volumetric efficiency compares actual suction volume rate with swept-volume rate; clearance and re-expansion affect reciprocating machines. Condenser fouling or poor airflow raises condensing temperature and typically increases work while reducing COP. Selection and servicing require manufacturer data and applicable local rules rather than a universal preferred fluid.",
        "formula": "1 TR≈3.517 kW; P=Q_L/COP; ṁ=η_v V̇_swept/v₁",
        "symbols": "ηv: volumetric efficiency; v₁: suction specific volume m³/kg.",
        "derivation": "Cooling rate is mass flow times refrigerating effect. Mass entering a positive-displacement compressor is actual suction volume flow divided by specific volume; actual flow is swept volume times volumetric efficiency.",
        "example": {
          "problem": "A 5 TR chiller has COP 4. Find cooling capacity and compressor power.",
          "steps": [
            "Cooling=5×3.517=17.585 kW.",
            "Input=17.585/4=4.396 kW.",
            "Heat rejection=17.585+4.396=21.981 kW."
          ],
          "answer": "17.585 kW cooling and about 4.40 kW input."
        },
        "trap": "TR is power, not stored energy. Environmental and safety properties must be checked for the actual refrigerant and installation.",
        "quiz": [
          {
            "question": "Approximately how much cooling is 1 tonne of refrigeration?",
            "correct": "3.517 kW",
            "distractors": [
              "1 kW",
              "1000 kW",
              "3.517 kJ"
            ],
            "reason": "TR is a cooling-rate unit.",
            "difficulty": "Easy"
          },
          {
            "question": "A 10 kW cooler uses 2.5 kW input. Find COP.",
            "correct": "4",
            "distractors": [
              "0.25",
              "7.5",
              "12.5"
            ],
            "reason": "COP=10/2.5.",
            "difficulty": "Medium"
          },
          {
            "question": "A compressor sweeps 0.01 m³/s with ηv=0.8 and suction v=0.04 m³/kg. Find mass flow.",
            "correct": "0.2 kg/s",
            "distractors": [
              "0.32 kg/s",
              "0.00032 kg/s",
              "2 kg/s"
            ],
            "reason": "ṁ=0.8×0.01/0.04.",
            "difficulty": "Medium"
          },
          {
            "question": "A fouled condenser usually changes condensing temperature how at the same load?",
            "correct": "It raises it",
            "distractors": [
              "It lowers it",
              "It forces it to absolute zero",
              "It cannot affect it"
            ],
            "reason": "More temperature difference is needed to reject heat through increased thermal resistance.",
            "difficulty": "Medium"
          },
          {
            "question": "Why is high latent heat alone insufficient to choose a refrigerant?",
            "correct": "Pressure, density, compatibility, safety and environmental constraints also matter",
            "distractors": [
              "Latent heat never affects design",
              "All refrigerants have identical safety properties",
              "Only colour determines choice"
            ],
            "reason": "Selection balances thermodynamic performance with equipment and installation constraints.",
            "difficulty": "Medium"
          }
        ],
        "terms": [
          [
            "Tonne of refrigeration",
            "Cooling capacity approximately 3.517 kW"
          ],
          [
            "Volumetric efficiency",
            "Actual suction volume rate divided by swept rate"
          ],
          [
            "Refrigerant compatibility",
            "Suitability for materials, lubricant and components"
          ],
          [
            "Condenser fouling",
            "Deposits or blockage that impede heat rejection"
          ]
        ]
      },
      {
        "title": "Absorption and reversed Brayton refrigeration",
        "theory": "An absorption refrigerator replaces a large vapour compressor with an absorber, liquid pump and generator. Heat drives refrigerant separation in the generator; absorption at low pressure and pumping of liquid solution provide pressure lift with little mechanical work. Water–lithium bromide uses water as refrigerant and typically serves above-freezing cooling; ammonia–water uses ammonia as refrigerant and can reach lower temperatures. A rectifier removes unwanted water vapour in ammonia systems. A reversed Brayton or Bell–Coleman cycle compresses gas, rejects heat, expands through a turbine and absorbs cooling; aircraft systems can use air because of availability and low mass.",
        "formula": "COP_abs=Q_L/(Q_generator+W_pump); COP_Brayton=(T₁−T₄)/[(T₂−T₁)−(T₃−T₄)]",
        "symbols": "Brayton states: 1 compressor inlet, 2 outlet, 3 turbine inlet after cooling, 4 turbine outlet; constant cp assumed.",
        "derivation": "Component first-law balances give cooling cp(T₁−T₄), compressor input cp(T₂−T₁), and expander output cp(T₃−T₄). Their ratio gives the gas-cycle COP.",
        "example": {
          "problem": "A reversed Brayton cycle has T₁=280, T₂=400, T₃=320, T₄=224 K. Find COP.",
          "steps": [
            "Cooling per cp unit=280−224=56 K.",
            "Net work per cp unit=(400−280)−(320−224)=120−96=24 K.",
            "COP=56/24=2.333."
          ],
          "answer": "COP≈2.33."
        },
        "trap": "Absorption COP cannot be compared with electric-compressor COP without accounting for the quality and source of the driving heat.",
        "quiz": [
          {
            "question": "What is the main energy input to a conventional absorption refrigerator?",
            "correct": "Generator heat",
            "distractors": [
              "Only a large vapour-compressor shaft input",
              "No energy input",
              "Evaporator work output"
            ],
            "reason": "Heat separates refrigerant in the generator.",
            "difficulty": "Easy"
          },
          {
            "question": "In water–LiBr absorption, which is refrigerant?",
            "correct": "Water",
            "distractors": [
              "Lithium bromide",
              "Air",
              "Lubricating oil"
            ],
            "reason": "LiBr acts as absorbent; water supplies the evaporation cooling.",
            "difficulty": "Medium"
          },
          {
            "question": "An absorber receives 7 kW cooling with 10 kW generator heat and negligible pump work. Find thermal COP.",
            "correct": "0.7",
            "distractors": [
              "1.43",
              "3",
              "17"
            ],
            "reason": "For an absorption refrigerator with negligible pump work, thermal COP is useful evaporator heat removal divided by generator heat input. Here COP=7 kW/10 kW=0.7. The ratio is dimensionless.",
            "difficulty": "Medium"
          },
          {
            "question": "What is the role of the expander in a reversed Brayton refrigerator?",
            "correct": "Cool the gas while recovering some work",
            "distractors": [
              "Condense all air",
              "Replace the absorber",
              "Add heat at constant pressure"
            ],
            "reason": "Gas expansion reduces temperature and supplies turbine work.",
            "difficulty": "Medium"
          },
          {
            "question": "Why is a rectifier used in an ammonia–water system?",
            "correct": "To reduce water carried with ammonia vapour",
            "distractors": [
              "To increase salt concentration in LiBr",
              "To convert AC electricity",
              "To replace the evaporator"
            ],
            "reason": "The generator vapour can contain water; rectification improves ammonia purity.",
            "difficulty": "Medium"
          }
        ],
        "terms": [
          [
            "Absorber",
            "Component dissolving low-pressure refrigerant in absorbent"
          ],
          [
            "Generator",
            "Heat-driven component releasing refrigerant from solution"
          ],
          [
            "Rectifier",
            "Device improving ammonia vapour purity"
          ],
          [
            "Reversed Brayton",
            "Gas refrigeration cycle with compression and turbine expansion"
          ]
        ]
      },
      {
        "title": "Psychrometric properties and moist-air balances",
        "theory": "Moist air is modeled as a mixture of dry air and water vapour. Humidity ratio is vapour mass per kg of dry air, while relative humidity is vapour partial pressure divided by saturation pressure at the same dry-bulb temperature. Dew point is the temperature at which cooling at fixed humidity ratio first reaches saturation. Wet-bulb temperature reflects evaporative cooling and is below dry bulb except at saturation. At moderate pressures, moist-air enthalpy per kg dry air can be approximated from dry-bulb temperature and humidity ratio. Dry-air mass is the conserved basis for mixing and coil balances; total moist-air mass changes when water is added or removed.",
        "formula": "ω=0.622 p_v/(p−p_v); φ=p_v/p_sat(T_db); h≈1.005T_db+ω(2500+1.88T_db) kJ/kg dry air",
        "symbols": "T_db is °C only in this empirical enthalpy formula; p values use the same absolute pressure units.",
        "derivation": "Ideal-gas partial-pressure ratios give water-vapour to dry-air mass ratio using the molecular-mass ratio 18/28.97≈0.622. Sum dry-air sensible enthalpy and vapour enthalpy to obtain h.",
        "example": {
          "problem": "At total pressure 100 kPa, vapour partial pressure is 2 kPa and dry bulb 30°C. Find humidity ratio and approximate enthalpy.",
          "steps": [
            "ω=0.622×2/(100−2)=0.012694 kg/kg dry air.",
            "h=1.005×30+0.012694(2500+1.88×30).",
            "h≈30.15+32.45=62.60 kJ/kg dry air."
          ],
          "answer": "ω≈0.01269 kg/kg dry air; h≈62.6 kJ/kg dry air."
        },
        "trap": "Relative humidity and humidity ratio are different. Sensible heating lowers relative humidity at fixed humidity ratio.",
        "quiz": [
          {
            "question": "What is humidity ratio?",
            "correct": "Water-vapour mass per mass of dry air",
            "distractors": [
              "Vapour pressure divided by saturation pressure",
              "Water mass per total liquid mass",
              "Wet bulb divided by dry bulb"
            ],
            "reason": "The dry-air mass basis is conserved during common HVAC processes.",
            "difficulty": "Easy"
          },
          {
            "question": "Air has vapour pressure 1.5 kPa and saturation pressure 3 kPa. Find relative humidity.",
            "correct": "50%",
            "distractors": [
              "200%",
              "1.5%",
              "4.5%"
            ],
            "reason": "φ=pv/psat=1.5/3.",
            "difficulty": "Medium"
          },
          {
            "question": "During sensible heating without moisture addition, what happens to humidity ratio?",
            "correct": "It stays constant",
            "distractors": [
              "It increases",
              "It decreases",
              "It must become zero"
            ],
            "reason": "Water and dry-air masses are unchanged.",
            "difficulty": "Medium"
          },
          {
            "question": "At saturation, how do dry-bulb, wet-bulb and dew-point temperatures compare?",
            "correct": "They are equal",
            "distractors": [
              "Dry bulb is always 10 K higher",
              "Dew point exceeds dry bulb",
              "Wet bulb is zero"
            ],
            "reason": "At saturation no evaporative temperature depression remains.",
            "difficulty": "Medium"
          },
          {
            "question": "Two equal dry-air flows with ω=0.01 and 0.02 mix adiabatically. Find mixed humidity ratio.",
            "correct": "0.015",
            "distractors": [
              "0.03",
              "0.005",
              "0.01"
            ],
            "reason": "The vapour mass balance gives the dry-air-flow-weighted average.",
            "difficulty": "Medium"
          }
        ],
        "terms": [
          [
            "Humidity ratio",
            "Vapour mass divided by dry-air mass"
          ],
          [
            "Relative humidity",
            "Vapour partial pressure divided by saturation pressure"
          ],
          [
            "Dew point",
            "Temperature of incipient saturation at fixed moisture content"
          ],
          [
            "Wet bulb",
            "Temperature associated with evaporative cooling of a wetted sensor"
          ]
        ]
      },
      {
        "title": "Air-conditioning processes, coils and cooling loads",
        "theory": "Sensible heating or cooling changes dry-bulb temperature without changing humidity ratio until condensation begins. Cooling below the entering-air dew point removes moisture, so the coil handles both sensible and latent load. Adiabatic evaporative humidification approximately follows constant enthalpy under common HVAC assumptions. Mixing follows dry-air, vapour and energy balances. Sensible heat factor is sensible load divided by total sensible-plus-latent load. Coil bypass factor expresses how far leaving air remains from the apparatus dew-point state on the process line. Real load calculations include ventilation, infiltration, people, equipment, solar and envelope gains, with time dependence and design conditions stated.",
        "formula": "SHF=Q_s/(Q_s+Q_l); Q_total=ṁ_da(h_in−h_out); BF=(T_out−T_ADP)/(T_in−T_ADP)",
        "symbols": "ṁ_da: dry-air mass flow; ADP: apparatus dew point; BF assumes a straight coil process line.",
        "derivation": "A dry-air-basis steady energy balance gives coil load from enthalpy difference; the humidity-ratio change gives condensate rate ṁ_da(ωin−ωout). The bypass model mixes a fraction of untreated air with air at ADP.",
        "example": {
          "problem": "Air enters a cooling coil at 30°C and leaves at 18°C; ADP=10°C. Dry-air flow is 2 kg/s and enthalpy drops from 70 to 45 kJ/kg. Find bypass factor and total load.",
          "steps": [
            "BF=(18−10)/(30−10)=8/20=0.4.",
            "Total cooling=2×(70−45)=50 kW.",
            "This load includes sensible and latent effects represented by enthalpy change."
          ],
          "answer": "BF=0.4 and coil load=50 kW."
        },
        "trap": "Dry-bulb temperature drop alone does not capture latent cooling when condensation occurs.",
        "quiz": [
          {
            "question": "An air-conditioner removes 8 kW sensible and 2 kW latent heat. Find sensible heat factor.",
            "correct": "0.8",
            "distractors": [
              "0.2",
              "4",
              "1.25"
            ],
            "reason": "SHF=8/(8+2).",
            "difficulty": "Medium"
          },
          {
            "question": "Which process is approximately constant enthalpy in a simple air washer with negligible external heat?",
            "correct": "Adiabatic evaporative humidification",
            "distractors": [
              "Electric resistance heating",
              "Dry sensible cooling",
              "Isothermal compression"
            ],
            "reason": "Water evaporation takes sensible heat from air while adding vapour enthalpy.",
            "difficulty": "Medium"
          },
          {
            "question": "A coil has Tin=35°C, Tout=20°C and ADP=15°C. What is bypass factor?",
            "correct": "0.25",
            "distractors": [
              "0.75",
              "0.5",
              "4"
            ],
            "reason": "BF=(20−15)/(35−15)=5/20.",
            "difficulty": "Medium"
          },
          {
            "question": "At 1 kg/s dry air, humidity ratio falls from 0.014 to 0.009. Find condensate rate.",
            "correct": "0.005 kg/s",
            "distractors": [
              "0.023 kg/s",
              "0.5 kg/s",
              "5 kg/s"
            ],
            "reason": "Condensate=ṁda(ωin−ωout).",
            "difficulty": "Medium"
          },
          {
            "question": "When must a cooling coil dehumidify the entering air?",
            "correct": "When the air contacts a surface below its dew point",
            "distractors": [
              "Whenever any sensible cooling occurs",
              "Only above boiling temperature",
              "Only at zero airflow"
            ],
            "reason": "Below dew point the water-vapour partial pressure exceeds local saturation pressure and condensation occurs.",
            "difficulty": "Medium"
          }
        ],
        "terms": [
          [
            "Sensible heat factor",
            "Sensible fraction of total cooling load"
          ],
          [
            "Apparatus dew point",
            "Ideal saturated coil-surface endpoint of a cooling process"
          ],
          [
            "Bypass factor",
            "Fractional departure of leaving air from the ADP state"
          ],
          [
            "Latent load",
            "Cooling associated with moisture removal"
          ]
        ]
      }
    ],
    "interview": [
      {
        "prompt": "Does superheating always improve refrigeration COP?",
        "answer": "No. It can increase useful evaporator effect if heat is absorbed inside the cooled space, but also raises compressor work and changes suction density. External suction-line heating does not provide useful cooling. Evaluate refrigerant enthalpies and compressor behavior.",
        "follow": "How does subcooling change refrigerating effect?"
      },
      {
        "prompt": "Why does a room cooler sometimes collect water?",
        "answer": "If its coil surface is below the incoming air dew point, water vapour condenses. The removed latent heat adds to the sensible cooling duty, and the condensate must be drained safely.",
        "follow": "What happens to humidity ratio across such a coil?"
      }
    ]
  },
  {
    "id": "me-power",
    "name": "Power Plant Engineering",
    "scope": "Steam and gas cycles, boilers, condensers, compressors, propulsion and combined-cycle performance",
    "sources": [
      "https://gate2026.iitg.ac.in/doc/GATE2026_Syllabus/ME_2026_Syllabus.pdf",
      "https://rac.gov.in/download/syllabus-drdo-mech.pdf",
      "https://www.isro.gov.in/ICRB_Recruitment13.html"
    ],
    "topics": [
      {
        "title": "Rankine steam cycle and steam-plant components",
        "theory": "The ideal Rankine cycle pumps saturated liquid from condenser pressure to boiler pressure, adds heat at high pressure, expands steam isentropically in a turbine, and rejects heat in a condenser. Liquid pump work is small because liquid specific volume is small. A condenser lowers exhaust pressure, increasing turbine work, but very low pressure can worsen exhaust moisture and enlarge equipment. Real turbine and pump efficiencies alter outlet enthalpies. Boiler efficiency compares heat transferred to working fluid with fuel energy input, while cycle efficiency compares net shaft work with working-fluid heat input; these are different boundaries.",
        "formula": "w_t=h₃−h₄; w_p≈v_f(p₂−p₁); q_in=h₃−h₂; η_th=(w_t−w_p)/q_in",
        "symbols": "States 1 condenser exit, 2 pump exit, 3 boiler exit, 4 turbine exit; vΔp gives kJ/kg with v in m³/kg and Δp in kPa.",
        "derivation": "Use the steady-flow first law in each component. For an incompressible reversible pump, dh=vdp, giving pump work vΔp. Net work is turbine output minus pump input.",
        "example": {
          "problem": "A Rankine cycle has h₁=200, h₂=210, h₃=3200 and h₄=2200 kJ/kg. Find thermal efficiency.",
          "steps": [
            "Turbine work=3200−2200=1000 kJ/kg; pump work=210−200=10.",
            "Heat input=3200−210=2990 kJ/kg.",
            "Net work=990 kJ/kg; η=990/2990=0.3311."
          ],
          "answer": "33.11%."
        },
        "trap": "Do not neglect pump work without stating it, and do not use boiler fuel input as cycle heat input unless boiler losses are included.",
        "quiz": [
          {
            "question": "What is the ideal Rankine pump inlet state?",
            "correct": "Saturated liquid at condenser pressure",
            "distractors": [
              "Superheated vapour",
              "Dry saturated steam at boiler pressure",
              "Two-phase steam deliberately"
            ],
            "reason": "Liquid pumping minimizes compression work.",
            "difficulty": "Easy"
          },
          {
            "question": "A liquid pump has v=0.001 m³/kg and raises pressure by 5000 kPa. Find ideal specific work.",
            "correct": "5 kJ/kg",
            "distractors": [
              "5000 kJ/kg",
              "0.005 kJ/kg",
              "50 kJ/kg"
            ],
            "reason": "w=vΔp=0.001×5000.",
            "difficulty": "Medium"
          },
          {
            "question": "If turbine output is 800 kJ/kg, pump input 10 and heat input 2000, find cycle efficiency.",
            "correct": "39.5%",
            "distractors": [
              "40.5%",
              "25%",
              "80%"
            ],
            "reason": "η=(800−10)/2000.",
            "difficulty": "Medium"
          },
          {
            "question": "What does a condenser do in a steam plant?",
            "correct": "Rejects heat and returns exhaust steam to liquid",
            "distractors": [
              "Adds high-pressure heat",
              "Compresses vapour to boiler pressure",
              "Generates shaft work"
            ],
            "reason": "It closes the water/steam loop by condensation.",
            "difficulty": "Medium"
          },
          {
            "question": "Why can lowering condenser pressure have a practical limit?",
            "correct": "Exhaust moisture and equipment size may become unacceptable",
            "distractors": [
              "It always reduces ideal turbine work",
              "It makes pump work negative",
              "It eliminates all heat rejection"
            ],
            "reason": "Lower-pressure expansion can increase wetness and requires large low-pressure flow areas.",
            "difficulty": "Medium"
          }
        ],
        "terms": [
          [
            "Rankine cycle",
            "Vapour power cycle with liquid pumping"
          ],
          [
            "Boiler",
            "Component adding heat to produce high-pressure steam"
          ],
          [
            "Condenser",
            "Heat-rejection component converting vapour to liquid"
          ],
          [
            "Pump work",
            "Energy input required to raise liquid pressure"
          ]
        ]
      },
      {
        "title": "Superheat, reheat and regenerative feed heating",
        "theory": "Superheating increases turbine-inlet temperature and often reduces exhaust moisture. Reheat divides expansion into stages with intermediate constant-pressure heating; it improves dryness and can improve efficiency depending on reheat pressure and temperatures. Regeneration bleeds some turbine steam to warm feedwater, raising average heat-addition temperature. An open feedwater heater mixes streams at the same pressure; a closed heater transfers heat across a surface without mixing. Bleeding reduces downstream turbine mass flow, so a correct work balance accounts for each stream separately. Reheat and regeneration are distinct changes and may be combined.",
        "formula": "y h_bleed+(1−y)h_feed=h_mix for an ideal open heater; y=(h_mix−h_feed)/(h_bleed−h_feed)",
        "symbols": "y: fraction of boiler flow extracted to an open heater; all heater streams at common pressure.",
        "derivation": "Mass conservation gives y+(1−y)=1 on a unit-boiler-flow basis. The adiabatic no-work energy balance then gives the bleed fraction; turbine stages use their respective remaining mass fractions.",
        "example": {
          "problem": "An ideal open heater receives bleed steam at 2800 kJ/kg and pumped feed at 200 kJ/kg. It discharges at 600 kJ/kg. Find bleed fraction.",
          "steps": [
            "Balance y×2800+(1−y)×200=600.",
            "2600y=400.",
            "y=400/2600=0.15385."
          ],
          "answer": "15.38% of boiler mass flow."
        },
        "trap": "Do not let the full boiler flow expand through stages after steam extraction.",
        "quiz": [
          {
            "question": "What is the principal moisture benefit of reheat?",
            "correct": "It raises steam temperature between expansion stages",
            "distractors": [
              "It removes the condenser",
              "It keeps all expansion isothermal",
              "It pumps wet steam"
            ],
            "reason": "Reheating improves the quality of the final exhaust.",
            "difficulty": "Medium"
          },
          {
            "question": "An open heater mixes streams at which pressure condition?",
            "correct": "A common pressure",
            "distractors": [
              "Arbitrary unequal pressures with no pressure-changing devices",
              "Always atmospheric pressure",
              "Zero pressure"
            ],
            "reason": "Streams entering a mixing chamber must be brought to the heater pressure.",
            "difficulty": "Medium"
          },
          {
            "question": "With hbleed=3000, hfeed=300 and hmix=570 kJ/kg, find bleed fraction.",
            "correct": "0.1",
            "distractors": [
              "0.9",
              "0.19",
              "0.3"
            ],
            "reason": "y=(570−300)/(3000−300)=270/2700.",
            "difficulty": "Medium"
          },
          {
            "question": "Why can regeneration improve cycle efficiency?",
            "correct": "It raises the mean temperature of external heat addition",
            "distractors": [
              "It increases total boiler mass automatically",
              "It destroys entropy deliberately",
              "It makes turbine work independent of flow"
            ],
            "reason": "Preheating feedwater reduces low-temperature external heating.",
            "difficulty": "Medium"
          },
          {
            "question": "How does an ideal closed feedwater heater differ from an open one?",
            "correct": "Streams exchange heat without direct mixing",
            "distractors": [
              "It must use identical mass flows",
              "It performs shaft work",
              "It cannot heat liquid"
            ],
            "reason": "A heat-transfer surface separates extraction steam and feedwater.",
            "difficulty": "Medium"
          }
        ],
        "terms": [
          [
            "Reheat",
            "Intermediate heating between turbine expansion stages"
          ],
          [
            "Regeneration",
            "Feed heating using extracted turbine steam"
          ],
          [
            "Open heater",
            "Direct-contact feedwater mixing device"
          ],
          [
            "Closed heater",
            "Surface heat exchanger for feedwater heating"
          ]
        ]
      },
      {
        "title": "Brayton cycle, regeneration and combined cycles",
        "theory": "An ideal Brayton cycle compresses air isentropically, adds heat at constant pressure, expands gas isentropically and rejects heat at constant pressure. For a calorically perfect gas its ideal efficiency depends on pressure ratio. Actual compressor and turbine efficiencies lower net work. A regenerator transfers turbine-exhaust energy to compressor discharge when exhaust is hotter, reducing fuel needed for the same turbine-inlet temperature. Intercooling reduces compressor work; reheating raises turbine work, but neither alone guarantees improved thermal efficiency. A combined cycle uses high-temperature gas-turbine exhaust in a heat-recovery steam generator to power a steam bottoming cycle.",
        "formula": "η_B=1−1/r_p^[(γ−1)/γ]; w_net=cp[(T₃−T₄)−(T₂−T₁)]",
        "symbols": "rp: compressor pressure ratio; constant cp and γ and ideal components assumed in η_B.",
        "derivation": "Use isentropic temperature ratios T₂/T₁=T₃/T₄=rp^((γ−1)/γ), then combine heat-input and heat-output temperature differences.",
        "example": {
          "problem": "An ideal air Brayton cycle has rp=16 and γ=1.4. Find thermal efficiency.",
          "steps": [
            "Exponent=(γ−1)/γ=2/7.",
            "rp^(2/7)=16^(2/7)≈2.2082.",
            "η=1−1/2.2082≈0.5471."
          ],
          "answer": "54.71% under ideal assumptions."
        },
        "trap": "Do not assume regeneration helps if turbine exhaust is colder than compressor outlet.",
        "quiz": [
          {
            "question": "In an ideal Brayton cycle, heat addition occurs at what condition?",
            "correct": "Constant pressure",
            "distractors": [
              "Constant volume",
              "Constant entropy",
              "Constant enthalpy"
            ],
            "reason": "The ideal combustor is modeled as constant-pressure heat addition.",
            "difficulty": "Easy"
          },
          {
            "question": "A turbine gives 500 kJ/kg while the compressor requires 300. Find back-work ratio.",
            "correct": "0.6",
            "distractors": [
              "0.4",
              "1.667",
              "0.2"
            ],
            "reason": "Back-work ratio is compressor work divided by turbine work.",
            "difficulty": "Medium"
          },
          {
            "question": "When can a Brayton regenerator preheat compressor discharge?",
            "correct": "When turbine exhaust is hotter than compressor discharge",
            "distractors": [
              "When exhaust is colder",
              "Only when pressure ratio is zero",
              "Only when fuel input is zero"
            ],
            "reason": "Useful heat transfer requires a favorable temperature difference.",
            "difficulty": "Medium"
          },
          {
            "question": "What does an HRSG recover in a combined cycle?",
            "correct": "Gas-turbine exhaust heat to generate steam",
            "distractors": [
              "Only compressor leakage",
              "Condenser vacuum work",
              "Nuclear fuel directly"
            ],
            "reason": "A heat-recovery steam generator supplies the bottoming steam cycle.",
            "difficulty": "Medium"
          },
          {
            "question": "What is a primary effect of ideal intercooling?",
            "correct": "Lower compressor work for a given overall pressure ratio",
            "distractors": [
              "Higher compression inlet temperature",
              "Zero heat rejection",
              "No requirement for an intercooler"
            ],
            "reason": "Cooling between stages reduces specific volume and compression work.",
            "difficulty": "Medium"
          }
        ],
        "terms": [
          [
            "Brayton cycle",
            "Constant-pressure gas-turbine power cycle"
          ],
          [
            "Back-work ratio",
            "Compressor input divided by turbine output"
          ],
          [
            "Regenerator",
            "Exchanger using exhaust to preheat compressed air"
          ],
          [
            "Combined cycle",
            "Gas and steam cycles thermally coupled for power"
          ]
        ]
      },
      {
        "title": "Compressors and multistage compression",
        "theory": "A reciprocating compressor traps gas, compresses it and discharges through valves. Clearance gas re-expands and reduces fresh intake, making volumetric efficiency sensitive to pressure ratio. Isothermal compression is the minimum-work reversible process between specified pressures when heat can be removed continuously. Isentropic compression is adiabatic and reversible. A polytropic model represents intermediate heat transfer. Multiple stages with intercooling reduce work and discharge temperature. With perfect intercooling to the same inlet temperature and equal stage efficiencies, minimum work occurs at equal pressure ratios; pressure losses and real properties shift the optimum. Rotary dynamic compressors use impellers or axial blade rows and may encounter surge or choke.",
        "formula": "w_poly=[n/(n−1)]RT₁[(p₂/p₁)^((n−1)/n)−1]; w_iso=RT₁ ln(p₂/p₁); ηv≈1+C−C r_p^(1/n)",
        "symbols": "C: clearance-volume/swept-volume ratio; idealized ηv neglects valve and heating losses.",
        "derivation": "For reversible steady compression use w_in=∫vdp and pv^n=constant. Integrating gives the polytropic expression. Clearance gas expansion determines lost swept volume in the volumetric-efficiency estimate.",
        "example": {
          "problem": "Air is compressed isothermally from 1 to 8 bar at 300 K, R=0.287 kJ/(kg·K). Find minimum specific input.",
          "steps": [
            "Absolute pressure ratio is 8.",
            "w=RT ln rp=0.287×300×ln 8.",
            "w=86.1×2.07944≈179.04 kJ/kg."
          ],
          "answer": "179.0 kJ/kg."
        },
        "trap": "Use absolute pressure ratio. Equal intermediate pressures are not equal stage pressure ratios.",
        "quiz": [
          {
            "question": "For the same inlet state and pressure ratio, which reversible gas-compression process has minimum work with heat rejection allowed?",
            "correct": "Isothermal",
            "distractors": [
              "Isentropic",
              "Constant volume with no flow",
              "Adiabatic irreversible"
            ],
            "reason": "Maintaining low temperature minimizes specific volume during pressure rise.",
            "difficulty": "Medium"
          },
          {
            "question": "For compression from 1 to 9 bar in two ideal perfectly intercooled stages, find intermediate pressure.",
            "correct": "3 bar",
            "distractors": [
              "5 bar",
              "4.5 bar",
              "8 bar"
            ],
            "reason": "Equal ratios require pint=√(1×9).",
            "difficulty": "Medium"
          },
          {
            "question": "A compressor has C=0.05, rp=4 and n=1. Find ideal volumetric efficiency.",
            "correct": "0.85",
            "distractors": [
              "0.95",
              "1.2",
              "0.2"
            ],
            "reason": "ηv=1+0.05−0.05×4=0.85.",
            "difficulty": "Medium"
          },
          {
            "question": "What is surge in a dynamic compressor?",
            "correct": "An unstable low-flow operating condition with strong flow/pressure oscillation",
            "distractors": [
              "Normal incompressible laminar flow",
              "A fixed geometric clearance",
              "Ideal isothermal operation"
            ],
            "reason": "Surge is a system-level instability near the low-flow boundary.",
            "difficulty": "Medium"
          },
          {
            "question": "What does intercooling do to gas entering the next stage?",
            "correct": "Reduces its temperature and specific volume at the given pressure",
            "distractors": [
              "Raises its entropy to infinity",
              "Eliminates all stage work",
              "Makes pressure atmospheric necessarily"
            ],
            "reason": "Cooler denser gas requires less compression work.",
            "difficulty": "Medium"
          }
        ],
        "terms": [
          [
            "Clearance ratio",
            "Clearance volume divided by swept volume"
          ],
          [
            "Intercooler",
            "Heat exchanger cooling gas between stages"
          ],
          [
            "Surge",
            "Unstable compressor-system flow oscillation"
          ],
          [
            "Polytropic compression",
            "Pressure-volume path modeled with an effective exponent"
          ]
        ]
      },
      {
        "title": "Jet propulsion and nozzle thrust",
        "theory": "A gas-turbine jet engine compresses air, adds fuel and heat, expands enough gas through a turbine to drive the compressor, then accelerates exhaust through a nozzle. Net thrust is the difference between outgoing and incoming axial momentum plus exit pressure force. Fuel mass may matter in precise thrust calculations. Propulsive efficiency describes how efficiently jet mechanical energy creates useful thrust power; for an ideal pressure-matched jet neglecting fuel mass, it increases as jet speed approaches flight speed for a given thrust provided adequate mass flow is available. Thermal and propulsive efficiencies multiply to overall efficiency. Specific fuel consumption is fuel flow per unit thrust or shaft power, with its basis stated.",
        "formula": "F=ṁ_eV_e−ṁ_aV₀+(p_e−p₀)A_e; P_thrust=FV₀; η_prop≈2V₀/(V_e+V₀)",
        "symbols": "V₀: flight speed; Ve: exhaust speed; pressure term uses consistent absolute pressures.",
        "derivation": "Apply steady axial momentum balance to an engine control volume. Useful aircraft power is net force times flight speed. Compare it with the stream kinetic-energy increase to derive ideal propulsive efficiency.",
        "example": {
          "problem": "An ideal pressure-matched jet ingests 20 kg/s at flight speed 200 m/s and exhausts at 500 m/s, neglecting fuel mass. Find thrust and propulsive efficiency.",
          "steps": [
            "F=20×(500−200)=6000 N.",
            "Useful power=6000×200=1.2 MW.",
            "ηprop=2×200/(500+200)=0.5714."
          ],
          "answer": "6 kN thrust and 57.14% propulsive efficiency."
        },
        "trap": "Static thrust can be positive while useful propulsive power FV₀ is zero at zero flight speed.",
        "quiz": [
          {
            "question": "A pressure-matched jet has flow 10 kg/s and speed increase 250 m/s. Find thrust, neglecting fuel mass.",
            "correct": "2500 N",
            "distractors": [
              "25 N",
              "250 N",
              "40 N"
            ],
            "reason": "F=ṁΔV=10×250.",
            "difficulty": "Medium"
          },
          {
            "question": "What extra thrust term is required if nozzle exit pressure differs from ambient?",
            "correct": "(pe−p0)Ae",
            "distractors": [
              "pe/p0",
              "ρgH",
              "ṁcpT"
            ],
            "reason": "The net exit pressure traction contributes pressure thrust.",
            "difficulty": "Medium"
          },
          {
            "question": "At V₀=0, what is useful propulsive power FV₀?",
            "correct": "Zero",
            "distractors": [
              "Equal to jet kinetic power",
              "Infinite",
              "Negative always"
            ],
            "reason": "A static engine may have thrust but no vehicle translational power.",
            "difficulty": "Medium"
          },
          {
            "question": "For Ve=3V₀ in the ideal matched-jet model, what is propulsive efficiency?",
            "correct": "0.5",
            "distractors": [
              "0.75",
              "1",
              "0.333"
            ],
            "reason": "ηp=2V₀/(3V₀+V₀)=1/2.",
            "difficulty": "Medium"
          },
          {
            "question": "What is the main role of the turbine in a simple turbojet?",
            "correct": "Supply compressor and accessory shaft work",
            "distractors": [
              "Directly push the aircraft through wheel torque",
              "Condense the exhaust",
              "Remove all exhaust kinetic energy"
            ],
            "reason": "The turbine drives the compressor, leaving energy for nozzle acceleration.",
            "difficulty": "Medium"
          }
        ],
        "terms": [
          [
            "Momentum thrust",
            "Force from exhaust and inlet momentum difference"
          ],
          [
            "Pressure thrust",
            "Force due to nozzle exit-to-ambient pressure difference"
          ],
          [
            "Propulsive efficiency",
            "Useful thrust power divided by jet mechanical-energy rate"
          ],
          [
            "Specific fuel consumption",
            "Fuel rate per unit thrust or shaft output"
          ]
        ]
      },
      {
        "title": "Boilers, draught, condensers and plant economics",
        "theory": "Boilers transfer combustion energy to water and steam. Fire-tube designs route hot gas through tubes; water-tube designs route pressurized water/steam within tubes and are suited to high pressure and capacity. Economizers preheat feedwater, superheaters raise steam temperature and air preheaters warm combustion air. Draught moves combustion air and products through the plant and may be natural or fan assisted. A condenser requires cooling and removal of noncondensable gases. Plant load factor compares average load with maximum demand; capacity factor uses rated capacity; diversity factor compares sum of individual peaks with the coincident peak. Heat rate is fuel-energy input per electric output, so a lower heat rate means higher efficiency when boundaries agree.",
        "formula": "η_elec=3600/heat_rate for heat_rate in kJ/kWh; load_factor=average_load/maximum_demand; capacity_factor=energy/(rated_power×time)",
        "symbols": "Fuel basis, gross/net electric output and time window must be declared.",
        "derivation": "One kWh equals 3600 kJ. Divide useful output energy by fuel energy per kWh to obtain efficiency. Load and capacity factors are direct energy/time ratios.",
        "example": {
          "problem": "A plant generates 120 MWh in 24 h, has maximum demand 8 MW and rating 10 MW. Its heat rate is 9000 kJ/kWh. Find load factor, capacity factor and efficiency.",
          "steps": [
            "Average load=120/24=5 MW.",
            "Load factor=5/8=0.625; capacity factor=5/10=0.5.",
            "Efficiency=3600/9000=0.4."
          ],
          "answer": "62.5% load factor, 50% capacity factor, 40% electrical efficiency."
        },
        "trap": "Capacity factor and thermal efficiency describe different things; high utilization does not imply high conversion efficiency.",
        "quiz": [
          {
            "question": "What does an economizer heat?",
            "correct": "Boiler feedwater",
            "distractors": [
              "Only turbine blades",
              "Only cooling-tower air",
              "Generator windings"
            ],
            "reason": "It recovers flue-gas heat into feedwater.",
            "difficulty": "Easy"
          },
          {
            "question": "A plant heat rate is 12,000 kJ/kWh. Find electrical efficiency.",
            "correct": "30%",
            "distractors": [
              "33.3%",
              "12%",
              "70%"
            ],
            "reason": "η=3600/12000=0.30.",
            "difficulty": "Medium"
          },
          {
            "question": "Average demand is 6 MW and maximum demand is 10 MW. Find load factor.",
            "correct": "0.6",
            "distractors": [
              "1.667",
              "4",
              "0.4"
            ],
            "reason": "Load factor=average/maximum.",
            "difficulty": "Medium"
          },
          {
            "question": "Which boiler type carries water inside tubes?",
            "correct": "Water-tube",
            "distractors": [
              "Fire-tube",
              "Shell-side gas-only by definition",
              "Air preheater"
            ],
            "reason": "The name identifies the fluid inside tubes.",
            "difficulty": "Easy"
          },
          {
            "question": "Why must noncondensable gases be removed from a steam condenser?",
            "correct": "They impair heat transfer and raise effective condenser pressure",
            "distractors": [
              "They supply useful turbine work",
              "They improve vacuum automatically",
              "They condense at every steam temperature"
            ],
            "reason": "Gas accumulation forms resistance and contributes partial pressure.",
            "difficulty": "Medium"
          }
        ],
        "terms": [
          [
            "Economizer",
            "Flue-gas exchanger preheating feedwater"
          ],
          [
            "Draught",
            "Pressure difference driving furnace airflow"
          ],
          [
            "Heat rate",
            "Fuel-energy input per electrical energy output"
          ],
          [
            "Capacity factor",
            "Actual energy divided by continuous rated-capacity energy"
          ]
        ]
      }
    ],
    "interview": [
      {
        "prompt": "Why is gas-turbine compressor work a major design concern?",
        "answer": "A large fraction of turbine output drives the compressor, so compressor inefficiency strongly reduces net output. Pressure ratio, inlet temperature, intercooling and component matching all affect back-work ratio and net cycle efficiency.",
        "follow": "How does a steam Rankine pump compare?"
      },
      {
        "prompt": "Why are steam-cycle regeneration and reheat used together?",
        "answer": "Reheat helps manage exhaust moisture and expansion work; regeneration raises feedwater temperature and the average external heat-addition temperature. They solve different limitations, and their mass/energy balances must account for extraction flows.",
        "follow": "What mass flow passes through the low-pressure turbine after bleed?"
      }
    ]
  },
  {
    "id": "me-engines",
    "name": "Internal Combustion Engines",
    "scope": "Air-standard cycles, engine performance, combustion, fuels, gas exchange and emissions",
    "sources": [
      "https://gate2026.iitg.ac.in/doc/GATE2026_Syllabus/ME_2026_Syllabus.pdf",
      "https://rac.gov.in/download/syllabus-drdo-mech.pdf",
      "https://www.isro.gov.in/ICRB_Recruitment13.html"
    ],
    "topics": [
      {
        "title": "Otto, Diesel and dual air-standard cycles",
        "theory": "Air-standard analysis replaces combustion products with an ideal-gas working fluid and combustion with heat addition. The Otto cycle has constant-volume heat addition and models spark-ignition-cycle trends. The Diesel cycle has constant-pressure heat addition and introduces a cutoff ratio. The dual cycle splits heat addition between constant-volume and constant-pressure portions. Compression and expansion are isentropic in these ideal models. Otto efficiency depends only on compression ratio and γ under cold-air assumptions. Comparisons must state what is held equal: equal compression ratio and equal heat input are different from equal peak pressure and temperature. Real engines have variable properties, heat loss, finite combustion time and pumping loss.",
        "formula": "η_Otto=1−1/r^(γ−1); η_Diesel=1−[(r_c^γ−1)/(γ(r_c−1)r^(γ−1))]",
        "symbols": "r: maximum/minimum cylinder volume; rc: Diesel cutoff volume ratio; γ: constant heat-capacity ratio.",
        "derivation": "Isentropic relations link temperatures at compression and expansion endpoints. Heat transfer is cvΔT for Otto constant-volume legs and cpΔT for Diesel constant-pressure addition; insert them in 1−Qout/Qin.",
        "example": {
          "problem": "An ideal Otto cycle has r=8 and γ=1.4. Find thermal efficiency.",
          "steps": [
            "r^(γ−1)=8^0.4≈2.2974.",
            "η=1−1/2.2974.",
            "η≈0.5647."
          ],
          "answer": "56.47%."
        },
        "trap": "Do not apply the Otto efficiency expression directly to a Diesel cycle; its cutoff ratio matters.",
        "quiz": [
          {
            "question": "In the ideal Otto cycle, heat addition occurs at what condition?",
            "correct": "Constant volume",
            "distractors": [
              "Constant pressure",
              "Constant entropy",
              "Constant temperature"
            ],
            "reason": "The air-standard Otto combustion replacement is constant-volume heating.",
            "difficulty": "Easy"
          },
          {
            "question": "In the ideal Diesel cycle, what is cutoff ratio?",
            "correct": "Volume after heat addition divided by volume before heat addition",
            "distractors": [
              "Maximum pressure divided by ambient",
              "Compression ratio squared",
              "Fuel mass divided by air mass"
            ],
            "reason": "The constant-pressure heating increases cylinder volume.",
            "difficulty": "Medium"
          },
          {
            "question": "For an ideal Otto cycle at fixed γ, raising compression ratio changes efficiency how?",
            "correct": "It increases it",
            "distractors": [
              "It decreases it",
              "It leaves it unchanged",
              "It makes it negative"
            ],
            "reason": "η=1−r^(1−γ), with γ>1.",
            "difficulty": "Medium"
          },
          {
            "question": "What is the heat-addition model in a dual cycle?",
            "correct": "Part constant volume and part constant pressure",
            "distractors": [
              "Entirely isothermal",
              "Entirely isentropic",
              "No heat addition"
            ],
            "reason": "The dual cycle combines Otto and Diesel idealizations.",
            "difficulty": "Medium"
          },
          {
            "question": "An Otto cycle has r=16 and γ=1.5. Find efficiency.",
            "correct": "75%",
            "distractors": [
              "25%",
              "50%",
              "93.75%"
            ],
            "reason": "r^(γ−1)=√16=4, so η=1−1/4.",
            "difficulty": "Medium"
          }
        ],
        "terms": [
          [
            "Compression ratio",
            "Maximum cylinder volume divided by minimum volume"
          ],
          [
            "Cutoff ratio",
            "Volume ratio across Diesel heat addition"
          ],
          [
            "Air-standard model",
            "Ideal-gas closed-cycle replacement of engine processes"
          ],
          [
            "Dual cycle",
            "Ideal cycle with split constant-volume and constant-pressure heating"
          ]
        ]
      },
      {
        "title": "Four-stroke, two-stroke and gas exchange",
        "theory": "A four-stroke engine completes intake, compression, expansion and exhaust in two crankshaft revolutions. A two-stroke cycle completes in one revolution, with gas exchange overlapping near the end of expansion. Actual valve timing opens and closes around dead centers to exploit finite flow and pressure-wave behavior; it is not identical to the ideal indicator diagram. Scavenging replaces exhaust with fresh charge and can lose some fresh charge through the exhaust. Volumetric efficiency compares actual inducted mass with the mass that would occupy displaced volume at the declared inlet reference state. Boosting increases intake density, while an intercooler can reduce charge temperature and knock tendency.",
        "formula": "V_s=(π/4)D²L; η_v=ṁ_air/(ρ_in V̇_swept); V̇_swept=V_s,total N/120 for a four-stroke engine with N in rpm",
        "symbols": "D: bore; L: stroke; swept flow counts one intake per two revolutions in four-stroke engines.",
        "derivation": "Swept volume is piston area times stroke. Multiply total swept volume by induction cycles per second, then by inlet density, to obtain ideal air mass flow.",
        "example": {
          "problem": "A four-cylinder four-stroke engine has 0.5 L swept volume per cylinder, runs at 3000 rpm, inlet density 1.2 kg/m³ and ηv=0.8. Find air flow.",
          "steps": [
            "Total swept volume=4×0.0005=0.002 m³.",
            "Swept intake rate=0.002×3000/120=0.05 m³/s.",
            "ṁ=0.8×1.2×0.05=0.048 kg/s."
          ],
          "answer": "0.048 kg/s."
        },
        "trap": "A four-stroke cylinder has one power cycle every two revolutions; do not use the two-stroke cycle rate.",
        "quiz": [
          {
            "question": "How many crankshaft revolutions complete a four-stroke cycle?",
            "correct": "Two",
            "distractors": [
              "One",
              "Four",
              "One-half"
            ],
            "reason": "Four piston strokes require two revolutions.",
            "difficulty": "Easy"
          },
          {
            "question": "A two-stroke cylinder ideally has how many power events per revolution?",
            "correct": "One",
            "distractors": [
              "One-half",
              "Two",
              "Four"
            ],
            "reason": "The nominal cycle completes each revolution.",
            "difficulty": "Medium"
          },
          {
            "question": "What is scavenging?",
            "correct": "Replacing burnt gas with fresh charge",
            "distractors": [
              "Lubricating only the crankshaft",
              "Heating the fuel tank",
              "Condensing exhaust water"
            ],
            "reason": "It removes residual exhaust and fills the cylinder.",
            "difficulty": "Medium"
          },
          {
            "question": "A four-stroke engine has 0.004 m³ total displacement at 2400 rpm. Find ideal swept induction rate.",
            "correct": "0.08 m³/s",
            "distractors": [
              "0.16 m³/s",
              "9.6 m³/s",
              "0.04 m³/s"
            ],
            "reason": "Vdot=VsN/120=0.004×2400/120.",
            "difficulty": "Medium"
          },
          {
            "question": "Why can intercooling a boosted intake increase air mass admitted at fixed manifold pressure?",
            "correct": "It raises charge density",
            "distractors": [
              "It lowers charge density",
              "It increases gas constant",
              "It removes cylinder displacement"
            ],
            "reason": "ρ=p/(RT); lower T gives higher density.",
            "difficulty": "Medium"
          }
        ],
        "terms": [
          [
            "Scavenging",
            "Replacement of residual exhaust by fresh charge"
          ],
          [
            "Volumetric efficiency",
            "Actual air intake relative to displaced-volume reference mass"
          ],
          [
            "Valve overlap",
            "Interval when intake and exhaust valves are both open"
          ],
          [
            "Boosting",
            "Raising intake pressure with a compressor"
          ]
        ]
      },
      {
        "title": "Power, mean effective pressure and fuel consumption",
        "theory": "Indicated power is work transferred from gases to the piston per unit time. Brake power is useful crankshaft output measured by a dynamometer. Their difference is friction power under the chosen test boundary. Mechanical efficiency is brake divided by indicated power. Mean effective pressure is a fictitious constant pressure that would produce the actual net work over the swept volume; it is not an average of the instantaneous cylinder pressure. Brake thermal efficiency compares shaft output to fuel lower- or higher-heating-value input, with the basis specified. Brake specific fuel consumption is fuel mass consumed per brake energy output.",
        "formula": "P_b=2πNT/60; η_m=P_b/P_i; P_i=IMEP V_s,total N/120 for four stroke; BSFC=ṁ_f/P_b",
        "symbols": "N: rpm; T: torque N·m; IMEP in Pa gives power W; BSFC conversion requires a consistent time basis.",
        "derivation": "Cycle work is ∮p dV. Define IMEP=Wcycle/Vs, then multiply by cycles per second. Rotational power is torque times angular speed.",
        "example": {
          "problem": "An engine produces 100 N·m at 3000 rpm and has indicated power 40 kW. Find brake power and mechanical efficiency.",
          "steps": [
            "ω=2π×3000/60=314.159 rad/s.",
            "Pb=100×314.159=31.416 kW.",
            "ηm=31.416/40=0.7854."
          ],
          "answer": "31.42 kW and 78.54%."
        },
        "trap": "Do not mix kW with W in torque calculations, or kg/s with kg/h in BSFC.",
        "quiz": [
          {
            "question": "Which power is available at the crankshaft?",
            "correct": "Brake power",
            "distractors": [
              "Indicated power including all friction",
              "Fuel thermal input",
              "Pumping loss"
            ],
            "reason": "Brake power is the useful measured shaft output.",
            "difficulty": "Easy"
          },
          {
            "question": "If indicated power is 60 kW and brake power is 48 kW, find friction power.",
            "correct": "12 kW",
            "distractors": [
              "108 kW",
              "80 kW",
              "0.8 kW"
            ],
            "reason": "Friction power=IP−BP=12 kW.",
            "difficulty": "Medium"
          },
          {
            "question": "Fuel consumption is 12 kg/h for 40 kW brake output. Find BSFC.",
            "correct": "0.3 kg/kWh",
            "distractors": [
              "3.33 kg/kWh",
              "480 kg/kWh",
              "0.0003 kg/kWh"
            ],
            "reason": "BSFC=12/40.",
            "difficulty": "Medium"
          },
          {
            "question": "A four-stroke engine has IMEP=1 MPa, displacement 0.002 m³ and N=3000 rpm. Find indicated power.",
            "correct": "50 kW",
            "distractors": [
              "100 kW",
              "25 kW",
              "6 MW"
            ],
            "reason": "Pi=10⁶×0.002×3000/120=50,000 W.",
            "difficulty": "Medium"
          },
          {
            "question": "Brake output is 20 kW, fuel rate 0.002 kg/s and LHV 40 MJ/kg. Find brake thermal efficiency.",
            "correct": "25%",
            "distractors": [
              "40%",
              "10%",
              "400%"
            ],
            "reason": "Fuel input=0.002×40,000 kJ/s=80 kW; efficiency=20/80.",
            "difficulty": "Medium"
          }
        ],
        "terms": [
          [
            "Indicated power",
            "Power transferred from cylinder gas to piston"
          ],
          [
            "Brake power",
            "Useful crankshaft power"
          ],
          [
            "Mean effective pressure",
            "Cycle work divided by swept volume"
          ],
          [
            "BSFC",
            "Fuel mass consumed per unit brake energy"
          ]
        ]
      },
      {
        "title": "Spark ignition, flame propagation and knock",
        "theory": "In spark-ignition engines a spark initiates a flame in a premixed or partly premixed charge. Normal combustion progresses as a flame front. Knock occurs when end gas ahead of the flame autoignites and excites pressure oscillations; it is distinct from pre-ignition caused by a hot surface before the scheduled spark. Compression ratio, inlet temperature, boost, mixture, fuel chemistry and spark timing affect knock tendency. Octane rating measures resistance to SI knock under specified test methods. Advancing the spark can improve phasing up to a limit, but excessive advance can cause knock and negative compression work. Lean mixtures can lower some losses but have stability and emissions limits.",
        "formula": "Air–fuel ratio=ṁ_air/ṁ_fuel; equivalence ratio φ=(F/A)_actual/(F/A)_stoich=AFR_stoich/AFR_actual",
        "symbols": "φ<1: lean; φ>1: rich; stoichiometric ratio depends on fuel composition.",
        "derivation": "A stoichiometric oxygen balance determines theoretical air requirement. Compare actual fuel/air ratio with that requirement to define equivalence ratio.",
        "example": {
          "problem": "A gasoline engine uses stoichiometric AFR 14.7 and actual AFR 17.64. Find equivalence ratio and mixture type.",
          "steps": [
            "φ=14.7/17.64.",
            "φ=0.8333.",
            "Since φ<1, the mixture is lean."
          ],
          "answer": "φ≈0.833; lean mixture."
        },
        "trap": "Octane number is not fuel energy content. Knock and pre-ignition have different initiating mechanisms.",
        "quiz": [
          {
            "question": "What initiates conventional SI knock?",
            "correct": "End-gas autoignition ahead of the normal flame",
            "distractors": [
              "Only spark failure",
              "Only slow exhaust flow",
              "Lubrication pressure rise"
            ],
            "reason": "Rapid end-gas autoignition creates pressure oscillations.",
            "difficulty": "Medium"
          },
          {
            "question": "What does a higher octane rating primarily indicate?",
            "correct": "Greater resistance to SI knock",
            "distractors": [
              "Higher density necessarily",
              "Higher LHV necessarily",
              "Faster diesel ignition necessarily"
            ],
            "reason": "Octane is an anti-knock test rating.",
            "difficulty": "Easy"
          },
          {
            "question": "For AFRstoich=15 and actual AFR=12, find equivalence ratio.",
            "correct": "1.25",
            "distractors": [
              "0.8",
              "3",
              "0.2"
            ],
            "reason": "φ=15/12=1.25, a rich mixture.",
            "difficulty": "Medium"
          },
          {
            "question": "How does pre-ignition differ from knock?",
            "correct": "It begins before the intended spark due to a hot source",
            "distractors": [
              "It is always normal flame propagation",
              "It occurs only after exhaust ends",
              "It means zero fuel reaches the cylinder"
            ],
            "reason": "Pre-ignition is premature ignition; knock is abnormal end-gas combustion.",
            "difficulty": "Medium"
          },
          {
            "question": "At otherwise similar conditions, raising intake temperature usually changes SI knock tendency how?",
            "correct": "It increases it",
            "distractors": [
              "It eliminates it",
              "It has no chemical effect",
              "It makes octane irrelevant"
            ],
            "reason": "Hotter end gas has a shorter autoignition delay.",
            "difficulty": "Medium"
          }
        ],
        "terms": [
          [
            "Octane rating",
            "Measure of resistance to spark-ignition knock"
          ],
          [
            "End gas",
            "Unburned mixture ahead of the advancing flame"
          ],
          [
            "Pre-ignition",
            "Ignition before scheduled spark by an unintended source"
          ],
          [
            "Equivalence ratio",
            "Actual fuel-air ratio divided by stoichiometric fuel-air ratio"
          ]
        ]
      },
      {
        "title": "Compression ignition, injection and fuels",
        "theory": "A compression-ignition engine compresses air to a high temperature then injects fuel. Atomization, penetration, evaporation, mixing and chemical ignition delay govern heat release. Fuel accumulated during the delay can burn rapidly in a premixed phase, followed by mixing-controlled burning. A long ignition delay can create a harsh pressure-rise rate known as diesel knock. Cetane number indicates fuel ignition quality; higher cetane generally means shorter delay under standard conditions. Injection timing and multiple injection pulses control combustion phasing, noise and emissions. Spray must reach sufficient air without excessive wall impingement. Fuel properties, injection pressure and nozzle design all influence spray behavior.",
        "formula": "Ignition-delay crank angle = 6N τ_delay with N in rpm and τ in seconds; η_b=P_b/(ṁ_f LHV)",
        "symbols": "6N: crank-angle degrees per second.",
        "derivation": "The crankshaft rotates N×360/60=6N degrees per second, so multiplying a measured time delay gives the corresponding crank angle.",
        "example": {
          "problem": "At 2000 rpm an ignition delay is 0.001 s. Find delay angle. If delay falls to 0.0007 s, find new angle.",
          "steps": [
            "Angular speed=6×2000=12,000 degrees/s.",
            "Initial delay angle=12,000×0.001=12°.",
            "New delay=12,000×0.0007=8.4°."
          ],
          "answer": "12° initially and 8.4° after shortening."
        },
        "trap": "Cetane and octane rate different combustion requirements and are not interchangeable.",
        "quiz": [
          {
            "question": "What does cetane number characterize?",
            "correct": "Compression-ignition fuel ignition quality",
            "distractors": [
              "SI anti-knock resistance directly",
              "Fuel colour",
              "Exhaust oxygen alone"
            ],
            "reason": "Higher cetane generally corresponds to shorter diesel ignition delay.",
            "difficulty": "Easy"
          },
          {
            "question": "At 1500 rpm, a 2 ms delay corresponds to how many crank degrees?",
            "correct": "18°",
            "distractors": [
              "3°",
              "9°",
              "180°"
            ],
            "reason": "Angle=6×1500×0.002=18°.",
            "difficulty": "Medium"
          },
          {
            "question": "Why can a long diesel ignition delay produce harsh combustion?",
            "correct": "More injected fuel can accumulate before rapid premixed burning",
            "distractors": [
              "It removes all premixed burning",
              "It keeps the piston stationary",
              "It guarantees zero pressure rise"
            ],
            "reason": "A larger accumulated premixed fraction can release heat rapidly.",
            "difficulty": "Medium"
          },
          {
            "question": "Why atomize diesel fuel?",
            "correct": "Increase surface area and promote evaporation/mixing",
            "distractors": [
              "Reduce all fuel-air contact",
              "Make liquid incompressible",
              "Eliminate nozzle flow"
            ],
            "reason": "Small droplets generally evaporate and mix faster than a solid liquid jet.",
            "difficulty": "Medium"
          },
          {
            "question": "What controls much of the later diesel heat-release rate?",
            "correct": "Fuel-air mixing",
            "distractors": [
              "Only the spark timing",
              "Condenser pressure",
              "Cooling-tower speed"
            ],
            "reason": "After ignition, burning often becomes limited by how quickly fuel and air mix.",
            "difficulty": "Medium"
          }
        ],
        "terms": [
          [
            "Cetane number",
            "Diesel ignition-quality rating"
          ],
          [
            "Ignition delay",
            "Interval between injection start and combustion start"
          ],
          [
            "Atomization",
            "Breakup of liquid fuel into droplets"
          ],
          [
            "Mixing-controlled combustion",
            "Heat release governed largely by fuel-air mixing"
          ]
        ]
      },
      {
        "title": "Cooling, lubrication, emissions and aftertreatment",
        "theory": "Engine cooling maintains temperatures within material, oil and knock limits while excessive cooling increases heat loss and can worsen wear. Lubrication reduces friction and wear, carries heat and helps sealing. Pollutants have different formation mechanisms: CO and unburned hydrocarbons arise from incomplete combustion or quenching, NOx rises with high-temperature oxygen-rich regions, and soot forms in fuel-rich zones with incomplete oxidation. EGR can reduce peak temperatures and NOx but may affect soot and stability. A three-way catalyst requires mixture control near stoichiometric conditions to oxidize CO/HC and reduce NOx simultaneously. Diesel particulate filters trap soot and require regeneration; SCR reduces NOx using a reductant.",
        "formula": "η_b=P_b/(ṁ_f LHV); EGR fraction=recirculated exhaust mass/(fresh charge+recirculated exhaust mass) on the stated basis",
        "symbols": "Emissions ratios and EGR bases must state dry/wet and mass/molar conventions when relevant.",
        "derivation": "An energy balance partitions fuel energy into shaft work, coolant heat, exhaust energy and other losses. Pollutant controls follow reaction chemistry and residence-time/temperature constraints rather than energy balance alone.",
        "example": {
          "problem": "Fuel input is 100 kW; brake output is 30, coolant loss 25 and other losses 5 kW. Find exhaust-energy rate and brake efficiency.",
          "steps": [
            "Steady balance: exhaust=100−30−25−5=40 kW.",
            "Brake efficiency=30/100=0.30.",
            "The energy balance does not by itself determine pollutant concentrations."
          ],
          "answer": "40 kW exhaust energy and 30% brake efficiency."
        },
        "trap": "A control that lowers one pollutant may worsen another; NOx–soot tradeoffs require system-level calibration.",
        "quiz": [
          {
            "question": "Which pollutant is strongly promoted by high combustion temperature in the presence of oxygen?",
            "correct": "NOx",
            "distractors": [
              "Only condensed water",
              "Only lubricating oil",
              "All soot disappears as NOx forms"
            ],
            "reason": "Thermal NO formation rises steeply at high temperatures.",
            "difficulty": "Medium"
          },
          {
            "question": "What does a diesel particulate filter primarily remove?",
            "correct": "Soot particles",
            "distractors": [
              "All nitrogen",
              "All CO₂",
              "Only intake dust"
            ],
            "reason": "The filter traps particulate matter and later regenerates.",
            "difficulty": "Easy"
          },
          {
            "question": "Why is a three-way catalyst usually paired with near-stoichiometric control?",
            "correct": "Oxidation and NOx reduction need a suitable balanced exhaust chemistry",
            "distractors": [
              "It needs no oxygen under any condition",
              "It works only on pure air",
              "It changes compression ratio"
            ],
            "reason": "The catalyst must support both oxidation and reduction reactions.",
            "difficulty": "Medium"
          },
          {
            "question": "Fuel input is 80 kW and brake output 24 kW. What fraction leaves by non-brake pathways?",
            "correct": "70%",
            "distractors": [
              "30%",
              "24%",
              "56%"
            ],
            "reason": "Non-brake energy=80−24=56 kW, or 70%.",
            "difficulty": "Medium"
          },
          {
            "question": "What is the main NOx-reduction mechanism of moderate EGR?",
            "correct": "Dilution and lower peak combustion temperatures",
            "distractors": [
              "Adding pure oxygen",
              "Raising peak temperature",
              "Removing the cooling system"
            ],
            "reason": "Recirculated gases increase heat capacity and reduce oxygen concentration and peak temperatures.",
            "difficulty": "Medium"
          }
        ],
        "terms": [
          [
            "EGR",
            "Exhaust-gas recirculation used to modify combustion"
          ],
          [
            "Three-way catalyst",
            "Near-stoichiometric CO/HC oxidation and NOx reduction device"
          ],
          [
            "DPF",
            "Filter trapping diesel particulate matter"
          ],
          [
            "SCR",
            "Selective catalytic NOx reduction using a reductant"
          ]
        ]
      }
    ],
    "interview": [
      {
        "prompt": "How do SI and CI knock differ?",
        "answer": "SI knock is end-gas autoignition ahead of a normal spark-generated flame. CI knock is a harsh pressure-rise rate associated with fuel accumulated during ignition delay burning rapidly. Fuel ratings address different requirements: octane for SI knock resistance and cetane for CI ignition quality.",
        "follow": "How does intake temperature affect the two ignition delays?"
      },
      {
        "prompt": "Why is mean effective pressure useful?",
        "answer": "It normalizes cycle work by displacement, letting engines of different sizes be compared. It is defined from net cycle work, not an arithmetic mean of instantaneous pressure. State whether brake or indicated MEP is used.",
        "follow": "How do you convert MEP to power for a four-stroke engine?"
      }
    ]
  },
  {
    "id": "me-renewable",
    "name": "Renewable Energy and Fuel Cells",
    "scope": "Solar thermal and photovoltaic conversion, wind, biomass, tidal energy and electrochemical power",
    "sources": [
      "https://gate2026.iitg.ac.in/doc/GATE2026_Syllabus/ME_2026_Syllabus.pdf",
      "https://rac.gov.in/download/syllabus-drdo-mech.pdf",
      "https://www.isro.gov.in/ICRB_Recruitment13.html"
    ],
    "topics": [
      {
        "title": "Solar radiation and thermal collectors",
        "theory": "Solar energy can be captured as heat or converted directly to electricity. A flat-plate thermal collector absorbs radiation, loses heat to ambient and transfers the remainder to a working fluid. Optical efficiency accounts for transmission and absorption; the loss coefficient models heat leakage. The heat-removal factor accounts for finite transfer from absorber to fluid. Concentrating collectors use optics to achieve higher temperature but require suitable direct radiation and tracking. Useful heat and collector efficiency depend on irradiance, inlet temperature, ambient temperature and flow. Storage shifts collected energy in time but adds losses and volume requirements.",
        "formula": "Q_u=A_cF_R[S−U_L(T_in−T_a)]; η_c=Q_u/(A_cG)",
        "symbols": "S: absorbed solar flux W/m²; G: incident irradiance; UL: overall loss coefficient; FR: heat-removal factor.",
        "derivation": "The collector balance subtracts thermal losses from absorbed solar power. FR relates actual useful transfer to the ideal case of the absorber held at inlet-fluid temperature.",
        "example": {
          "problem": "A 2 m² collector has FR=0.8, absorbed flux S=700 W/m², UL=5 W/(m²·K), Tin−Ta=20 K and G=900 W/m². Find useful power and efficiency.",
          "steps": [
            "Net absorbed-minus-loss flux=700−5×20=600 W/m².",
            "Qu=2×0.8×600=960 W.",
            "η=960/(2×900)=0.5333."
          ],
          "answer": "960 W and 53.33%."
        },
        "trap": "Incident irradiance and absorbed flux differ; do not count optical losses twice.",
        "quiz": [
          {
            "question": "What does a solar thermal collector primarily produce?",
            "correct": "Useful heat",
            "distractors": [
              "Only direct electrical current",
              "Hydrogen necessarily",
              "Nuclear energy"
            ],
            "reason": "It transfers absorbed solar radiation to a fluid as heat.",
            "difficulty": "Easy"
          },
          {
            "question": "At unchanged irradiance, increasing collector inlet temperature above ambient usually changes efficiency how?",
            "correct": "It lowers it",
            "distractors": [
              "It always raises it",
              "It removes losses",
              "It has no effect"
            ],
            "reason": "Thermal losses increase with temperature difference.",
            "difficulty": "Medium"
          },
          {
            "question": "A collector supplies 1.2 kW from 3 m² at 800 W/m² irradiance. Find efficiency.",
            "correct": "50%",
            "distractors": [
              "40%",
              "75%",
              "150%"
            ],
            "reason": "η=1200/(3×800).",
            "difficulty": "Medium"
          },
          {
            "question": "Why do concentrating collectors usually need direct solar radiation?",
            "correct": "Their optics focus rays arriving from a narrow direction",
            "distractors": [
              "Diffuse radiation has infinite temperature",
              "They absorb no sunlight",
              "They operate only at night"
            ],
            "reason": "Broadly scattered diffuse rays cannot all be focused onto the receiver.",
            "difficulty": "Medium"
          },
          {
            "question": "Water flows at 0.02 kg/s with cp=4.2 kJ/(kg·K) and gains 10 K. Find useful heat.",
            "correct": "0.84 kW",
            "distractors": [
              "8.4 kW",
              "84 kW",
              "0.084 kW"
            ],
            "reason": "Q=ṁcpΔT=0.02×4.2×10.",
            "difficulty": "Medium"
          }
        ],
        "terms": [
          [
            "Irradiance",
            "Incident radiant power per unit area"
          ],
          [
            "Flat-plate collector",
            "Nonconcentrating solar thermal absorber"
          ],
          [
            "Heat-removal factor",
            "Collector transfer factor relating real and ideal useful gain"
          ],
          [
            "Thermal storage",
            "Storage of collected heat for later use"
          ]
        ]
      },
      {
        "title": "Photovoltaics and fuel cells",
        "theory": "A photovoltaic cell converts absorbed photon energy into electrical output through charge generation and separation in a semiconductor junction. Its current–voltage curve has an open-circuit voltage, short-circuit current and a maximum-power point. Modules combine cells; power electronics track the maximum-power point as irradiance and temperature vary. A fuel cell converts chemical free energy to electricity through electrochemical reactions while reactants are supplied. Unlike a heat engine it is not limited directly by a Carnot heat-engine expression, but it has thermodynamic and irreversible losses. Fuel-cell efficiency must state whether it uses fuel HHV or LHV and whether auxiliary loads are included.",
        "formula": "P_max=V_mp I_mp; FF=P_max/(V_oc I_sc); η_PV=P_max/(GA); W_elec,max=−ΔG",
        "symbols": "FF: fill factor; Voc: open-circuit voltage; Isc: short-circuit current; ΔG: reaction Gibbs-energy change.",
        "derivation": "The PV maximum-power point maximizes VI on the device curve. For a reversible isothermal electrochemical reaction, maximum non-expansion work equals the decrease in Gibbs free energy.",
        "example": {
          "problem": "A PV module has Voc=40 V, Isc=10 A, Vmp=32 V and Imp=9 A. Area is 2 m² at 1000 W/m². Find fill factor and efficiency.",
          "steps": [
            "Pmax=32×9=288 W.",
            "FF=288/(40×10)=0.72.",
            "η=288/(1000×2)=0.144."
          ],
          "answer": "Fill factor 0.72 and efficiency 14.4%."
        },
        "trap": "Open-circuit voltage times short-circuit current is not an obtainable operating power because the two occur at different points.",
        "quiz": [
          {
            "question": "At PV open circuit, what is output current?",
            "correct": "Zero",
            "distractors": [
              "Short-circuit current",
              "Maximum-power current",
              "Infinite"
            ],
            "reason": "An open external circuit carries no terminal current.",
            "difficulty": "Easy"
          },
          {
            "question": "A module operates at 30 V and 8 A. Find electrical power.",
            "correct": "240 W",
            "distractors": [
              "3.75 W",
              "38 W",
              "0.267 W"
            ],
            "reason": "DC electrical power delivered at an operating point is terminal voltage multiplied by terminal current: P=30×8=240 W. This is the operating-point power; it need not equal a panel’s rated maximum under other conditions.",
            "difficulty": "Medium"
          },
          {
            "question": "What does MPPT aim to do?",
            "correct": "Operate a PV array near its maximum-power point",
            "distractors": [
              "Keep current zero always",
              "Keep voltage zero always",
              "Increase solar irradiance"
            ],
            "reason": "Power electronics adjust the operating point as conditions change.",
            "difficulty": "Medium"
          },
          {
            "question": "What limits reversible fuel-cell electrical work for a specified reaction?",
            "correct": "Decrease in Gibbs free energy",
            "distractors": [
              "Only Carnot efficiency applied to flame temperature",
              "Only piston displacement",
              "Only sensible heat"
            ],
            "reason": "Maximum non-expansion work is −ΔG.",
            "difficulty": "Medium"
          },
          {
            "question": "A fuel cell gives net 5 kW from fuel input 10 kW on an LHV basis. Find net electrical efficiency.",
            "correct": "50%",
            "distractors": [
              "200%",
              "5%",
              "0.5%"
            ],
            "reason": "Efficiency=5/10 on the declared heating-value basis.",
            "difficulty": "Medium"
          }
        ],
        "terms": [
          [
            "Maximum-power point",
            "PV operating point with largest voltage-current product"
          ],
          [
            "Fill factor",
            "Maximum PV power divided by VocIsc"
          ],
          [
            "Fuel cell",
            "Electrochemical converter continuously supplied with reactants"
          ],
          [
            "Gibbs free energy",
            "Thermodynamic potential determining reversible non-expansion work"
          ]
        ]
      },
      {
        "title": "Wind energy and turbine performance",
        "theory": "Wind power is kinetic-energy flux through a rotor-swept area. It scales with air density, swept area and the cube of undisturbed wind speed. A turbine cannot extract all kinetic energy because flow must continue downstream. The ideal one-dimensional actuator-disk Betz limit is Cp=16/27; actual machines have aerodynamic, mechanical and electrical losses. Tip-speed ratio relates blade-tip speed to wind speed and influences aerodynamic design. Turbines operate between cut-in and cut-out speeds and use pitch or other regulation near rated power. Annual energy requires the wind-speed distribution and power curve; rated power alone is insufficient.",
        "formula": "P_wind=½ρAV³; P_shaft=C_p P_wind; λ=ωR/V; A=πR²",
        "symbols": "Cp: aerodynamic power coefficient; λ: tip-speed ratio; V: undisturbed upstream speed.",
        "derivation": "Mass flux through an area scales with ρAV and energy per unit mass with V²/2, yielding the cubic power law. Actuator-disk momentum/energy optimization gives the ideal 16/27 limit.",
        "example": {
          "problem": "A rotor radius is 5 m, air density 1.2 kg/m³, wind 10 m/s and Cp=0.4. Find shaft power.",
          "steps": [
            "A=π×5²=78.54 m².",
            "Wind power=0.5×1.2×78.54×10³=47,124 W.",
            "Shaft power=0.4×47,124=18,850 W."
          ],
          "answer": "18.85 kW."
        },
        "trap": "The Betz limit applies to the ideal unconfined actuator-disk model; electrical output also includes drivetrain and generator efficiency.",
        "quiz": [
          {
            "question": "At unchanged Cp and air density, doubling wind speed changes turbine aerodynamic power by what factor?",
            "correct": "8",
            "distractors": [
              "2",
              "4",
              "16"
            ],
            "reason": "Available wind power scales with V³.",
            "difficulty": "Medium"
          },
          {
            "question": "What is the ideal Betz maximum power coefficient?",
            "correct": "16/27 ≈ 0.593",
            "distractors": [
              "1",
              "0.75",
              "1/3"
            ],
            "reason": "The actuator-disk optimum extracts 16/27 of undisturbed kinetic-energy flux.",
            "difficulty": "Medium"
          },
          {
            "question": "A rotor has ω=4 rad/s, R=10 m and wind speed 8 m/s. Find tip-speed ratio.",
            "correct": "5",
            "distractors": [
              "0.2",
              "32",
              "40"
            ],
            "reason": "λ=ωR/V=4×10/8.",
            "difficulty": "Medium"
          },
          {
            "question": "Why is cut-out control used at very high wind speeds?",
            "correct": "To protect the turbine from excessive loads",
            "distractors": [
              "To increase wind density",
              "To eliminate all maintenance",
              "Because wind energy becomes negative"
            ],
            "reason": "High aerodynamic and structural loads require protective shutdown.",
            "difficulty": "Medium"
          },
          {
            "question": "If rotor diameter doubles at unchanged conditions, how does swept area change?",
            "correct": "It quadruples",
            "distractors": [
              "It doubles",
              "It halves",
              "It increases eightfold"
            ],
            "reason": "A is proportional to diameter squared.",
            "difficulty": "Medium"
          }
        ],
        "terms": [
          [
            "Power coefficient",
            "Rotor power divided by upstream wind power"
          ],
          [
            "Tip-speed ratio",
            "Blade-tip speed divided by wind speed"
          ],
          [
            "Cut-in speed",
            "Wind speed at which useful generation begins"
          ],
          [
            "Capacity factor",
            "Actual energy divided by rated power times elapsed time"
          ]
        ]
      },
      {
        "title": "Biomass, biogas and tidal resources",
        "theory": "Biomass stores chemical energy derived from biological material. Combustion supplies heat directly; gasification partially oxidizes feedstock to produce a combustible gas; pyrolysis decomposes material with little oxygen to yield gas, liquids and char. Anaerobic digestion converts wet organic matter into biogas rich in methane and carbon dioxide. Net benefits depend on feedstock supply, moisture, land use, processing and lifecycle emissions; renewable does not mean impact-free. Tidal-range systems exploit potential energy from water-level differences, while tidal-stream turbines use current kinetic energy. Predictable tides still require site-specific ecological, civil and grid assessment.",
        "formula": "E_tidal,ideal=½ρgAH² per ideal fill/empty event; P_biomass=ṁ_f LHV η",
        "symbols": "A: basin area; H: tidal head swing in the simplified model; energy equation neglects varying ocean level and losses.",
        "derivation": "Integrate water weight times differential head as a basin level changes over range H, giving ρgA∫₀ᴴh dh=½ρgAH². Biomass useful power is fuel energy rate multiplied by conversion efficiency.",
        "example": {
          "problem": "A biomass generator consumes 0.1 kg/s with LHV 15 MJ/kg at 25% net electrical efficiency. Find output.",
          "steps": [
            "Fuel-energy rate=0.1×15=1.5 MW.",
            "Net electrical output=1.5×0.25=0.375 MW.",
            "The remaining energy leaves as heat and other losses; moisture is assumed included in the stated LHV."
          ],
          "answer": "375 kW."
        },
        "trap": "The simplified tidal-basin expression is not a realistic annual-generation forecast; operating strategy and tides change the head continuously.",
        "quiz": [
          {
            "question": "Which process produces biogas from wet organic matter without oxygen?",
            "correct": "Anaerobic digestion",
            "distractors": [
              "Complete combustion",
              "Electrolysis only",
              "Mechanical milling"
            ],
            "reason": "Microbial digestion generates methane-rich biogas.",
            "difficulty": "Easy"
          },
          {
            "question": "What distinguishes gasification from complete combustion?",
            "correct": "Limited oxidant produces a combustible gas rather than fully oxidizing all fuel",
            "distractors": [
              "It always uses excess oxygen",
              "It produces no gas",
              "It requires no energy balance"
            ],
            "reason": "Partial oxidation and other reactions yield fuel gas.",
            "difficulty": "Medium"
          },
          {
            "question": "At fixed basin area, doubling tidal range changes ideal basin energy by what factor?",
            "correct": "4",
            "distractors": [
              "2",
              "8",
              "1"
            ],
            "reason": "The simplified energy is proportional to H².",
            "difficulty": "Medium"
          },
          {
            "question": "Biomass fuel supplies 2 MW thermal input at 30% electrical efficiency. Find electrical output.",
            "correct": "0.6 MW",
            "distractors": [
              "6.67 MW",
              "1.7 MW",
              "0.06 MW"
            ],
            "reason": "Electrical efficiency equals net electrical output divided by thermal input. Therefore output=η×input=0.30×2 MW=0.6 MW. The remaining 1.4 MW is not converted to electrical output in this simple balance.",
            "difficulty": "Medium"
          },
          {
            "question": "Why is feedstock moisture important in biomass combustion?",
            "correct": "Energy is spent heating and evaporating water",
            "distractors": [
              "It always doubles useful LHV",
              "It removes all flue-gas losses",
              "It makes oxygen unnecessary"
            ],
            "reason": "Wet fuel lowers effective recoverable energy and affects combustion stability.",
            "difficulty": "Medium"
          }
        ],
        "terms": [
          [
            "Gasification",
            "Conversion with limited oxidant to a combustible gas"
          ],
          [
            "Pyrolysis",
            "Thermal decomposition with little oxygen"
          ],
          [
            "Anaerobic digestion",
            "Biological conversion producing methane-rich biogas"
          ],
          [
            "Tidal range",
            "Water-level difference available for a tidal-basin system"
          ]
        ]
      }
    ],
    "interview": [
      {
        "prompt": "Why does wind rated power not determine annual energy?",
        "answer": "Annual energy is the integral of the power curve over actual wind-speed occurrence and availability. Wind power is strongly nonlinear with speed, and cut-in, rated and cut-out regions matter. Use site measurements or validated resource data.",
        "follow": "What does capacity factor measure?"
      },
      {
        "prompt": "Is a fuel cell a heat engine?",
        "answer": "It converts chemical free energy directly to electrical work through electrochemical reactions. Its reversible limit is related to Gibbs free-energy decrease rather than a direct Carnot expression, while activation, ohmic, transport and auxiliary losses reduce real efficiency.",
        "follow": "Why must HHV or LHV be specified?"
      }
    ]
  },
  {
    "id": "me-materials",
    "name": "Engineering Materials",
    "scope": "Crystal structures, defects, mechanical properties, phase diagrams, heat treatment and material selection",
    "sources": [
      "https://gate2026.iitg.ac.in/doc/GATE2026_Syllabus/ME_2026_Syllabus.pdf"
    ],
    "topics": [
      {
        "title": "Crystal structures, packing and crystallographic planes",
        "theory": "Metals contain repeating atomic arrangements. A unit cell is a convenient building block; atoms on its corners and faces are shared with neighboring cells. BCC contains two atoms per conventional cell, FCC four and the conventional hexagonal HCP cell six. FCC and HCP have the same close-packed fraction but different stacking sequences. Crystal directions and planes describe slip, diffraction and anisotropy. Miller indices are obtained by taking reciprocals of plane intercepts expressed in lattice units and reducing to integers. A zero index denotes an intercept at infinity. The hard-sphere model relates atomic radius to lattice parameter by identifying the direction of nearest-neighbor contact; it is a geometric idealization, not a complete bonding model.",
        "formula": "BCC: a = 4r/√3; FCC: a = 2√2r; ρ = nM/(N_A a³)",
        "symbols": "a: cubic lattice parameter; r: atomic radius; n: atoms per unit cell; M: molar mass; N_A: Avogadro constant; ρ: density.",
        "derivation": "In BCC, corner-center-corner atoms touch along a body diagonal, whose length is √3a and equals 4r. In FCC, the face diagonal is √2a=4r. Density divides the cell mass nM/N_A by its volume a³.",
        "example": {
          "problem": "An FCC metal has a=0.40 nm and molar mass 64 g/mol. Estimate its density using N_A=6.022×10²³ mol⁻¹.",
          "steps": [
            "FCC contains 4 atoms per cell.",
            "Cell mass = 4×64/6.022×10²³ = 4.251×10⁻²² g.",
            "Convert 0.40 nm to 4.0×10⁻⁸ cm; cell volume is 6.4×10⁻²³ cm³.",
            "Divide mass by volume."
          ],
          "answer": "6.64 g/cm³"
        },
        "trap": "Do not count corner atoms as wholly belonging to one cell; distinguish atom count from coordination number.",
        "terms": [
          [
            "Unit cell",
            "A repeating geometric block of a crystal"
          ],
          [
            "Coordination number",
            "Number of nearest neighbors of an atom"
          ],
          [
            "Miller indices",
            "Reciprocal-intercept indices specifying a lattice plane"
          ]
        ],
        "quiz": [
          {
            "question": "How many atoms belong to one conventional FCC cell?",
            "correct": "4",
            "distractors": [
              "2",
              "6",
              "12"
            ],
            "reason": "Eight corners contribute 1 and six faces contribute 3.",
            "difficulty": "Easy"
          },
          {
            "question": "Which cubic structure satisfies √3a=4r under the hard-sphere model?",
            "correct": "BCC",
            "distractors": [
              "FCC",
              "Simple cubic",
              "Diamond cubic"
            ],
            "reason": "BCC atoms touch along the body diagonal.",
            "difficulty": "Easy"
          },
          {
            "question": "A plane cuts cubic axes at a, 2a and infinity. What are its Miller indices?",
            "correct": "(210)",
            "distractors": [
              "(120)",
              "(201)",
              "(110)"
            ],
            "reason": "Reciprocals 1, 1/2, 0 become 2, 1, 0.",
            "difficulty": "Medium"
          },
          {
            "question": "At fixed molar mass and atoms per cell, doubling a changes density by what factor?",
            "correct": "1/8",
            "distractors": [
              "1/2",
              "1/4",
              "8"
            ],
            "reason": "Cell mass stays fixed while volume grows by 2³.",
            "difficulty": "Medium"
          },
          {
            "question": "Which statement about ideal FCC and HCP packing is correct?",
            "correct": "They have equal packing fractions",
            "distractors": [
              "HCP always has half the FCC packing fraction",
              "FCC coordination is 8 and HCP is 12",
              "Both have simple cubic stacking"
            ],
            "reason": "Both are close-packed with packing fraction about 0.74, despite different stacking sequences.",
            "difficulty": "Medium"
          }
        ]
      },
      {
        "title": "Defects, slip and strengthening mechanisms",
        "theory": "Real crystals contain vacancies, solute atoms, dislocations and grain boundaries. Plastic flow in ductile metals mainly occurs by dislocation motion rather than simultaneous shearing of an entire plane. Resolved shear stress on a slip system controls slip onset for a single crystal under simple tension. Obstacles to dislocation movement increase strength: smaller grains, substitutional or interstitial solutes, cold-worked dislocation tangles and precipitates. Cold working increases strength but usually reduces ductility; annealing can produce recovery, recrystallization and grain growth. Grain refinement often improves both strength and toughness, whereas coarsening generally lowers yield strength within the usual Hall–Petch regime. At extremely small grain sizes or high temperatures, other mechanisms can dominate.",
        "formula": "τ_R = σ cosφ cosλ; σ_y = σ_0 + k d⁻¹ᐟ²",
        "symbols": "φ: angle between tensile axis and slip-plane normal; λ: angle to slip direction; d: grain diameter; k and σ_0: material constants.",
        "derivation": "Resolve the tensile force onto the slip direction and divide by the enlarged inclined-plane area to obtain Schmid’s law. Hall–Petch is an empirical relation reflecting grain-boundary resistance to dislocation propagation, not a universal law at every scale.",
        "example": {
          "problem": "A metal follows σ_y=100+20/√d with stress in MPa and grain size d in mm. Compare d=0.04 mm and d=0.01 mm.",
          "steps": [
            "For d=0.04 mm, √d=0.2 and σ_y=100+100=200 MPa.",
            "For d=0.01 mm, √d=0.1 and σ_y=100+200=300 MPa.",
            "The grain-boundary contribution doubles; the total strength does not double because σ_0 remains."
          ],
          "answer": "Yield strength increases from 200 MPa to 300 MPa."
        },
        "trap": "Use consistent units for d and k. A fourfold grain-size reduction doubles only the Hall–Petch increment.",
        "terms": [
          [
            "Dislocation",
            "Line defect enabling incremental plastic slip"
          ],
          [
            "Recrystallization",
            "Formation of new strain-free grains in a worked metal"
          ],
          [
            "Solid-solution strengthening",
            "Solute strain fields impeding dislocation motion"
          ]
        ],
        "quiz": [
          {
            "question": "A tensile stress is 100 MPa and cosφ=cosλ=0.5. What is the resolved shear stress?",
            "correct": "25 MPa",
            "distractors": [
              "50 MPa",
              "100 MPa",
              "200 MPa"
            ],
            "reason": "Multiply both direction cosines by 100 MPa.",
            "difficulty": "Medium"
          },
          {
            "question": "Why does cold working usually strengthen a metal?",
            "correct": "It raises dislocation density and impedes further motion",
            "distractors": [
              "It removes all dislocations",
              "It turns the metal into a ceramic",
              "It increases grain size without other changes"
            ],
            "reason": "Dislocations interact and obstruct one another.",
            "difficulty": "Easy"
          },
          {
            "question": "Reducing grain diameter from d to d/4 multiplies the Hall–Petch contribution by what factor?",
            "correct": "2",
            "distractors": [
              "4",
              "1/2",
              "16"
            ],
            "reason": "The contribution is proportional to d⁻¹ᐟ².",
            "difficulty": "Medium"
          },
          {
            "question": "Which process forms new low-dislocation grains during annealing?",
            "correct": "Recrystallization",
            "distractors": [
              "Strain hardening",
              "Quenching alone",
              "Elastic recovery only"
            ],
            "reason": "Recrystallization replaces deformed grains with new strain-free ones.",
            "difficulty": "Medium"
          },
          {
            "question": "What is the largest possible Schmid factor cosφ cosλ for uniaxial tension?",
            "correct": "0.5",
            "distractors": [
              "1",
              "0.25",
              "2"
            ],
            "reason": "For an orthogonal plane normal and slip direction, maximum resolved shear occurs at 45° to both.",
            "difficulty": "Hard"
          }
        ]
      },
      {
        "title": "Stress–strain behavior, resilience, toughness and hardness",
        "theory": "Engineering stress uses original area and engineering strain original gauge length. The initial slope gives Young’s modulus. Yield indicates the onset of significant permanent strain; for metals without a sharp yield point the 0.2% proof stress is commonly used. Ultimate tensile strength is the maximum engineering stress, followed in a ductile tensile test by necking. True stress uses instantaneous area and therefore can continue increasing while engineering stress decreases. Resilience measures recoverable energy per volume under elastic loading, whereas toughness is the entire energy absorbed to fracture. Hardness tests measure resistance to localized indentation; hardness-to-strength conversions are material-dependent approximations.",
        "formula": "σ_e=F/A_0; ε_e=(L−L_0)/L_0; U_r=σ_y²/(2E); σ_t=σ_e(1+ε_e)",
        "symbols": "F: axial force; A_0: original area; E: Young modulus; U_r: elastic energy density. The true-stress conversion assumes uniform deformation and approximately constant volume.",
        "derivation": "The elastic energy density is ∫σ dε. With σ=Eε, integration to ε_y gives Eε_y²/2=σ_y²/(2E). Volume conservation before necking gives A L=A_0L_0 and hence σ_t=σ_e L/L_0.",
        "example": {
          "problem": "A steel has E=200 GPa and yield stress 400 MPa. Find its modulus of resilience.",
          "steps": [
            "Convert E to 200000 MPa.",
            "U_r=400²/(2×200000)=0.4 MPa.",
            "Since 1 Pa=1 J/m³, 0.4 MPa equals 400000 J/m³."
          ],
          "answer": "0.4 MJ/m³"
        },
        "trap": "Do not apply the simple true/engineering conversion inside the neck; local dimensions must then be measured.",
        "terms": [
          [
            "Resilience",
            "Recoverable elastic energy per unit volume"
          ],
          [
            "Toughness",
            "Energy absorbed per unit volume up to fracture"
          ],
          [
            "Proof stress",
            "Stress corresponding to a specified permanent strain offset"
          ]
        ],
        "quiz": [
          {
            "question": "What is the slope of the initial linear tensile stress–strain curve?",
            "correct": "Young’s modulus",
            "distractors": [
              "Yield stress",
              "Poisson ratio",
              "Toughness"
            ],
            "reason": "The linear constitutive relation is σ=Eε.",
            "difficulty": "Easy"
          },
          {
            "question": "A bar with initial area 100 mm² carries 20 kN. Its engineering stress is what?",
            "correct": "200 MPa",
            "distractors": [
              "20 MPa",
              "2000 MPa",
              "2 MPa"
            ],
            "reason": "20000 N divided by 100 mm² is 200 N/mm².",
            "difficulty": "Medium"
          },
          {
            "question": "A specimen deforms uniformly to engineering strain 0.1 at 100 MPa engineering stress. What is true stress, assuming constant volume?",
            "correct": "110 MPa",
            "distractors": [
              "90 MPa",
              "100 MPa",
              "121 MPa"
            ],
            "reason": "Use σ_t=σ_e(1+ε_e)=100×1.1.",
            "difficulty": "Medium"
          },
          {
            "question": "Which property is represented by the complete area under a tensile stress–strain curve to fracture?",
            "correct": "Toughness",
            "distractors": [
              "Elastic modulus",
              "Hardness",
              "Poisson ratio"
            ],
            "reason": "The area integrates absorbed work per unit volume.",
            "difficulty": "Easy"
          },
          {
            "question": "At unchanged E, doubling yield stress changes elastic resilience by what factor?",
            "correct": "4",
            "distractors": [
              "2",
              "1/2",
              "8"
            ],
            "reason": "Resilience is proportional to the square of yield stress.",
            "difficulty": "Medium"
          }
        ]
      },
      {
        "title": "Phase diagrams, iron–carbon equilibria and the lever rule",
        "theory": "An equilibrium phase diagram maps stable phases against composition and temperature under specified pressure. A tie line through a two-phase field gives the compositions of its endpoint phases; the bulk alloy composition determines their amounts through mass balance. The iron–iron-carbide diagram is a metastable diagram used for steel and cast-iron heat treatment. Ferrite is BCC iron with low carbon solubility; austenite is FCC iron with much greater carbon solubility. At the eutectoid temperature near 727°C, austenite of approximately 0.76 wt% carbon transforms into ferrite and cementite. Pearlite is the resulting lamellar microconstituent, not a single phase. Hypoeutectoid steels form proeutectoid ferrite before this reaction; hypereutectoid steels form proeutectoid cementite.",
        "formula": "w_α=(C_β−C_0)/(C_β−C_α); w_β=(C_0−C_α)/(C_β−C_α)",
        "symbols": "C_0: overall solute mass percentage; C_α,C_β: endpoint phase compositions; w: phase mass fraction.",
        "derivation": "The equations w_α+w_β=1 and C_0=w_αC_α+w_βC_β express total mass and solute conservation. Solving these simultaneous equations gives the lever rule; the opposite tie-line segment determines each fraction.",
        "example": {
          "problem": "Just below the eutectoid temperature, estimate cementite fraction in a 0.76 wt% C alloy using C_α=0.022 and C_Fe3C=6.67 wt%.",
          "steps": [
            "The stable constituents under the assumed metastable diagram are ferrite and cementite.",
            "w_Fe3C=(0.76−0.022)/(6.67−0.022).",
            "Compute 0.738/6.648=0.111."
          ],
          "answer": "About 11.1 wt% cementite; the balance is ferrite."
        },
        "trap": "Distinguish a phase fraction from the pearlite microconstituent fraction. Pearlite contains both ferrite and cementite.",
        "terms": [
          [
            "Austenite",
            "FCC iron solid solution"
          ],
          [
            "Pearlite",
            "Lamellar ferrite–cementite eutectoid microconstituent"
          ],
          [
            "Tie line",
            "Constant-temperature line joining equilibrium phase compositions"
          ]
        ],
        "quiz": [
          {
            "question": "An alloy has C_0=30% in a two-phase region with C_α=10% and C_β=50%. What is the β mass fraction?",
            "correct": "0.5",
            "distractors": [
              "0.25",
              "0.75",
              "0.6"
            ],
            "reason": "Lever rule gives (30−10)/(50−10)=1/2.",
            "difficulty": "Medium"
          },
          {
            "question": "Pearlite is best described as what?",
            "correct": "A two-phase lamellar microconstituent",
            "distractors": [
              "A single BCC phase",
              "Pure cementite",
              "Liquid and ferrite"
            ],
            "reason": "It consists of alternating ferrite and cementite lamellae.",
            "difficulty": "Easy"
          },
          {
            "question": "What is the crystal structure of austenite?",
            "correct": "FCC",
            "distractors": [
              "BCC",
              "HCP",
              "Amorphous"
            ],
            "reason": "Austenite is γ iron, with an FCC structure.",
            "difficulty": "Easy"
          },
          {
            "question": "Which proeutectoid constituent forms in a slowly cooled hypoeutectoid plain carbon steel?",
            "correct": "Ferrite",
            "distractors": [
              "Cementite",
              "Martensite",
              "Liquid iron"
            ],
            "reason": "Below eutectoid carbon content, ferrite precipitates before the eutectoid reaction.",
            "difficulty": "Medium"
          },
          {
            "question": "A tie line gives phase compositions. What additional information sets phase amounts?",
            "correct": "Overall alloy composition",
            "distractors": [
              "Only grain size",
              "Only cooling vessel diameter",
              "Only elastic modulus"
            ],
            "reason": "Phase amounts follow composition mass balance, using the bulk alloy composition.",
            "difficulty": "Medium"
          }
        ]
      },
      {
        "title": "Heat treatment, TTT/CCT diagrams and hardenability",
        "theory": "Heat treatment changes microstructure through controlled heating, holding and cooling. Annealing generally softens and relieves work hardening; normalizing produces a relatively fine air-cooled structure. Quenching suppresses diffusion and may produce martensite, a supersaturated, highly strained structure with high hardness. Tempering quenched steel allows controlled transformations and stress relief to improve toughness at the expense of some hardness. TTT curves describe isothermal transformation after rapid cooling to a hold temperature; CCT curves describe continuous cooling and are more directly suited to practical quenching. Hardenability is the ability to develop hardness through section depth; it differs from the maximum attainable hardness, which depends strongly on carbon content.",
        "formula": "Critical cooling rate: minimum continuous cooling rate that avoids unwanted diffusional transformation for the specified steel and path.",
        "symbols": "TTT: time–temperature–transformation; CCT: continuous-cooling-transformation; Ms: martensite-start temperature.",
        "derivation": "Diffusional nucleation and growth require time. Cooling paths that miss transformation-start curves can reach Ms with austenite remaining. Martensite then forms by a diffusionless shear process. Alloying and grain size can shift transformation curves and alter hardenability.",
        "example": {
          "problem": "A schematic steel requires cooling from 800°C to 500°C in less than 2 s to miss its transformation-start region. Estimate the mean cooling rate across that interval.",
          "steps": [
            "Temperature drop is 800−500=300°C.",
            "Mean rate is temperature change divided by elapsed time.",
            "300/2=150°C/s is the boundary mean rate; this is only a schematic estimate, not a substitute for its CCT curve."
          ],
          "answer": "A mean rate greater than about 150°C/s across that interval."
        },
        "trap": "Do not use an isothermal TTT path as an exact continuous-cooling prediction, or equate hardness with hardenability.",
        "terms": [
          [
            "Hardenability",
            "Ability to form a hardened structure through depth"
          ],
          [
            "Tempering",
            "Reheating quenched steel to improve its property balance"
          ],
          [
            "Martensite",
            "Diffusionless transformation product of austenite"
          ]
        ],
        "quiz": [
          {
            "question": "Which treatment normally follows quenching to reduce brittleness?",
            "correct": "Tempering",
            "distractors": [
              "Carburizing in every case",
              "Cold rolling",
              "Re-melting"
            ],
            "reason": "Tempering reduces quench stresses and adjusts martensitic microstructure.",
            "difficulty": "Easy"
          },
          {
            "question": "Which chart represents continuous cooling rather than isothermal holds?",
            "correct": "CCT",
            "distractors": [
              "TTT only",
              "Equilibrium tie line",
              "S–N curve"
            ],
            "reason": "CCT curves are defined using continuously changing temperature.",
            "difficulty": "Easy"
          },
          {
            "question": "Two steels have equal surface hardness after quenching, but one has a harder core. Which property is greater in that steel?",
            "correct": "Hardenability",
            "distractors": [
              "Necessarily carbon content",
              "Elastic modulus",
              "Density"
            ],
            "reason": "Through-depth hardening is the definition of hardenability.",
            "difficulty": "Medium"
          },
          {
            "question": "What diffusion process is essential to the martensitic transformation itself?",
            "correct": "Long-range carbon diffusion is not required",
            "distractors": [
              "Carbon must diffuse through the entire part",
              "Only oxygen diffusion",
              "Only vacancy diffusion at the grain boundary"
            ],
            "reason": "The transformation is a coordinated diffusionless lattice change.",
            "difficulty": "Medium"
          },
          {
            "question": "A part cools through a 240°C interval in 3 s. What is its mean cooling rate?",
            "correct": "80°C/s",
            "distractors": [
              "720°C/s",
              "0.0125°C/s",
              "237°C/s"
            ],
            "reason": "Mean rate is ΔT/Δt=240/3.",
            "difficulty": "Medium"
          }
        ]
      },
      {
        "title": "Material selection, composites, fatigue and creep",
        "theory": "Select a material by service requirements, manufacturing route, environment and cost, rather than by strength alone. Metals offer ductility and useful conductivity; ceramics often provide hardness and high-temperature stability but low tensile flaw tolerance; polymers offer low density and easy shaping with temperature-dependent stiffness. Composites combine phases to tailor properties and are often anisotropic. Continuous aligned fibers carry axial load efficiently when bonding transfers stress. Fatigue is progressive damage under cyclic loading and can occur below static yield stress. Creep is time-dependent deformation under sustained load, especially at high homologous temperature. Corrosion, notch sensitivity and operating temperature can dominate a nominal room-temperature strength comparison.",
        "formula": "E_L=V_fE_f+V_mE_m; 1/E_T≈V_f/E_f+V_m/E_m; specific strength=σ/ρ",
        "symbols": "V_f,V_m: fiber and matrix volume fractions; E_f,E_m: moduli; E_L,E_T: idealized longitudinal and transverse moduli.",
        "derivation": "For aligned continuous fibers loaded axially, perfect bonding imposes equal strain, so stresses add by volume fraction. For an ideal series arrangement, equal stress makes compliances add, giving the inverse rule; actual transverse composites can deviate from this simple bound.",
        "example": {
          "problem": "A composite contains 60% aligned fibers with E_f=200 GPa and matrix E_m=5 GPa. Estimate longitudinal modulus.",
          "steps": [
            "Matrix fraction is 1−0.60=0.40.",
            "Under ideal axial iso-strain loading, E_L=0.60×200+0.40×5.",
            "Add 120+2 GPa."
          ],
          "answer": "122 GPa"
        },
        "trap": "The axial rule of mixtures is directional and assumes effective load transfer; it is not an isotropic modulus formula.",
        "terms": [
          [
            "Fatigue",
            "Damage caused by repeated stress cycles"
          ],
          [
            "Creep",
            "Time-dependent strain under sustained load"
          ],
          [
            "Specific strength",
            "Strength divided by density"
          ]
        ],
        "quiz": [
          {
            "question": "An ideal axial composite has 50% 100 GPa fiber and 50% 10 GPa matrix. What is E_L?",
            "correct": "55 GPa",
            "distractors": [
              "18.18 GPa",
              "90 GPa",
              "110 GPa"
            ],
            "reason": "The equal-strain rule gives 0.5×100+0.5×10.",
            "difficulty": "Medium"
          },
          {
            "question": "Which failure mode can occur under repeated stress below static yield?",
            "correct": "Fatigue",
            "distractors": [
              "Only melting",
              "Only buckling",
              "Only brittle phase transformation"
            ],
            "reason": "Repeated cycles can initiate and grow cracks.",
            "difficulty": "Easy"
          },
          {
            "question": "Which property is especially relevant to a lightweight tensile tie?",
            "correct": "Strength divided by density",
            "distractors": [
              "Density multiplied by conductivity",
              "Hardness alone",
              "Melting point alone"
            ],
            "reason": "For a strength-limited tie of fixed length and load, mass scales with ρ/σ_allow.",
            "difficulty": "Medium"
          },
          {
            "question": "Why can a ceramic be strong in compression but flaw-sensitive in tension?",
            "correct": "Tension opens cracks and concentrates stress at their tips",
            "distractors": [
              "Compression creates no stress",
              "Ceramics have zero elastic modulus",
              "All ceramics plastically neck like mild steel"
            ],
            "reason": "Existing flaws are much more damaging when opening-mode tension acts.",
            "difficulty": "Medium"
          },
          {
            "question": "Which condition makes creep assessment most relevant?",
            "correct": "Sustained load at high homologous temperature",
            "distractors": [
              "A single short room-temperature elastic pulse",
              "Zero load at absolute zero",
              "A perfectly unloaded specimen"
            ],
            "reason": "Thermally activated time-dependent deformation becomes important as service temperature rises.",
            "difficulty": "Medium"
          }
        ]
      }
    ],
    "interview": [
      {
        "prompt": "Why can increasing hardness reduce useful component life?",
        "answer": "Higher hardness may improve wear resistance but can reduce toughness or increase crack sensitivity. A gear needs a hard wear-resistant surface and a tough core, while a hot component also needs creep and oxidation resistance. Select properties for the actual failure mechanism.",
        "follow": "How would case hardening change this tradeoff?"
      },
      {
        "prompt": "What distinguishes a phase from a microconstituent?",
        "answer": "A phase has a defined crystal structure and thermodynamic identity. A microconstituent describes a recognizable microstructural arrangement, which may contain multiple phases. Pearlite contains ferrite and cementite.",
        "follow": "Can a steel be 100% pearlite but less than 100% cementite?"
      }
    ]
  },
  {
    "id": "me-manufacturing",
    "name": "Manufacturing Engineering",
    "scope": "Casting, forming, joining, machining, tool life, metrology, CNC and nontraditional processes",
    "sources": [
      "https://gate2026.iitg.ac.in/doc/GATE2026_Syllabus/ME_2026_Syllabus.pdf"
    ],
    "topics": [
      {
        "title": "Casting solidification, gating and riser design",
        "theory": "Casting fills a mould with liquid metal and creates the final shape by solidification. Patterns incorporate allowances for shrinkage, machining and withdrawal; cores create internal cavities. Gating must deliver metal without excessive turbulence, aspiration or erosion. A riser supplies liquid to compensate for solidification shrinkage and should freeze after the region it feeds. Chvorinov’s rule compares solidification times through the casting modulus V/A, using only heat-extracting surfaces in A. Directional solidification is promoted by placing risers near hot spots and chills where faster freezing is needed. Porosity, misruns and cold shuts have different causes, so one remedy does not solve every casting defect.",
        "formula": "t_s=C(V/A)^n, usually n≈2; Q=A_g v; v≈√(2gh)",
        "symbols": "t_s: solidification time; V: metal volume; A: effective cooling area; C: mould/metal constant; Q: volume flow; A_g: gate area; h: ideal head.",
        "derivation": "For geometrically similar castings, heat content scales with volume while extraction occurs through surface area. Chvorinov’s empirical exponent captures transient conduction. Ideal gate velocity follows conversion of hydrostatic head to kinetic energy; real systems include losses.",
        "example": {
          "problem": "Two similar castings in the same mould material have moduli 10 mm and 15 mm. The first freezes in 4 min. Estimate the second time with n=2.",
          "steps": [
            "The mould constant cancels in the time ratio.",
            "t_2/t_1=(15/10)²=2.25.",
            "t_2=4×2.25."
          ],
          "answer": "9 min"
        },
        "trap": "Use cooling area, not every geometric surface indiscriminately; riser-contact surfaces may not extract heat like mould surfaces.",
        "terms": [
          [
            "Riser",
            "Reservoir feeding shrinkage during solidification"
          ],
          [
            "Casting modulus",
            "Volume divided by effective cooling area"
          ],
          [
            "Chill",
            "High-conductivity insert promoting local freezing"
          ]
        ],
        "quiz": [
          {
            "question": "A riser should generally solidify when compared with the region it feeds?",
            "correct": "Later",
            "distractors": [
              "Earlier",
              "Exactly at pouring",
              "Before mould filling ends"
            ],
            "reason": "It must remain liquid while the casting needs feed metal.",
            "difficulty": "Easy"
          },
          {
            "question": "With n=2, doubling casting modulus changes freezing time by what factor?",
            "correct": "4",
            "distractors": [
              "2",
              "1/2",
              "8"
            ],
            "reason": "Time scales with modulus squared.",
            "difficulty": "Medium"
          },
          {
            "question": "Ideal head is 0.20 m and g=10 m/s². What is the ideal gate velocity?",
            "correct": "2 m/s",
            "distractors": [
              "4 m/s",
              "1 m/s",
              "20 m/s"
            ],
            "reason": "√(2gh)=√4=2.",
            "difficulty": "Medium"
          },
          {
            "question": "Which feature forms an internal cavity during casting?",
            "correct": "Core",
            "distractors": [
              "Riser alone",
              "Parting line alone",
              "Draft allowance"
            ],
            "reason": "A core excludes liquid metal from the intended internal void.",
            "difficulty": "Easy"
          },
          {
            "question": "A 100 cm³/s flow passes through a 2 cm² gate. What is mean velocity?",
            "correct": "50 cm/s",
            "distractors": [
              "200 cm/s",
              "0.02 cm/s",
              "102 cm/s"
            ],
            "reason": "Continuity gives v=Q/A.",
            "difficulty": "Medium"
          }
        ]
      },
      {
        "title": "Bulk metal forming: rolling, forging, extrusion and drawing",
        "theory": "Plastic forming changes shape without deliberate material removal. Forging compresses a billet, rolling reduces thickness between rolls, extrusion pushes material through a die and drawing pulls it through a die. Incompressibility approximately conserves volume during plastic flow. True strain adds over sequential deformation stages, unlike percentage reduction. Cold forming produces good dimensional control and strain hardening but demands greater force; hot working lowers flow stress and can allow recrystallization while increasing oxidation and dimensional variation. Friction can assist roll bite yet raise forces and cause barreling in compression. Ideal plastic-work estimates omit redundant deformation and friction and therefore are lower bounds for actual energy.",
        "formula": "ε=ln(A_0/A_f); W_ideal/V≈σ̄ ε; rolling maximum draft Δh≈μ²R",
        "symbols": "ε: true area-reduction strain; σ̄: mean flow stress; μ: friction coefficient; R: roll radius; Δh: thickness reduction.",
        "derivation": "For constant volume, elongation ratio L_f/L_0=A_0/A_f. Integrating dL/L gives logarithmic strain. Ideal plastic work integrates flow stress against true strain. The small-angle roll-bite condition tanα≤μ with Δh≈Rα² gives Δh≤μ²R.",
        "example": {
          "problem": "A rod is drawn from area 100 mm² to 60 mm². With mean flow stress 300 MPa, estimate ideal plastic work per original material volume.",
          "steps": [
            "Area ratio is 100/60=1.6667.",
            "True strain is ln(1.6667)=0.5108.",
            "Work per volume is 300 MPa×0.5108=153.2 MPa."
          ],
          "answer": "153.2 MJ/m³"
        },
        "trap": "Do not equate logarithmic strain to the fractional area reduction; account for friction and redundant deformation in real forces.",
        "terms": [
          [
            "Extrusion",
            "Pushing material through a shaping die"
          ],
          [
            "Drawing",
            "Pulling material through a reducing die"
          ],
          [
            "Barreling",
            "Bulging caused by friction-constrained compression"
          ]
        ],
        "quiz": [
          {
            "question": "A bar area is halved by drawing. What is true strain magnitude?",
            "correct": "ln 2≈0.693",
            "distractors": [
              "0.5",
              "2",
              "ln 0.5≈−0.693"
            ],
            "reason": "The tensile axial true strain is ln(A_0/A_f).",
            "difficulty": "Medium"
          },
          {
            "question": "For R=100 mm and μ=0.2, estimate maximum draft under the simple bite model.",
            "correct": "4 mm",
            "distractors": [
              "20 mm",
              "40 mm",
              "0.4 mm"
            ],
            "reason": "Δh≈μ²R=0.04×100.",
            "difficulty": "Medium"
          },
          {
            "question": "Why does a frictional compression specimen barrel?",
            "correct": "Its ends are restrained more than its middle",
            "distractors": [
              "Its middle remains completely elastic",
              "Volume doubles",
              "The platens pull the ends outward"
            ],
            "reason": "Contact friction inhibits lateral flow near the platens.",
            "difficulty": "Medium"
          },
          {
            "question": "Which operation primarily pulls a workpiece through a die?",
            "correct": "Wire drawing",
            "distractors": [
              "Direct extrusion",
              "Closed-die forging",
              "Slab rolling"
            ],
            "reason": "The pulling force distinguishes drawing from extrusion.",
            "difficulty": "Easy"
          },
          {
            "question": "For ideal incompressible forming, doubling length while width is fixed does what to thickness?",
            "correct": "Halves it",
            "distractors": [
              "Doubles it",
              "Leaves it unchanged",
              "Makes it zero"
            ],
            "reason": "Constant volume requires Lwt to remain constant.",
            "difficulty": "Medium"
          }
        ]
      },
      {
        "title": "Sheet-metal bending, blanking and deep drawing",
        "theory": "Sheet-metal operations combine localized shearing and plastic deformation. In blanking, the removed slug is the product and the die opening controls blank size; in punching, the hole is the product and the punch controls hole size. Clearance is required on each side to promote controlled fracture and acceptable edge quality. Bending leaves an elastic component that recovers on unloading, causing springback; overbending and bottoming compensate for it. Deep drawing pulls a sheet blank into a cup with material flowing from the flange. A blank holder prevents wrinkling but excessive force or friction can cause tearing. A simple constant-thickness cup calculation equates starting disc area to the bottom and wall area and ignores corner radii and trimming.",
        "formula": "F_s≈L t τ_s; D_0≈√(d²+4dh)",
        "symbols": "F_s: shearing force; L: cut perimeter; t: sheet thickness; τ_s: shear strength; D_0: blank diameter; d,h: mean cup diameter and height.",
        "derivation": "Shearing force estimates stressed area L t multiplied by shear strength. For an ideal flat-bottom cup, blank area πD_0²/4 equals πd²/4+πdh. Cancel π/4 to obtain the blank-diameter relation.",
        "example": {
          "problem": "Estimate shearing force to blank a 40 mm diameter disc from 2 mm sheet with shear strength 250 MPa.",
          "steps": [
            "Cut perimeter L=π×40=125.66 mm.",
            "Shear area L t=251.33 mm².",
            "Force=251.33×250 N."
          ],
          "answer": "62.8 kN"
        },
        "trap": "State whether clearance is per side or diametral. Do not apply punching size rules to the blanking product.",
        "terms": [
          [
            "Springback",
            "Elastic angular recovery after unloading"
          ],
          [
            "Blank holder",
            "Tool controlling flange flow and wrinkling"
          ],
          [
            "Clearance",
            "Gap between punch and die cutting edges"
          ]
        ],
        "quiz": [
          {
            "question": "In blanking, which tool dimension mainly controls blank size?",
            "correct": "Die opening",
            "distractors": [
              "Punch size only",
              "Sheet thickness only",
              "Blank holder diameter"
            ],
            "reason": "The desired slug passes through and is sized by the die.",
            "difficulty": "Easy"
          },
          {
            "question": "A straight cut length is 100 mm, thickness 1 mm and shear strength 200 N/mm². Estimate force.",
            "correct": "20 kN",
            "distractors": [
              "200 kN",
              "2 kN",
              "100 kN"
            ],
            "reason": "F=L t τ=100×1×200 N.",
            "difficulty": "Medium"
          },
          {
            "question": "What causes springback after bending?",
            "correct": "Recovery of stored elastic strain",
            "distractors": [
              "Permanent elimination of all stress",
              "Melting at the bend",
              "Only density reduction"
            ],
            "reason": "Plastic bending also includes an elastic stress distribution that recovers.",
            "difficulty": "Medium"
          },
          {
            "question": "Using the ideal cup-area model, d=40 mm and h=30 mm require what blank diameter?",
            "correct": "80 mm",
            "distractors": [
              "40 mm",
              "60 mm",
              "120 mm"
            ],
            "reason": "√(40²+4×40×30)=√6400=80 mm.",
            "difficulty": "Medium"
          },
          {
            "question": "An excessively high blank-holder force in deep drawing tends to cause what?",
            "correct": "Tearing by restricting flange flow",
            "distractors": [
              "More flange wrinkles in every case",
              "Zero punch load",
              "Spontaneous thickening without strain"
            ],
            "reason": "Restricting feed raises wall tensile stresses and can fracture the cup.",
            "difficulty": "Medium"
          }
        ]
      },
      {
        "title": "Orthogonal cutting, chip formation, forces and power",
        "theory": "Machining creates a chip by intense plastic deformation near a cutting edge. Orthogonal cutting idealizes a straight edge perpendicular to velocity and a two-dimensional deformation field. The chip is usually thicker than the uncut layer, so the chip ratio is less than one. Rake angle affects chip flow, forces and edge strength. Cutting and thrust force measurements can be transformed into rake-face friction/normal forces or shear-plane forces. Merchant’s minimum-energy shear-angle relation is a useful idealized model but real cutting depends on strain rate, temperature, material, tool geometry and friction. Cutting power uses the force component along cutting velocity, not the vector resultant.",
        "formula": "tanφ = r cosα/(1−r sinα); P=F_c V; φ≈45°+α/2−β/2",
        "symbols": "r=t_1/t_2: chip ratio; α: rake angle; φ: shear angle; β: friction angle; F_c: cutting force; V: cutting speed.",
        "derivation": "Incompressible chip flow and shear-plane geometry relate original thickness t_1 and chip thickness t_2, producing the chip-ratio equation. Mechanical power is force dotted with velocity; with no motion in thrust direction, its force contributes no direct power.",
        "example": {
          "problem": "For zero rake, uncut thickness 0.2 mm and chip thickness 0.4 mm, find shear angle. If cutting force is 1000 N at 2 m/s, find power.",
          "steps": [
            "r=0.2/0.4=0.5.",
            "With α=0°, tanφ=r=0.5, so φ=26.565°.",
            "P=1000×2=2000 W."
          ],
          "answer": "φ≈26.6° and cutting power=2 kW"
        },
        "trap": "Convert m/min to m/s for watts. A chip ratio is uncut thickness divided by chip thickness, not its inverse.",
        "terms": [
          [
            "Rake angle",
            "Orientation of the chip-flow face"
          ],
          [
            "Chip ratio",
            "Uncut thickness divided by chip thickness"
          ],
          [
            "Cutting force",
            "Force component along cutting velocity"
          ]
        ],
        "quiz": [
          {
            "question": "Uncut thickness is 0.15 mm and chip thickness 0.30 mm. What is chip ratio?",
            "correct": "0.5",
            "distractors": [
              "2",
              "0.15",
              "0.45"
            ],
            "reason": "Use r=t_1/t_2.",
            "difficulty": "Medium"
          },
          {
            "question": "At zero rake and chip ratio 1, what is the geometric shear angle?",
            "correct": "45°",
            "distractors": [
              "0°",
              "30°",
              "90°"
            ],
            "reason": "Chip geometry gives tanφ=r cosα/(1−r sinα). With α=0 and r=1 this becomes tanφ=1, hence φ=45°. The result uses the geometric relation and does not separately assume Merchant’s force-optimum condition.",
            "difficulty": "Medium"
          },
          {
            "question": "Cutting force is 600 N at 120 m/min. What is cutting power?",
            "correct": "1.2 kW",
            "distractors": [
              "72 kW",
              "0.3 kW",
              "120 kW"
            ],
            "reason": "120 m/min=2 m/s, and P=600×2 W.",
            "difficulty": "Medium"
          },
          {
            "question": "Under the ideal Merchant model, increasing friction angle at fixed rake does what to shear angle?",
            "correct": "Decreases it",
            "distractors": [
              "Increases it",
              "Leaves it fixed",
              "Makes it exactly 90°"
            ],
            "reason": "φ=45°+α/2−β/2.",
            "difficulty": "Medium"
          },
          {
            "question": "A measured thrust force acts perpendicular to cutting velocity and feed motion is neglected. Its direct power is what?",
            "correct": "Zero",
            "distractors": [
              "Thrust force times cutting speed",
              "Always equal to cutting power",
              "Infinite"
            ],
            "reason": "The power contribution is the dot product of force and velocity.",
            "difficulty": "Medium"
          }
        ]
      },
      {
        "title": "Tool wear, tool life and machining economics",
        "theory": "Flank wear occurs on the clearance face and affects dimensional accuracy and forces; crater wear develops on the rake face where the chip slides. Abrasion, adhesion, diffusion and oxidation contribute depending on conditions. Cutting tools require hot hardness, toughness and chemical stability. Taylor’s tool-life equation is empirical over a stated speed range for fixed tool, work material, feed and depth. Increasing speed generally shortens life; changing feed and depth requires extended models. Economic speed balances machining time, tool cost and tool-changing downtime. Maximum-production speed and minimum-cost speed need not coincide because the cost of consuming tools and the time lost changing them are weighted differently.",
        "formula": "V T^n=C; t_m=L/(fN); V=πDN/1000",
        "symbols": "V: m/min; T: tool life in specified time units; n,C: empirical constants; L: cutting length in mm; f: mm/rev; N: rev/min; D: diameter in mm.",
        "derivation": "Take logarithms of V T^n=C to obtain a straight line logV=logC−n logT. For two operating speeds, T_2/T_1=(V_1/V_2)^(1/n). Turning time divides travel length by axial feed speed fN.",
        "example": {
          "problem": "A tool lasts 60 min at 100 m/min and n=0.25. Estimate life at 120 m/min.",
          "steps": [
            "Use the ratio form to avoid calculating C.",
            "T_2=60×(100/120)^(1/0.25).",
            "T_2=60×(5/6)^4=60×0.48225."
          ],
          "answer": "About 28.9 min"
        },
        "trap": "Taylor constants depend on the units and the selected life criterion. Do not extrapolate the equation outside its calibrated range.",
        "terms": [
          [
            "Flank wear",
            "Wear on the tool clearance face"
          ],
          [
            "Crater wear",
            "Wear depression on the rake face"
          ],
          [
            "Hot hardness",
            "Ability to retain hardness at cutting temperatures"
          ]
        ],
        "quiz": [
          {
            "question": "For n=0.5, doubling cutting speed changes Taylor tool life by what factor?",
            "correct": "1/4",
            "distractors": [
              "1/2",
              "2",
              "4"
            ],
            "reason": "T is proportional to V^(−1/n)=V⁻².",
            "difficulty": "Medium"
          },
          {
            "question": "Which wear feature forms on the rake face?",
            "correct": "Crater wear",
            "distractors": [
              "Flank wear",
              "Only spindle runout",
              "Only built-in taper"
            ],
            "reason": "The chip slides over the rake face.",
            "difficulty": "Easy"
          },
          {
            "question": "A turning pass is 100 mm long at f=0.2 mm/rev and N=500 rpm. Ignoring approach, what is time?",
            "correct": "1 min",
            "distractors": [
              "10 min",
              "0.1 min",
              "5 min"
            ],
            "reason": "Axial feed speed is 0.2×500=100 mm/min.",
            "difficulty": "Medium"
          },
          {
            "question": "A 50 mm diameter turns at 1000 rpm. Approximate cutting speed is what?",
            "correct": "157 m/min",
            "distractors": [
              "15.7 m/min",
              "1570 m/min",
              "50 m/min"
            ],
            "reason": "V=πDN/1000=π×50.",
            "difficulty": "Medium"
          },
          {
            "question": "Why may the minimum-cost speed differ from maximum-production speed?",
            "correct": "Tool consumption and machine time have different cost weights",
            "distractors": [
              "The tool-life exponent must be zero",
              "Feed has no effect on production",
              "Cutting power is always zero"
            ],
            "reason": "The objective functions include different valuations of tool use and downtime.",
            "difficulty": "Medium"
          }
        ]
      },
      {
        "title": "Welding, brazing, soldering and heat input",
        "theory": "Fusion welding melts parent material; solid-state joining bonds without bulk melting. In arc welding, electrical energy supplies heat, but only a fraction reaches the workpiece. Heat input per unit weld length depends on voltage, current, travel speed and process efficiency. The weld metal solidifies while the adjacent heat-affected zone experiences thermal cycles that can change hardness, grain size and residual stress. Preheat can reduce severe cooling gradients and hydrogen-cracking risk for susceptible steels. Brazing and soldering use a filler with a lower melting temperature than the base materials; capillary flow and surface wetting are important. Resistance spot welding generates Joule heat at contacting sheets under electrode force. Process choice depends on material compatibility, geometry, access and service requirements.",
        "formula": "H=ηVI/v; Q_J=I²Rt",
        "symbols": "H: energy per unit length; η: arc-to-work efficiency; V: voltage; I: current; v: travel speed; Q_J: Joule heat; R: contact/electrical resistance; t: time.",
        "derivation": "Electrical arc power is VI; useful thermal power is ηVI. Dividing by travel speed gives energy deposited per length. Resistance heat integrates I²R over time, reducing to I²Rt for constant quantities.",
        "example": {
          "problem": "An arc operates at 25 V, 200 A and efficiency 0.8, traveling at 5 mm/s. Calculate heat input per length.",
          "steps": [
            "Electrical power is 25×200=5000 W.",
            "Heat delivered is 0.8×5000=4000 J/s.",
            "Divide by 5 mm/s."
          ],
          "answer": "800 J/mm"
        },
        "trap": "Keep travel-speed units consistent. The heat-affected zone is transformed parent material, not deposited filler.",
        "terms": [
          [
            "Heat-affected zone",
            "Unmelted parent material modified by the thermal cycle"
          ],
          [
            "Brazing",
            "Joining with molten filler while base materials remain solid"
          ],
          [
            "Resistance welding",
            "Joining using contact heating under force"
          ]
        ],
        "quiz": [
          {
            "question": "What region is heated enough to change microstructure but does not melt?",
            "correct": "Heat-affected zone",
            "distractors": [
              "Weld pool",
              "Only the filler wire",
              "Slag exclusively"
            ],
            "reason": "The HAZ lies in the parent metal next to the fusion zone.",
            "difficulty": "Easy"
          },
          {
            "question": "At unchanged power and efficiency, doubling travel speed changes heat input per unit length how?",
            "correct": "Halves it",
            "distractors": [
              "Doubles it",
              "Quadruples it",
              "Leaves it unchanged"
            ],
            "reason": "Heat delivered per unit weld length equals useful arc power divided by travel speed: H=ηVI/v. Keeping power VI and efficiency η fixed while doubling v divides H by two. Use consistent seconds and length units.",
            "difficulty": "Medium"
          },
          {
            "question": "A constant 1000 A flows through 0.001 Ω for 0.2 s. What Joule heat is generated?",
            "correct": "200 J",
            "distractors": [
              "0.2 J",
              "2000 J",
              "20 J"
            ],
            "reason": "I²Rt=10⁶×0.001×0.2.",
            "difficulty": "Medium"
          },
          {
            "question": "Which process normally melts only a filler while retaining solid base materials?",
            "correct": "Brazing",
            "distractors": [
              "Autogenous fusion welding",
              "Casting",
              "Arc melting"
            ],
            "reason": "The filler melting temperature is below that of the base materials.",
            "difficulty": "Easy"
          },
          {
            "question": "Why can preheat help weld a crack-sensitive hardenable steel?",
            "correct": "It moderates cooling and can help hydrogen escape",
            "distractors": [
              "It guarantees no residual stress",
              "It eliminates the need for joint preparation",
              "It makes all alloys identical"
            ],
            "reason": "Reduced cooling severity and hydrogen management can lower cracking risk.",
            "difficulty": "Medium"
          }
        ]
      },
      {
        "title": "Metrology, limits, fits and measurement uncertainty",
        "theory": "A dimension is specified by a nominal size and allowable deviations. Tolerance is the permitted size interval, while allowance describes the intended limiting clearance or interference between mating parts. A clearance fit always leaves a gap, an interference fit always overlaps before assembly and a transition fit may do either. In a basic-hole system the hole lower deviation is zero. Measuring instruments also have finite resolution, calibration error and repeatability. Accuracy and precision describe different properties: repeated agreement does not establish closeness to the reference value. A sine bar uses known roller spacing and slip-gauge height to establish an angle; temperature, alignment, gauge uncertainty and roller geometry affect the result.",
        "formula": "T=D_max−D_min; clearance_min=H_min−S_max; sinθ=h/L",
        "symbols": "H,S: hole and shaft sizes; h: sine-bar height difference; L: roller-center spacing; T: dimensional tolerance.",
        "derivation": "Worst-case clearance pairs the smallest hole with the largest shaft; maximum clearance pairs the largest hole with the smallest shaft. The sine bar forms a right triangle with roller spacing as hypotenuse, so h=L sinθ.",
        "example": {
          "problem": "A hole is 20.000–20.020 mm and a shaft 19.980–19.995 mm. Determine the fit and clearance range.",
          "steps": [
            "Minimum clearance=20.000−19.995=0.005 mm.",
            "Maximum clearance=20.020−19.980=0.040 mm.",
            "Both endpoints are positive, so all permitted assemblies have clearance."
          ],
          "answer": "Clearance fit, 0.005–0.040 mm"
        },
        "trap": "Subtract worst-case limits in the correct order. Instrument resolution is not automatically its total accuracy.",
        "terms": [
          [
            "Tolerance",
            "Allowed dimensional variation"
          ],
          [
            "Clearance fit",
            "Fit having positive clearance at every permitted size combination"
          ],
          [
            "Repeatability",
            "Agreement among repeated measurements under the same conditions"
          ]
        ],
        "quiz": [
          {
            "question": "A dimension is permitted from 10.010 to 10.035 mm. Its tolerance is what?",
            "correct": "0.025 mm",
            "distractors": [
              "10.025 mm",
              "0.045 mm",
              "0.010 mm"
            ],
            "reason": "Tolerance is upper limit minus lower limit.",
            "difficulty": "Medium"
          },
          {
            "question": "A 200 mm sine bar needs what height difference for 30°?",
            "correct": "100 mm",
            "distractors": [
              "173.2 mm",
              "50 mm",
              "200 mm"
            ],
            "reason": "h=L sin30°=200×0.5.",
            "difficulty": "Medium"
          },
          {
            "question": "Repeated readings cluster tightly but are all offset from a calibrated reference. They are what?",
            "correct": "Precise but biased",
            "distractors": [
              "Necessarily accurate",
              "Completely random",
              "Free from systematic error"
            ],
            "reason": "Repeatability can be good while systematic error remains.",
            "difficulty": "Medium"
          },
          {
            "question": "Hole limits are 30.000–30.010 mm; shaft limits 30.020–30.030 mm. Which fit is assured?",
            "correct": "Interference",
            "distractors": [
              "Clearance",
              "Transition",
              "Undefined because nominal sizes differ"
            ],
            "reason": "Even the largest hole is smaller than the smallest shaft.",
            "difficulty": "Medium"
          },
          {
            "question": "What identifies a basic-hole system?",
            "correct": "Zero lower deviation of the hole",
            "distractors": [
              "Zero upper deviation of every shaft",
              "Equal shaft and hole tolerances",
              "Zero manufacturing tolerance"
            ],
            "reason": "The basic hole starts at the basic size and varies upward.",
            "difficulty": "Medium"
          }
        ]
      },
      {
        "title": "CNC, nontraditional machining and process selection",
        "theory": "CNC controls tool motion using programmed coordinates, interpolation and auxiliary functions. Absolute programming defines positions relative to a fixed work origin; incremental programming defines displacement from the current position. Tool-radius and length compensation separate nominal geometry from tool dimensions. EDM removes electrically conductive material through controlled spark discharges and is suitable for hard materials and intricate cavities; ECM removes conductive material anodically and ideally avoids thermal damage. Laser machining deposits concentrated thermal energy without tool contact, while abrasive water-jet cutting combines a high-speed jet with abrasive particles. Grinding uses many abrasive cutting edges and can achieve fine finish, but thermal damage and wheel loading still require control. Process selection must consider conductivity, heat sensitivity, accuracy, accessibility and economic batch size.",
        "formula": "Absolute: x_end=x_command; incremental: x_end=x_start+Δx; ECM ideal removal rate∝I/(ρ z)",
        "symbols": "x: tool coordinate; I: ECM current; ρ: work density; z: ionic valence. Faraday’s law additionally includes molar mass and Faraday constant.",
        "derivation": "Incremental motion sums vector displacements. Faraday’s law equates charge passed with moles of electrons: m=I t M/(zF), giving ideal volume rate I M/(zFρ), before current-efficiency corrections.",
        "example": {
          "problem": "A tool starts at (10,5) mm. In incremental mode it moves X+15,Y−2 and then X−5,Y+7. Find its final position.",
          "steps": [
            "First move ends at (10+15,5−2)=(25,3).",
            "Second move ends at (25−5,3+7)=(20,10).",
            "The net displacement is (+10,+5) relative to the original point."
          ],
          "answer": "(20,10) mm"
        },
        "trap": "Do not assume every material can be EDM-machined; the workpiece must support the discharge circuit.",
        "terms": [
          [
            "Absolute programming",
            "Coordinates measured from a fixed datum"
          ],
          [
            "EDM",
            "Material removal by electrical discharges"
          ],
          [
            "ECM",
            "Anodic electrochemical material dissolution"
          ]
        ],
        "quiz": [
          {
            "question": "Which workpiece property is essential for conventional EDM?",
            "correct": "Electrical conductivity",
            "distractors": [
              "Optical transparency",
              "Low hardness",
              "Ferromagnetism"
            ],
            "reason": "The workpiece forms part of the spark discharge circuit.",
            "difficulty": "Easy"
          },
          {
            "question": "Starting at X=12 mm, an incremental command X−4 ends at what coordinate?",
            "correct": "8 mm",
            "distractors": [
              "−4 mm",
              "16 mm",
              "48 mm"
            ],
            "reason": "Incremental commands add displacement to current position.",
            "difficulty": "Medium"
          },
          {
            "question": "Which process ideally removes material by anodic dissolution?",
            "correct": "ECM",
            "distractors": [
              "EDM",
              "Grinding",
              "Water-jet cutting"
            ],
            "reason": "Electrochemical machining uses Faraday-controlled dissolution.",
            "difficulty": "Easy"
          },
          {
            "question": "For ideal ECM at fixed material and efficiency, doubling current changes volume removal rate how?",
            "correct": "Doubles it",
            "distractors": [
              "Halves it",
              "Quadruples it",
              "Leaves it unchanged"
            ],
            "reason": "Faraday’s law gives removal rate proportional to current.",
            "difficulty": "Medium"
          },
          {
            "question": "Why can abrasive water-jet cutting suit some heat-sensitive workpieces?",
            "correct": "It avoids a conventional thermal heat-affected zone",
            "distractors": [
              "It requires the part to melt",
              "It requires electrical conductivity",
              "It always gives zero taper and perfect finish"
            ],
            "reason": "The primary removal mechanism is erosive rather than bulk thermal melting; real geometric limitations remain.",
            "difficulty": "Medium"
          }
        ]
      }
    ],
    "interview": [
      {
        "prompt": "Why should a casting riser have a larger modulus than the fed casting region?",
        "answer": "Under the same mould conditions, solidification time increases approximately with (V/A)². A larger riser modulus delays its freezing so liquid remains available to compensate shrinkage. Neck freezing and feeding distance must also be checked.",
        "follow": "Would a large riser with an early-freezing neck still feed effectively?"
      },
      {
        "prompt": "How do you choose between EDM and ECM?",
        "answer": "Both need conductive workpieces. EDM uses discharges and can leave a recast/thermal layer; ECM uses anodic dissolution with electrolyte management and can avoid thermal damage but needs careful control of stray dissolution and tooling gaps. Geometry, finish, material chemistry and economics determine the choice.",
        "follow": "Which might you prefer for a hardened die cavity and why?"
      }
    ]
  },
  {
    "id": "me-industrial",
    "name": "Industrial Engineering",
    "scope": "Forecasting, production planning, work study, inventory, quality control, lean systems and economics",
    "sources": [
      "https://gate2026.iitg.ac.in/doc/GATE2026_Syllabus/ME_2026_Syllabus.pdf"
    ],
    "topics": [
      {
        "title": "Demand forecasting and forecast-error analysis",
        "theory": "A forecast estimates future demand using historical data and contextual information. A moving average smooths noise but reacts slowly to trends; a weighted average gives selected periods greater influence. Simple exponential smoothing updates the forecast by a fraction of the latest error and suits approximately level demand without strong trend or seasonality. Trend and seasonal structures require appropriate models rather than a larger smoothing constant alone. Evaluate forecasts on unseen periods and use an error metric aligned with the decision. Mean absolute deviation expresses typical absolute error in demand units. Mean squared error penalizes large misses more strongly. Percentage errors become unstable near zero actual demand. Forecasts support aggregate decisions, but uncertainty should also inform inventory and capacity buffers.",
        "formula": "F_(t+1)=αD_t+(1−α)F_t; MAD=Σ|D_t−F_t|/n",
        "symbols": "D_t: actual demand; F_t: forecast for period t; α: smoothing constant between 0 and 1; n: evaluated periods.",
        "derivation": "Write the next forecast as the previous forecast plus α times its error: F_(t+1)=F_t+α(D_t−F_t). Repeated substitution shows exponentially decreasing weights on older observations. MAD averages error magnitudes and therefore does not allow positive and negative misses to cancel.",
        "example": {
          "problem": "The current forecast is 100 units, actual demand is 120 and α=0.3. Find the next forecast and the latest absolute error.",
          "steps": [
            "Latest error D−F=120−100=20 units.",
            "Update by α×error=0.3×20=6 units.",
            "Add this correction to the previous forecast."
          ],
          "answer": "Next forecast 106 units; latest absolute error 20 units."
        },
        "trap": "Use actual demand for the just-completed period. Do not substitute a future demand that is not yet observed.",
        "terms": [
          [
            "Exponential smoothing",
            "Forecast update using a fraction of the latest error"
          ],
          [
            "MAD",
            "Mean absolute forecast deviation"
          ],
          [
            "Seasonality",
            "Repeating demand pattern linked to a fixed period"
          ]
        ],
        "quiz": [
          {
            "question": "Forecast is 80, actual demand 100 and α=0.25. What is the next smoothed forecast?",
            "correct": "85",
            "distractors": [
              "95",
              "105",
              "20"
            ],
            "reason": "80+0.25×(100−80)=85.",
            "difficulty": "Medium"
          },
          {
            "question": "Actual demands are 40, 50 and 60. What is their three-period moving average?",
            "correct": "50",
            "distractors": [
              "45",
              "55",
              "150"
            ],
            "reason": "Add the three observations and divide by three.",
            "difficulty": "Easy"
          },
          {
            "question": "Forecast errors are +4, −6 and +2. What is MAD?",
            "correct": "4",
            "distractors": [
              "0",
              "12",
              "2"
            ],
            "reason": "(4+6+2)/3=4; signs do not cancel.",
            "difficulty": "Medium"
          },
          {
            "question": "What effect does raising α generally have in simple exponential smoothing?",
            "correct": "Greater responsiveness to the latest observation",
            "distractors": [
              "Greater weight on the oldest observation",
              "Guaranteed removal of seasonality",
              "No change to forecasts"
            ],
            "reason": "The current actual receives weight α.",
            "difficulty": "Medium"
          },
          {
            "question": "Why can mean percentage error be problematic for intermittent zero demand?",
            "correct": "Division by actual demand may be undefined",
            "distractors": [
              "Absolute errors are always zero",
              "Forecasts must be integers",
              "It never uses actual demand"
            ],
            "reason": "Percentage metrics divide by actual demand, causing instability or undefined values near zero.",
            "difficulty": "Medium"
          }
        ]
      },
      {
        "title": "Work measurement, time study and line balancing",
        "theory": "Work study examines methods and the time needed for defined work. A time study records observed times for a specified method and conditions, then applies performance rating to estimate normal time. Standard time adds an allowance for personal needs, fatigue and unavoidable delays. Allowance definitions differ: a fraction of total standard time requires division by 1−a, while an allowance expressed as a fraction of normal time is added directly. Assembly-line balancing assigns tasks to stations subject to precedence and cycle-time limits. The theoretical minimum station count is a lower bound; precedence and indivisible tasks can prevent achieving it. Balance efficiency compares total useful task work with the available station time.",
        "formula": "NT=OT×rating; ST=NT/(1−a); N_min=ceil(Σt_i/C); efficiency=Σt_i/(NC)",
        "symbols": "OT: observed time; NT: normal time; ST: standard time; a: allowance fraction of standard time; C: cycle time; N: stations.",
        "derivation": "Performance rating scales observed time to standard performance. If allowances consume fraction a of the total standard time, productive normal time is (1−a)ST. For a line, N stations supply NC time per cycle, which must cover all task times.",
        "example": {
          "problem": "Observed cycle time is 4 min at a 110% rating. Allowances are 12% of standard time. Find normal and standard time.",
          "steps": [
            "Normal time=4×1.10=4.4 min.",
            "Because allowance is a fraction of standard time, ST=4.4/(1−0.12).",
            "ST=4.4/0.88."
          ],
          "answer": "Normal time 4.4 min; standard time 5.0 min."
        },
        "trap": "Read the allowance convention. Adding 12% of normal time is different from allocating 12% of standard time.",
        "terms": [
          [
            "Normal time",
            "Observed time adjusted to standard performance"
          ],
          [
            "Standard time",
            "Normal time including specified allowances"
          ],
          [
            "Precedence constraint",
            "Requirement that certain tasks occur before others"
          ]
        ],
        "quiz": [
          {
            "question": "Observed time is 10 min and rating is 80%. What is normal time?",
            "correct": "8 min",
            "distractors": [
              "12.5 min",
              "18 min",
              "10.8 min"
            ],
            "reason": "Multiply observed time by 0.8.",
            "difficulty": "Medium"
          },
          {
            "question": "Normal time is 9 min and allowance is 10% of standard time. What is standard time?",
            "correct": "10 min",
            "distractors": [
              "9.9 min",
              "8.1 min",
              "11 min"
            ],
            "reason": "ST=9/(1−0.1).",
            "difficulty": "Medium"
          },
          {
            "question": "Total task work is 90 s and cycle time 25 s. What is the theoretical minimum station count?",
            "correct": "4",
            "distractors": [
              "3",
              "3.6",
              "5"
            ],
            "reason": "ceil(90/25)=4; stations are integral.",
            "difficulty": "Medium"
          },
          {
            "question": "Four stations have a 30 s cycle with 96 s total task work. What is line efficiency?",
            "correct": "80%",
            "distractors": [
              "96%",
              "125%",
              "20%"
            ],
            "reason": "96/(4×30)=0.8.",
            "difficulty": "Medium"
          },
          {
            "question": "Why might the theoretical minimum station count be infeasible?",
            "correct": "Precedence and indivisible task durations may prevent packing",
            "distractors": [
              "Station count is always fractional",
              "Task work need not be performed",
              "Cycle time never constrains assignments"
            ],
            "reason": "The lower bound uses only total work and ignores assignment structure.",
            "difficulty": "Medium"
          }
        ]
      },
      {
        "title": "Inventory: EOQ, reorder points and safety stock",
        "theory": "Inventory decouples uncertain demand and replenishment but ties up capital and incurs storage and obsolescence costs. The basic economic order quantity balances order-processing cost against cycle-stock holding cost under constant demand, instantaneous replenishment, constant unit price and no shortages. The reorder point determines when to order and differs from order quantity. With fixed lead time and constant demand, it equals lead-time demand. Safety stock buffers uncertainty in demand or lead time; it should be linked to a defined service objective rather than selected arbitrarily. The simple EOQ model excludes purchase cost from optimization only because annual purchase volume and unit price are fixed. Quantity discounts require comparing total costs across feasible price brackets.",
        "formula": "Q*=√(2DS/H); annual relevant cost=DS/Q+HQ/2; ROP=dL+SS",
        "symbols": "D: annual demand; S: cost per order; H: holding cost per unit per year; d: demand per lead-time unit; L: lead time; SS: safety stock.",
        "derivation": "Number of orders is D/Q, giving ordering cost DS/Q. Stock cycles linearly from Q to zero, so average cycle stock is Q/2. Setting the derivative −DS/Q²+H/2 to zero gives EOQ; the second derivative is positive.",
        "example": {
          "problem": "Annual demand is 10000 units, order cost ₹200 and holding cost ₹4 per unit-year. Find EOQ. Daily demand is 40 and lead time 5 days with 30 units safety stock; find reorder point.",
          "steps": [
            "Q*=√(2×10000×200/4)=√1000000.",
            "EOQ is 1000 units per order.",
            "Lead-time demand is 40×5=200 units.",
            "ROP=200+30."
          ],
          "answer": "EOQ 1000 units; reorder point 230 units."
        },
        "trap": "Keep demand and holding-cost time bases consistent; reorder point is an inventory-position trigger, not an annual order count.",
        "terms": [
          [
            "Cycle stock",
            "Inventory caused by replenishing in batches"
          ],
          [
            "Safety stock",
            "Buffer against demand or lead-time uncertainty"
          ],
          [
            "Reorder point",
            "Inventory-position level that triggers replenishment"
          ]
        ],
        "quiz": [
          {
            "question": "Under basic EOQ, quadrupling annual demand changes Q* by what factor?",
            "correct": "2",
            "distractors": [
              "4",
              "1/2",
              "16"
            ],
            "reason": "EOQ varies as the square root of demand.",
            "difficulty": "Medium"
          },
          {
            "question": "Demand is 20/day and lead time 3 days with no uncertainty. What is reorder point?",
            "correct": "60 units",
            "distractors": [
              "20 units",
              "6.67 units",
              "3 units"
            ],
            "reason": "ROP equals lead-time demand dL.",
            "difficulty": "Medium"
          },
          {
            "question": "At basic EOQ, which two annual costs are equal?",
            "correct": "Ordering and cycle-stock holding costs",
            "distractors": [
              "Purchase and shortage costs",
              "Revenue and profit",
              "Setup and purchase costs necessarily"
            ],
            "reason": "The optimum first-order condition implies DS/Q=HQ/2.",
            "difficulty": "Medium"
          },
          {
            "question": "Annual demand 1200 and order quantity 100 imply how many orders per year?",
            "correct": "12",
            "distractors": [
              "120",
              "100",
              "0.083"
            ],
            "reason": "Order count is D/Q.",
            "difficulty": "Medium"
          },
          {
            "question": "Why does fixed purchase cost not affect basic EOQ?",
            "correct": "It is constant with respect to order quantity",
            "distractors": [
              "It is always zero",
              "Suppliers never charge for products",
              "Holding cost already equals sales revenue"
            ],
            "reason": "For fixed demand and constant unit price, annual purchase cost DP is independent of Q.",
            "difficulty": "Medium"
          }
        ]
      },
      {
        "title": "Statistical quality control and process capability",
        "theory": "Statistical process control distinguishes stable common-cause variation from unusual special causes. Control limits describe expected behavior of the process statistic, whereas specification limits are externally imposed product requirements. A stable process can still be incapable of meeting specifications. Variable charts such as X-bar and R monitor central tendency and spread; attribute charts monitor defectives or defect counts under appropriate probability models. Process capability Cp compares tolerance width with six standard deviations, assuming an adequately stable process and an appropriate distribution. Cpk additionally accounts for an off-center process mean. Sampling inspection accepts or rejects lots using operating-characteristic tradeoffs; it does not improve the manufacturing process by itself.",
        "formula": "C_p=(USL−LSL)/(6σ); C_pk=min[(USL−μ)/(3σ),(μ−LSL)/(3σ)]",
        "symbols": "USL,LSL: specification limits; μ: process mean; σ: within-process standard deviation under the stated capability convention.",
        "derivation": "For a normal process, a width of 6σ spans three standard deviations on each side of the mean. Cp ignores mean location. Cpk measures the smaller normalized distance from the mean to a specification boundary, so Cpk≤Cp.",
        "example": {
          "problem": "Specifications are 49–51 mm, process mean 50.2 mm and σ=0.2 mm. Find Cp and Cpk.",
          "steps": [
            "Cp=(51−49)/(6×0.2)=2/1.2=1.667.",
            "Upper-side index=(51−50.2)/(3×0.2)=0.8/0.6=1.333.",
            "Lower-side index=(50.2−49)/0.6=2.0.",
            "Choose the smaller one for Cpk."
          ],
          "answer": "Cp≈1.67; Cpk≈1.33"
        },
        "trap": "Do not calculate a reassuring capability index from an unstable process and treat it as a reliable prediction.",
        "terms": [
          [
            "Control limits",
            "Statistical limits derived from process behavior"
          ],
          [
            "Specification limits",
            "Engineering or customer acceptance boundaries"
          ],
          [
            "Cpk",
            "Capability index including mean offset"
          ]
        ],
        "quiz": [
          {
            "question": "Which limits come from product design requirements?",
            "correct": "Specification limits",
            "distractors": [
              "Control limits necessarily",
              "Natural process limits only",
              "Sampling error bars"
            ],
            "reason": "Specifications express what the product must satisfy.",
            "difficulty": "Easy"
          },
          {
            "question": "For a centered normal stable process, USL−LSL=12 and σ=2. What is Cp?",
            "correct": "1",
            "distractors": [
              "2",
              "3",
              "6"
            ],
            "reason": "Cp=12/(6×2)=1.",
            "difficulty": "Medium"
          },
          {
            "question": "How does shifting the mean toward one specification, with spread unchanged, affect Cp and Cpk?",
            "correct": "Cp stays fixed; Cpk decreases",
            "distractors": [
              "Both necessarily increase",
              "Cp decreases but Cpk stays fixed",
              "Both stay fixed"
            ],
            "reason": "Cp uses only width and spread; Cpk uses distance to the nearest limit.",
            "difficulty": "Medium"
          },
          {
            "question": "Can a statistically controlled process produce excessive nonconforming units?",
            "correct": "Yes, if its spread or mean does not meet specifications",
            "distractors": [
              "No, control guarantees all products pass",
              "Only if sample size is one",
              "No, because control limits equal specifications"
            ],
            "reason": "Statistical stability and engineering acceptability are different properties.",
            "difficulty": "Medium"
          },
          {
            "question": "Which chart type suits the fraction of defective units with suitable binomial assumptions?",
            "correct": "p chart",
            "distractors": [
              "R chart",
              "X-bar chart",
              "Only a histogram of times"
            ],
            "reason": "A p chart monitors the fraction nonconforming.",
            "difficulty": "Medium"
          }
        ]
      },
      {
        "title": "Production planning, MRP, lean flow and Little’s law",
        "theory": "Aggregate planning matches capacity and demand over a medium horizon. A master production schedule translates aggregate decisions into end-item quantities and timing. Material requirements planning explodes bills of material, nets available inventory and offsets planned orders by lead times. Dependent component demand is derived from parent schedules rather than independently forecast at every level. Lean production seeks stable flow and elimination of activities that do not create customer value; pull signals limit work in process. Bottleneck capacity limits sustainable throughput, so improving a nonbottleneck may merely create more queues. Little’s law connects average work in process, throughput and flow time for a stable system with consistent boundaries and units. It is an accounting relationship, not a guarantee that reducing every inventory buffer is safe.",
        "formula": "WIP=throughput×flow time; net requirements=max(0,gross demand−available supply)",
        "symbols": "WIP: average number of jobs within the chosen system; throughput: completed jobs per unit time; flow time: average time within the system.",
        "derivation": "Over a long stable observation period, each job contributes its time in the system to the total area under the WIP-versus-time curve. Dividing that area by elapsed time gives average WIP, equal to completion rate multiplied by average residence time.",
        "example": {
          "problem": "A stable production cell completes 12 parts/hour and has 30 parts on average within its boundaries. Estimate average flow time.",
          "steps": [
            "Use the same system boundary for WIP and completion rate.",
            "Flow time=WIP/throughput=30/12 hours.",
            "Convert 2.5 hours to minutes if needed."
          ],
          "answer": "2.5 hours, or 150 min"
        },
        "trap": "Do not confuse processing time with total flow time, which also includes queueing, transport and delays.",
        "terms": [
          [
            "Bill of material",
            "Parent–component quantity structure"
          ],
          [
            "Bottleneck",
            "Resource limiting sustainable output"
          ],
          [
            "Pull system",
            "Work release triggered by downstream consumption"
          ]
        ],
        "quiz": [
          {
            "question": "Throughput is 5 jobs/hour and average flow time 4 hours. What is WIP?",
            "correct": "20 jobs",
            "distractors": [
              "1.25 jobs",
              "9 jobs",
              "0.8 jobs"
            ],
            "reason": "Little’s law gives 5×4.",
            "difficulty": "Medium"
          },
          {
            "question": "Each parent needs 3 components. A plan requires 40 parents and 20 components are available. Ignoring other demand, net component need is what?",
            "correct": "100",
            "distractors": [
              "120",
              "60",
              "20"
            ],
            "reason": "Gross demand=3×40=120; net=120−20.",
            "difficulty": "Medium"
          },
          {
            "question": "In MRP, what primarily determines dependent component demand?",
            "correct": "Parent-item production requirements",
            "distractors": [
              "A separate random guess for every component",
              "Only last year’s interest rate",
              "Only machine depreciation"
            ],
            "reason": "The bill of material explodes the parent schedule.",
            "difficulty": "Easy"
          },
          {
            "question": "Two serial resources can process 10 and 6 units/hour. Without parallel capacity, maximum sustainable line throughput is what?",
            "correct": "6 units/hour",
            "distractors": [
              "10 units/hour",
              "16 units/hour",
              "8 units/hour"
            ],
            "reason": "The slower resource limits throughput.",
            "difficulty": "Medium"
          },
          {
            "question": "What is a risk of raising nonbottleneck output while bottleneck capacity stays fixed?",
            "correct": "More work in process without more completed output",
            "distractors": [
              "Guaranteed doubling of throughput",
              "Zero waiting time",
              "Elimination of the bottleneck automatically"
            ],
            "reason": "Excess upstream release can accumulate ahead of the constraint.",
            "difficulty": "Medium"
          }
        ]
      },
      {
        "title": "Engineering economy, break-even and replacement decisions",
        "theory": "Economic comparisons place cash flows on a common time basis. Present worth discounts future amounts using a specified rate; annual worth converts alternatives to equivalent annual cost or benefit over comparable lives and service. Break-even analysis separates fixed cost from variable cost and assumes constant selling price and unit variable cost over the relevant range. The contribution margin covers fixed cost before generating profit. Sunk costs have already occurred and should not influence a forward-looking choice; opportunity cost represents the value of the next-best alternative sacrificed. Replacement decisions compare future ownership and operating costs of keeping an asset with those of a challenger, including current market value, maintenance, efficiency and salvage. Accounting book value alone is not an economic reason to keep an asset.",
        "formula": "P=F/(1+i)^n; Q_BE=F_c/(p−v); profit=(p−v)Q−F_c",
        "symbols": "P,F: present and future amounts; i: interest per period; n: periods; F_c: fixed cost; p: selling price per unit; v: variable cost per unit.",
        "derivation": "A present amount compounds to P(1+i)^n, so discounting reverses this operation. At break-even, revenue pQ equals fixed plus variable costs F_c+vQ. Rearranging gives the required volume, provided p>v.",
        "example": {
          "problem": "A product sells for ₹500, costs ₹300 per unit variably and incurs ₹100000 fixed cost per year. Find break-even volume and profit at 800 units.",
          "steps": [
            "Contribution per unit=500−300=₹200.",
            "Break-even volume=100000/200=500 units.",
            "At 800 units, contribution=₹160000.",
            "Subtract fixed cost ₹100000."
          ],
          "answer": "Break-even 500 units/year; profit at 800 units ₹60000/year."
        },
        "trap": "Do not mix annual fixed costs with monthly demand, or treat sunk purchase cost as an avoidable future cost.",
        "terms": [
          [
            "Contribution margin",
            "Selling price minus unit variable cost"
          ],
          [
            "Sunk cost",
            "Past cost unaffected by the present decision"
          ],
          [
            "Present worth",
            "Current equivalent of future cash flows"
          ]
        ],
        "quiz": [
          {
            "question": "₹121 received after two years at 10% annual interest has what present worth?",
            "correct": "₹100",
            "distractors": [
              "₹110",
              "₹146.41",
              "₹99"
            ],
            "reason": "121/(1.1)²=100.",
            "difficulty": "Medium"
          },
          {
            "question": "Fixed cost is ₹6000 and unit contribution is ₹30. What is break-even output?",
            "correct": "200 units",
            "distractors": [
              "180000 units",
              "20 units",
              "203 units"
            ],
            "reason": "Q_BE=6000/30.",
            "difficulty": "Medium"
          },
          {
            "question": "Which cost should generally be excluded from comparing future alternatives?",
            "correct": "Irrecoverable sunk cost",
            "distractors": [
              "Future maintenance",
              "Opportunity cost of current market value",
              "Future operating energy"
            ],
            "reason": "A sunk cost is unchanged by the choice.",
            "difficulty": "Easy"
          },
          {
            "question": "What happens to break-even volume if fixed cost doubles and unit contribution stays fixed?",
            "correct": "It doubles",
            "distractors": [
              "It halves",
              "It stays fixed",
              "It becomes zero"
            ],
            "reason": "Break-even volume is proportional to fixed cost.",
            "difficulty": "Medium"
          },
          {
            "question": "If selling price is below unit variable cost, can increasing volume cover positive fixed cost under the simple model?",
            "correct": "No",
            "distractors": [
              "Yes, at the usual positive break-even quantity",
              "Only if demand is an integer",
              "Always after one unit"
            ],
            "reason": "Each unit has negative contribution, so greater volume increases the loss.",
            "difficulty": "Medium"
          }
        ]
      }
    ],
    "interview": [
      {
        "prompt": "Does a high Cp guarantee a capable production process?",
        "answer": "No. Cp only compares specification width with estimated spread. A shifted mean can produce a poor Cpk, and instability invalidates a simple long-run capability prediction. First establish process stability, measurement adequacy and distribution assumptions.",
        "follow": "How would you distinguish a special cause from an intrinsically too-wide process?"
      },
      {
        "prompt": "Why can a factory become busier without producing more finished goods?",
        "answer": "Releasing more work to resources that are not bottlenecks can increase queues and WIP while the constraint still fixes completion rate. Use throughput, flow time and WIP together, not machine utilization alone.",
        "follow": "How would Little’s law help diagnose this situation?"
      }
    ]
  },
  {
    "id": "me-or",
    "name": "Operations Research",
    "scope": "Linear programming, transportation, assignment, network planning, queueing, game theory and decision models",
    "sources": [
      "https://gate2026.iitg.ac.in/doc/GATE2026_Syllabus/ME_2026_Syllabus.pdf"
    ],
    "topics": [
      {
        "title": "Linear programming formulation and graphical optimization",
        "theory": "Linear programming optimizes a linear objective subject to linear equality or inequality constraints. Decision variables must represent controllable quantities with explicit units. Resource constraints express consumption per unit times production quantity, while demand and policy constraints describe requirements. Nonnegativity is an assumption to state, not silently impose on quantities that may be signed. In two variables, half-planes intersect to form the feasible region. If a finite optimum exists, at least one extreme point is optimal; multiple optima can lie along an edge. An empty feasible region is infeasible, whereas an objective that can improve indefinitely is unbounded. Integer restrictions are additional requirements and cannot generally be handled by simply rounding an LP optimum.",
        "formula": "Maximize z=c_1x_1+c_2x_2 subject to Ax≤b and x≥0",
        "symbols": "x: decision vector; c: profit or cost coefficients; A: resource use matrix; b: resource availability.",
        "derivation": "A linear objective has parallel level sets. Move the level set in the improving direction until it last touches the feasible polyhedron. Under finite attainment an extreme point or optimal face provides the optimum.",
        "example": {
          "problem": "Maximize 3x+2y subject to x+y≤4, x≤2, y≤3 and x,y≥0.",
          "steps": [
            "Feasible corner points are (0,0), (2,0), (2,2), (1,3) and (0,3).",
            "Objective values are 0, 6, 10, 9 and 6.",
            "Select the largest feasible value."
          ],
          "answer": "x=2, y=2 and maximum z=10"
        },
        "trap": "Find intersections and test feasibility before evaluating them. Rounding a continuous solution may violate constraints.",
        "terms": [
          [
            "Feasible region",
            "Set of decisions satisfying every constraint"
          ],
          [
            "Extreme point",
            "Corner that cannot be expressed as a nontrivial average of other feasible points"
          ],
          [
            "Unbounded objective",
            "Objective can improve indefinitely while remaining feasible"
          ]
        ],
        "quiz": [
          {
            "question": "A production resource constraint with 2 hours per x and 3 per y and 60 available hours is what?",
            "correct": "2x+3y≤60",
            "distractors": [
              "2x+3y≥60",
              "x+y=60",
              "60x+60y≤5"
            ],
            "reason": "Total resource consumption cannot exceed availability.",
            "difficulty": "Medium"
          },
          {
            "question": "Maximize x+y subject to x+y≤5 and x,y≥0. What is the optimal value?",
            "correct": "5",
            "distractors": [
              "0",
              "10",
              "Unbounded"
            ],
            "reason": "All feasible points on x+y=5 attain the maximum.",
            "difficulty": "Medium"
          },
          {
            "question": "What does an empty feasible region mean?",
            "correct": "The problem is infeasible",
            "distractors": [
              "The optimum is necessarily zero",
              "The objective is unbounded",
              "Every point is optimal"
            ],
            "reason": "No decision satisfies all constraints.",
            "difficulty": "Easy"
          },
          {
            "question": "Why is rounding an LP solution unreliable for an integer problem?",
            "correct": "It can violate constraints or miss the best integer point",
            "distractors": [
              "LP variables are always integers",
              "Rounding always preserves resource use",
              "Integer objectives cannot be compared"
            ],
            "reason": "The integer feasible set must be searched with appropriate methods.",
            "difficulty": "Medium"
          },
          {
            "question": "With x,y≥0 and x−y≤1, maximizing x+y has what status?",
            "correct": "Unbounded",
            "distractors": [
              "Unique optimum at (1,0)",
              "Infeasible",
              "Optimum equal to 1"
            ],
            "reason": "Take x=y=t≥0; the constraint holds and x+y grows without bound.",
            "difficulty": "Medium"
          }
        ]
      },
      {
        "title": "Simplex ideas, duality and sensitivity",
        "theory": "The simplex method moves between basic feasible solutions while improving the objective, using slack or surplus variables to express constraints as equations. A basis may be degenerate when a basic variable is zero. Degeneracy can cause zero-length pivots and, under unsuitable pivot choices, cycling. The dual attaches values to constrained resources. Weak duality bounds the primal objective by any feasible dual objective, and strong duality gives equal optimal values when both finite optima exist. Shadow prices describe the marginal objective improvement from an incremental resource change only within the range that preserves the relevant optimal structure. Complementary slackness links unused resources with zero dual value and positive activity with binding dual constraints.",
        "formula": "Primal: max cᵀx, Ax≤b,x≥0; dual: min bᵀu, Aᵀu≥c,u≥0",
        "symbols": "u: nonnegative dual resource prices for this specific primal standard form; slack=b−Ax.",
        "derivation": "For any primal and dual feasible pair, cᵀx≤uᵀAx≤uᵀb, proving weak duality. At optimum the objective gap vanishes, so each nonnegative slack–dual-product term must be zero, yielding complementary slackness.",
        "example": {
          "problem": "Maximize 4x subject to 2x≤10 and x≥0. Form and solve the dual.",
          "steps": [
            "Primal optimum uses x=5 and gives z=20.",
            "The dual is minimize 10u subject to 2u≥4 and u≥0.",
            "The smallest feasible dual price is u=2.",
            "Dual objective=10×2=20, matching the primal."
          ],
          "answer": "Optimal primal x=5; dual u=2; objective=20."
        },
        "trap": "Shadow prices are local sensitivities, not prices that remain valid after arbitrary resource changes.",
        "terms": [
          [
            "Slack variable",
            "Unused amount of a ≤ resource"
          ],
          [
            "Shadow price",
            "Local marginal value of a constraint resource"
          ],
          [
            "Degeneracy",
            "Basic feasible solution with a zero basic variable"
          ]
        ],
        "quiz": [
          {
            "question": "For max cᵀx with Ax≤b and x≥0, what is the dual objective?",
            "correct": "Minimize bᵀu",
            "distractors": [
              "Maximize bᵀu",
              "Minimize cᵀu",
              "Maximize Ax"
            ],
            "reason": "The dual assigns resource prices and minimizes the resource-value bound.",
            "difficulty": "Medium"
          },
          {
            "question": "A ≤ resource has positive slack at an optimal primal–dual pair. Its dual value must be what?",
            "correct": "0",
            "distractors": [
              "1",
              "Negative",
              "Infinite"
            ],
            "reason": "Complementary slackness requires dual value times slack to vanish.",
            "difficulty": "Medium"
          },
          {
            "question": "An optimal shadow price is ₹5/hour within a valid range. Adding 3 hours changes optimal profit by what amount?",
            "correct": "₹15 increase",
            "distractors": [
              "₹5 increase",
              "₹3 decrease",
              "No possible calculation"
            ],
            "reason": "The local sensitivity is price multiplied by resource increment.",
            "difficulty": "Medium"
          },
          {
            "question": "What is a degenerate basic solution?",
            "correct": "At least one basic variable is zero",
            "distractors": [
              "Every variable is negative",
              "The problem has no constraints",
              "Every objective is unbounded"
            ],
            "reason": "Degeneracy concerns a zero-valued basic variable.",
            "difficulty": "Easy"
          },
          {
            "question": "A primal feasible maximization solution has value 40 and a dual feasible minimization solution value 40. What follows?",
            "correct": "Both are optimal",
            "distractors": [
              "Both are infeasible",
              "A better primal value must exist",
              "The dual gap is 80"
            ],
            "reason": "Weak duality leaves no room for improvement when their bounds coincide.",
            "difficulty": "Medium"
          }
        ]
      },
      {
        "title": "Transportation and assignment models",
        "theory": "A transportation model allocates shipments from supply nodes to demand nodes at minimum linear cost. A balanced model has total supply equal to total demand; a dummy node can represent excess capacity or unmet demand, with a cost chosen to reflect its meaning. Initial allocation rules produce feasible starting points but do not prove optimality. Potentials or stepping-stone reduced costs test whether reallocating along closed loops can improve cost. A basic nondegenerate m-by-n transportation solution has m+n−1 positive allocations; degeneracy requires careful basis handling. The assignment problem is a special one-to-one allocation model with one unit per row and column. Row and column reductions preserve relative assignment costs because every complete assignment selects exactly one entry from each.",
        "formula": "Minimize Σ_iΣ_j c_ij x_ij; Σ_j x_ij=s_i; Σ_i x_ij=d_j; x_ij≥0",
        "symbols": "x_ij: shipped quantity; c_ij: unit shipment cost; s_i: supply; d_j: demand.",
        "derivation": "Each row conservation equation allocates all available supply and each column meets demand. One equation is redundant in a balanced connected model, explaining the m+n−1 basis size. Assignment adds one-to-one row and column totals.",
        "example": {
          "problem": "Assign two workers to two jobs. Costs are A→1=4, A→2=7, B→1=6, B→2=3. Find the cheaper complete assignment.",
          "steps": [
            "There are two one-to-one assignments.",
            "A→1 and B→2 costs 4+3=7.",
            "A→2 and B→1 costs 7+6=13."
          ],
          "answer": "Assign A to job 1 and B to job 2; total cost=7."
        },
        "trap": "A greedy lowest individual cost does not always produce the best complete assignment; feasibility couples choices.",
        "terms": [
          [
            "Balanced transportation",
            "Model with equal total supply and demand"
          ],
          [
            "Dummy node",
            "Artificial row or column balancing a model"
          ],
          [
            "Assignment",
            "One-to-one matching of agents to tasks"
          ]
        ],
        "quiz": [
          {
            "question": "A nondegenerate 3-source, 4-destination transportation basis contains how many positive allocations?",
            "correct": "6",
            "distractors": [
              "7",
              "12",
              "5"
            ],
            "reason": "m+n−1=3+4−1=6.",
            "difficulty": "Medium"
          },
          {
            "question": "Total supply is 100 and demand 80. How much demand should a balancing dummy destination have?",
            "correct": "20",
            "distractors": [
              "80",
              "100",
              "180"
            ],
            "reason": "The dummy absorbs the 20-unit excess supply.",
            "difficulty": "Medium"
          },
          {
            "question": "Why does subtracting a constant from each entry of one assignment row preserve the optimal assignment?",
            "correct": "Every complete assignment uses exactly one entry from that row",
            "distractors": [
              "It makes all costs zero",
              "Assignments may omit that row freely",
              "It changes only infeasible solutions"
            ],
            "reason": "All complete assignment totals decrease by the same constant.",
            "difficulty": "Medium"
          },
          {
            "question": "For costs [[9,2],[4,8]], what is the minimum two-by-two assignment cost?",
            "correct": "6",
            "distractors": [
              "17",
              "10",
              "12"
            ],
            "reason": "Cross assignment costs 2+4=6 versus diagonal cost 9+8=17.",
            "difficulty": "Medium"
          },
          {
            "question": "Does a northwest-corner transportation allocation alone establish minimum cost?",
            "correct": "No; it supplies a feasible starting allocation",
            "distractors": [
              "Yes for every cost matrix",
              "Only because costs are ignored",
              "It proves infeasibility"
            ],
            "reason": "The method uses supply and demand positions rather than cost optimality conditions.",
            "difficulty": "Medium"
          }
        ]
      },
      {
        "title": "Network planning: CPM, PERT and critical paths",
        "theory": "A project network represents activity precedence. A forward pass computes earliest starts from predecessor finishes; a backward pass computes latest finishes without delaying the required completion. Total float is the difference between latest and earliest start for an activity. A critical path is a longest-duration path through a deterministic acyclic network; delaying any activity on an unchanged critical path delays the project. Multiple critical paths can exist. PERT uses optimistic, most-likely and pessimistic estimates to approximate an activity mean and variance. Summing variances along a presumed critical path assumes independence and a fixed path. Normal probability estimates can be inaccurate when paths compete or duration distributions are strongly nonnormal.",
        "formula": "t_e=(a+4m+b)/6; σ²=((b−a)/6)²; float=LS−ES",
        "symbols": "a,m,b: optimistic, most-likely and pessimistic duration; ES,LS: earliest and latest start.",
        "derivation": "PERT’s three-point weighted mean gives the most-likely estimate four times the weight of each endpoint. The range/6 approximation estimates standard deviation. Project duration in CPM is the maximum of path sums, not their average.",
        "example": {
          "problem": "Activity A takes 3 days, then B and C run in parallel for 4 and 6 days. D takes 2 days after both finish. Find project duration and the critical path.",
          "steps": [
            "A finishes at day 3.",
            "B finishes at 3+4=7; C at 3+6=9.",
            "D waits for both, starts at 9 and finishes at 11.",
            "The controlling path is A–C–D."
          ],
          "answer": "11 days; critical path A–C–D."
        },
        "trap": "Do not add durations of parallel branches as if they were serial. A changed duration can change the critical path.",
        "terms": [
          [
            "Critical path",
            "Longest-duration precedence path controlling completion"
          ],
          [
            "Total float",
            "Delay available without delaying project completion"
          ],
          [
            "Forward pass",
            "Calculation of earliest event or activity times"
          ]
        ],
        "quiz": [
          {
            "question": "PERT estimates are a=2,m=5,b=8 days. What is expected duration?",
            "correct": "5 days",
            "distractors": [
              "4 days",
              "6 days",
              "15 days"
            ],
            "reason": "(2+4×5+8)/6=5.",
            "difficulty": "Medium"
          },
          {
            "question": "For a=2 and b=8 days, what is the PERT variance estimate?",
            "correct": "1 day²",
            "distractors": [
              "6 day²",
              "36 day²",
              "0.5 day²"
            ],
            "reason": "((8−2)/6)²=1.",
            "difficulty": "Medium"
          },
          {
            "question": "An activity has ES=4 and LS=7 days. What is total float?",
            "correct": "3 days",
            "distractors": [
              "11 days",
              "4 days",
              "7 days"
            ],
            "reason": "Float=LS−ES.",
            "difficulty": "Medium"
          },
          {
            "question": "Paths have durations 12,15 and 14 days. What is deterministic project duration?",
            "correct": "15 days",
            "distractors": [
              "41 days",
              "12 days",
              "13.67 days"
            ],
            "reason": "Completion must await the longest path.",
            "difficulty": "Easy"
          },
          {
            "question": "If two critical paths exist, crashing an activity found only on one path may do what?",
            "correct": "Leave project duration unchanged",
            "distractors": [
              "Always shorten the project by the full crash",
              "Make all activities noncritical",
              "Remove all precedence constraints"
            ],
            "reason": "The other unchanged critical path may still control completion.",
            "difficulty": "Medium"
          }
        ]
      },
      {
        "title": "Queueing models and service-system performance",
        "theory": "Queueing models relate arrival variability, service variability and resource capacity to waiting. The M/M/1 model assumes a Poisson arrival process, independent exponential service times, one server, an unlimited waiting room, first-come service and stationary rates. A steady-state distribution requires arrival rate below service rate. Utilization near one creates rapidly growing average queues, even if nominal capacity still exceeds demand. Little’s law connects queue or system population with waiting or total time, provided consistent boundaries are used. An arrival rate slightly below service rate does not guarantee acceptable service. Real systems with batching, priorities, finite population, nonstationarity or multiple servers need different models.",
        "formula": "ρ=λ/μ<1; L=ρ/(1−ρ); W=1/(μ−λ); W_q=λ/[μ(μ−λ)]",
        "symbols": "λ: arrivals per time; μ: single-server service rate; L: average jobs in system; W: mean total system time; W_q: mean queue waiting.",
        "derivation": "For M/M/1, birth–death balance gives p_n=(1−ρ)ρ^n. Summing n p_n gives L=ρ/(1−ρ). Little’s law W=L/λ yields W=1/(μ−λ). Subtract mean service time 1/μ to obtain queue waiting time.",
        "example": {
          "problem": "Customers arrive at 6/hour and a single exponential server serves at 10/hour. Find utilization, mean system population and mean total time.",
          "steps": [
            "ρ=6/10=0.6, satisfying stability.",
            "L=0.6/(1−0.6)=1.5 customers.",
            "W=1/(10−6)=0.25 hour=15 min.",
            "Mean service time is 6 min, leaving mean queue wait 9 min."
          ],
          "answer": "Utilization 60%; L=1.5; W=15 min; W_q=9 min."
        },
        "trap": "Use rates with the same time unit and distinguish jobs in queue from jobs in service plus queue.",
        "terms": [
          [
            "Utilization",
            "Fraction of server capacity demanded on average"
          ],
          [
            "System time",
            "Waiting time plus service time"
          ],
          [
            "Stability",
            "Condition allowing a finite stationary queue distribution"
          ]
        ],
        "quiz": [
          {
            "question": "An M/M/1 system has λ=4/hour and μ=5/hour. What is utilization?",
            "correct": "0.8",
            "distractors": [
              "1.25",
              "0.2",
              "9"
            ],
            "reason": "For a stable single-server M/M/1 queue, utilization is arrival rate divided by service rate. Both rates use hours here, so ρ=4/5=0.8. Because ρ<1, this model has a steady-state queue distribution.",
            "difficulty": "Medium"
          },
          {
            "question": "For λ=4/hour and μ=5/hour, what is mean system time?",
            "correct": "1 hour",
            "distractors": [
              "0.2 hour",
              "0.8 hour",
              "5 hours"
            ],
            "reason": "W=1/(μ−λ)=1 hour.",
            "difficulty": "Medium"
          },
          {
            "question": "If λ≥μ in an unlimited M/M/1 queue, what is the steady-state mean queue size?",
            "correct": "No finite stable steady-state mean",
            "distractors": [
              "Always zero",
              "Exactly one",
              "Always λ/μ"
            ],
            "reason": "Arrivals meet or exceed service capacity, so the stationary geometric distribution is not normalizable.",
            "difficulty": "Medium"
          },
          {
            "question": "Average queue population is 3 and arrival rate 6/hour. What is mean queue waiting time?",
            "correct": "0.5 hour",
            "distractors": [
              "2 hours",
              "18 hours",
              "0.167 hour"
            ],
            "reason": "Apply Little’s law to the queue: W_q=L_q/λ.",
            "difficulty": "Medium"
          },
          {
            "question": "Why does high utilization create long waiting in a variable-arrival system?",
            "correct": "There is little spare capacity to clear temporary bursts",
            "distractors": [
              "The server always becomes faster",
              "Variability disappears",
              "Every arrival sees an empty system"
            ],
            "reason": "Random bunching accumulates when recovery capacity is small.",
            "difficulty": "Medium"
          }
        ]
      },
      {
        "title": "Game theory, decision criteria and discrete optimization",
        "theory": "In a two-person zero-sum game, one player’s gain is the other’s loss. A payoff matrix must state whose payoff is shown. The maximizing player compares row minima using maximin; the minimizing player compares column maxima using minimax. Equality establishes a pure-strategy saddle point. Without one, mixed strategies randomize actions so an opponent cannot exploit a fixed predictable choice. Decision-making under risk uses probabilities and expected value, whereas maximin or minimax regret can be used without assigned probabilities but embody different attitudes toward uncertainty. Discrete optimization adds indivisible choices; a model formulation should identify binary or integer decisions explicitly. The right optimization method follows the model’s structure, not a superficial resemblance to another problem.",
        "formula": "Pure saddle point: max_i min_j a_ij = min_j max_i a_ij; E[X]=Σp_i x_i",
        "symbols": "a_ij: payoff to the row player; p_i: outcome probability with p_i≥0 and Σp_i=1.",
        "derivation": "A row player can guarantee at least its chosen row minimum. A column player can cap payoff at its chosen column maximum. If these bounds coincide, neither player can gain by unilateral deviation. Expected value weights each consequence by its probability.",
        "example": {
          "problem": "For payoff matrix [[3,1],[4,2]] to the maximizing row player, identify any pure saddle point.",
          "steps": [
            "Row minima are 1 and 2, so maximin=2 in row 2.",
            "Column maxima are 4 and 2, so minimax=2 in column 2.",
            "The equal bounds identify entry (row 2,column 2)."
          ],
          "answer": "Saddle payoff=2 at row 2, column 2."
        },
        "trap": "Do not maximize both players’ payoffs when the matrix contains only the row player’s zero-sum payoff.",
        "terms": [
          [
            "Maximin",
            "Largest guaranteed minimum payoff"
          ],
          [
            "Saddle point",
            "Entry optimal against unilateral pure-strategy deviation"
          ],
          [
            "Expected value",
            "Probability-weighted average outcome"
          ]
        ],
        "quiz": [
          {
            "question": "For matrix [[2,−1],[0,3]], what is the row-player maximin?",
            "correct": "0",
            "distractors": [
              "2",
              "3",
              "−1"
            ],
            "reason": "Row minima are −1 and 0, and the larger is 0.",
            "difficulty": "Medium"
          },
          {
            "question": "For matrix [[2,−1],[0,3]], what is the column-player minimax?",
            "correct": "2",
            "distractors": [
              "0",
              "3",
              "−1"
            ],
            "reason": "Column maxima are 2 and 3, and the smaller is 2.",
            "difficulty": "Medium"
          },
          {
            "question": "If maximin differs from minimax in a finite zero-sum matrix game, what follows?",
            "correct": "No pure-strategy saddle point exists",
            "distractors": [
              "The game has no mixed equilibrium",
              "Both players should maximize row payoff",
              "The payoff matrix is invalid"
            ],
            "reason": "A pure saddle requires equality of the bounds.",
            "difficulty": "Medium"
          },
          {
            "question": "A decision gives ₹100 with probability 0.3 and ₹40 with probability 0.7. What is expected payoff?",
            "correct": "₹58",
            "distractors": [
              "₹70",
              "₹42",
              "₹140"
            ],
            "reason": "0.3×100+0.7×40=58.",
            "difficulty": "Medium"
          },
          {
            "question": "Which variable type models whether a facility is opened?",
            "correct": "Binary, 0 or 1",
            "distractors": [
              "Unrestricted real only",
              "Negative continuous only",
              "A probability necessarily greater than 1"
            ],
            "reason": "The decision is indivisible: closed or open.",
            "difficulty": "Easy"
          }
        ]
      }
    ],
    "interview": [
      {
        "prompt": "Does an optimal LP answer remain optimal after rounding?",
        "answer": "No. Rounding can violate constraints and can miss a better feasible integer solution. If quantities are indivisible, formulate an integer or mixed-integer model and solve that feasible set explicitly.",
        "follow": "Can rounding down also fail when a minimum-demand constraint exists?"
      },
      {
        "prompt": "Why should a service counter avoid being planned at 100% average utilization?",
        "answer": "With variable arrivals and service times, temporary overloads need spare capacity to clear. In an unlimited M/M/1 system, mean waiting diverges as utilization approaches one; practical service targets generally require slack or other variability controls.",
        "follow": "Which M/M/1 assumptions would you verify before using its waiting-time formula?"
      }
    ]
  },
  {
    "id": "me-apt",
    "name": "General Aptitude",
    "scope": "Grammar and vocabulary, reading, numerical reasoning, data interpretation, probability, logic and spatial transformations",
    "sources": [
      "https://gate2026.iitg.ac.in/doc/GATE2026_Syllabus/GA_2026_Syllabus.pdf"
    ],
    "topics": [
      {
        "title": "Grammar, agreement, tense, articles and connectors",
        "theory": "A grammatical sentence coordinates its subject, verb, modifiers and logical connections. Identify the head of the subject rather than choosing a verb based on the nearest noun: “the list of parts is ready” has the singular head “list.” Tense marks time and aspect; a completed event at a specified past time normally takes simple past rather than present perfect. Articles depend on countability, specificity and pronunciation: “an hour” begins with a vowel sound, whereas “a university” begins with a consonant sound. Prepositions and connectors express relationships; “although” introduces contrast and should not be redundantly paired with “but” for the same clause. Parallel constructions keep equivalent items in comparable grammatical forms. Meaning still matters: a sentence can be grammatically plausible but logically inappropriate.",
        "formula": "Subject number ↔ finite-verb number; comparative parallelism: both A and B; either A or B",
        "symbols": "A finite verb carries tense or agreement; a head noun determines the number of a noun phrase.",
        "derivation": "To check agreement, remove intervening prepositional phrases and identify the subject head. To check parallelism, isolate the items linked by a conjunction and compare their grammatical roles. Article choice between a and an follows the first spoken sound, not the first written letter.",
        "example": {
          "problem": "Correct the sentence: “The quality of these components are improving, although the delivery are late.”",
          "steps": [
            "The first subject head is “quality,” singular, so choose “is improving.”",
            "The second subject is “delivery,” singular, so choose “is late.”",
            "“Although” appropriately contrasts quality improvement with late delivery."
          ],
          "answer": "The quality of these components is improving, although the delivery is late."
        },
        "trap": "Do not let plural nouns inside an “of” phrase attract the verb away from a singular subject head.",
        "terms": [
          [
            "Subject head",
            "Main word determining a noun phrase’s agreement"
          ],
          [
            "Parallelism",
            "Comparable grammatical structure for linked items"
          ],
          [
            "Article",
            "Determiner such as a, an or the"
          ]
        ],
        "quiz": [
          {
            "question": "Choose the correct completion: “The set of measurements ___ consistent.”",
            "correct": "is",
            "distractors": [
              "are",
              "were being are",
              "have"
            ],
            "reason": "The singular head “set” takes “is.”",
            "difficulty": "Easy"
          },
          {
            "question": "Choose the correct phrase.",
            "correct": "an hour",
            "distractors": [
              "a hour",
              "an university",
              "a honest answer"
            ],
            "reason": "“Hour” begins with a vowel sound despite its written h.",
            "difficulty": "Easy"
          },
          {
            "question": "Which sentence uses a suitable tense with a definite finished past time?",
            "correct": "She submitted the report yesterday.",
            "distractors": [
              "She has submitted the report yesterday.",
              "She submitting the report yesterday.",
              "She submit the report yesterday."
            ],
            "reason": "Simple past suits the explicitly finished time “yesterday.”",
            "difficulty": "Medium"
          },
          {
            "question": "Choose the parallel expression.",
            "correct": "The role requires planning, testing and reporting.",
            "distractors": [
              "The role requires planning, to test and reports.",
              "The role requires plan, testing and to reporting.",
              "The role requires to plan, testing and report."
            ],
            "reason": "Three gerunds perform the same grammatical role.",
            "difficulty": "Medium"
          },
          {
            "question": "Choose the correct contrastive sentence.",
            "correct": "Although the task was difficult, she finished it.",
            "distractors": [
              "Although the task was difficult, but she finished it.",
              "Because the task was difficult, although she finished it.",
              "Despite the task was difficult, she finished it."
            ],
            "reason": "“Although” introduces a finite subordinate clause; no second “but” is required.",
            "difficulty": "Medium"
          }
        ]
      },
      {
        "title": "Vocabulary in context, analogies and narrative sequencing",
        "theory": "Vocabulary questions test meaning in context rather than the longest synonym list. Read the whole sentence to identify tone, contrast and cause before selecting a word. A technical word can have a general-language meaning, so infer the intended sense from its grammatical role and neighboring ideas. Analogies compare relationships, such as tool-to-function or material-to-product; matching only a loose association is insufficient. For paragraph ordering, identify an introductory statement, then follow references, chronology and logical dependencies. Pronouns usually require a clear prior referent; words such as “therefore,” “however” and “finally” signal argument structure. A plausible order should create a coherent chain without requiring an unintroduced person or object.",
        "formula": "Analogy test: relation(A,B)=relation(C,D); sequence: introduce → develop → conclude",
        "symbols": "A,B,C,D: analogy terms; relation includes direction, not merely association.",
        "derivation": "State the relationship in a short sentence, then apply that exact direction to candidate pairs. For sequencing, identify mandatory predecessor links: an event must usually be introduced before “this event” can refer to it.",
        "example": {
          "problem": "Order these sentences: P “This result prompted a second trial.” Q “The team tested a new alloy.” R “The second trial confirmed the improvement.” S “The first trial showed higher strength.”",
          "steps": [
            "Q introduces the alloy test and the team.",
            "S reports the first result, supplying the referent for “this result.”",
            "P introduces the second trial.",
            "R reports its outcome."
          ],
          "answer": "Q–S–P–R"
        },
        "trap": "A familiar word pair may be a distractor if its relationship or direction differs from the original analogy.",
        "terms": [
          [
            "Context clue",
            "Neighboring information constraining word meaning"
          ],
          [
            "Analogy",
            "Comparison of matching relations"
          ],
          [
            "Referent",
            "Entity to which a pronoun or phrase points"
          ]
        ],
        "quiz": [
          {
            "question": "“The revision was concise; it removed repetition without losing meaning.” What does concise mean here?",
            "correct": "Brief and clear",
            "distractors": [
              "Uncertain",
              "Extremely delayed",
              "Deliberately misleading"
            ],
            "reason": "Removing repetition while retaining meaning indicates economical expression.",
            "difficulty": "Easy"
          },
          {
            "question": "Thermometer is to temperature as balance is to what?",
            "correct": "Mass",
            "distractors": [
              "Heat",
              "Distance",
              "Time"
            ],
            "reason": "The relation is measuring instrument to the quantity it measures.",
            "difficulty": "Medium"
          },
          {
            "question": "“The proposal was feasible, but not economical.” What is supported?",
            "correct": "It could be carried out but was financially unattractive",
            "distractors": [
              "It was physically impossible",
              "It had already been approved",
              "It was necessarily unsafe"
            ],
            "reason": "“Feasible” concerns practicability; “not economical” concerns cost.",
            "difficulty": "Medium"
          },
          {
            "question": "Which sentence is the strongest opening of a new paragraph with no prior context?",
            "correct": "A research team developed a new coating.",
            "distractors": [
              "This coating then failed.",
              "Therefore, it was rejected.",
              "Such a result surprised them."
            ],
            "reason": "It introduces entities without relying on earlier referents.",
            "difficulty": "Medium"
          },
          {
            "question": "Choose the closest meaning of “mitigate” in “The redesign mitigated vibration.”",
            "correct": "Reduce its severity",
            "distractors": [
              "Measure its frequency exactly",
              "Eliminate all motion necessarily",
              "Increase its severity"
            ],
            "reason": "Mitigate means make less severe, not necessarily eliminate.",
            "difficulty": "Medium"
          }
        ]
      },
      {
        "title": "Reading comprehension, inference and argument evaluation",
        "theory": "Comprehension separates what a passage states from what it merely permits. An inference must be supported by the given information; outside knowledge cannot replace missing premises. Words such as “all,” “some,” “only,” “may” and “must” control logical strength. A correlation does not alone establish causation because confounding variables or reverse causation may explain it. An argument typically contains evidence and a conclusion; an assumption bridges a gap between them. Strengthening evidence reduces plausible alternative explanations, whereas weakening evidence exposes a relevant alternative or an unsupported generalization. In a short passage, first identify its central claim and contrast markers, then test each answer against the actual scope of the text.",
        "formula": "Supported conclusion ⊆ information licensed by the premises; correlation alone ≠ causation",
        "symbols": "Premise: information offered as support; conclusion: claim inferred; assumption: unstated condition needed by the argument.",
        "derivation": "Use a counterexample test: if the premises can remain true while a proposed conclusion is false, that conclusion is not logically necessary. For causal claims, ask whether another variable could generate both observed changes.",
        "example": {
          "problem": "Passage: “After a new inspection policy began, reported defects increased. The manager concluded that production quality had worsened.” Identify a competing explanation.",
          "steps": [
            "The observation concerns reported defects, not necessarily all produced defects.",
            "A more sensitive inspection policy could detect previously missed defects.",
            "Thus the rise in reports alone does not establish a rise in actual defect generation."
          ],
          "answer": "The new policy may have improved detection rather than worsened production."
        },
        "trap": "Do not strengthen “may” into “must,” or infer a reverse implication without evidence.",
        "terms": [
          [
            "Inference",
            "Conclusion supported by stated information"
          ],
          [
            "Confounder",
            "Other variable capable of explaining an association"
          ],
          [
            "Assumption",
            "Unstated premise needed to support an argument"
          ]
        ],
        "quiz": [
          {
            "question": "“Some tested samples failed.” Which conclusion must follow?",
            "correct": "At least one tested sample failed",
            "distractors": [
              "All samples failed",
              "No sample passed",
              "Exactly half failed"
            ],
            "reason": "“Some” entails existence but not a universal proportion.",
            "difficulty": "Easy"
          },
          {
            "question": "A passage states that every certified inspector completed training. What is necessarily true?",
            "correct": "No certified inspector is untrained",
            "distractors": [
              "Every trained person is certified",
              "No trainee becomes certified",
              "Only inspectors receive training"
            ],
            "reason": "All certified inspectors belong to the trained group; the reverse is not given.",
            "difficulty": "Medium"
          },
          {
            "question": "Sales of fans and ice cream rise together. Why does this not prove fans cause ice-cream purchases?",
            "correct": "Hot weather may raise both",
            "distractors": [
              "Correlation can never be measured",
              "Ice cream is always free",
              "Fans cannot be sold"
            ],
            "reason": "A common cause can create the association.",
            "difficulty": "Medium"
          },
          {
            "question": "“Only shortlisted candidates were interviewed.” Asha was interviewed. What follows?",
            "correct": "Asha was shortlisted",
            "distractors": [
              "Asha was selected for the job",
              "All shortlisted candidates were interviewed",
              "Asha scored the highest"
            ],
            "reason": "“Only shortlisted” makes shortlisting necessary for interview.",
            "difficulty": "Medium"
          },
          {
            "question": "A claim that a new tool improves productivity is based only on its users being more experienced. What would best strengthen a causal interpretation?",
            "correct": "A controlled comparison with similar experience levels",
            "distractors": [
              "A larger difference in user experience",
              "A testimonial from one user only",
              "Changing the productivity definition afterward"
            ],
            "reason": "Controlling a plausible confounder makes the tool effect more credible.",
            "difficulty": "Medium"
          }
        ]
      },
      {
        "title": "Ratios, percentages, rates, powers and logarithms",
        "theory": "Ratios compare quantities using a common basis. Percentage change divides the difference by the original value, so the same absolute rise and fall generally have different percentages. Successive percentage changes multiply their factors rather than simply adding signed percentages. Rates combine only when their numerators and denominators represent compatible quantities: work rates add, while average speed is total distance divided by total time. Exponents encode repeated multiplication; logarithms invert exponentiation and convert products to sums within their positive domain. Estimation should preserve order of magnitude and sign before fine arithmetic. A quick dimensional check often eliminates a numerically attractive but impossible answer.",
        "formula": "Percent change=100(new−old)/old; net factor=(1+a)(1+b); log_b(xy)=log_b x+log_b y",
        "symbols": "a,b in the net-factor expression are fractional signed changes; logarithm base must be positive and not 1, and arguments positive.",
        "derivation": "After fractional change a, a quantity X becomes X(1+a). A second change b acts on this new amount, giving X(1+a)(1+b). For fixed work W, completion time is W divided by the combined work rate.",
        "example": {
          "problem": "A price rises 20% and then falls 20%. Find the final price relative to an initial ₹100.",
          "steps": [
            "A 20% rise multiplies the price by 1.2, giving ₹120.",
            "The 20% fall applies to ₹120, so multiply by 0.8.",
            "₹120×0.8=₹96.",
            "Compare ₹96 with the original ₹100."
          ],
          "answer": "₹96, a net 4% decrease."
        },
        "trap": "The base of a later percentage is the current value, not automatically the original value.",
        "terms": [
          [
            "Ratio",
            "Relative magnitude of two quantities"
          ],
          [
            "Work rate",
            "Amount of work completed per unit time"
          ],
          [
            "Logarithm",
            "Exponent needed to obtain a positive number from a base"
          ]
        ],
        "quiz": [
          {
            "question": "A value increases from 80 to 100. What is the percentage increase?",
            "correct": "25%",
            "distractors": [
              "20%",
              "80%",
              "125%"
            ],
            "reason": "Increase 20 divided by original 80 is 0.25.",
            "difficulty": "Medium"
          },
          {
            "question": "A completes a job in 6 hours and B in 3 hours. Working together at constant independent rates, how long do they take?",
            "correct": "2 hours",
            "distractors": [
              "9 hours",
              "4.5 hours",
              "3 hours"
            ],
            "reason": "Combined rate=1/6+1/3=1/2 job/hour.",
            "difficulty": "Medium"
          },
          {
            "question": "Equal distances are traveled at 30 and 60 km/h. What is average speed?",
            "correct": "40 km/h",
            "distractors": [
              "45 km/h",
              "90 km/h",
              "20 km/h"
            ],
            "reason": "For each distance d, total time=d/30+d/60=d/20 and total distance=2d.",
            "difficulty": "Medium"
          },
          {
            "question": "If log_10 x=3, what is x?",
            "correct": "1000",
            "distractors": [
              "30",
              "3",
              "0.001"
            ],
            "reason": "The logarithm means 10³=x.",
            "difficulty": "Easy"
          },
          {
            "question": "Quantities are in ratio 2:3 and sum to 50. What is the smaller quantity?",
            "correct": "20",
            "distractors": [
              "25",
              "30",
              "10"
            ],
            "reason": "There are 5 equal ratio parts, each worth 10.",
            "difficulty": "Medium"
          }
        ]
      },
      {
        "title": "Data interpretation, averages and elementary statistics",
        "theory": "Read a table or graph’s labels, units, time basis and scale before computing. A truncated vertical axis can exaggerate visual differences; pie-chart sectors represent fractions of a common whole. Distinguish absolute change from percentage change and compare like with like. An arithmetic mean weights each observation equally, while grouped or weighted means must account for frequency. The median is a positional center and can be less affected by extreme observations. Population variance averages squared deviations over N; sample variance commonly uses N−1 when estimating an underlying population variance from independent samples. A data summary cannot establish causal explanations by itself. When combining groups, multiply each group mean by its size before dividing by total size.",
        "formula": "x̄=Σw_i x_i/Σw_i; σ²=Σ(x_i−μ)²/N; sector angle=360°×fraction",
        "symbols": "w_i: count or weight; x̄: weighted mean; μ: population mean; N: population observation count.",
        "derivation": "A combined mean divides total value by total count. Group total is group mean times group size. Variance squares deviations so they do not cancel and has squared measurement units; its square root restores original units.",
        "example": {
          "problem": "A class of 20 students averages 60 marks and a class of 30 averages 70. Find the combined mean.",
          "steps": [
            "First class total=20×60=1200 marks.",
            "Second class total=30×70=2100 marks.",
            "Combined total=3300 and combined count=50.",
            "Mean=3300/50."
          ],
          "answer": "66 marks"
        },
        "trap": "Do not average subgroup averages without weighting unless the group sizes are equal.",
        "terms": [
          [
            "Weighted mean",
            "Average accounting for different counts or weights"
          ],
          [
            "Median",
            "Middle ordered value or average of the two middle values"
          ],
          [
            "Variance",
            "Mean squared deviation under the stated convention"
          ]
        ],
        "quiz": [
          {
            "question": "A pie-chart category occupies 90°. What fraction of the total is it?",
            "correct": "25%",
            "distractors": [
              "90%",
              "20%",
              "40%"
            ],
            "reason": "90/360=1/4.",
            "difficulty": "Easy"
          },
          {
            "question": "Data are 1,2,3,4,100. What is the median?",
            "correct": "3",
            "distractors": [
              "22",
              "4",
              "100"
            ],
            "reason": "The third observation is the middle of the ordered five.",
            "difficulty": "Medium"
          },
          {
            "question": "The population values are 2 and 4. What is their population variance?",
            "correct": "1",
            "distractors": [
              "2",
              "0",
              "4"
            ],
            "reason": "Mean is 3; average squared deviation is (1+1)/2=1.",
            "difficulty": "Medium"
          },
          {
            "question": "A group of 10 has mean 40 and a group of 30 mean 60. What is the combined mean?",
            "correct": "55",
            "distractors": [
              "50",
              "100",
              "45"
            ],
            "reason": "(10×40+30×60)/40=2200/40=55.",
            "difficulty": "Medium"
          },
          {
            "question": "Revenue rises from ₹2 million to ₹3 million while units sold stay fixed. What necessarily rises by 50%?",
            "correct": "Average revenue per unit",
            "distractors": [
              "Profit",
              "Manufacturing efficiency",
              "Market share"
            ],
            "reason": "With a fixed unit count, total revenue and revenue per unit have the same proportional change.",
            "difficulty": "Medium"
          }
        ]
      },
      {
        "title": "Counting, probability and conditional reasoning",
        "theory": "Counting begins by deciding whether order matters and whether repetition is allowed. Multiplication counts sequential independent choices; addition combines disjoint alternatives. Permutations count ordered selections, while combinations count subsets without order. Probability divides favorable outcomes by equally likely possible outcomes only when that equal-likelihood model is justified. Independence means one event does not change another’s probability; mutually exclusive nonzero events cannot be independent. Conditional probability restricts the sample space to the event already known. Sampling without replacement changes later probabilities. For “at least one” questions, the complement “none” often reduces the calculation. Check that probabilities lie between zero and one and that a proposed outcome space does not count equivalent arrangements multiple times.",
        "formula": "nCr=n!/[r!(n−r)!]; P(A|B)=P(A∩B)/P(B); P(A∪B)=P(A)+P(B)−P(A∩B)",
        "symbols": "n: available distinct objects; r: selected objects; B must have positive probability for the conditional probability.",
        "derivation": "An ordered r-selection has n!/(n−r)! arrangements. Each unordered subset is counted r! times, yielding combinations. Conditional probability normalizes the overlap by the probability of the restricted event B.",
        "example": {
          "problem": "A box contains 3 red and 2 blue balls. Two balls are drawn without replacement. Find the probability both are red.",
          "steps": [
            "First draw is red with probability 3/5.",
            "After one red is removed, 2 red remain among 4 balls, giving 2/4.",
            "Multiply the sequential conditional probabilities."
          ],
          "answer": "(3/5)(2/4)=3/10"
        },
        "trap": "Without replacement, the second probability is conditional on the first outcome; do not square the original fraction.",
        "terms": [
          [
            "Combination",
            "Unordered selection of distinct objects"
          ],
          [
            "Conditional probability",
            "Probability after restricting to known information"
          ],
          [
            "Independence",
            "Condition P(A∩B)=P(A)P(B)"
          ]
        ],
        "quiz": [
          {
            "question": "How many two-person committees can be selected from five distinct people?",
            "correct": "10",
            "distractors": [
              "20",
              "25",
              "5"
            ],
            "reason": "5C2=5×4/2=10.",
            "difficulty": "Medium"
          },
          {
            "question": "A fair coin is tossed twice. What is probability of at least one head?",
            "correct": "3/4",
            "distractors": [
              "1/2",
              "1/4",
              "1"
            ],
            "reason": "Use complement: 1−P(TT)=1−1/4.",
            "difficulty": "Medium"
          },
          {
            "question": "For independent events with probabilities 0.2 and 0.5, what is probability both occur?",
            "correct": "0.1",
            "distractors": [
              "0.7",
              "0.3",
              "0.4"
            ],
            "reason": "Independence gives the product 0.2×0.5.",
            "difficulty": "Medium"
          },
          {
            "question": "P(A∩B)=0.12 and P(B)=0.3. What is P(A|B)?",
            "correct": "0.4",
            "distractors": [
              "0.036",
              "2.5",
              "0.18"
            ],
            "reason": "Divide the overlap by P(B): 0.12/0.3.",
            "difficulty": "Medium"
          },
          {
            "question": "Can two mutually exclusive events with positive probabilities be independent?",
            "correct": "No",
            "distractors": [
              "Always",
              "Only if their probabilities sum to one",
              "Only with a fair coin"
            ],
            "reason": "Their intersection has probability zero but the product of their positive probabilities is nonzero.",
            "difficulty": "Medium"
          }
        ]
      },
      {
        "title": "Logical deduction, numerical patterns and constraint reasoning",
        "theory": "Logical deduction asks what must follow from explicit premises. “All A are B” places A inside B; it does not imply every B is A or that any A exists unless existence is stated. Contraposition reverses and negates an implication and is valid, whereas the converse is not automatically valid. Arrangement problems are easier when constraints are represented as positions, inequalities or a small table rather than held in memory. Numerical patterns should use a consistent rule across all supplied terms, but finite sequences can have many mathematical continuations; exam reasoning seeks the simplest intended rule among choices. An analogy or pattern is evidence of a plausible relation, not a proof of a universal law. For necessary conclusions, actively look for a counterexample.",
        "formula": "A→B is equivalent to ¬B→¬A; A→B does not imply B→A",
        "symbols": "→: implication; ¬: negation; A,B: propositions rather than numerical variables.",
        "derivation": "If A is true while B is false, A→B fails. In exactly that same case ¬B is true while ¬A is false, so the contrapositive fails identically; they have the same truth conditions.",
        "example": {
          "problem": "All calibrated gauges are tagged. Gauge G is not tagged. Can G be calibrated?",
          "steps": [
            "The premise is calibrated→tagged.",
            "Its contrapositive is not tagged→not calibrated.",
            "Apply the stated fact that G is not tagged."
          ],
          "answer": "G is not calibrated under the premise."
        },
        "trap": "Do not infer calibrated from tagged: tags may also be attached to other gauges.",
        "terms": [
          [
            "Contrapositive",
            "Equivalent implication formed by reversing and negating"
          ],
          [
            "Converse",
            "Reversed implication that need not follow"
          ],
          [
            "Counterexample",
            "Case satisfying premises but violating a proposed conclusion"
          ]
        ],
        "quiz": [
          {
            "question": "All A are B; no B is C. What follows?",
            "correct": "No A is C",
            "distractors": [
              "All C are A",
              "Some A are C",
              "All B are A"
            ],
            "reason": "A lies inside B, which is disjoint from C.",
            "difficulty": "Medium"
          },
          {
            "question": "If it rains, the ground is wet. The ground is not wet. What follows within these premises?",
            "correct": "It did not rain",
            "distractors": [
              "It rained",
              "The implication is irrelevant",
              "The ground must be warm"
            ],
            "reason": "This is valid contraposition.",
            "difficulty": "Medium"
          },
          {
            "question": "In a row, A is left of B and B left of C. Which must hold?",
            "correct": "A is left of C",
            "distractors": [
              "C is left of A",
              "B is right of C",
              "A and C occupy the same place"
            ],
            "reason": "Left-of ordering is transitive for distinct positions.",
            "difficulty": "Easy"
          },
          {
            "question": "Under the rule that consecutive differences increase by 2, what follows 2,5,10,17?",
            "correct": "26",
            "distractors": [
              "24",
              "25",
              "34"
            ],
            "reason": "Differences are 3,5,7; the next is 9.",
            "difficulty": "Medium"
          },
          {
            "question": "“Every approved item is tested.” An item is tested. Is its approval logically guaranteed?",
            "correct": "No",
            "distractors": [
              "Yes",
              "Only if it is the first item",
              "Testing and approval are identical by definition"
            ],
            "reason": "The statement provides a necessary condition for approval, not a sufficient one.",
            "difficulty": "Medium"
          }
        ]
      },
      {
        "title": "Geometry, mensuration and spatial transformations",
        "theory": "Geometry problems begin with a diagram and clearly defined dimensions. Similar lengths scale by factor k, areas by k² and volumes by k³; mixing these laws is a common source of error. Rotation preserves size and distance while changing orientation. Reflection preserves distance but reverses handedness, so a reflected asymmetric shape may not be reproduced by a planar rotation. Translation moves every point by the same displacement. In paper-folding questions, unfold one crease at a time by reflecting the cut or mark across the crease, accounting for overlapping layers and cuts on folds. For assembled solids, track adjacency and opposite faces; a flat net’s printed proximity does not always equal adjacency after folding. Distinguish surface area exposed after assembly from the sum of separate component surface areas.",
        "formula": "A_scaled=k²A; V_scaled=k³V; cylinder V=πr²h; 90° CCW rotation: (x,y)→(−y,x)",
        "symbols": "k: linear scale factor; r: radius; h: height; CCW: counterclockwise about the coordinate origin.",
        "derivation": "Area multiplies two independent length dimensions, producing k²; volume multiplies three, producing k³. A 90° counterclockwise rotation sends the unit x vector to the unit y vector and the unit y vector to negative x, giving the coordinate rule.",
        "example": {
          "problem": "A cube of side 2 cm is enlarged by linear factor 3. Find new side, surface area and volume.",
          "steps": [
            "New side is 3×2=6 cm.",
            "Surface area is 6×6²=216 cm², nine times the original 24 cm².",
            "Volume is 6³=216 cm³, twenty-seven times the original 8 cm³."
          ],
          "answer": "Side 6 cm; area 216 cm²; volume 216 cm³."
        },
        "trap": "A scale factor for length does not apply directly to area or volume. Specify the rotation center and direction.",
        "terms": [
          [
            "Reflection",
            "Mirror transformation across a line or plane"
          ],
          [
            "Similarity",
            "Same shape with uniform linear scale"
          ],
          [
            "Net",
            "Flat arrangement of faces that can fold into a solid"
          ]
        ],
        "quiz": [
          {
            "question": "A shape is scaled by linear factor 2. Its area changes by what factor?",
            "correct": "4",
            "distractors": [
              "2",
              "8",
              "1/2"
            ],
            "reason": "Area scales as k².",
            "difficulty": "Easy"
          },
          {
            "question": "Point (2,3) is rotated 90° counterclockwise about the origin. Where does it go?",
            "correct": "(−3,2)",
            "distractors": [
              "(3,−2)",
              "(−2,−3)",
              "(2,−3)"
            ],
            "reason": "Apply (x,y)→(−y,x).",
            "difficulty": "Medium"
          },
          {
            "question": "Reflect point (4,−2) in the y-axis. What is the image?",
            "correct": "(−4,−2)",
            "distractors": [
              "(4,2)",
              "(−2,4)",
              "(2,−4)"
            ],
            "reason": "Reflection in the y-axis changes x sign and preserves y.",
            "difficulty": "Medium"
          },
          {
            "question": "A cylinder has r=2 cm and h=5 cm. What is its volume?",
            "correct": "20π cm³",
            "distractors": [
              "10π cm³",
              "40π cm³",
              "4π cm³"
            ],
            "reason": "V=πr²h=π×4×5.",
            "difficulty": "Medium"
          },
          {
            "question": "Two identical solid cubes are glued along a complete face. Compared with the sum of their separate surface areas, exposed area decreases by what?",
            "correct": "Twice one face area",
            "distractors": [
              "One face area",
              "Zero",
              "Six face areas"
            ],
            "reason": "Both contacting faces become internal and cease to be exposed.",
            "difficulty": "Medium"
          }
        ]
      }
    ],
    "interview": [
      {
        "prompt": "How do you avoid an unsupported inference in a short technical passage?",
        "answer": "Separate observations from interpretations, preserve qualifiers such as some or may, and test whether the proposed conclusion can be false while all premises stay true. A plausible external fact is not a substitute for evidence supplied in the passage.",
        "follow": "Why does a correlation not by itself establish causation?"
      },
      {
        "prompt": "How would you check a numerical aptitude answer quickly?",
        "answer": "Check units, sign, feasible range and order of magnitude before refining arithmetic. Reconstruct the denominator in percentages and use a second representation, such as a ₹100 starting value or a work-rate equation, where useful.",
        "follow": "Why do equal percentage rises and falls not cancel?"
      }
    ]
  },
  {
    "id": "me-maintenance",
    "name": "Maintenance, Reliability and Nondestructive Testing",
    "scope": "Maintenance strategies, reliability, failure analysis and nondestructive inspection",
    "sources": [
      "https://rac.gov.in/download/syllabus-drdo-mech.pdf"
    ],
    "topics": [
      {
        "title": "Maintenance strategies, condition monitoring and failure analysis",
        "theory": "Maintenance preserves or restores the ability of equipment to perform its required function. Corrective maintenance responds to a failure; preventive maintenance uses a schedule or usage interval; condition-based maintenance uses observed degradation indicators. Predictive methods estimate future condition from such measurements but do not eliminate uncertainty. Vibration, oil analysis, temperature and electrical signatures can reveal different fault mechanisms. A high reading is meaningful only relative to load, speed, sensor position and baseline condition. Root-cause analysis distinguishes the immediate failure, contributing conditions and underlying causes so that repairs do more than replace a repeatedly damaged part. Criticality combines consequence with likelihood to prioritize action; the cheapest inspection interval is not necessarily acceptable for a safety-critical asset.",
        "formula": "Availability≈MTBF/(MTBF+MTTR); downtime fraction≈MTTR/(MTBF+MTTR)",
        "symbols": "MTBF: mean operating time between failures for a repairable system; MTTR: mean repair time. The simple ratio assumes a representative alternating up/down cycle.",
        "derivation": "Over many similar cycles, mean available time per cycle is MTBF and mean total cycle time is MTBF+MTTR. Their ratio estimates long-run availability, excluding other downtime categories unless explicitly included in the definitions.",
        "example": {
          "problem": "A repairable machine operates an average 90 hours between failures and takes 10 hours to repair. Estimate availability and the improvement if repair time falls to 5 hours.",
          "steps": [
            "Initial availability=90/(90+10)=0.90.",
            "With unchanged failure interval and 5-hour repair, availability=90/95=0.9474.",
            "The improvement is about 4.74 percentage points."
          ],
          "answer": "90% initially; about 94.7% after repair-time improvement."
        },
        "trap": "Do not confuse a percentage-point improvement with a percentage relative increase, or mix scheduled downtime into only one term.",
        "terms": [
          [
            "Preventive maintenance",
            "Maintenance triggered by a schedule or usage interval"
          ],
          [
            "Condition-based maintenance",
            "Maintenance triggered by observed equipment condition"
          ],
          [
            "Root cause",
            "Underlying cause whose control helps prevent recurrence"
          ]
        ],
        "quiz": [
          {
            "question": "Changing a component every 1000 operating hours is primarily what strategy?",
            "correct": "Scheduled preventive maintenance",
            "distractors": [
              "Run to failure",
              "Purely corrective maintenance",
              "No maintenance"
            ],
            "reason": "The trigger is a predefined usage interval.",
            "difficulty": "Easy"
          },
          {
            "question": "MTBF=80 h and MTTR=20 h. What is simple steady availability?",
            "correct": "80%",
            "distractors": [
              "20%",
              "25%",
              "100%"
            ],
            "reason": "80/(80+20)=0.8.",
            "difficulty": "Medium"
          },
          {
            "question": "A bearing is repeatedly replaced but shaft misalignment remains. What has likely been missed?",
            "correct": "Root-cause correction",
            "distractors": [
              "The replacement serial number only",
              "The definition of density",
              "The need to double operating speed"
            ],
            "reason": "Misalignment can continue generating damaging bearing loads.",
            "difficulty": "Medium"
          },
          {
            "question": "Why should vibration measurements be compared at similar speed and load?",
            "correct": "Operating conditions affect the vibration signature",
            "distractors": [
              "Vibration is independent of operation",
              "Every high amplitude proves one specific fault",
              "Sensors have no frequency response"
            ],
            "reason": "A changed operating condition can mimic or conceal degradation.",
            "difficulty": "Medium"
          },
          {
            "question": "At unchanged MTBF, reducing MTTR generally does what to availability?",
            "correct": "Increases it",
            "distractors": [
              "Decreases it",
              "Leaves it unchanged",
              "Makes reliability at all mission times equal to one"
            ],
            "reason": "The down-time fraction falls when repair duration decreases.",
            "difficulty": "Medium"
          }
        ]
      },
      {
        "title": "Reliability, hazard rates and series/parallel systems",
        "theory": "Reliability is the probability of performing the required function without failure for a specified duration and conditions. It is distinct from availability, which permits repair. The hazard rate describes instantaneous conditional failure tendency among units surviving to that time. A constant hazard produces an exponential lifetime model; this can approximate random failures but does not represent every wear-out or early-life pattern. Series systems require every component to succeed, while ideal parallel redundancy succeeds if at least one component succeeds. The common product formulas assume independent component failures and a clearly defined success criterion. Shared power, environment or control can cause common-mode failures that defeat nominal redundancy. Reliability improvements should therefore address dependencies, diagnostic coverage and maintainability as well as component count.",
        "formula": "R(t)=e^(−λt); R_series=ΠR_i; R_parallel=1−Π(1−R_i)",
        "symbols": "λ: constant hazard rate; R_i: component survival probability for the same mission; component independence is required for the product expressions.",
        "derivation": "For constant hazard, dR/dt=−λR with R(0)=1 integrates to the exponential law. Series success is the intersection of independent successes. Parallel failure is the intersection of all independent component failures, so subtract its probability from one.",
        "example": {
          "problem": "Two independent components each have mission reliability 0.9. Compare a series system with an ideal parallel system.",
          "steps": [
            "Series succeeds only if both succeed: 0.9×0.9=0.81.",
            "Parallel fails only if both fail: 0.1×0.1=0.01.",
            "Parallel reliability=1−0.01."
          ],
          "answer": "Series 0.81; ideal parallel 0.99."
        },
        "trap": "Do not multiply reliabilities without checking independence. Redundant units sharing one critical supply are not fully independent.",
        "terms": [
          [
            "Reliability",
            "Probability of failure-free mission performance"
          ],
          [
            "Hazard rate",
            "Conditional instantaneous failure intensity"
          ],
          [
            "Common-mode failure",
            "One cause disabling multiple components"
          ]
        ],
        "quiz": [
          {
            "question": "For constant hazard λ=0.01/hour, what is reliability over 100 hours?",
            "correct": "e⁻¹≈0.368",
            "distractors": [
              "0.99",
              "1",
              "0"
            ],
            "reason": "R=e^(−0.01×100).",
            "difficulty": "Medium"
          },
          {
            "question": "Three independent series components have reliabilities 0.9 each. What is system reliability?",
            "correct": "0.729",
            "distractors": [
              "0.999",
              "0.3",
              "0.9"
            ],
            "reason": "Multiply 0.9³.",
            "difficulty": "Medium"
          },
          {
            "question": "Two independent parallel components have reliabilities 0.8 each. What is ideal system reliability?",
            "correct": "0.96",
            "distractors": [
              "0.64",
              "0.8",
              "1.6"
            ],
            "reason": "Both fail with probability 0.2²=0.04.",
            "difficulty": "Medium"
          },
          {
            "question": "Does a constant-hazard exponential lifetime model represent increasing wear-out hazard?",
            "correct": "No",
            "distractors": [
              "Always",
              "Only if time units are minutes",
              "It requires hazard to increase linearly"
            ],
            "reason": "The model assumes hazard is independent of elapsed age.",
            "difficulty": "Medium"
          },
          {
            "question": "What can undermine the gain predicted by independent parallel reliability calculations?",
            "correct": "A shared failure-prone power supply",
            "distractors": [
              "A correct probability complement",
              "Different serial numbers",
              "Using probabilities below one"
            ],
            "reason": "The common supply creates dependent failures outside the independent-unit model.",
            "difficulty": "Medium"
          }
        ]
      },
      {
        "title": "Nondestructive testing and flaw characterization",
        "theory": "Nondestructive testing seeks material discontinuities without making the component unusable. Visual inspection finds accessible surface features. Liquid penetrant reveals surface-breaking defects in nonporous materials through capillary entry and developer contrast; it cannot establish deep internal soundness. Magnetic-particle inspection detects surface and near-surface discontinuities in ferromagnetic materials, especially when the defect crosses magnetic flux. Ultrasonic testing sends elastic waves and interprets echoes or transmission changes; couplant, geometry, sound speed and defect orientation matter. Radiography records differential attenuation and is effective for many volumetric features but demands controlled radiation procedures. Eddy-current testing uses induced currents in conductive materials and is sensitive to near-surface flaws, conductivity and lift-off. A detected indication must be interpreted against acceptance criteria; detection is not by itself proof of unsafe service.",
        "formula": "Pulse-echo depth d=ct/2",
        "symbols": "c: wave speed in the tested material for the selected mode; t: round-trip echo time after appropriate instrument-zero correction.",
        "derivation": "A pulse travels from the entry surface to a reflector and returns, so total path length is 2d. With constant wave speed, t=2d/c. Angled paths require geometric correction before converting path length to normal depth.",
        "example": {
          "problem": "An ultrasonic longitudinal echo returns after 10 μs in a material with sound speed 6000 m/s. For normal incidence, estimate reflector depth.",
          "steps": [
            "Convert time: 10 μs=10×10⁻⁶ s.",
            "Round-trip path=6000×10×10⁻⁶=0.060 m.",
            "Depth is half the path length."
          ],
          "answer": "0.030 m, or 30 mm"
        },
        "trap": "Use half the round-trip distance. A missing echo does not prove absence of flaws without sensitivity and orientation checks.",
        "terms": [
          [
            "Liquid penetrant",
            "Method revealing surface-connected discontinuities"
          ],
          [
            "Ultrasonic pulse-echo",
            "Inspection using reflected elastic-wave pulses"
          ],
          [
            "Indication",
            "Inspection response requiring evaluation"
          ]
        ],
        "quiz": [
          {
            "question": "Which limitation applies to ordinary liquid penetrant inspection?",
            "correct": "It requires defects open to the surface",
            "distractors": [
              "It detects every deep internal pore",
              "It only works on ferromagnetic metals",
              "It requires the workpiece to carry electric current"
            ],
            "reason": "Penetrant must enter the discontinuity from an accessible surface.",
            "difficulty": "Medium"
          },
          {
            "question": "Magnetic-particle inspection is normally suited to which materials?",
            "correct": "Ferromagnetic materials",
            "distractors": [
              "All polymers",
              "All austenitic steels regardless of magnetism",
              "Only glass"
            ],
            "reason": "The method relies on magnetic flux and leakage fields.",
            "difficulty": "Easy"
          },
          {
            "question": "With c=5000 m/s and round-trip time 8 μs, what is normal reflector depth?",
            "correct": "20 mm",
            "distractors": [
              "40 mm",
              "10 mm",
              "0.625 mm"
            ],
            "reason": "d=ct/2=5000×8×10⁻⁶/2=0.020 m.",
            "difficulty": "Medium"
          },
          {
            "question": "Which technique intrinsically requires an electrically conductive workpiece?",
            "correct": "Eddy-current testing",
            "distractors": [
              "Visual inspection",
              "Liquid penetrant",
              "Conventional radiography"
            ],
            "reason": "It depends on induced electrical currents.",
            "difficulty": "Medium"
          },
          {
            "question": "Why may a planar flaw be difficult to detect ultrasonically from a single direction?",
            "correct": "Its orientation may reflect sound away from the receiver",
            "distractors": [
              "Sound speed is always zero in solids",
              "Every crack absorbs all sound",
              "Ultrasound cannot travel through steel"
            ],
            "reason": "Echo strength depends on beam–flaw orientation, so multiple directions may be needed.",
            "difficulty": "Medium"
          }
        ]
      }
    ],
    "interview": [
      {
        "prompt": "Can a system have high availability but poor reliability?",
        "answer": "Yes. It may fail frequently but be repaired very quickly, giving a high fraction of up time while having low probability of surviving a long uninterrupted mission. Reliability and availability answer different operational questions.",
        "follow": "Which measure matters most for a mission that cannot tolerate any interruption?"
      },
      {
        "prompt": "Why would you combine more than one NDT technique?",
        "answer": "Different methods have different sensitivity to material, depth, flaw orientation and defect type. Surface penetrant, ultrasonic and radiographic methods can supply complementary information, but each requires calibration and defined acceptance criteria.",
        "follow": "Which method would not work on a nonconductive polymer: eddy current or liquid penetrant?"
      }
    ]
  },
  {
    "id": "me-mechatronics",
    "name": "Mechatronics and Robotics",
    "scope": "Microcontrollers and PLCs, sensors and actuators, feedback and state models, robot kinematics",
    "sources": [
      "https://rac.gov.in/download/syllabus-drdo-mech.pdf"
    ],
    "topics": [
      {
        "title": "Microcontrollers, digital I/O, ADCs and PLC scan logic",
        "theory": "A microcontroller integrates a processor, memory and peripherals to execute embedded control tasks. Digital inputs and outputs use discrete logic levels, while analog-to-digital converters quantize sensor voltages for numerical processing. Resolution defines code spacing; it is distinct from total accuracy, which also includes offset, gain, reference and noise errors. Interrupts respond to events without repeatedly polling every input, but timing, concurrency and shared-data handling require care. A programmable logic controller commonly reads inputs, executes a control program and updates outputs in a repeating scan. Input changes may therefore not affect outputs instantly. Ladder logic expresses interlocks and sequences through logical conditions; an ordinary PLC output alone is not a substitute for an independently designed safety system.",
        "formula": "Ideal N-bit ADC codes=2^N; LSB≈V_ref/2^N; sample period=1/f_s",
        "symbols": "N: converter bits; V_ref: full-scale input span for this ideal unipolar model; f_s: samples per second.",
        "derivation": "N binary bits encode 2^N distinct levels. Dividing the full-scale span into that many equal quantization bins gives nominal step size. Exact endpoint mapping depends on the ADC convention and should be read from its data sheet.",
        "example": {
          "problem": "An ideal 10-bit ADC covers 0–5 V. Estimate its voltage step and the code near 2.5 V using simple bin-based scaling.",
          "steps": [
            "There are 2¹⁰=1024 codes.",
            "Nominal step=5/1024=0.0048828 V.",
            "2.5/step=512.",
            "Endpoint and rounding conventions may shift a particular device mapping by a code."
          ],
          "answer": "About 4.88 mV per code; midpoint code near 512."
        },
        "trap": "Converter resolution does not guarantee measurement accuracy; use the reference tolerance and error specification too.",
        "terms": [
          [
            "Microcontroller",
            "Integrated processor, memory and embedded peripherals"
          ],
          [
            "ADC",
            "Converter mapping analog input to discrete numerical codes"
          ],
          [
            "PLC scan",
            "Repeated input-read, program-execute and output-update cycle"
          ]
        ],
        "quiz": [
          {
            "question": "How many distinct codes does an ideal 8-bit converter have?",
            "correct": "256",
            "distractors": [
              "8",
              "128",
              "255"
            ],
            "reason": "2⁸=256, including code zero.",
            "difficulty": "Easy"
          },
          {
            "question": "An ideal 12-bit ADC spans 4.096 V. What is nominal step size?",
            "correct": "1 mV",
            "distractors": [
              "4 mV",
              "12 mV",
              "0.1 V"
            ],
            "reason": "4.096/4096=0.001 V.",
            "difficulty": "Medium"
          },
          {
            "question": "Why can a PLC output respond after a delay to an input change?",
            "correct": "Input and output handling occurs through a finite scan cycle",
            "distractors": [
              "The input must always remain false",
              "All PLCs have zero processing time",
              "Digital logic cannot implement delays"
            ],
            "reason": "A change may await input sampling, logic execution and output update.",
            "difficulty": "Medium"
          },
          {
            "question": "Which mechanism allows a processor to respond to an event without continuous polling?",
            "correct": "Interrupt",
            "distractors": [
              "Only increasing resistor size",
              "Only an unpowered sensor",
              "Mechanical backlash"
            ],
            "reason": "An interrupt transfers control to an event handler.",
            "difficulty": "Medium"
          },
          {
            "question": "Which statement correctly separates resolution and accuracy?",
            "correct": "More codes improve resolution but do not eliminate offset or reference error",
            "distractors": [
              "They are identical terms",
              "Accuracy is always exactly one bit",
              "A 16-bit converter has zero noise"
            ],
            "reason": "Measurement accuracy depends on the full error budget, not only bit count.",
            "difficulty": "Medium"
          }
        ]
      },
      {
        "title": "Sensors, transducers, actuators and signal conditioning",
        "theory": "A sensor responds to a physical quantity; a transducer converts between physical domains. Select devices by range, sensitivity, bandwidth, loading, environment and calibration rather than nominal resolution alone. A strain gauge changes resistance with mechanical strain and is often placed in a Wheatstone bridge to convert small resistance changes into a measurable voltage. Thermocouples generate a temperature-dependent thermoelectric signal requiring reference-junction handling; RTDs infer temperature through resistance. Encoders measure displacement through coded marks or pulses. Actuators such as DC motors, solenoids, hydraulic cylinders and pneumatic cylinders convert supplied energy into motion. Signal conditioning includes amplification, filtering, isolation and excitation. Sampling requires anti-alias filtering when out-of-band content would fold into the measurement band.",
        "formula": "Gauge factor GF=(ΔR/R)/ε; ideal cylinder force F=pA; motor torque τ=K_t I",
        "symbols": "ε: mechanical strain; R: nominal resistance; p: effective pressure difference; A: piston area; K_t: torque constant; I: armature current.",
        "derivation": "Gauge factor defines the proportional change in resistance per unit strain in the linear operating range. Cylinder force follows pressure acting over area before friction and opposing pressure are included. DC motor torque is proportional to armature current for a fixed magnetic field.",
        "example": {
          "problem": "A 120 Ω strain gauge with GF=2 experiences tensile strain 500 με. Find resistance change.",
          "steps": [
            "Convert strain: 500 με=500×10⁻⁶=0.0005.",
            "ΔR/R=GF×ε=2×0.0005=0.001.",
            "ΔR=120×0.001."
          ],
          "answer": "Resistance increases by 0.12 Ω."
        },
        "trap": "Microstrain is dimensionless strain multiplied by 10⁶; do not substitute 500 directly in the gauge equation.",
        "terms": [
          [
            "Sensitivity",
            "Output change per unit input change"
          ],
          [
            "Actuator",
            "Device converting energy into controlled physical action"
          ],
          [
            "Signal conditioning",
            "Processing that prepares a sensor signal for use"
          ]
        ],
        "quiz": [
          {
            "question": "GF=2, R=100 Ω and ε=0.001. What is ΔR?",
            "correct": "0.2 Ω",
            "distractors": [
              "2 Ω",
              "0.02 Ω",
              "200 Ω"
            ],
            "reason": "ΔR=GF R ε=2×100×0.001.",
            "difficulty": "Medium"
          },
          {
            "question": "A cylinder sees effective pressure 1 MPa over 1000 mm². Ignoring friction, what force results?",
            "correct": "1000 N",
            "distractors": [
              "1 N",
              "1000000 N",
              "100 N"
            ],
            "reason": "1 MPa=1 N/mm², so F=pA=1000 N.",
            "difficulty": "Medium"
          },
          {
            "question": "A motor has torque constant 0.5 N·m/A and current 4 A. What is torque?",
            "correct": "2 N·m",
            "distractors": [
              "8 N·m",
              "0.125 N·m",
              "4.5 N·m"
            ],
            "reason": "τ=K_t I=0.5×4.",
            "difficulty": "Medium"
          },
          {
            "question": "What is the main purpose of an analog anti-alias filter before sampling?",
            "correct": "Suppress out-of-band content that would fold into the sampled band",
            "distractors": [
              "Increase every input frequency",
              "Eliminate quantization completely",
              "Replace the ADC clock"
            ],
            "reason": "Sampling maps high-frequency content into lower apparent frequencies unless filtered.",
            "difficulty": "Medium"
          },
          {
            "question": "Which sensor commonly requires reference-junction temperature compensation?",
            "correct": "Thermocouple",
            "distractors": [
              "Ideal incremental encoder",
              "Strain gauge solely because of code count",
              "Limit switch"
            ],
            "reason": "Thermocouple voltage depends on junction temperature differences.",
            "difficulty": "Medium"
          }
        ]
      },
      {
        "title": "Feedback control, state space, controllability and observability",
        "theory": "Feedback compares measured output with a reference and adjusts actuation to reduce the error. A negative-feedback transfer formula assumes a specified sign convention and a linear model; it does not guarantee closed-loop stability. Proportional control reacts to present error, integral action accumulates error and derivative action reacts to its rate, with practical filtering needed for noise. A state-space model represents internal dynamic variables and supports multi-input or multi-output systems. Controllability asks whether admissible inputs can move the state throughout its space over time; observability asks whether internal state can be inferred from measured outputs and the known input. These are structural properties of a linear model and differ from a system being stable or having a large actuator. Saturation and sensor noise can still limit real performance even for controllable and observable models.",
        "formula": "ẋ=Ax+Bu; y=Cx+Du; rank[B AB … A^(n−1)B]=n; rank[C;CA;…;CA^(n−1)]=n",
        "symbols": "x: n-dimensional state; u: input; y: output; A,B,C,D: constant linear-model matrices. The first rank condition is controllability and the second observability.",
        "derivation": "Successive input effects involve B, AB and higher powers through state evolution; their column span must cover all state directions. Output and its derivatives reveal Cx, CAx and higher terms, so full row-stacked rank permits state reconstruction in the ideal model.",
        "example": {
          "problem": "For A=[[0,1],[0,0]] and B=[[0],[1]], test controllability.",
          "steps": [
            "Compute AB=[[1],[0]].",
            "The controllability matrix [B AB] is [[0,1],[1,0]].",
            "Its determinant is −1, so its rank is 2.",
            "There are 2 states, and rank equals the state dimension."
          ],
          "answer": "The model is controllable."
        },
        "trap": "A full-rank controllability matrix does not by itself prove closed-loop stability or adequate actuator authority.",
        "terms": [
          [
            "Feedback",
            "Use of measured output to alter input"
          ],
          [
            "Controllability",
            "Ability of inputs to span the state space"
          ],
          [
            "Observability",
            "Ability to infer state from output history"
          ]
        ],
        "quiz": [
          {
            "question": "For a negative-feedback loop with forward G and feedback H, what is the closed-loop transfer?",
            "correct": "G/(1+GH)",
            "distractors": [
              "G/(1−GH)",
              "GH/(1+G)",
              "G+H"
            ],
            "reason": "Use y=G(r−Hy) and rearrange.",
            "difficulty": "Medium"
          },
          {
            "question": "A two-state model has controllability matrix rank 1. Is it completely controllable?",
            "correct": "No",
            "distractors": [
              "Yes",
              "Only because it has two rows",
              "It must be unstable"
            ],
            "reason": "Full controllability requires rank equal to the state dimension.",
            "difficulty": "Medium"
          },
          {
            "question": "What does integral action accumulate?",
            "correct": "Tracking error over time",
            "distractors": [
              "Only the output derivative",
              "Only actuator temperature",
              "The determinant of A"
            ],
            "reason": "Integral action responds to ∫e(t)dt.",
            "difficulty": "Easy"
          },
          {
            "question": "Can a stable system be unobservable from a chosen sensor?",
            "correct": "Yes",
            "distractors": [
              "No, stability ensures all states are measured",
              "Only if all eigenvalues are positive",
              "Only if B=0"
            ],
            "reason": "Stability and observability concern different model properties.",
            "difficulty": "Medium"
          },
          {
            "question": "Why is practical derivative action commonly filtered?",
            "correct": "It can amplify high-frequency measurement noise",
            "distractors": [
              "It must always remove all lag",
              "It is identical to an integrator",
              "It needs no sensor signal"
            ],
            "reason": "Differentiation multiplies high-frequency components, so filtering limits noise amplification.",
            "difficulty": "Medium"
          }
        ]
      },
      {
        "title": "Robot coordinates, forward kinematics and planar manipulators",
        "theory": "Robot kinematics relates joint coordinates to end-effector position and orientation without directly considering forces. A revolute joint contributes rotation; a prismatic joint contributes translation. Forward kinematics maps joint values to pose, while inverse kinematics seeks joint values for a required pose and can have multiple solutions or none. Coordinate frames and transformation order must be explicit because rotations and translations generally do not commute. A planar two-revolute manipulator has an elbow-up and an elbow-down solution for many interior points; its reach depends on both link lengths. The Jacobian relates joint rates to end-effector velocity and loses rank at kinematic singularities, where some instantaneous motion directions cannot be produced with finite joint-rate combinations. Kinematics alone does not establish load capacity, collision clearance or control stability.",
        "formula": "x=l_1 cosθ_1+l_2 cos(θ_1+θ_2); y=l_1 sinθ_1+l_2 sin(θ_1+θ_2); v=J(q)q̇",
        "symbols": "l_1,l_2: planar link lengths; θ_1: first joint angle; θ_2: second link angle relative to the first; q: joint coordinate vector.",
        "derivation": "Each link contributes a vector in the base frame. The first has orientation θ_1, the second θ_1+θ_2, so their Cartesian projections add. Differentiate the position equations with respect to time to construct the velocity Jacobian.",
        "example": {
          "problem": "A planar arm has two 1 m links with θ_1=0° and θ_2=90°. Find the tip position.",
          "steps": [
            "First link vector=(cos0°,sin0°)=(1,0) m.",
            "Second link absolute orientation=0°+90°=90°, giving vector=(0,1) m.",
            "Add the two vectors."
          ],
          "answer": "End-effector position (1,1) m."
        },
        "trap": "The second joint angle is relative to link 1 in this convention; using θ_2 as an absolute angle changes the model.",
        "terms": [
          [
            "Forward kinematics",
            "Mapping joint coordinates to end-effector pose"
          ],
          [
            "Inverse kinematics",
            "Finding joint coordinates for a desired pose"
          ],
          [
            "Jacobian",
            "Local mapping from joint rates to task-space velocity"
          ]
        ],
        "quiz": [
          {
            "question": "A revolute joint primarily supplies what coordinate?",
            "correct": "Angle",
            "distractors": [
              "Linear extension only",
              "Temperature",
              "Mass"
            ],
            "reason": "A revolute joint rotates about its axis.",
            "difficulty": "Easy"
          },
          {
            "question": "Two 1 m planar links have θ_1=0° and θ_2=0°. What is the tip position?",
            "correct": "(2,0) m",
            "distractors": [
              "(1,1) m",
              "(0,2) m",
              "(0,0) m"
            ],
            "reason": "Both links align along the positive x-axis.",
            "difficulty": "Medium"
          },
          {
            "question": "What is the outer reach of an unconstrained planar two-link arm with lengths 2 m and 1 m?",
            "correct": "3 m",
            "distractors": [
              "1 m",
              "2 m",
              "4 m"
            ],
            "reason": "Maximum radial reach is l_1+l_2.",
            "difficulty": "Medium"
          },
          {
            "question": "Why can inverse kinematics have two solutions for the same planar point?",
            "correct": "Elbow-up and elbow-down configurations can reach it",
            "distractors": [
              "Every joint length changes automatically",
              "Forward kinematics is undefined",
              "The point has two different x-coordinates"
            ],
            "reason": "Different joint configurations can give the same end-effector position.",
            "difficulty": "Medium"
          },
          {
            "question": "What characterizes a kinematic singularity?",
            "correct": "The task-space Jacobian loses rank",
            "distractors": [
              "All links necessarily break",
              "Every motor loses power",
              "The tool temperature is zero"
            ],
            "reason": "Loss of Jacobian rank removes instantaneous controllable motion directions.",
            "difficulty": "Medium"
          }
        ]
      }
    ],
    "interview": [
      {
        "prompt": "Why is ADC bit depth not a complete sensor accuracy specification?",
        "answer": "Bit depth sets quantization resolution. Reference error, offset, gain, nonlinearity, sensor calibration, noise and conditioning errors also affect accuracy. A nominally fine step cannot correct a systematic bias.",
        "follow": "What additional measurements would you use to calibrate the complete sensor chain?"
      },
      {
        "prompt": "What is the difference between a robot singularity and an unreachable target?",
        "answer": "An unreachable target has no allowed joint configuration. A singularity is a configuration where the local velocity Jacobian loses rank; the robot can be physically at that pose but cannot generate every nearby task-space velocity normally.",
        "follow": "Why can near-singular inverse velocity calculations demand large joint speeds?"
      }
    ]
  }
];
