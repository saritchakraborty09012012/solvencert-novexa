import type { Chapter } from './content';

/**
 * Complete worked solutions for Ganita Manjari Grade 9 — Part II.
 * Question prompts and exercise order are based on the supplied textbook PDF.
 * Open-ended estimation/project tasks state their sample assumptions explicitly.
 */

// Fig. 9.1 — △ABC with the angle bisectors at B and C meeting at the incentre I,
// extended beyond I to meet AC at E and AB at F.
const FIG_9_1_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="262" viewBox="0 0 300 262" role="img" aria-label="Fig. 9.1: triangle ABC whose angle bisectors at B and C meet at the incentre I and are extended to E on AC and F on AB">
  <polygon points="150,28 30,222 270,222" fill="#fbf2e7"/>
  <path d="M150 28 L30 222 L270 222 Z" fill="none" stroke="#3b3228" stroke-width="1.6" stroke-linejoin="round"/>
  <line x1="30" y1="222" x2="216" y2="134" stroke="#1f2937" stroke-width="1.4"/>
  <line x1="270" y1="222" x2="84" y2="134" stroke="#1f2937" stroke-width="1.4"/>
  <g fill="#111827">
    <circle cx="150" cy="28" r="3.2"/>
    <circle cx="30" cy="222" r="3.2"/>
    <circle cx="270" cy="222" r="3.2"/>
    <circle cx="84" cy="134" r="3.2"/>
    <circle cx="216" cy="134" r="3.2"/>
    <circle cx="150" cy="165" r="3.2"/>
  </g>
  <g font-family="Georgia, 'Times New Roman', serif" font-size="15" fill="#111827">
    <text x="150" y="18" text-anchor="middle">A</text>
    <text x="20" y="244" text-anchor="middle">B</text>
    <text x="280" y="244" text-anchor="middle">C</text>
    <text x="74" y="128" text-anchor="end">F</text>
    <text x="226" y="128" text-anchor="start">E</text>
    <text x="158" y="184" text-anchor="start">I</text>
  </g>
</svg>`;

export const MATHS_PART2_CHAPTERS: Chapter[] = [
  {
    "id": "ch09",
    "number": 9,
    "title": "Propositions and Their Converses",
    "slug": "propositions-and-their-converses",
    "code": "0904ch09",
    "exercises": [
      {
        "id": "ex9.1",
        "title": "Exercise Set 9.1",
        "questions": [
          {
            "id": "q1",
            "number": "1",
            "isHard": false,
            "instruction": "Frame the converse for each of the propositions in Questions 1–12. Then, determine if each of the two statements is true or not. Justify the true statements and give a counterexample for each false statement.",
            "text": "If two lines are parallel, then the corresponding angles formed by a transversal are equal.",
            "answer": {
              "answerKey": "Both the proposition and its converse are true.",
              "schoolMethod": "**Proposition:** If two lines are parallel, their corresponding angles are equal.\n\n**Converse:** If a pair of corresponding angles formed by a transversal are equal, then the two lines are parallel.\n\nThe proposition is the corresponding-angles property of parallel lines. The converse is the converse of that theorem: equality of a pair of corresponding angles implies that the two lines are parallel. Hence, both statements are true."
            }
          },
          {
            "id": "q2",
            "number": "2",
            "isHard": false,
            "text": "If a quadrilateral is a square, then all its angles are equal.",
            "answer": {
              "answerKey": "Proposition true; converse false.",
              "schoolMethod": "**Proposition:** A square has four right angles, so all its angles are equal. This is true.\n\n**Converse:** If all four angles of a quadrilateral are equal, then it is a square. Since a quadrilateral has angle sum 360°, each angle is 90°. It is therefore a rectangle, but its adjacent sides need not be equal. For example, a 4 cm by 2 cm rectangle has four equal angles but is not a square. Thus the converse is false."
            }
          },
          {
            "id": "q3",
            "number": "★3",
            "isHard": true,
            "text": "Given any ∆ABC, let us bisect the angles at B and C. The bisectors meet at the incentre I of the triangle. Now extend the bisectors beyond I till they meet the opposite sides at E and F respectively, as shown. Proposition: If AB = AC, then IE = IF.",
            "figure": { "svg": FIG_9_1_SVG, "caption": "Fig. 9.1" },
            "answer": {
              "answerKey": "Proposition true; converse false.",
              "schoolMethod": "**Proposition:** If AB = AC, then △ABC is isosceles at A, so ∠B = ∠C. The figure is symmetric about the bisector of ∠A. The B- and C-angle-bisectors and their intersection I are interchanged by this symmetry, as are E and F. Hence IE = IF.\n\n**Converse:** If IE = IF, then AB = AC. This is false. For example, take ∠A = 60°, ∠B = 40° and ∠C = 80°. The angles between the extended bisectors and the opposite sides are supplementary in pairs, so their sines are equal; since the inradius is the same, IE = IF, while ∠B ≠ ∠C and therefore AB ≠ AC. Hence this is a counterexample."
            }
          },
          {
            "id": "q4",
            "number": "4",
            "isHard": false,
            "text": "If x = y, then a + x = a + y, where x, y and a are any three numbers. This proposition and its converse are routinely used while solving equations.",
            "answer": {
              "answerKey": "Both are true.",
              "schoolMethod": "**Proposition:** If x = y, adding the same number a to both sides gives a + x = a + y.\n\n**Converse:** If a + x = a + y, subtract a from both sides to obtain x = y.\n\nBoth statements are true by the addition and cancellation properties of equality."
            }
          },
          {
            "id": "q5",
            "number": "5",
            "isHard": false,
            "text": "If a and b are perfect squares, then ab is a perfect square.",
            "answer": {
              "answerKey": "Proposition true; converse false.",
              "schoolMethod": "Write a = r² and b = s². Then ab = r²s² = (rs)², a perfect square; so the proposition is true.\n\n**Converse:** If ab is a perfect square, then a and b are both perfect squares. This is false: a = 2 and b = 8 are not perfect squares, but ab = 16 = 4²."
            }
          },
          {
            "id": "q6",
            "number": "6",
            "isHard": false,
            "instruction": "In Questions 6 and 7, x and y are real numbers.",
            "text": "If x = y, then x² = y².",
            "answer": {
              "answerKey": "Proposition true; converse false.",
              "schoolMethod": "If x = y, squaring both sides gives x² = y².\n\n**Converse:** If x² = y², then x = y. From x² − y² = 0, we get (x − y)(x + y) = 0, so x = y **or** x = −y. For x = 2 and y = −2, x² = y² but x ≠ y. Thus the converse is false."
            }
          },
          {
            "id": "q7",
            "number": "7",
            "isHard": false,
            "text": "If x = y, then x³ = y³.",
            "answer": {
              "answerKey": "Both are true.",
              "schoolMethod": "Cubing x = y proves x³ = y³.\n\n**Converse:** If x³ = y³, then x³ − y³ = (x − y)(x² + xy + y²) = 0. Alternatively, the cube function is one-to-one on the real numbers. Since x² + xy + y² is non-negative and can be zero only when x = y = 0, the equality forces x = y. Thus the converse is true."
            }
          },
          {
            "id": "q8",
            "number": "8",
            "isHard": false,
            "instruction": "In Questions 8–12, n is a positive integer.",
            "text": "If n is divisible by 24, then it is divisible by both 4 and 6.",
            "answer": {
              "answerKey": "Proposition true; converse false.",
              "schoolMethod": "Since 24 = 4 × 6, every multiple of 24 is divisible by both 4 and 6.\n\n**Converse:** If n is divisible by 4 and 6, then n is divisible by 24. A number divisible by both 4 and 6 need only be divisible by lcm(4,6) = 12. Counterexample: n = 12 is divisible by 4 and 6 but not by 24."
            }
          },
          {
            "id": "q9",
            "number": "9",
            "isHard": false,
            "text": "If n is divisible by 60, then it is divisible by both 5 and 12.",
            "answer": {
              "answerKey": "Both are true.",
              "schoolMethod": "Because 60 is divisible by both 5 and 12, any multiple of 60 is divisible by each of them.\n\n**Converse:** If n is divisible by 5 and 12, then n is divisible by 60. Since gcd(5,12)=1, lcm(5,12)=5×12=60. Every common multiple is therefore a multiple of 60. The converse is true."
            }
          },
          {
            "id": "q10",
            "number": "10",
            "isHard": false,
            "text": "If n is the square of a prime number, then it has exactly 3 factors.",
            "answer": {
              "answerKey": "Both are true.",
              "schoolMethod": "If n = p² for a prime p, its positive factors are exactly 1, p and p².\n\n**Converse:** If n has exactly three positive factors, then n is the square of a prime. A number with exactly three factors must have factor pairs 1·n and one repeated pair p·p, so n = p². Any non-prime p would introduce more factors. Hence the converse is true."
            }
          },
          {
            "id": "q11",
            "number": "11",
            "isHard": false,
            "text": "If n is a product of two unequal prime numbers, then it has exactly 4 divisors.",
            "answer": {
              "answerKey": "Proposition true; converse false.",
              "schoolMethod": "If n = pq for distinct primes p and q, its positive divisors are 1, p, q and pq, so it has exactly four.\n\n**Converse:** If n has exactly four divisors, then it is a product of two unequal primes. False: 8 = 2³ has exactly four positive divisors, 1, 2, 4 and 8, but it is not a product of two unequal primes."
            }
          },
          {
            "id": "q12",
            "number": "12",
            "isHard": false,
            "text": "If n and n + 3 have no factors in common, then n is not a multiple of 3.",
            "answer": {
              "answerKey": "Both are true.",
              "schoolMethod": "If 3 divides n, it also divides n + 3, so the two numbers have a common factor 3. The contrapositive proves that if they have no common factor, n is not a multiple of 3.\n\n**Converse:** If n is not a multiple of 3, then n and n + 3 have no factors in common. Any common divisor divides their difference (n + 3) − n = 3, so it can only be 1 or 3. Since 3 does not divide n, their only common positive divisor is 1. The converse is true."
            }
          },
          {
            "id": "q13",
            "number": "13",
            "isHard": false,
            "text": "Find counterexamples: (i) all numbers of the form 4n² + 1 are prime; (ii) all numbers of the form n² + n + 11 are prime; (iii) all numbers of the form 4ⁿ + 3 are prime.",
            "answer": {
              "answerKey": "Examples: (i) n=6 gives 145; (ii) n=10 gives 121; (iii) n=4 gives 259, all composite.",
              "schoolMethod": "(i) For n = 6, 4n² + 1 = 4(36) + 1 = 145 = 5 × 29, which is composite.\n\n(ii) For n = 10, n² + n + 11 = 100 + 10 + 11 = 121 = 11², which is composite.\n\n(iii) For n = 4, 4ⁿ + 3 = 256 + 3 = 259 = 7 × 37, which is composite. Each is a counterexample to the corresponding claim."
            }
          },
          {
            "id": "q14",
            "number": "14",
            "isHard": false,
            "text": "Find counterexamples: (i) if n is prime, then 2ⁿ − 1 is prime; (ii) if n is even, then 2ⁿ + 1 is prime.",
            "answer": {
              "answerKey": "(i) n=11; (ii) n=6.",
              "schoolMethod": "(i) Let n = 11, which is prime. Then 2¹¹ − 1 = 2048 − 1 = 2047 = 23 × 89, so it is not prime.\n\n(ii) Let n = 6, which is even. Then 2⁶ + 1 = 64 + 1 = 65 = 5 × 13, so it is not prime."
            }
          },
          {
            "id": "q15",
            "number": "15",
            "isHard": false,
            "text": "Consider the statement: ‘If a number is divisible by 8, then it is divisible by both 2 and 4’. (i) Justify the statement. (ii) Recall the divisibility shortcuts that we have studied for different numbers. To check whether a given number is divisible by 8, is it enough to check whether it is divisible by 2 and 4? Why or why not?",
            "answer": {
              "answerKey": "(i) True — every multiple of 8 is a multiple of both 2 and 4. (ii) No — 12 is divisible by 2 and 4 but not by 8.",
              "schoolMethod": "(i) Let n be a number divisible by 8, so n = 8k for some integer k. Then n = 2 × 4k, so n is divisible by 2, and n = 4 × 2k, so n is divisible by 4. Hence the statement is true.\n\n(ii) No. A number is divisible by 4 when the number formed by its last two digits is a multiple of 4, and every such number is automatically divisible by 2 as well. For example, 12 is divisible by both 2 and 4, but 12 is not divisible by 8. So checking divisibility by 2 and 4 is not enough to decide whether a number is divisible by 8."
            }
          },
          {
            "id": "q16",
            "number": "16",
            "isHard": false,
            "text": "Recall that a shortcut to check whether a given number is divisible by 3 is to add the digits of the number and check if the sum is a multiple of 3. Express the relationship between ‘a number is divisible by 3’ and ‘sum of the digits is a multiple of 3’ using ‘If-then’ sentences.",
            "answer": {
              "answerKey": "Both if-then sentences are true.",
              "schoolMethod": "1. If a number is divisible by 3, then the sum of its digits is a multiple of 3.\n2. If the sum of the digits of a number is a multiple of 3, then the number is divisible by 3.\n\n**Reason:** Powers of 10 leave remainder 1 on division by 3 (10 = 3 × 3 + 1, 100 = 3 × 33 + 1, and so on), so a number and the sum of its digits always leave the same remainder when divided by 3. Hence each of the two if-then sentences is true."
            }
          },
          {
            "id": "q17",
            "number": "17",
            "isHard": true,
            "text": "We have identified different types of quadrilaterals — squares, rectangles, parallelograms, rhombi, kites and trapezia. One can identify more types (e.g., we could create a category of quadrilaterals that have equal-length opposite sides).\n\nSuppose we have identified a category of quadrilaterals called Q, and we have to construct a quadrilateral of this type. For this, we are to use two thin sticks, put them together as diagonals so that the quadrilateral obtained by joining their endpoints is of type Q (see Fig. 9.2).\n\n(i) Suppose Q satisfies the following property: If a quadrilateral is of type Q, then it has equal-length diagonals.\n(a) Should the two sticks be of equal length? Why or why not?\n(b) Will it matter how the two sticks are put together?\n\n(ii) Instead of the property mentioned above, suppose Q satisfies the following property: If a quadrilateral has equal diagonals, then it is of type Q. What will be your answers to (a) and (b) now?",
            "figure": {
              "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"300\" height=\"250\" viewBox=\"0 0 300 250\" role=\"img\" aria-label=\"Fig. 9.2: two sticks placed as the diagonals of a quadrilateral\"><polygon points=\"55,38 255,52 208,208 92,202\" fill=\"#fbf2e7\"/><path d=\"M55 38 L255 52 L208 208 L92 202 Z\" fill=\"none\" stroke=\"#3b3228\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><line x1=\"55\" y1=\"38\" x2=\"208\" y2=\"208\" stroke=\"#8a4b1e\" stroke-width=\"7\" stroke-linecap=\"round\"/><line x1=\"55\" y1=\"38\" x2=\"208\" y2=\"208\" stroke=\"#d4924f\" stroke-width=\"4.5\" stroke-linecap=\"round\"/><line x1=\"255\" y1=\"52\" x2=\"92\" y2=\"202\" stroke=\"#8a4b1e\" stroke-width=\"7\" stroke-linecap=\"round\"/><line x1=\"255\" y1=\"52\" x2=\"92\" y2=\"202\" stroke=\"#c07838\" stroke-width=\"4.5\" stroke-linecap=\"round\"/><g fill=\"#111827\"><circle cx=\"55\" cy=\"38\" r=\"3.2\"/><circle cx=\"255\" cy=\"52\" r=\"3.2\"/><circle cx=\"208\" cy=\"208\" r=\"3.2\"/><circle cx=\"92\" cy=\"202\" r=\"3.2\"/></g><g font-family=\"Georgia, 'Times New Roman', serif\" font-size=\"15\" fill=\"#111827\"><text x=\"42\" y=\"30\" text-anchor=\"end\">A</text><text x=\"268\" y=\"48\" text-anchor=\"start\">B</text><text x=\"221\" y=\"228\" text-anchor=\"start\">C</text><text x=\"79\" y=\"228\" text-anchor=\"end\">D</text></g></svg>",
              "caption": "Fig. 9.2 — Two thin sticks placed as the diagonals; joining their endpoints gives the quadrilateral."
            },
            "answer": {
              "answerKey": "(i) Sticks must be equal; arrangement may matter. (ii) Sticks must be equal; arrangement does not matter.",
              "schoolMethod": "(i) (a) Yes, the two sticks must be of equal length. The given property says every quadrilateral of type Q has equal-length diagonals, and the sticks are used as those diagonals. If the sticks were unequal, the quadrilateral formed could never have equal diagonals, so it could not be of type Q.\n(b) Yes, it can matter. The property is only necessary: equal diagonals alone do not guarantee that the quadrilateral obtained belongs to category Q, so how the sticks are put together can decide whether the result is of type Q.\n\n(ii) (a) Yes, the sticks must still be of equal length, because this property also requires the diagonals to be equal.\n(b) No, it will not matter. Any quadrilateral formed by joining the endpoints of two equal sticks has equal diagonals, and the property says every such quadrilateral is of type Q — so any arrangement works."
            }
          }
        ]
      },
      {
        "id": "ex9.reflect",
        "title": "Think and Reflect",
        "questions": [
          {
            "id": "q1",
            "number": "1",
            "isHard": true,
            "page": 1,
            "text": "We have proved the first statement in an earlier grade. Is the second statement (Statement 2: If two angles of a triangle are equal, then the sides opposite the equal angles have equal lengths) true? Can you prove it? (Hint: Draw the altitude from the vertex containing the third angle.)",
            "answer": {
              "answerKey": "Yes — the second statement is true. The sides opposite the equal angles are equal: AB = AC, so the triangle is isosceles.",
              "schoolMethod": "**Given:** In △ABC, ∠B = ∠C (two angles of the triangle are equal).\n**To prove:** AB = AC, i.e. the sides opposite the equal angles are equal.\n**Construction:** From vertex A — the vertex containing the third angle — draw AD ⟂ BC, meeting BC at D.\n\n**Proof:**\nIn △ABD and △ACD,\n∠ABD = ∠ACD  (∠B = ∠C, given)\n∠ADB = ∠ADC = 90°  (by construction)\nAD = AD  (common side)\n\n∴ △ABD ≅ △ACD  (AAS congruence rule: two angles and a non-included side)\n∴ AB = AC  (CPCT — corresponding parts of congruent triangles)\n\n**Conclusion:** The second statement is true. If two angles of a triangle are equal, the sides opposite them are equal, so △ABC is an isosceles triangle with AB = AC. Together with Statement 1 (proved in an earlier grade), this shows that here both a proposition and its converse are true."
            }
          },
          {
            "id": "q2",
            "number": "1",
            "isHard": false,
            "page": 3,
            "text": "It can also happen that both the proposition and its converse are false! Can you give an example?",
            "answer": {
              "answerKey": "Yes. Take “If an integer is divisible by 2, then it is divisible by 3.” The proposition fails for n = 2, and its converse “If an integer is divisible by 3, then it is divisible by 2” fails for n = 3 — so both the proposition and the converse are false.",
              "schoolMethod": "**Proposition:** If an integer is divisible by 2, then it is divisible by 3.\nTake n = 2: 2 is divisible by 2, but 2 is not divisible by 3. So the proposition is false.\n\n**Converse:** If an integer is divisible by 3, then it is divisible by 2.\nTake n = 3: 3 is divisible by 3, but 3 is not divisible by 2. So the converse is false too.\n\n**Conclusion:** A single counterexample is enough to disprove a universal statement, and here each of the two statements has its own counterexample. Hence this is an example in which both a proposition and its converse are false."
            }
          },
          {
            "id": "q4",
            "number": "1",
            "isHard": false,
            "page": 5,
            "text": "Identify real-life examples in which a proposition is true but not the converse. Give nice counterexamples!",
            "answer": {
              "answerKey": "“If a person lives in Jaipur, then the person lives in Rajasthan” is true, but its converse is false — a person living in Udaipur lives in Rajasthan but not in Jaipur.",
              "schoolMethod": "**Example 1 — Cities.**\n**Proposition:** If a person lives in Jaipur, then the person lives in Rajasthan. True — Jaipur is a city in Rajasthan.\n**Converse:** If a person lives in Rajasthan, then the person lives in Jaipur. False — a person living in Udaipur lives in Rajasthan but not in Jaipur.\n\n**Example 2 — Vehicles.**\n**Proposition:** If a vehicle is a car, then it runs on four wheels. True — a car has four wheels.\n**Converse:** If a vehicle runs on four wheels, then it is a car. False — a four-wheeled truck runs on four wheels but is not a car.\n\n**Example 3 — Weather.**\n**Proposition:** If it is raining, then the road is wet. True — rain wets the road.\n**Converse:** If the road is wet, then it is raining. False — a water tanker may have just sprinkled the road on a sunny day.\n\n**Conclusion:** Each proposition is true, yet each converse fails the moment one counterexample is produced."
            }
          },
          {
            "id": "q5",
            "number": "2",
            "isHard": false,
            "page": 5,
            "text": "Give more examples from geometry as well as number theory in which a proposition is true but not its converse. Give appropriate counterexamples.",
            "answer": {
              "answerKey": "Geometry: congruent triangles have equal areas, but equal-area triangles need not be congruent; every square is a rectangle, but a 4 cm × 2 cm rectangle is not a square. Number theory: every multiple of 4 is even, but 6 is even and not a multiple of 4; every multiple of 9 is a multiple of 3, but 6 is a multiple of 3 and not of 9.",
              "schoolMethod": "**Geometry**\n(1) **Proposition:** If two triangles are congruent, then they have the same area. True — congruent figures are identical in shape and size.\n**Converse:** If two triangles have the same area, then they are congruent. False — a triangle with base 12 cm and height 1 cm has area 6 cm², and a triangle with base 3 cm and height 4 cm also has area 6 cm², but their sides are different, so they are not congruent.\n\n(2) **Proposition:** If a quadrilateral is a square, then it is a rectangle. True — a square is a rectangle with all sides equal.\n**Converse:** If a quadrilateral is a rectangle, then it is a square. False — a rectangle of sides 4 cm and 2 cm has four right angles but unequal adjacent sides.\n\n**Number theory**\n(1) **Proposition:** If n is a multiple of 4, then n is even. True — n = 4k = 2(2k) is even.\n**Converse:** If n is even, then n is a multiple of 4. False — n = 6 is even, but 6 ÷ 4 leaves remainder 2.\n\n(2) **Proposition:** If n is a multiple of 9, then n is a multiple of 3. True — n = 9k = 3(3k).\n**Converse:** If n is a multiple of 3, then n is a multiple of 9. False — n = 6 is a multiple of 3 but not of 9.\n\n**Conclusion:** In every pair the proposition holds in all cases, while one counterexample is enough to show that its converse fails."
            }
          }
        ]
      }
    ]
  },
  {
    "id": "ch10",
    "number": 10,
    "title": "How Quantities Combine: Understanding Data",
    "slug": "how-quantities-combine-understanding-data",
    "code": "0904ch10",
    "partTwo": true,
    "exercises": [
      {
        "id": "ex10.1",
        "title": "Exercise Set 10.1",
        "questions": [
          {
            "id": "q1",
            "number": "1",
            "isHard": false,
            "text": "The average score of students on a test in Section A is 72 and that of students in Section B is 76. What is the combined average of both the sections given that Section A has 30 students and Section B has 25 students?",
            "answer": {
              "answerKey": "73.82 marks approximately.",
              "schoolMethod": "Combined total of marks = 30×72 + 25×76 = 2160 + 1900 = 4060.\nTotal students = 30 + 25 = 55.\n\nCombined average = $\\dfrac{4060}{55}$ = 73.818… ≈ **73.82 marks**."
            }
          },
          {
            "id": "q2",
            "number": "2",
            "isHard": false,
            "text": "A farmer mixes three equal quantities of fertilisers. The first one contains $\\dfrac{1}{10}$ nitrogen, the second contains $\\dfrac{9}{50}$ nitrogen, and the third contains $\\dfrac{3}{60}$ nitrogen. What is the fraction of nitrogen in the mixture?",
            "answer": {
              "answerKey": "$\\dfrac{11}{100}$ = 11%.",
              "schoolMethod": "The quantities are equal, so the nitrogen fraction is the mean of the three fractions.\n\nNitrogen fraction = ($\\dfrac{1}{10}$ + $\\dfrac{9}{50}$ + $\\dfrac{3}{60}$) ÷ 3 = $\\dfrac{99}{300}$ ÷ 3 = **$\\dfrac{11}{100}$**."
            }
          },
          {
            "id": "q3",
            "number": "3",
            "isHard": false,
            "text": "(Śrīdhārācārya, Pāṭīgaṇita, c. 750 CE) In ancient India, Varṇa was the measure of gold purity. A purity of 16 varṇa meant pure gold; in general, a purity of k varṇa meant that the gold-alloy was $\\dfrac{k}{16}$ gold and the rest impurities. (Now the term used is karat; 16 Varṇa = 24 karat.) Suppose a goldsmith melts together three pieces of gold: 9 units at 12 varṇa, 5 units at 10 varṇa, and 17 units at 11 varṇa. Find the purity in varṇa of the combined gold.",
            "answer": {
              "answerKey": "$\\dfrac{345}{31}$ ≈ 11.13 varṇa.",
              "schoolMethod": "Total pure-gold equivalent = 9×12 + 5×10 + 17×11 = 108 + 50 + 187 = 345.\nTotal alloy = 9 + 5 + 17 = 31 units.\n\nCombined purity = $\\dfrac{345}{31}$ = **11.129… ≈ 11.13 varṇa**."
            }
          },
          {
            "id": "q4",
            "number": "4",
            "isHard": false,
            "text": "The average rainfall per day in the months of May, June, and July in a certain location are 3.5 mm, 10 mm and 8.7 mm respectively. Write an expression that gives their combined average.",
            "answer": {
              "answerKey": "$\\dfrac{31×3.5 + 30×10 + 31×8.7}{92}$ ≈ 7.37 mm.",
              "schoolMethod": "May, June and July have 31, 30 and 31 days. The combined average must weight each monthly average by the number of days.\n\nCombined mean = $\\dfrac{31×3.5 + 30×10 + 31×8.7}{31+30+31}$ = $\\dfrac{678.2}{92}$ ≈ **7.37 mm per day**."
            }
          },
          {
            "id": "q5",
            "number": "5",
            "isHard": false,
            "text": "Calculate the concentration of spice mix in these two scenarios. (i) A 100 mL kashayam/kadha with 5% spice mix, a 200 mL one with 10% spice mix, and a 300 mL one with 15% spice mix are combined. (ii) A 300 mL kashayam/kadha with 5% spice mix, a 200 mL one with 10% spice mix, and a 100 mL one with 15% spice mix are mixed.",
            "answer": {
              "answerKey": "(i) 11.67%; (ii) 8.33%.",
              "schoolMethod": "(i) Spice amount = 100(0.05)+200(0.10)+300(0.15)=5+20+45=70 mL. Total volume = 600 mL. Concentration = $\\dfrac{70}{600}$×100% = **11.67%**.\n\n(ii) Spice amount = 300(0.05)+200(0.10)+100(0.15)=15+20+15=50 mL. Concentration = $\\dfrac{50}{600}$×100% = **8.33%**."
            }
          }
        ]
      },
      {
        "id": "ex10.2",
        "title": "Exercise Set 10.2",
        "questions": [
          {
            "id": "q1",
            "number": "1",
            "isHard": false,
            "text": "Savitri’s marks in Kashmiri are as follows: 35 out of 50 in internal tests, 44 out of 60 in the project, and 80 out of 100 in the final exam. The annual percentage score is calculated by combining the internals, project, and final exam in the ratio 3 : 4 : 5. Which of the following expression(s) gives her annual score (as a percentage) in Kashmiri?\n(i) $\\dfrac{35 \\times 3 + 44 \\times 4 + 80 \\times 5}{3 + 4 + 5}$\n(ii) $\\dfrac{(\\dfrac{35}{100}) \\times 3 + (\\dfrac{44}{100}) \\times 4 + (\\dfrac{80}{100}) \\times 5}{3 + 4 + 5}$\n(iii) $\\dfrac{(\\dfrac{35}{50}) \\times 3 + (\\dfrac{44}{60}) \\times 4 + (\\dfrac{80}{100}) \\times 5}{3 + 4 + 5} \\times 100$\n(iv) $\\dfrac{(\\dfrac{35}{50} \\times 100) \\times 3 + (\\dfrac{44}{60} \\times 100) \\times 4 + (\\dfrac{80}{100} \\times 100) \\times 5}{3 + 4 + 5}$",
            "answer": {
              "answerKey": "Expressions (iii) and (iv) are correct. Her annual percentage is approximately 75.28%.",
              "schoolMethod": "Internal tests: ($\\dfrac{35}{50}$)×100 = 70%.\nProject: ($\\dfrac{44}{60}$)×100 = 73⅓%.\nFinal exam: ($\\dfrac{80}{100}$)×100 = 80%.\n\nWeighted percentage\n= [3(70) + 4(73⅓) + 5(80)]/(3+4+5)\n= $\\dfrac{903⅓}{12}$\n= 75.277…% ≈ **75.28%**.\n\nSo (iii) and (iv) only are correct. [(i) uses raw marks with different maxima; (ii) wrongly takes 100 as the maximum of every component.]"
            }
          }
        ]
      },
      {
        "id": "ex10.3",
        "title": "Exercise Set 10.3",
        "questions": [
          {
            "id": "q1",
            "number": "1",
            "isHard": false,
            "text": "A stationery shop owner made ₹8000 selling books, of which 30% is the profit amount, and ₹1000 selling book covers, of which 50% is the profit amount. What is the percentage of profit on the total sales?",
            "answer": {
              "answerKey": "32.22% (taking profit percentages as a fraction of sales).",
              "schoolMethod": "Profit from books = 30% of ₹8,000 = ₹2,400. Profit from covers = 50% of ₹1,000 = ₹500.\nTotal sales = ₹9,000; total profit = ₹2,900.\n\nProfit percentage = ($\\dfrac{2900}{9000}$)×100% = **32.22%**."
            }
          },
          {
            "id": "q2",
            "number": "2",
            "isHard": false,
            "text": "A white stork’s migration is tracked. The average daily distance travelled, calculated over 20 days, is 44.5 km. On the 21st day, it flew 55 km. What is the average daily distance travelled over these 21 days? Make a guess before you calculate.",
            "answer": {
              "answerKey": "45 km per day.",
              "schoolMethod": "Distance in first 20 days = 20×44.5 = 890 km.\nTotal for 21 days = 890+55 = 945 km.\nAverage = $\\dfrac{945}{21}$ = **45 km per day**. The new average rises slightly because 55 km exceeds the previous average."
            }
          },
          {
            "id": "q3",
            "number": "3",
            "isHard": false,
            "text": "A 600 mL solution with 5% salt is mixed with a 300 mL solution with 8% sugar. What are the concentrations of salt and sugar in the mixture?\n(i) Salt: 5%, Sugar: 8%\n(ii) Salt: 13%, Sugar: 3%\n(iii) Salt: 6%, Sugar: 6%\n(iv) Salt: 5.55%, Sugar: 8.88%\n(v) Salt: 3.33%, Sugar: 2.67%\n(vi) Salt: 4.1%, Sugar: 7.08%",
            "answer": {
              "answerKey": "Salt = 3⅓%; sugar = 2⅔% (option v).",
              "schoolMethod": "Salt amount = 5% of 600 = 30 mL. Sugar amount = 8% of 300 = 24 mL. Total mixture = 900 mL.\nSalt concentration = $\\dfrac{30}{900}$×100% = **3.33%**. Sugar concentration = $\\dfrac{24}{900}$×100% = **2.67%**. Therefore option (v) is correct."
            }
          },
          {
            "id": "q4",
            "number": "4",
            "isHard": false,
            "text": "At a panipuri (golgappa) stall, the concentration of spice in the pani (spiced water) was 8%. Many customers complained that it was too spicy. What quantity of regular water should be mixed into the 10 litres of pani so that the spice level is reduced to ($\\dfrac{3}{4}$)th of the original concentration?",
            "answer": {
              "answerKey": "$\\dfrac{10}{3}$ L = 3⅓ L.",
              "schoolMethod": "Spice initially = 8% of 10 = 0.8 L-equivalent. The target concentration is ($\\dfrac{3}{4}$)×8% = 6%. Let x L of water be added.\n\n$\\dfrac{0.8}{10+x}$=0.06 ⇒ 0.8=0.6+0.06x ⇒ x=$\\dfrac{0.2}{0.06}$=**$\\dfrac{10}{3}$ L = 3⅓ L**."
            }
          },
          {
            "id": "q5",
            "number": "5",
            "isHard": false,
            "text": "A physical fitness evaluation is being undertaken. The final marks are calculated by combining the marks for strength, flexibility, and agility in the ratio 4 : 5 : 6. Rashi has scored 60, 65, and 70. Keerthi has scored 55, 65, and 75 respectively.\n(i) Find out whose total is more without calculating.\n(ii) What are their final marks?",
            "answer": {
              "answerKey": "Keerthi scores higher: Rashi = 65⅔; Keerthi = 66⅓.",
              "schoolMethod": "(i) Compared with Rashi, Keerthi has 5 fewer strength marks (weight 4), equal flexibility marks, and 5 more agility marks (weight 6). The gain 5×6 = 30 exceeds the loss 5×4 = 20, so Keerthi scores higher.\n\n(ii) Rashi = [4(60)+5(65)+6(70)]/15 = $\\dfrac{985}{15}$ = **65⅔**.\nKeerthi = [4(55)+5(65)+6(75)]/15 = $\\dfrac{995}{15}$ = **66⅓**."
            }
          },
          {
            "id": "q6",
            "number": "6",
            "isHard": false,
            "text": "A restaurant collected ratings from 10 customers on a scale of 1 to 5. The resulting data is shown in the table below.\n\n| | 5 | 4 | 3 | 2 | 1 |\n|---|---|---|---|---|---|\n| Food | 5 | 3 | 2 | 0 | 0 |\n| Ambience | 0 | 4 | 5 | 1 | 0 |\n| Service | 1 | 2 | 2 | 4 | 1 |\n\nWhat is the average rating if the metrics are combined with the weights food : ambience : service = 6 : 5 : 4?",
            "answer": {
              "answerKey": "Food: 4.3; ambience: 3.3; service: 2.8. With aspect weights 6:5:4, the overall weighted rating is 3.57 (approximately).",
              "schoolMethod": "For each aspect, multiply every rating by its frequency, add these products and divide by the 10 customers.\n\n**Food:** $\\dfrac{5×5+4×3+3×2}{10}$ = $\\dfrac{25+12+6}{10}$ = **4.3**.\n\n**Ambience:** $\\dfrac{5×0+4×4+3×5+2×1+1×0}{10}$ = $\\dfrac{16+15+2}{10}$ = **3.3**.\n\n**Service:** $\\dfrac{5×1+4×2+3×2+2×4+1×1}{10}$ = $\\dfrac{5+8+6+8+1}{10}$ = **2.8**.\n\nNow apply weights 6, 5 and 4 to food, ambience and service: overall rating = [6(4.3)+5(3.3)+4(2.8)]/(6+5+4) = $\\dfrac{25.8+16.5+11.2}{15}$ = $\\dfrac{53.5}{15}$ = 3.566… ≈ **3.57 out of 5**."
            }
          },
          {
            "id": "q7",
            "number": "7",
            "isHard": false,
            "text": "The following table shows the weight data of langurs in an animal facility. Without doing any computations, can you tell whether there are more male langurs or more female langurs? Or are they equal in number?\n\n| | Male langurs | Female langurs | All langurs |\n|---|---|---|---|\n| Average weight | 16.5 kg | 13.8 kg | 14.925 kg |\n| Number of langurs | | | 60 |\n\n(i) Which of the following expression(s) describes the given scenario?\n(a) $\\dfrac{16.5x + 13.8y}{x + y} = 14.925$\n(b) $\\dfrac{16.5x + 13.8y}{60} = – 14.925$\n(c) $\\dfrac{16.5x + 13.8y}{2} = – 14.925$\n(d) $\\dfrac{16.5x + 13.8y}{16.5 + 13.8} = – 14.925$\n(ii) Find out how many male langurs are present.\n(iii) A female langur weighing 15.2 kg is admitted to the facility. What is the average weight of the female langurs after this?\n(iv) Two male langurs weighing 16.9 kg and 16.1 kg are released from the facility. What is the average weight of the male langurs after this?\n(v) Now, suppose one of the male langurs lost 1 kg of weight. What is the average weight of all the male langurs after this?",
            "answer": {
              "answerKey": "(i) Both (a) and (b). (ii) 25 male langurs. (iii) 13.84 kg average female weight. (iv) 16.5 kg average male weight. (v) 16.46 kg average male weight after the loss. In the book, options (b)–(d) print an en dash before 14.925 instead of '='; this is a printing slip.",
              "schoolMethod": "Let x be the number of male langurs and y the number of female langurs. The total number is x+y=60.\n\n**(i) Correct expression(s).** The mean formula gives $\\dfrac{16.5x+13.8y}{x+y}$=14.925. Since x+y=60, this is also $\\dfrac{16.5x+13.8y}{60}$=14.925. Therefore both (a) and (b) are correct. Options (b)–(d) are printed with an en dash in place of the equals sign before 14.925, which is a printing slip; read as '=', (b) is valid while (c) and (d) use the wrong denominator.\n\n**(ii) Number of males.** Solve x+y=60 and 16.5x+13.8y=14.925(60)=895.5. Put y=60−x: 16.5x+13.8(60−x)=895.5 ⇒ 2.7x=67.5 ⇒ **x=25**. Hence y=60−25=35; there are 25 males and 35 females.\n\n**(iii) New female mean.** Original total female weight = 35×13.8=483 kg. After adding a 15.2 kg female, total weight = 483+15.2=498.2 kg and number =36. Mean =$\\dfrac{498.2}{36}$=13.838… ≈ **13.84 kg**.\n\n**(iv) New male mean after releasing two males.** Original male total =25×16.5=412.5 kg. Released weight =16.9+16.1=33 kg, so remaining total =412.5−33=379.5 kg for 23 males. Mean =$\\dfrac{379.5}{23}$=**16.5 kg**. This remains unchanged because the two released males’ average, $\\dfrac{16.9+16.1}{2}$, is exactly 16.5 kg.\n\n**(v) One remaining male loses 1 kg.** The male total becomes 379.5−1=378.5 kg, while the number remains 23. New mean =$\\dfrac{378.5}{23}$=16.4565… ≈ **16.46 kg**."
            }
          },
          {
            "id": "q8",
            "number": "8",
            "isHard": false,
            "text": "Dorjee has collected 1 litre of water from the Dead Sea! Using the information in the table, answer the following questions. A calculator can be used if necessary.\n\n| Water Source | Salinity |\n|---|---|\n| Dead Sea | ≈ 34% |\n| Other seas and oceans | ≈ 3.5% |\n| Ground water | ≈ 0.01% |\n| Purified drinking water | ≈ 0.001% |\n\n(i) What is the salinity of the mixture if he mixes 1 litre of water from the Dead Sea with 2 litres of purified drinking water?\n(ii) Is it possible to mix water from the Dead Sea and purified drinking water to get a mixture with the salinity of groundwater? Why/Why not? What quantity of purified drinking water should Dorjee mix with 1 litre of water from the Dead Sea to get a mixture having the salinity of groundwater?\n(iii) Is it possible to mix water from the Dead Sea and groundwater to get a mixture with the salinity of purified drinking water? Why/Why not? What quantity of groundwater should he mix with 1 litre of water from the Dead Sea to get a mixture having the salinity of purified drinking water?",
            "answer": {
              "answerKey": "(i) ≈11.334%. (ii) Yes; add ≈3,776.67 L purified water to 1 L Dead Sea water. (iii) Impossible: no nonnegative quantity of groundwater can lower the mixture below 0.01%.",
              "schoolMethod": "Treat the listed salinities as percentages of the mixture.\n\n**(i) Dead Sea + purified water.** Salt-equivalent amount = 1(0.34)+2(0.00001)=0.34002 L. Total volume = 3 L. Salinity = $\\dfrac{0.34002}{3}$×100% = **11.334% approximately**.\n\n**(ii) Reach groundwater salinity 0.01%.** Let x litres of purified water be added to the 1 L of Dead Sea water. Using fractions,\n\n$\\dfrac{0.34+0.00001x}{1+x}$=0.0001.\n\nThus 0.34+0.00001x=0.0001+0.0001x ⇒ 0.3399=0.00009x ⇒ x≈**3,776.67 L**.\n\n**(iii) Reach purified-water salinity 0.001% using groundwater.** The two starting salinities are 34% and 0.01%. Any mixture containing positive amounts of both has salinity between 0.01% and 34%, so it cannot be as low as 0.001%. Even adding unlimited groundwater only approaches 0.01% from above. Therefore it is **impossible**, and no nonnegative quantity of groundwater satisfies the request."
            }
          }
        ]
      },
      {
        "id": "ex10.4",
        "title": "Exercise Set 10.4",
        "questions": [
          {
            "id": "q1",
            "number": "1",
            "isHard": false,
            "text": "The following stacked column chart shows the number of animal species in the IUCN Red List, by class, over time.\n\n![The number of endangered species is rising — number of animal species on the IUCN Red List, by class](/figs/maths-0904ch10-ex10-4-q1.png)\n\n> The International Union for Conservation of Nature (IUCN) Red List is a large, regularly-updated database that tells us the extinction risk of species across the world. It classifies species into groups such as Least Concern, Vulnerable, Endangered, Critically Endangered, Extinct in the Wild and Extinct, based on scientific data about their numbers, trends and habitats.\n\n(i) What does the number 14,234 on the top of the column 2019 represent?\n(ii) Approximately how many reptile species were in the list in 2016?\n(iii) Which class(es) of species have seen a relatively small increase in count between 2007 and 2019?",
            "answer": {
              "answerKey": "(i) The species assessed on the IUCN Red List in 2019: 14,234. (ii) Approximately 1,100 reptile species in 2016. (iii) Mammals, birds and amphibians show relatively small increases between 2007 and 2019.",
              "schoolMethod": "(i) **14,234** is the total height of the full 2019 stacked column, so it is the number of species assessed on the IUCN Red List in 2019, added up over all the classes shown.\n\n(ii) In the 2016 column the reptile band is about **1,100** species thick on the vertical scale (it does not start at the baseline), so approximately **1,100 reptile species** were in the list in 2016.\n\n(iii) Between 2007 and 2019: **Mammals** about 1,080 → 1,240, **birds** about 1,210 → 1,510, **amphibians** about 1,810 → 2,210 — each grew by only a few hundred species, while fish, molluscs, insects and reptiles roughly doubled or more. So the classes with a relatively small increase are **mammals, birds and amphibians**."
            },
            "solNote": "These are approximate values according to visual perception. Answers may vary and are not to scale."
          },
          {
            "id": "q2",
            "number": "2",
            "isHard": false,
            "text": "The wickets taken by a bowler in International Cricket matches till 2025 are shown in the table. Complete the given stacked bar charts (the bar lengths can be approximate),\n\n| | Test | ODI | T20 |\n|---|---|---|---|\n| Home | 62 | 100 | 32 |\n| Overseas | 172 | 49 | 71 |\n\n(i) comparing the total wickets taken at home vs. overseas:\n\n![Wickets taken at home vs. overseas](/figs/maths-0904ch10-ex10-4-q2-i.png)\n\n(ii) The total wickets taken in each format:\n\n![Wickets taken in different formats](/figs/maths-0904ch10-ex10-4-q2-ii.png)",
            "answer": {
              "answerKey": "Home total 194; overseas total 292. Format totals: Test 234, ODI 149, T20 103.",
              "schoolMethod": "(i) Home total = 62+100+32 = **194 wickets**\nOverseas total = 172+49+71 = **292 wickets**\n\n![Completed stacked bar chart of total wickets taken at home and overseas](/figs/maths-0904ch10-ex10-4-q2-i-solved.svg)\n\n(ii) Totals by format:\nTest = 62+172 = **234**\nODI = 100+49 = **149**\nT20 = 32+71 = **103**\n\n![Completed stacked bar chart of total wickets in each format, split into home and overseas](/figs/maths-0904ch10-ex10-4-q2-ii-solved.svg)"
            }
          }
        ]
      },
      {
        "id": "ex10.5",
        "title": "Exercise Set 10.5",
        "questions": [
          {
            "id": "q1",
            "number": "1",
            "isHard": false,
            "text": "The smart watch data of 5 people was tracked from Monday to Friday. The recorded data tells us how many hours each person spent lying down, sitting, and standing or moving around, etc., as shown in the following table.\n\n**Table 10.3:** Average number of hours spent per day (Monday–Friday) lying down, sitting, and standing or moving around, etc., of 5 people\n\n| | Lying down | Sitting | Standing or Moving around etc. |\n|---|---|---|---|\n| Pavani (Patient) | 20 | 3 | 1 |\n| Raghu (Nurse) | 7 | 4 | 13 |\n| Zakir (Teacher) | 8 | 6 | 10 |\n| Sahana (Student) | | | |\n| Julie (________) | 8 | 10 | 6 |\n\n(i) How much time does Sahana spend per day in each of these body-states? Make a reasonable guess and fill her row in the table.\n\n(ii) Guess what activity or work Julie could be engaged in based on the data. Find out what your classmates' guesses are.\n\n(iii) Complete the chart below based on the tabular data.\n\n![100% stacked bar chart of the body-state data; Sahana's bar is left blank to be completed](/figs/maths-0904ch10-ex10-5-q1.svg)",
            "answer": {
              "answerKey": "(i) Sample row for Sahana: 8 h lying down, 6 h sitting, 10 h standing/moving (the three entries must total 24 h; any reasonable row summing to 24 is acceptable). (ii) Julie's largest time block is sitting: 10 h > 8 h > 6 h [lying down and moving around respectively] — likely seated work such as a desk/office job. (iii) Percentages (lying down, sitting, standing/moving): Pavani 83.33%, 12.50%, 4.17%; Raghu 29.17%, 16.67%, 54.17%; Zakir 33.33%, 25.00%, 41.67%; Sahana (sample) 33.33%, 25.00%, 41.67%; Julie 33.33%, 41.67%, 25.00%.",
              "schoolMethod": "**(i) Sahana's row (reasonable guess).** Sahana is a student. A reasonable split of her 24-hour day is:\n\n- Lying down (sleep and rest): **8 h**\n- Sitting (classroom, study, meals): **6 h**\n- Standing or moving around (school commute, games, chores): **10 h**\n\nCheck: 8 + 6 + 10 = **24 h** ✓, so her completed row is\n\n| | Lying down | Sitting | Standing or Moving around etc. |\n|---|---|---|---|\n| Sahana (Student) | 8 | 6 | 10 |\n\n*Note:* This is only an estimate — any three non-negative numbers that add to 24 are acceptable, provided they suit a student's day.\n\n**(ii) Julie's activity.** Julie's row:\n\n- Lying down = 8 h\n- Sitting = 10 h\n- Moving = 6 h\n\nHer **largest time block = sitting**, which is 10 h, i.e. > 8 h > 6 h [lying down and moving around respectively].\n\nA person who spends the biggest part of the day seated is probably engaged in **seated work** — for example, a desk or office job, working on a computer, tailoring, or work at a counter.\n\n**(iii) Completing the 100% stacked bar chart.** In a 100% stacked bar chart every bar has the same total length (100%), and it is divided into segments proportional to the three times.\n\n**Formula:**\n\nsegment percentage = (hours ÷ 24) × 100%\n\nPercentage of each segment (in the order lying down, sitting, standing/moving):\n\n- **Pavani:**\n  - Lying down = $\\dfrac{20}{24} \\times 100$ = 83.33%\n  - Sitting = $\\dfrac{3}{24} \\times 100$ = 12.50%\n  - Standing/Moving = $\\dfrac{1}{24} \\times 100$ ≈ 4.17% (sum = 100%)\n- **Raghu:**\n  - Lying down = $\\dfrac{7}{24} \\times 100$ = 29.17%\n  - Sitting = $\\dfrac{4}{24} \\times 100$ = 16.67%\n  - Standing/Moving = $\\dfrac{13}{24} \\times 100$ = 54.17% (sum = 100.01%, due to rounding)\n- **Zakir:**\n  - Lying down = $\\dfrac{8}{24} \\times 100$ = 33.33%\n  - Sitting = $\\dfrac{6}{24} \\times 100$ = 25.00%\n  - Standing/Moving = $\\dfrac{10}{24} \\times 100$ = 41.67% (sum = 100%)\n- **Sahana (from (i)):**\n  - Lying down = $\\dfrac{8}{24} \\times 100$ = 33.33%\n  - Sitting = $\\dfrac{6}{24} \\times 100$ = 25.00%\n  - Standing/Moving = $\\dfrac{10}{24} \\times 100$ = 41.67% (sum = 100%)\n- **Julie:**\n  - Lying down = $\\dfrac{8}{24} \\times 100$ = 33.33%\n  - Sitting = $\\dfrac{10}{24} \\times 100$ = 41.67%\n  - Standing/Moving = $\\dfrac{6}{24} \\times 100$ = 25.00% (sum = 100%)\n\nCompleting that graph with Sahana's data:\n\n![Completed 100% stacked bar chart; Sahana's bar is filled with the sample row 8, 6, 10](/figs/maths-0904ch10-ex10-5-q1-solved.svg)\n\n*Tip for drawing:* when rounded percentages are added, the total may come to 99.99% or 100.01% because of rounding (e.g. Raghu's row). Mark the segment boundaries using the exact hour fractions ($\\dfrac{x}{24}$ of the bar length), and the three segments will always fit the bar exactly."
            },
            "solNote": "Sahana's row is only a reasonable guess and Julie's work is only an inference — answers may vary."
          }
        ]
      },
      {
        "id": "ex10.end",
        "title": "End-of-Chapter Exercises",
        "questions": [
          {
            "id": "q1",
            "number": "1",
            "isHard": false,
            "text": "In cricket, the run rate is the average number of runs scored per over. In a T20 match, a team scored 6 runs in the first over making the run rate 6.\n\n(i) In the second over they scored 12 runs. What is the run rate now?\n\n(ii) After Over 19, their run rate was 6. What is the run rate after 20 overs given the team made 12 runs in the last over?",
            "answer": {
              "answerKey": "(i) 9 runs/over; (ii) 6.3 runs/over.",
              "schoolMethod": "(i) Total after two overs = 6+12=18.\n\nRun rate = $\\dfrac{18}{2}$ = **9 runs per over**.\n\n(ii) Runs after 19 overs = 19×6=114.\n\nAfter scoring 12, total =126 in 20 overs.\n\nFinal run rate =$\\dfrac{126}{20}$=**6.3 runs per over**."
            }
          },
          {
            "id": "q2",
            "number": "2",
            "isHard": false,
            "text": "Five friends who play badminton surveyed the city and collected the price of shuttlecocks across brands and types (Nylon and Feather). The following is the list of the prices, in rupees (₹), that each one compiled.\n\nYusuf: 40(N), 105(N), 383(F), 108(N), 165(F), 116(F)\nSrikanth: 194(N), 85(N), 93(N), 121(N)\nKashvi: 49(N), 297(F), 105(N), 275(F), 40(N)\nPrasanna: 124(N), 333(F), 182(N), 258(F)\nGracy: 220(F), 458(F), 129(F), 183(N)\n\nCan you describe a way they can work together to find the average price of a shuttlecock across types?\n\n(i) Each one calculated the average of the prices they had gathered. Suppose these are $a_y$, $a_s$, $a_k$, $a_p$, $a_g$ respectively. Write an expression that gives the combined average.\n\n(ii) Suppose $a_n$, $a_f$ are the average prices of the nylon shuttlecocks and the feather shuttlecocks, respectively. Write an expression that gives the average price of a shuttlecock. Will this be equal to the answer we got using the method in the previous part?",
            "answer": {
              "answerKey": "(i) Combined mean = $\\dfrac{6a_y + 4a_s + 5a_k + 4a_p + 4a_g}{23}$. (ii) If 13 prices are nylon with mean $a_n$ and 10 are feather with mean $a_f$, the overall mean is $\\dfrac{13a_n + 10a_f}{23}$. Using the textbook's listed data, the mean is $\\dfrac{4063}{23}$ ≈ ₹176.65.",
              "schoolMethod": "From the list in the question:\n\nNo. of prices Yusuf collected            =  6\nNo. of prices Srikanth collected        =  4\nNo. of prices Kashvi collected           =  5\nNo. of prices Prasanna collected      =  4\nNo. of prices Gracy collected        + =  4\nTotal no. of prices                               = 23\n\n**(i)** If their means are $a_y$, $a_s$, $a_k$, $a_p$ and $a_g$, the combined mean must weight each mean by how many prices contributed:\n\nCombined mean = $\\dfrac{6a_y + 4a_s + 5a_k + 4a_p + 4a_g}{23}$.\n\nUsing the actual prices listed in the question, the total is ₹4,063, so the combined mean is $\\dfrac{4063}{23}$ ≈ **₹176.65**.\n\n**(ii)** The 13 nylon prices have mean $a_n=\\dfrac{1429}{13}$≈₹109.92.\n\nThe 10 feather prices have mean $a_f=\\dfrac{2634}{10}$=₹263.40.\n\nTherefore the combined mean is\n\n$\\dfrac{13a_n+10a_f}{23}$\n\n\u00a0\u00a0\u00a0= $\\dfrac{4063}{23}$ ≈ **₹176.65**. Both approaches agree because they give each individual price equal weight."
            }
          },
          {
            "id": "q3",
            "number": "3",
            "isHard": false,
            "text": "Shreyas holds 25 shares of a company at an average price of ₹150 and Vaishnavi holds 5 shares of the same company at an average price of ₹150.\n\n(i) Shreyas buys 10 shares of this company at a price of ₹30 each. What is the average price per share for him after the purchase?\n\n(ii) Vaishnavi buys some shares of this company at a price of ₹30 each and the average price per share for her after the purchase is ₹70. How many shares did she buy?",
            "answer": {
              "answerKey": "(i) ₹115.71 approx; (ii) 10 shares.",
              "schoolMethod": "(i) Initial cost = 25×150\n                         = ₹3,750.\n\nNew purchase = 10×30\n                            = ₹300.\n\nTotal cost = ₹4,050 for 35 shares.\n\nNew average = $\\dfrac{4050}{35}$ ≈ **₹115.71 per share**.\n\n(ii) Vaishnavi’s initial cost = 5×150\n                                             = ₹750.\n\nLet x be the number bought at ₹30.\n\n$\\dfrac{750+30x}{5+x}$ = 70\n\n\u00a0\u00a0\u00a0⇒ 750+30x = 350+70x\n\n\u00a0\u00a0\u00a0⇒ 400 = 40x\n\n\u00a0\u00a0\u00a0⇒ **x = 10 shares**."
            }
          },
          {
            "id": "q4",
            "number": "4",
            "isHard": false,
            "text": "(Pṛthūdakasvāmī, commentary on Brahmagupta's Brāhmasphuṭasiddhānta, c. 864 CE) A “hasta” (meaning “forearm”) refers to a unit of length measuring around 18 inches. A pool 30 hastas long is dug to different depths along its length. It is divided into 5 sections having lengths 4, 5, 6, 7, and 8 hastas, and is dug to depths of 9, 7, 7, 3, and 2 hastas, respectively. Find the mean depth of the pool.",
            "answer": {
              "answerKey": "5 hastas.",
              "schoolMethod": "Mean depth is weighted by the lengths of the sections.\nTotal length =4+5+6+7+8=30 hastas.\nWeighted depth sum =4×9+5×7+6×7+7×3+8×2=36+35+42+21+16=150.\nMean depth =$\\dfrac{150}{30}$=**5 hastas**."
            }
          },
          {
            "id": "q5",
            "number": "5",
            "isHard": false,
            "text": "Suvarna had purchased 1g gold at ₹15k (short for ₹15,000). This is shown by point O denoting the average price of gold that she possesses. Six different scenarios are given below for her next transaction. For each scenario estimate and mark the average price of gold she will have after the transaction.\n\n![Number line from 0 to 30 with point O marked at 15](/figs/maths-0904ch10-eoc-q5-numberline.png)\n\n(i) Purchase 1g gold at ₹30k (ii) Purchase 2g gold at ₹30k\n(iii) Purchase 1g gold at ₹10k (iv) Purchase 10g gold at ₹10k\n(v) Purchase 0.5g gold at ₹30k (vi) Purchase 0.5g gold at ₹15k",
            "answer": {
              "answerKey": "(i) ₹22,500; (ii) ₹25,000; (iii) ₹12,500; (iv) ₹10,454.55; (v) ₹20,000; (vi) ₹15,000 per g.",
              "schoolMethod": "Treat the original gram as costing ₹15,000. The new average is total cost divided by total grams.\n(i) $\\dfrac{15,000+30,000}{2}$=**₹22,500/g**.\n(ii) $\\dfrac{15,000+2×30,000}{3}$=**₹25,000/g**.\n(iii) $\\dfrac{15,000+10,000}{2}$=**₹12,500/g**.\n(iv) $\\dfrac{15,000+10×10,000}{11}$=$\\dfrac{115,000}{11}$≈**₹10,454.55/g**.\n(v) $\\dfrac{15,000+0.5×30,000}{1.5}$=$\\dfrac{30,000}{1.5}$=**₹20,000/g**.\n(vi) $\\dfrac{15,000+0.5×15,000}{1.5}$=$\\dfrac{22,500}{1.5}$=**₹15,000/g**."
            }
          },
          {
            "id": "q6",
            "number": "6",
            "isHard": false,
            "text": "Given some data with corresponding weights, how would the weighted average change if all the weights are doubled? If required, experiment with some data. What do you observe? Justify your answer using algebra.",
            "answer": {
              "answerKey": "It remains unchanged.",
              "schoolMethod": "For values xᵢ with weights wᵢ, the mean is μ=Σwᵢxᵢ/Σwᵢ. After doubling every weight,\nμ′=Σ(2wᵢ)xᵢ/Σ(2wᵢ)=2Σwᵢxᵢ/(2Σwᵢ)=Σwᵢxᵢ/Σwᵢ=μ.\nTherefore doubling all weights does **not** change the weighted mean."
            }
          },
          {
            "id": "q7",
            "number": "7",
            "isHard": false,
            "text": "Answer the following questions based on the graph.\n\n![Cumulative number of objects currently orbiting Earth, by year of launch/separation (as of Apr. 24, 2026)](/figs/maths-0904ch10-eoc-q7-graph.png)\n\n(i) In 2003, approximately how many total objects were found orbiting Earth in space? In what year did this number double?\n\n(ii) Find the approximate number and share of payload objects and other objects in the year 2025.\n\n(iii) What can you say about the number of payload objects over time, and the number of other objects over time? What can you say about the share of payload objects over time, and the share of other objects over time?",
            "answer": {
              "answerKey": "(i) About 10,000 objects in 2003; the total reaches roughly 20,000 around 2021. (ii) In 2025, about 33,000 objects in total: approximately 17,000 payloads (about 52%) and 16,000 other objects (about 48%). (iii) Both categories increase in number; payloads rise particularly quickly in later years, so their share grows to about half while the share of other objects decreases.",
              "schoolMethod": "**(i) Doubling the total.** We read the stacked graph at 2003: the total is approximately **10,000 objects**. Twice this is 2 × 10,000 = 20,000. The cumulative total reaches about 20,000 near **2021** (read approximately from the graph).\n\n**(ii) We split in 2025.** The total height is approximately 33,000. The payload portion is about 17,000, so \\(\\dfrac{17,000}{33,000}\\times100\\%\\approx51.5\\%\\approx52\\%\\). The other-object count is about 33,000 − 17,000 = **16,000**, or \\(\\dfrac{16,000}{33,000}\\times100\\%\\approx48.5\\%\\approx48\\%\\). These are estimates because the graph is read visually.\n\n**(iii) Trend.** Both the payload count and other-object count increase over time. Payloads increase more sharply in the later years; consequently, payloads make up about 52% of the 2025 total and other objects about 48%, even though the number of other objects also continues to grow."
            }
          },
          {
            "id": "q8",
            "number": "8",
            "isHard": false,
            "text": "Observe the following infographic.\n\n![What percentage of schools have a playground — map of India](/figs/maths-0904ch10-eoc-q8-map.png)\n\n(i) Identify the correct inference(s) from the statements given.\n\n(a) More schools have a playground in Haryana compared to Uttarakhand.\n\n(b) Approximately every 2 out of 3 schools in Arunachal Pradesh have a playground.\n\n(c) Punjab has the highest number of schools with a playground.\n\n(d) Suppose it is given that Maharashtra has more schools than Telangana. Then the number of schools having a playground is more in Maharashtra.\n\n(ii) Using the information given, can we find the nation-wide percentage of schools with a playground? If not, what additional information is needed?",
            "answer": {
              "answerKey": "(i) (b) and (d) can be inferred. (a) and (c) cannot be concluded from the displayed percentages alone. (ii) No. The number of schools in each state/UT (or the total count of schools and playground schools) is needed.",
              "schoolMethod": "**(i)(a)** The statement compares absolute counts, not percentages. The chart gives the share of schools with playgrounds; without knowing how many schools each state has, the count cannot be compared. **Not inferable.**\n\n**(i)(b)** Two out of three is about 66.7%, matching the displayed share for Arunachal Pradesh. **Inferable.**\n\n**(i)(c)** Punjab may have the highest displayed percentage, but that does not prove it has the largest count; We state totals may differ. **Not inferable.**\n\n**(i)(d)** Given that Maharashtra has more schools than Telangana and the chart shows Maharashtra’s playground percentage is higher, the number with playgrounds must also be higher. If M and T are total schools and pM>pT while M>T, then MpM>TpT. **Inferable.**\n\n**(ii)** A national percentage is a weighted percentage: total schools with playgrounds divided by all schools. We need the number of schools in every state/UT (and then the corresponding playground counts), or equivalent nationwide totals. An unweighted average of state percentages would generally be incorrect."
            }
          },
          {
            "id": "q9",
            "number": "9",
            "isHard": false,
            "text": "Decision Dilemma:\n\n(i) Which of the plays would you choose to watch based on the following chart?\n\n![Share of ratings of three plays — 100% stacked bar chart](/figs/maths-0904ch10-eoc-q9a-chart.png)\n\n(ii) The corresponding stacked bar chart is shown below. Would you change your decision after looking at this chart? Why/ Why not? Discuss.\n\n![Ratings of three plays — stacked bar chart](/figs/maths-0904ch10-eoc-q9b-chart.png)",
            "answer": {
              "answerKey": "(i) Play B is a reasonable overall choice: it has the largest combined share of 4-star and 5-star ratings and the smallest 1-star share. Play C has the largest 5-star share but also a substantial 1-star share. (ii) The absolute-count chart also favours B for the number of favourable ratings because many more ratings were recorded for B.",
              "schoolMethod": "**(i) Percentage chart.** All bars total 100%, so compare the distribution of ratings. Combining the 4-star (red) and 5-star (blue) portions, Play B has the largest favourable share. Play C has the largest 5-star portion alone, but also a sizeable 1-star (grey) portion. On an overall balance of very positive ratings and fewest 1-star ratings, **Play B** is the most defensible choice. A different personal preference (for example, valuing only 5-star ratings) could lead to a different choice.\n\n**(ii) Absolute-count chart.** This chart shows counts rather than shares. Play B has far more ratings than the other plays and therefore also the largest absolute number of 4- and 5-star ratings. Thus the second chart supports choosing **Play B** too, but it answers a different question: total counts versus proportion of each play’s ratings."
            }
          },
          {
            "id": "q10",
            "number": "10",
            "isHard": false,
            "text": "A triathlon is an endurance race consisting of swimming 3.8 km, cycling 180 km, and running 42.2 km. Athletes compete for the fastest overall time, completing each segment in that order. The following table shows the finish time of 3 athletes in each segment.\n\n**Table 10.4:** Finish time of three athletes in each segment of a triathlon race (values in hh : mm)\n\n| | Swimming | Cycling | Running |\n|---|---|---|---|\n| Athlete 1 | 01:08 | 05:00 | 03:15 |\n| Athlete 2 | 01:05 | 05:10 | 03:35 |\n| Athlete 3 | 01:22 | 05:55 | 03:50 |\n\n(i) What is a suitable representation of this data — a stacked bar chart or a 100% stacked bar chart? Why do you think so?\n\n(ii) Suppose a 100% stacked bar chart is drawn. Which of the following question(s) can be answered by looking at just that chart?\n\n(a) Who finished the race first?\n\n(b) Approximately what fraction of their race time did Athlete 1 spend cycling?\n\n(c) Which athlete took the longest for running?",
            "answer": {
              "answerKey": "(i) Stacked bar chart. (ii) Only (b).",
              "schoolMethod": "(i) We use a **stacked bar chart**, because the total elapsed time matters and is compared in absolute units. We convert to minutes where needed: Athlete 1 =68+300+195=563 min (9 h 23 min); Athlete 2 =65+310+215=590 min (9 h 50 min); Athlete 3 =82+355+230=667 min (11 h 7 min). Thus Athlete 1 finishes first.\n\n(ii) A 100% chart shows proportions of each athlete’s time, so it answers **(b)**: Athlete 1’s cycling share is $\\dfrac{300}{563}$≈53.3%. It does not establish (a), since total durations are lost; nor (c), because a segment’s share cannot by itself tell which athlete had the greatest absolute running time."
            }
          },
          {
            "id": "q11",
            "number": "11",
            "isHard": false,
            "text": "Look at the following graph. What do you notice? What do you wonder? Write your inferences.\n\n![Distribution of disabled persons by age group and type of disability in India (Census 2011)](/figs/maths-0904ch10-eoc-q11-graph.png)",
            "answer": {
              "answerKey": "The chart compares proportions of disability types within each age group; movement/seeing/hearing categories are substantial, and patterns vary by age.",
              "schoolMethod": "**Notice:** Each bar is a 100% bar for one age group, so it shows the *share* of each disability type within that group, not the number of persons. Seeing, hearing and movement are the largest segments in every age group, and 'any other' is also substantial. The movement segment is visibly larger in the older groups (about a fifth of the 60-and-above bar) than in the 0–19 group; mental retardation and mental illness are small segments but are relatively larger in the younger groups. Multiple disability appears in every age group and is largest at 60 and above.\n\n**Wonder:** What are the actual counts of disabled persons in each age group? Why does movement-related disability grow with age? Do the shares differ by gender or between rural and urban areas?\n\n**Inferences:** The mix of disability types changes with age — movement-related disability becomes more prominent as age increases, while younger groups carry relatively larger shares of the other types. Since the bars give only percentages, the chart cannot show how many disabled persons are in each age group; the group totals would be needed for that."
            }
          },
          {
            "id": "q12",
            "number": "12",
            "isHard": false,
            "text": "Individual project: Do at least one of the following.\n\n(i) Recall the previous day and fill in the approximate time spent lying down, sitting, and standing/moving around, etc. Ask at least 2 of your family members about their day and fill it in. Alternatively, you can choose to track just your own body-state for any one of the weekdays, Saturday, and Sunday. Visualise it using a stacked bar chart. Discuss with your class how you arrived at the estimated time spent in each state.\n\n(ii) Visualise your family’s monthly expenditure using a 100% stacked bar chart.\n\n(a) First, identify the expense categories in your family budget.\n\n(b) Discuss with your family members to decide how you will collect and organise the data.\n\n(c) Collect expense data for at least 3 months.\n\n(d) Represent the data in a 100% stacked bar chart, with each bar showing how the total monthly expenditure is divided across the different categories.\n\n(e) Finally, write your observations and inferences based on the chart.",
            "answer": {
              "answerKey": "Sample project solution provided.",
              "schoolMethod": "**Sample response for (i):** We record 24-hour totals (in hours):\n\n| Person | Lying | Sitting | Moving | Total |\n|---|---|---|---|---|\n| Student | 8 | 7 | 9 | 24 |\n| Parent 1 | 7 | 8 | 9 | 24 |\n| Parent 2 | 7 | 7 | 10 | 24 |\n\nEach row sums to 24 hours. Percentage of each state = hours÷24×100:\n\n| Person | Lying (%) | Sitting (%) | Moving (%) |\n|---|---|---|---|\n| Student | 33.3 | 29.2 | 37.5 |\n| Parent 1 | 29.2 | 33.3 | 37.5 |\n| Parent 2 | 29.2 | 29.2 | 41.7 |\n\nEach 100% bar is split into the lying, sitting and moving shares in this order. The student and parent 1 spend the largest share moving (37.5%); parent 2 spends the most time moving (41.7%).\n\n**Sample response for (ii):** Suppose monthly expenditure in ₹ is as follows:\n\n| Category | January (₹) | February (₹) | March (₹) |\n|---|---|---|---|\n| Housing | 8,000 | 8,000 | 8,000 |\n| Food | 6,000 | 6,200 | 5,800 |\n| Education | 2,000 | 2,000 | 2,000 |\n| Transport | 1,500 | 1,600 | 1,700 |\n| Health | 1,000 | 800 | 1,200 |\n| Other | 1,500 | 1,400 | 1,300 |\n\nEach month's total is ₹20,000, so each category's percentage = (amount ÷ 20,000) × 100:\n\n| Category | January (%) | February (%) | March (%) |\n|---|---|---|---|\n| Housing | 40 | 40 | 40 |\n| Food | 30 | 31 | 29 |\n| Education | 10 | 10 | 10 |\n| Transport | 7.5 | 8 | 8.5 |\n| Health | 5 | 4 | 6 |\n| Other | 7.5 | 7 | 6.5 |\n\nEach 100% bar is split into these shares, one bar per month. Housing stays at 40% and education at 10% throughout; food falls from 30% to 29%, health rises from 5% to 6%, and other falls from 7.5% to 6.5% over the three months."
            }
          },
          {
            "id": "q13",
            "number": "13",
            "isHard": false,
            "text": "Small-group project: Make a group of 3–4 students. Choose one scenario to design a custom rating scheme by assigning appropriate weights: (a) shopping experience at a cloth store, (b) travel experience in a bus, (c) tourism experience of a nearby tourist spot, (d) clinic/hospital experience\n\n(i) Discuss and arrive at 4–6 aspects to rate. For each aspect chosen, justify why it matters for an overall experience.\n\n(ii) Discuss and decide the relative weights and justify.\n\n(iii) Collect or imagine ratings from at least 10 people on a scale of 1–5 (5 being very good).\n\n(iv) Compute each individual rating. Compute the overall average across individuals.\n\n(v) Make a 100% stacked bar chart using your data.\n\n(vi) Write a short note on the observations and inferences, what your rating system captures well and what it misses.",
            "answer": {
              "answerKey": "Illustrative weighted-rating project included.",
              "schoolMethod": "**Example: local tourist spot.** We rate cleanliness, accessibility, safety, information/signage and attractions on a 1–5 scale, with weights 3:2:3:1:4 respectively. The weights sum to 13. For a visitor who gives 4, 3, 5, 4, 5, the score is [3(4)+2(3)+3(5)+1(4)+4(5)]/13=$\\dfrac{53}{13}$≈4.08.\n\nUse the same weighted-mean formula for each of ten visitors, then average their ten scores. For the 100% stacked chart, show each visitor’s ratings as shares of their weighted total or show the proportion of respondents in each rating band per aspect. We report which aspects score highest/lowest and acknowledge that a 1–5 rating may not capture every aspect. This is a complete model; We replace sample ratings with the group’s ten responses."
            }
          },
          {
            "id": "q14",
            "number": "14",
            "isHard": false,
            "text": "Whole class project: Each student shares the average age of their family and the number of family members. Discuss among the class and come up with a way to find out the average age of all the families of the class.",
            "answer": {
              "answerKey": "Weighted average: Σ(family size × family mean age)/Σ(family sizes).",
              "schoolMethod": "For family i, let nᵢ be the number of members and aᵢ their average age. Their combined ages total nᵢaᵢ. We add all family totals and divide by the total number of people: **class average age = $\\dfrac{\\Sigma n_i a_i}{\\Sigma n_i}$**. A simple average of the family averages would be wrong unless every family had the same size."
            }
          },
          {
            "id": "q15",
            "number": "15",
            "isHard": true,
            "text": "Given some data with corresponding weights, what would happen to the weighted average if all the weights are increased by a constant value, say 1? If required, experiment with some data. What do you observe? Justify your answer using algebra.",
            "answer": {
              "answerKey": "It generally changes, moving toward the unweighted mean; it does not have a fixed direction for every data set.",
              "schoolMethod": "Original weighted mean: μ=$\\dfrac{\\Sigma w_i x_i}{\\Sigma w_i}$. If each of n weights is increased by c, then μ′=$\\dfrac{\\Sigma w_i x_i+c\\Sigma x_i}{\\Sigma w_i+nc}$. This is generally different from μ and can be written as a weighted combination of the old weighted mean and the unweighted mean.\n\nExample: values 10 and 20 with weights 1 and 3 give μ=$\\dfrac{10+60}{4}$=17.5. Increasing both weights by 1 gives μ′=$\\dfrac{2×10+4×20}{6}$=$\\dfrac{100}{6}$≈16.67. Thus increasing all weights by the same additive constant is not the same as multiplying all weights by a common factor."
            }
          },
          {
            "id": "q16",
            "number": "16",
            "isHard": false,
            "text": "A farm has some cows, sheep, and chickens. Last year the cows made up 60%, the sheep 25%, and the chickens 15%. There was a decrease in the number of all three animals’ population over the year. Choose the possibilities for the change in their respective shares of the population —\n\n(i) % of cows decreased, % of sheep decreased, % of chickens decreased\n\n(ii) % of cows increased, % of sheep increased, % of chickens increased\n\n(iii) % of cows remained the same, % of sheep remained the same, % of chickens remained the same\n\n(iv) % of cows decreased, % of sheep increased, % of chickens remained the same\n\n(v) % of cows increased, % of sheep increased, % of chickens decreased.",
            "answer": {
              "answerKey": "(iii), (iv) and (v) are possible; (i) and (ii) are impossible.",
              "schoolMethod": "The three shares must always add to 100%, so they cannot **all decrease** or **all increase**; (i) and (ii) are impossible.\n\n(iii) is possible if all three populations shrink by the same percentage, preserving their ratios.\n\n(iv) is possible if the chicken population shrinks by the same factor as the total, sheep shrink less rapidly, and cows shrink more rapidly. For example, initial counts (60,25,15) can become (24,18.5,7.5), with all populations smaller but shares 48%, 37%, 15%.\n\n(v) is possible if cows and sheep shrink less rapidly than the chicken population, so their shares rise while the chicken share falls."
            }
          }
        ]
      },
      {
        "id": "ex10.reflect",
        "title": "Think and Reflect",
        "questions": [
          {
            "id": "q1",
            "number": "1",
            "isHard": false,
            "page": 8,
            "text": "Why did Method 1 not work?",
            "answer": {
              "answerKey": "Method 1 treats the average heights of seniors and juniors equally — but there are many more seniors (8) than juniors (3).",
              "schoolMethod": "**Method 1 does not work because it treats the average heights of seniors and of juniors equally — but there are many more seniors than juniors!**\n\nMethod 1 simply averages the two group averages: (165.5 + 149.33) ÷ 2 = 157.415 cm. This gives the senior average and the junior average equal weight, as if there were equal numbers of seniors and juniors.\n\nBut there are 8 seniors and only 3 juniors, so the seniors are most of the group. The combined average must lie much closer to 165.5 than to 149.33. Method 2 does it correctly: (165.5 × 8 + 149.33 × 3) ÷ 11 = 1772 ÷ 11 = **161.09 cm** — a weighted mean where every student counts equally.\n\n**Remember:** never average averages unless the groups are the same size."
            }
          },
          {
            "id": "q3",
            "number": "1",
            "isHard": false,
            "page": 26,
            "text": "What does this say about the scope of the stacked bars and 100% stacked bars?",
            "answer": {
              "answerKey": "Stacked bars show the actual quantities (and totals); 100% stacked bars show only the proportions — percentages alone cannot tell the actual number.",
              "schoolMethod": "**This says that** stacked bars show actual quantities and totals, while 100% stacked bars show proportions only — percentages alone cannot tell the actual number. For example, Fatima's garden can have a higher percentage of blooms yet fewer actual blooms than Naveen's."
            }
          },
          {
            "id": "q3b",
            "number": "2",
            "isHard": false,
            "page": 26,
            "text": "Given a stacked bar chart can we make a corresponding 100% stacked bar chart?",
            "answer": {
              "answerKey": "Yes — we divide each segment by the bar's total and multiply by 100%.",
              "schoolMethod": "**Yes.** We divide each segment by the bar's total and multiply by 100%. The new segments are the percentage shares, and the bar totals 100% — a 100% stacked bar chart."
            }
          },
          {
            "id": "q3c",
            "number": "3",
            "isHard": false,
            "page": 26,
            "text": "Given a 100% stacked bar chart can we make a corresponding stacked bar chart?",
            "answer": {
              "answerKey": "No, we cannot make a corresponding stacked bar chart because percentages alone do not tell the original totals.",
              "schoolMethod": "**No, we cannot make a corresponding stacked bar chart because** percentages alone do not tell the original totals: the same percentages can describe bars of very different sizes (in Case 1 both gardens had 42 blooms, yet the percentages were different)."
            }
          },
          {
            "id": "q3d",
            "number": "4",
            "isHard": false,
            "page": 26,
            "text": "What kind of inferences or comparisons can be made from a stacked bar chart and in a 100% stacked bar chart?",
            "answer": {
              "answerKey": "Stacked bars: compare totals and absolute amounts. 100% stacked bars: compare compositions/shares within each total.",
              "schoolMethod": "**From a stacked bar chart we can compare totals and the absolute amount of each category. From a 100% stacked bar chart we can compare the composition (percentage share of each category) within each total — but not the actual numbers.**"
            }
          },
          {
            "id": "q4",
            "number": "1",
            "isHard": false,
            "page": 27,
            "instruction": "When we visualise the same data by grouping ages, we get the following stacked column chart:<br /><img src=\"/figs/maths-0904ch10-fig10-6.png\" alt=\"Fig. 10.6 Age-wise grouping of data\" style=\"display:block;width:100%;max-width:520px;height:auto;margin-top:10px;border-radius:8px;border:1px solid var(--border)\" /><div style=\"font-size:11px;font-style:italic;color:var(--note-text);margin-top:6px\">Fig. 10.6: Age-wise grouping of data (Values are rounded off). Source: National Time Use Survey 2024.</div>",
            "text": "What do you find interesting in the chart above? What can you infer? Discuss.",
            "answer": {
              "answerKey": "Children spend more time learning, adults spend more time in paid and unpaid work, and sleep declines with age.",
              "schoolMethod": "In Fig. 10.6, children (6–14 years) devote the largest share of their day to Learning, while the 15–24 group and adults devote most time to Paid Work and Unpaid Work & Care; sleep is the largest single block in every age group but slowly falls with age. We infer that activity patterns shift systematically across age — learning declines, work rises and sleep falls slightly."
            }
          },
          {
            "id": "q4b",
            "number": "2",
            "isHard": false,
            "page": 27,
            "text": "Do you remember the sleep time over age trend that you studied last year? Does that trend align with this chart?",
            "answer": {
              "answerKey": "Yes — sleep time decreases with age, which is exactly what this chart shows.",
              "schoolMethod": "Last year we read that sleep time steadily falls as age increases. The same trend is visible here: children sleep the most, the 15–24 group sleeps a little less, and adults sleep the least of the three age groups. The chart aligns with the known trend."
            }
          },
          {
            "id": "q4c",
            "number": "3",
            "isHard": false,
            "page": 27,
            "text": "Can you explain why the learning time of people in the age group 15 – 24 has reduced significantly compared to that of the age group 6 – 14?",
            "answer": {
              "answerKey": "Because 15–24-year-olds spend far more time in paid and unpaid work — learning is no longer their main activity, unlike children aged 6–14.",
              "schoolMethod": "For children aged 6–14, school is their main activity, so Learning takes up the largest share of the day. The 15–24 group is at the stage of higher studies, job hunting and early careers: many have left school, and they spend much more time in Paid Work (or preparing for it) and Unpaid Work & Care. So the time devoted to Learning falls sharply — not because learning becomes unimportant, but because the structure of the day shifts from schooling to work and other responsibilities."
            }
          },
          {
            "id": "q4d",
            "number": "4",
            "isHard": false,
            "page": 27,
            "text": "Do adults spend about an equal amount of time in paid and unpaid work? What do you think?",
            "answer": {
              "answerKey": "Yes — the Paid Work segment and the Unpaid Work & Care segment are almost equal in size for the adult groups.",
              "schoolMethod": "**Yes.** In Fig. 10.6, the Paid Work and Unpaid Work & Care segments of the adult groups are almost equal in size. Unpaid work — cooking, cleaning and care work — takes roughly as much time as paid work."
            }
          },
          {
            "id": "q5",
            "number": "1",
            "isHard": false,
            "page": 28,
            "text": "Do you remember the ‘What Can A Strip Say?’ activity from last year? In each strip, if we club the tiny strips belonging to each activity together, will we get a 100% stacked bar chart like the one in Fig. 10.6?",
            "answer": {
              "answerKey": "Yes — clubbing each activity's strips gives shares adding to 24 hours = 100%, so the grouped strip is a 100% stacked bar chart.",
              "schoolMethod": "**Yes.** A single strip represents one full day (24 hours). Clubbing the strips of each activity gives that activity's total time in the day, and the shares add to 100%. Each strip, drawn with equal total length and the activity segments placed consecutively, is a 100% stacked bar chart like Fig. 10.6."
            }
          },
          {
            "id": "q6",
            "number": "1",
            "isHard": false,
            "page": 30,
            "text": "Will the bars look similar if a different teacher’s data is considered instead of Zakir’s?",
            "answer": {
              "answerKey": "No. Different teachers have different routines, travel, duties and home responsibilities, so their exact hours differ.",
              "schoolMethod": "**No.** A different teacher's hours in each activity will differ — routines, travel, duties and home responsibilities are never identical. The bars will not look the same as Zakir's."
            }
          },
          {
            "id": "q6b",
            "number": "2",
            "isHard": false,
            "page": 30,
            "text": "Will the bars look different if the data for all 7 days of the week is considered?",
            "answer": {
              "answerKey": "Yes. Adding Saturday and Sunday lowers the School share and raises leisure/personal care, so the proportions change.",
              "schoolMethod": "**Yes.** The five-weekday chart clearly shows School on working days. Saturday and Sunday have no school, so over seven days the School share shrinks and Leisure, Social & Travel and Personal Care increase. The total remains 100%, so the bars look different."
            }
          },
          {
            "id": "q6c",
            "number": "3",
            "isHard": false,
            "page": 30,
            "text": "Some bars in the chart may also match people doing other kinds of work/activities. Can you think of any? Discuss.",
            "answer": {
              "answerKey": "Yes — doctors, police officers, farmers and homemakers share the same work + care + sleep pattern.",
              "schoolMethod": "**Yes.** Doctors/nurses (long work + study), police officers/soldiers (shifts + rest + travel), farmers (seasonal work), homemakers (large unpaid core) and shopkeepers (long paid hours plus family work) all mix work, unpaid care, sleep, personal care and leisure in the same building blocks. One day-chart alone cannot uniquely identify a job."
            }
          }
        ]
      }
    ]
  },
  {
    "id": "ch11",
    "number": 11,
    "title": "The World of Algorithms",
    "slug": "the-world-of-algorithms",
    "code": "0904ch11",
    "partTwo": true,
    "exercises": [
      {
        "id": "ex11.1",
        "title": "Exercise Set 11.1",
        "questions": [
          {
            "id": "q1",
            "number": "1",
            "isHard": false,
            "text": "Add two 4-digit numbers using the steps we have written down. Make sure you follow the steps precisely; do not perform any action that is not explicitly mentioned. Are you able to obtain the correct result?",
            "answer": {
              "answerKey": "Example: 4738 + 6957 = 11695.",
              "schoolMethod": "We take 4738 and 6957.\n\nUnits: 8+7=15; We write 5, carry 1.\nTens: 3+5+1=9; We write 9, carry 0.\nHundreds: 7+9=16; We write 6, carry 1.\nThousands: 4+6+1=11; We write 1, carry 1.\nNo digits remain, so the final carry 1 is written at the left.\n\nTherefore **4738+6957=11695**. The result agrees with direct addition."
            }
          },
          {
            "id": "q2",
            "number": "2",
            "isHard": false,
            "text": "What happens if you add a 5-digit number to a 3-digit number? Do our steps handle this situation correctly?",
            "answer": {
              "answerKey": "Only if the shorter number is padded with leading zeros or missing digits are treated as zero.",
              "schoolMethod": "The column algorithm must line up digits by place value from the right. For example, 54321+789 is written as 54321+00789. The columns then give: units 1+9 = 10 (write 0, carry 1), tens 2+8+1 = 11 (write 1, carry 1), hundreds 3+7+1 = 11 (write 1, carry 1), thousands 4+0+1 = 5, ten-thousands 5 → **55110**. If the algorithm requires a digit in every column, the shorter number must be padded by leading zeros; otherwise the written steps need this clarification."
            }
          },
          {
            "id": "q3",
            "number": "3",
            "isHard": false,
            "text": "Why is it important to align the columns from right to left?",
            "answer": {
              "answerKey": "To align units with units, tens with tens, hundreds with hundreds, etc.",
              "schoolMethod": "In the decimal place-value system, a digit’s value depends on its position. Aligning from the right places units above units, tens above tens, and so on. Then each column adds quantities of the same place value, and each carry is transferred to the next place. Misalignment would add different place values together and give an incorrect sum."
            }
          },
          {
            "id": "q4",
            "number": "4",
            "isHard": false,
            "text": "In Step 3, why cannot the value of carry be more than 1?",
            "answer": {
              "answerKey": "Maximum digit-column sum is 9+9+1=19, so the carry is at most 1.",
              "schoolMethod": "Each digit is at most 9 and the previous carry is either 0 or 1. Thus the largest possible column sum is 9+9+1=19. The carry is the number of tens in that sum, which can only be 0 or 1. It can never be 2 or more."
            }
          },
          {
            "id": "q5",
            "number": "5",
            "isHard": false,
            "text": "What happens if we do not include the fifth step in the algorithm above? Give examples where the algorithm will work correctly and where it will fail to work.",
            "answer": {
              "answerKey": "It works if the leftmost column produces no carry; it fails if a carry remains.",
              "schoolMethod": "For 1234+2345=3579, no carry remains after the thousands column, so omitting Step 5 does not change the result.\n\nFor 4738+6957, the thousands column gives 4+6+1=11, leaving a carry of 1 after all displayed columns are used. If Step 5 is omitted, the written answer would be 1695 instead of 11695. Hence the final-carry step is essential whenever a carry remains."
            }
          }
        ]
      },
      {
        "id": "ex11.2",
        "title": "Exercise Set 11.2",
        "questions": [
          {
            "id": "q1",
            "number": "1",
            "isHard": false,
            "text": "Suppose List 1 and List 2 are two lists of numbers in increasing order:\n\n(i) Write an algorithm to find elements in List 1 that are not present in List 2.\n\n(ii) Write an algorithm to find elements in List 2 that are not present in List 1.",
            "answer": {
              "answerKey": "Use two-pointer scans; advance the smaller value and record it when it occurs only in its own list.",
              "schoolMethod": "**Algorithm for List 1 \\ List 2** (indices i=j=0):\n1. While i is within List 1 and j is within List 2: if L1[i] < L2[j], output L1[i] and increment i; if L1[i] > L2[j], increment j; if equal, increment both i and j.\n2. Output all remaining elements of L1.\n\n**Algorithm for List 2 \\ List 1:** exchange the roles of the lists. If duplicate values are allowed, first specify whether “elements” means distinct values or occurrences; for set difference, output each distinct missing value once. The increasing order makes these scans efficient."
            }
          },
          {
            "id": "q2",
            "number": "2",
            "isHard": false,
            "text": "Describe an algorithm to compute the least common multiple (lcm) of two numbers.",
            "answer": {
              "answerKey": "Compute lcm(m,n)=$\\dfrac{mn}{\\gcd(m,n)}$.",
              "schoolMethod": "A correct algorithm is:\n```text\nLCM(m,n):\n    g := GCD(m,n)\n    return (m / g) * n\n```\nHere `GCD` can be Euclid’s division algorithm. Since m and n share exactly their gcd as common prime-factor content, dividing m by g before multiplying by n avoids counting shared factors twice. The answer is the least positive integer divisible by both m and n."
            }
          },
          {
            "id": "q3",
            "number": "3",
            "isHard": true,
            "text": "Divisors occur in pairs. For instance, the divisors of 18 are (1, 18), (2, 9) and (3, 6).\n\n(i) If we write out divisors in pairs, how many numbers do we have to examine between 1 and n to find all the divisors of n?\n\n(ii) If we list out the divisors in pairs, will our gcd algorithm still work in the manner we have described?",
            "answer": {
              "answerKey": "(i) Check through ⌊√n⌋. (ii) Yes, after ordering/comparing common divisors rather than relying on the last item in an unsorted list.",
              "schoolMethod": "(i) If j divides n, the paired factor is $\\dfrac{n}{j}$. At least one of the pair is at most √n, since if both were larger their product would exceed n. Therefore check j=1,2,…,⌊√n⌋. Whenever j divides n, record both j and $\\dfrac{n}{j}$ (record only one copy if j=√n).\n\n(ii) Yes, the common-divisor method still works if the divisors are paired. However, the list may no longer be in increasing order. So one cannot automatically report the rightmost/last common divisor as the gcd; instead compare all common divisors and report the largest, or use a descending search that stops at the first common divisor."
            }
          }
        ]
      },
      {
        "id": "ex11.3",
        "title": "Exercise Set 11.3",
        "questions": [
          {
            "id": "q1",
            "number": "1",
            "isHard": false,
            "text": "How would our original algorithm change if we computed the divisors of n by examining the numbers from 1 to n in reverse order, from n down to 1?",
            "answer": {
              "answerKey": "Scan n,n−1,…,1; divisors are output in decreasing order.",
              "schoolMethod": "Initialize an empty list D. For j = n, n−1, …, 1, if n mod j = 0, append j to D. Because the scan is descending, D contains the divisors in decreasing order. The first divisor found is n and the last is 1."
            }
          },
          {
            "id": "q2",
            "number": "2",
            "isHard": false,
            "text": "What about the last algorithm described above? What happens when we look at common divisors starting from min(m, n) and work backwards to 1?",
            "answer": {
              "answerKey": "The first common divisor found is gcd(m,n), so the scan can stop immediately.",
              "schoolMethod": "We set s=min(m,n). For j=s,s−1,…,1, test whether m mod j=0 and n mod j=0. The first j satisfying both conditions is the **greatest** common divisor, because every larger candidate has already been checked and rejected. Thus return j immediately; no list of common divisors is needed."
            }
          }
        ]
      },
      {
        "id": "ex11.end",
        "title": "End-of-Chapter Exercises",
        "questions": [
          {
            "id": "q1",
            "number": "1",
            "isHard": false,
            "text": "Compute the following using the improved version of Euclid’s algorithm.\n\n(i) gcd(375, 825)\n\n(ii) gcd(51000, 81000)\n\n(iii) gcd(1789287, 237656)\n\n(iv) gcd(2587392, 157656)",
            "answer": {
              "answerKey": "(i) 75; (ii) 3000; (iii) 1; (iv) 24.",
              "schoolMethod": "(i) 825=2(375)+75; 375=5(75)+0, so gcd=**75**.\n\n(ii) 81000=1(51000)+30000; 51000=1(30000)+21000; 30000=1(21000)+9000; 21000=2(9000)+3000; 9000=3(3000)+0. Hence gcd=**3000**.\n\n(iii) Euclid’s algorithm gives successive remainders until the final non-zero remainder is 1, so gcd=**1** (the numbers are coprime).\n\n(iv) The successive remainders terminate at 24, with the next remainder 0, so gcd=**24**."
            }
          },
          {
            "id": "q2",
            "number": "2",
            "isHard": false,
            "text": "Assume that m ≥ n. Verify that d divides m and n if and only if d divides both n and m mod n.",
            "answer": {
              "answerKey": "The common divisors of (m,n) are exactly the common divisors of (n,m mod n).",
              "schoolMethod": "**Proof.** We write m=qn+r, where r=m mod n.\n\n(⇒) If d|m and d|n, then d divides m−qn=r. Hence d|n and d|r.\n\n(⇐) If d|n and d|r, then d divides qn+r=m. Hence d|m and d|n.\n\nBoth directions hold, so the two pairs have exactly the same common divisors; in particular, their gcds are equal."
            }
          },
          {
            "id": "q3",
            "number": "3",
            "isHard": false,
            "text": "Write an algorithm prime(n) to check if n is prime.\n\n(Hint: A prime number p has exactly two distinct factors, 1 and p. Can you make use of divisors(n) to write out prime(n)?)",
            "answer": {
              "answerKey": "Return true exactly when divisors(n) has two elements.",
              "schoolMethod": "```text\nprime(n):\n    if n < 2: return false\n    D := divisors(n)\n    if length(D) = 2: return true\n    else: return false\n```\nA prime integer has exactly two positive divisors, 1 and itself. A number below 2 is not prime. Hence the test correctly distinguishes primes from composites."
            }
          },
          {
            "id": "q4",
            "number": "4",
            "isHard": true,
            "text": "Write an algorithm primedivisors(n) to compute the list of divisors of n that are prime numbers.\n\n(Hint: Compute divisors(n) and then filter out the primes in this list.)",
            "answer": {
              "answerKey": "Compute divisors and retain only primes.",
              "schoolMethod": "```text\nprimedivisors(n):\n    D := divisors(n)\n    P := empty list\n    for each d in D:\n        if prime(d): append d to P\n    return P\n```\nFor example, divisors(180) = [1,2,3,4,5,6,9,10,12,15,18,20,30,36,45,60,90,180], so primedivisors(180) = **[2,3,5]**. The algorithm checks every divisor and keeps precisely the prime ones."
            }
          },
          {
            "id": "q5",
            "number": "5",
            "isHard": true,
            "text": "We can also find the gcd of two numbers by computing prime factorisation of both the numbers. Try to write an algorithm to compute the prime factorisation of a number.\n\n(i) The prime factorisation of 180 is 2² × 3² × 5¹. How would you represent this?\n\n(ii) How would you compare the prime factorisations of two numbers?",
            "answer": {
              "answerKey": "Represent as [(2,2),(3,2),(5,1)] or {2:2,3:2,5:1}; compare exponents.",
              "schoolMethod": "```text\nprimeFactorisation(n):\n    F := empty list of (prime, exponent) pairs\n    p := 2\n    while p*p <= n:\n        e := 0\n        while n mod p = 0:\n            n := n / p\n            e := e + 1\n        if e > 0: append (p,e) to F\n        p := p + 1\n    if n > 1: append (n,1) to F\n    return F\n```\n\n(i) Store 180=2²×3²×5 as **[(2,2),(3,2),(5,1)]**, meaning prime 2 has exponent 2, prime 3 exponent 2 and prime 5 exponent 1.\n\n(ii) For two numbers, compare the exponents of each prime, treating a missing prime as exponent 0. The gcd uses the **minimum** exponent for each prime; the lcm uses the **maximum** exponent. If every exponent in one factorisation is no larger than the corresponding exponent in the other, the first number divides the second."
            }
          }
        ]
      },
      {
        "id": "ex11.reflect",
        "title": "Think and Reflect",
        "questions": [
          {
            "id": "q1",
            "number": "1",
            "isHard": false,
            "page": 39,
            "text": "See if you can complete the argument about grouping by units, tens, hundreds, … to justify why the addition algorithm works.",
            "answer": {
              "answerKey": "Each column represents a power of ten; ten units of one place make one unit of the next, so carrying preserves the total value.",
              "schoolMethod": "We group both numbers into units, tens, hundreds, and so on. Adding a column gives a digit sum; We write its remainder after division by 10 in that column and carry the quotient to the next column, because ten units of a place value equal one unit of the next place value. Doing this for every column keeps the total value unchanged, so the final digit string is the sum."
            }
          },
          {
            "id": "q2",
            "number": "2",
            "isHard": false,
            "page": 39,
            "text": "How would you modify the algorithm to add two decimal fractions?",
            "answer": {
              "answerKey": "Align the decimal points (pad with zeros) and add column by column, placing the decimal point in the answer. Example: 12.5 + 3.78 = 16.28.",
              "schoolMethod": "Align the decimal points and pad the shorter decimal with zeros so both have the same number of decimal places: 12.50 + 3.78. Now add column by column from the right, carrying exactly as for whole numbers, and place the decimal point in the same position in the answer: 12.50 + 3.78 = 16.28. Equivalently, multiply by 100 to get 1250 + 378 = 1628, then divide by 100."
            }
          },
          {
            "id": "q3",
            "number": "3",
            "isHard": false,
            "page": 41,
            "text": "Try to execute the algorithm to compute the divisors of 15, 135, and 775. How does the amount of work increase as the numbers grow?",
            "answer": {
              "answerKey": "Divisors: 15 → {1,3,5,15}; 135 → {1,3,5,9,15,27,45,135}; 775 → {1,5,25,31,155,775}.",
              "schoolMethod": "We check positive integers for exact divisibility and list each divisor once. Since 15 = 3 × 5, its divisors are 1, 3, 5, 15. Since 135 = 3³ × 5, its divisors are 1, 3, 5, 9, 15, 27, 45, 135. Since 775 = 5² × 31, its divisors are 1, 5, 25, 31, 155, 775. The algorithm tests every integer up to n, so the work grows in proportion to n; testing factor pairs only up to √n reduces the work substantially."
            }
          }
        
        ]
      }
    ]
  },
  {
    "id": "ch12",
    "number": 12,
    "title": "Quadrilaterals",
    "slug": "quadrilaterals",
    "code": "0904ch12",
    "partTwo": true,
    "exercises": [
      {
        "id": "ex12.1",
        "title": "Exercise Set 12.1",
        "questions": [
          {
            "id": "q1",
            "number": "1",
            "isHard": false,
            "text": "Let ABCD be a quadrilateral.\n\n(i) List all sides of ABCD adjacent to side AB. List all sides opposite to AB.\n\n(ii) List all angles of ABCD adjacent to ∠A. List all angles opposite to ∠A.\n\n(iii) Define a pair of opposite sides and a pair of opposite angles without using the names of the vertices.",
            "answer": {
              "answerKey": "(i) AD, BC; CD. (ii) ∠B and ∠D; ∠C. (iii) Opposite sides: sides with no common endpoint (AB–CD, BC–DA); opposite angles: angles at vertices not joined by a side (∠A–∠C, ∠B–∠D).",
              "schoolMethod": "<div class=\"diagram\"><svg viewbox=\"0 0 320 200\" width=\"320\">\n<polygon class=\"svgline\" points=\"45,45 260,35 275,155 60,165\"></polygon>\n<text class=\"svglabel\" x=\"28\" y=\"42\">A</text>\n<text class=\"svglabel\" x=\"266\" y=\"32\">B</text>\n<text class=\"svglabel\" x=\"282\" y=\"165\">C</text>\n<text class=\"svglabel\" x=\"44\" y=\"182\">D</text>\n<text class=\"svglabel\" font-size=\"12\" x=\"145\" y=\"30\">AB</text>\n<text class=\"svglabel\" font-size=\"12\" x=\"280\" y=\"100\">BC</text>\n<text class=\"svglabel\" font-size=\"12\" x=\"152\" y=\"180\">CD</text>\n<text class=\"svglabel\" font-size=\"12\" x=\"30\" y=\"110\">DA</text>\n</svg></div>\n<span class=\"ln given\">Given: ABCD is a quadrilateral; its sides are AB, BC, CD, DA.</span>\n<span class=\"ln tiny-gap\">(i) Sides with respect to AB:</span>\n<span class=\"ln becuz\">sides sharing an endpoint with AB are adjacent to AB,</span>\n<span class=\"ln indent\">AB shares A with AD and B with BC</span>\n<span class=\"ln imp-step\">⇒ sides adjacent to AB are AD and BC</span>\n<span class=\"ln becuz\">the side sharing no endpoint with AB is opposite to it,</span>\n<span class=\"ln indent\">CD shares neither A nor B</span>\n<span class=\"ln arrow-step\">⇒ side opposite AB is CD</span>\n<span class=\"ln\"><span class=\"box\">Adjacent: AD, BC; opposite: CD</span> <span class=\"ans-tag\">Ans.</span></span>\n<hr class=\"sep\">\n<span class=\"ln tiny-gap\">(ii) Angles with respect to ∠A:</span>\n<span class=\"ln\">Angles of ABCD are ∠A, ∠B, ∠C, ∠D.</span>\n<span class=\"ln becuz\">angles at the other ends of the sides through A are adjacent to ∠A,</span>\n<span class=\"ln indent\">the sides through A are AB and AD, with far ends B and D</span>\n<span class=\"ln imp-step\">⇒ angles adjacent to ∠A are ∠B and ∠D</span>\n<span class=\"ln becuz\">the angle at the vertex not joined to A by a side is opposite to it,</span>\n<span class=\"ln indent\">A and C are joined by the diagonal, not by a side</span>\n<span class=\"ln arrow-step\">⇒ angle opposite ∠A is ∠C</span>\n<span class=\"ln\"><span class=\"box\">Adjacent: ∠B, ∠D; opposite: ∠C</span> <span class=\"ans-tag\">Ans.</span></span>\n<hr class=\"sep\">\n<span class=\"ln tiny-gap\">(iii) Without using vertex names:</span>\n<span class=\"ln\">Two sides are opposite iff they have no endpoint in common (they are non-adjacent sides).</span>\n<span class=\"ln\">Two angles are opposite iff they are the angles at two vertices that are not ends of a common side.</span>\n<span class=\"ln imp-step\">So there are two pairs of opposite sides and two pairs of opposite angles.</span>\n<span class=\"ln\"><span class=\"box\">Opposite sides: the two non-adjacent sides (AB–CD, BC–DA); opposite angles: the angles at non-adjacent vertices (∠A–∠C, ∠B–∠D)</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q2",
            "number": "2",
            "isHard": true,
            "text": "You have used internal angles of quadrilaterals, but they too require an exact definition, just like how we gave one for a quadrilateral. Precisely define the internal angle of a quadrilateral at a given vertex. Your answer should work for a non-convex quadrilateral too. (Hint: use the opposite vertex as well.)",
            "answer": {
              "answerKey": "At a vertex A of quadrilateral ABCD the internal angle is the angle between the two sides AB and AD measured in the sector that lies inside the quadrilateral near A (the local interior sector); equivalently 180° − (signed turn from the incoming side DA to the outgoing side AB). It is < 180° at a convex vertex and > 180° (reflex) at a vertex of a non-convex quadrilateral.",
              "schoolMethod": "<div class=\"diagram\"><svg viewbox=\"0 0 300 210\" width=\"300\">\n<polygon class=\"svgline\" points=\"40,40 250,50 120,170 140,95\"></polygon>\n<text class=\"svglabel\" x=\"22\" y=\"36\">A</text>\n<text class=\"svglabel\" x=\"256\" y=\"46\">B</text>\n<text class=\"svglabel\" x=\"112\" y=\"186\">C</text>\n<text class=\"svglabel\" x=\"146\" y=\"92\">D</text>\n<path class=\"svgred\" d=\"M 113.7 80.5 A 30 30 0 1 1 132.2 124\"></path>\n<text class=\"svglabel\" font-size=\"12\" x=\"168\" y=\"120\">reflex</text>\n<text class=\"svglabel\" font-size=\"12\" x=\"168\" y=\"136\">∠D</text>\n</svg></div>\n<span class=\"ln given\">Given: quadrilateral ABCD (simple, possibly non-convex); vertex A with sides AB and AD.</span>\n<span class=\"ln tiny-gap\">Definition:</span>\n<span class=\"ln\">Take a small disc centred at A whose boundary meets the quadrilateral only in the rays AB and AD.</span>\n<span class=\"ln imp-step\">The internal angle at A = the angle of the part of this disc that lies inside the quadrilateral,</span>\n<span class=\"ln indent\">i.e. the sector between rays AB and AD that is local to the interior at A.</span>\n<span class=\"ln becuz\">equivalently, walking A→B→C→D→A, internal angle at A = 180° − (signed turn from DA to AB)</span>\n<span class=\"ln arrow-step\">convex vertex ⇒ angle &lt; 180°; reflex vertex ⇒ angle &gt; 180° (measured by the same rule)</span>\n<span class=\"ln tiny-gap\">Why the hint’s opposite vertex cannot select the sector:</span>\n<span class=\"ln\">Take A(0,0), B(1,0), C(1,1), D(0.3,0.2) — a simple non-convex quadrilateral (D inside △ABC).</span>\n<span class=\"ln indent\">The interior at A is only 33.69°, but C is seen from A at 45°, outside that sector;</span>\n<span class=\"ln indent\">“the sector containing the opposite vertex” would give 326.31° at A (and fails at C too).</span>\n<span class=\"ln imp-step\">∴ the opposite vertex only confirms which side is interior; the sector itself is fixed locally at the vertex.</span>\n<span class=\"ln\"><span class=\"box\">Internal angle at a vertex = the angle between the two sides at that vertex measured in the region inside the quadrilateral near that vertex (it may be reflex, i.e. &gt; 180°)</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q3",
            "number": "3",
            "isHard": false,
            "text": "In a quadrilateral ABCD, suppose AB ∥ DC. Can ABCD be non-convex? What if we instead assume AB = CD? What if we instead assume ∠A = ∠C?",
            "answer": {
              "answerKey": "(i) No for a simple quadrilateral. (ii) Yes. (iii) Yes.",
              "schoolMethod": "<span class=\"ln given\">Given: in quadrilateral ABCD, AB ∥ DC.</span>\n<span class=\"ln tiny-gap\">(i) Can ABCD be non-convex?</span>\n<div class=\"diagram\"><svg viewbox=\"0 0 260 150\" width=\"250\">\n<polygon class=\"svgline\" fill=\"none\" points=\"60,25 200,25 230,125 30,125\"></polygon>\n<text class=\"svglabel\" x=\"48\" y=\"20\">A</text>\n<text class=\"svglabel\" x=\"206\" y=\"20\">B</text>\n<text class=\"svglabel\" x=\"236\" y=\"137\">C</text>\n<text class=\"svglabel\" x=\"18\" y=\"137\">D</text>\n<text class=\"svglabel\" font-size=\"11\" x=\"104\" y=\"145\">AB ∥ DC</text>\n</svg></div>\n<span class=\"ln becuz\">if the lines AB and DC coincided, all four points would be collinear ⇒ not a quadrilateral,</span>\n<span class=\"ln imp-step\">∴ AB and DC lie on two distinct parallel lines, ℓ1 and ℓ2.</span>\n<span class=\"ln\">Sides AD and BC join ℓ1 to ℓ2, so all four sides — and hence the interior —</span>\n<span class=\"ln indent\">lie in the strip between ℓ1 and ℓ2.</span>\n<span class=\"ln\">At A and B the interior angle is between a ray along ℓ1 and a ray going into the strip;</span>\n<span class=\"ln\">at C and D it is between a ray along ℓ2 and a ray going into the strip.</span>\n<span class=\"ln becuz\">a ray going strictly into the strip never lies along the boundary line,</span>\n<span class=\"ln arrow-step\">⇒ each interior angle is strictly between 0° and 180° (each turn of A→B→C→D→A is &lt; 180°)</span>\n<span class=\"ln becuz\">a simple quadrilateral whose every interior angle is &lt; 180° is convex,</span>\n<span class=\"ln arrow-step\">⇒ ABCD cannot be non-convex.</span>\n<span class=\"ln\"><span class=\"box\">No — if AB ∥ DC, a simple ABCD is always convex</span> <span class=\"ans-tag\">Ans.</span></span>\n<hr class=\"sep\">\n<span class=\"ln tiny-gap\">(ii) What if we instead assume AB = CD?</span>\n<span class=\"ln given\">Construction: take an isosceles triangle ABC with apex C and base AB (CA = CB), and let M be the midpoint of AB. On the axis CM mark D with CD = AB; this is possible because the altitude CM is longer than AB (e.g. AB = 2 and CA = CB = √10 give CM = √(10 − 1) = 3, and MD = 1 gives CD = 2).</span>\n<div class=\"diagram\"><svg viewbox=\"0 0 220 220\" width=\"200\">\n<polygon class=\"svgline\" fill=\"none\" points=\"50,170 150,170 100,20 100,120\"></polygon>\n<line class=\"svgdash\" x1=\"100\" y1=\"20\" x2=\"100\" y2=\"170\"></line>\n<circle cx=\"100\" cy=\"120\" fill=\"#b3372c\" r=\"2.6\"></circle>\n<path d=\"M 100 100 A 20 20 0 1 1 85.86 134.14\" fill=\"none\" stroke=\"#b3372c\" stroke-width=\"1.6\"></path>\n<text class=\"svglabel\" x=\"34\" y=\"184\">A</text>\n<text class=\"svglabel\" x=\"156\" y=\"184\">B</text>\n<text class=\"svglabel\" x=\"92\" y=\"14\">C</text>\n<text class=\"svglabel\" x=\"108\" y=\"118\">D</text>\n<text class=\"svglabel\" font-size=\"11\" x=\"104\" y=\"182\">M</text>\n<text class=\"svglabel\" font-size=\"11\" x=\"126\" y=\"152\">reflex ∠D = 225°</text>\n</svg></div>\n<span class=\"ln\">AB = CD</span>\n<span class=\"ln becuz\">CD = CM − MD = 3 − 1 = 2 = AB, and D lies on CM between C and M.</span>\n<span class=\"ln\">D lies inside △ABC</span>\n<span class=\"ln becuz\">D is on the median CM between C and M, and a triangle is convex.</span>\n<span class=\"ln\">ABCD is simple</span>\n<span class=\"ln becuz\">the open segments AD and CD lie inside △ABC, while AB and BC are sides of it, so no two non-adjacent sides meet.</span>\n<span class=\"ln\">∠CDA = 135°</span>\n<span class=\"ln becuz\">in right △AMD, AM = MD = 1 ⇒ ∠ADM = 45° (base angles of a right isosceles triangle), and C, D, M are collinear with D between C and M ⇒ ∠CDA = 180° − 45° = 135°.</span>\n<span class=\"ln imp-step\">⇒ the interior angle at D is 360° − 135° = 225° (&gt; 180°), so ∠D is reflex</span>\n<span class=\"ln becuz\">ABCD is the union of △ABD and △BCD (D lies inside △ABC), so its interior at D is the sector containing B, the complement of ∠CDA; and at A, B, C the interior angles are no larger than those of △ABC, hence &lt; 180°.</span>\n<span class=\"ln arrow-step\">⇒ ABCD is a non-convex dart with AB = CD.</span>\n<span class=\"ln\"><span class=\"box\">Yes — e.g. the dart ABCD with AB = CD = 2 (AC = BC = √10, D on the axis CM with MD = 1) is non-convex</span> <span class=\"ans-tag\">Ans.</span></span><hr class=\"sep\">\n<span class=\"ln tiny-gap\">(iii) What if we instead assume ∠A = ∠C?</span>\n<span class=\"ln given\">Construction: take △ABC right-angled and isosceles at B (BA = BC, ∠ABC = 90°). On the base AC take D inside the triangle with ∠DAC = ∠DCA = 15° (15° = 45° − 30° is constructible), so △ADC is isosceles and D lies on the axis BD of the figure.</span>\n<div class=\"diagram\"><svg viewbox=\"0 0 200 190\" width=\"190\">\n<polygon class=\"svgline\" fill=\"none\" points=\"30,150 100,80 170,150 100,131.24\"></polygon>\n<circle cx=\"100\" cy=\"131.24\" fill=\"#b3372c\" r=\"2.6\"></circle>\n<path d=\"M 117.4 135.9 A 18 18 0 1 0 82.6 135.9\" fill=\"none\" stroke=\"#b3372c\" stroke-width=\"1.6\"></path>\n<text class=\"svglabel\" x=\"14\" y=\"164\">A</text>\n<text class=\"svglabel\" x=\"104\" y=\"72\">B</text>\n<text class=\"svglabel\" x=\"176\" y=\"164\">C</text>\n<text class=\"svglabel\" x=\"106\" y=\"128\">D</text>\n<text class=\"svglabel\" font-size=\"11\" x=\"112\" y=\"120\">reflex ∠D = 210°</text>\n</svg></div>\n<span class=\"ln\">The figure is symmetric about BD</span>\n<span class=\"ln becuz\">BA = BC and DA = DC (△ADC isosceles), so B and D both lie on the perpendicular bisector of AC; reflection in BD swaps A and C,</span>\n<span class=\"ln imp-step\">⇒ ∠A = ∠C (angles at mirror-image vertices).</span>\n<span class=\"ln\">∠A = ∠BAC − ∠DAC = 45° − 15° = 30°</span>\n<span class=\"ln becuz\">∠BAC = ∠BCA = (180° − 90°)/2 = 45° (base angles of the right isosceles △ABC) and D is inside △ABC,</span>\n<span class=\"ln indent\">∠C = ∠BCA − ∠DCA = 45° − 15° = 30°.</span>\n<span class=\"ln\">∠B = 90°</span>\n<span class=\"ln becuz\">∠ABC is the right angle of △ABC and BA, BC are sides of ABCD.</span>\n<span class=\"ln\">In △ADC: ∠ADC = 180° − 15° − 15° = 150°</span>\n<span class=\"ln becuz\">the angles of a triangle add up to 180°.</span>\n<span class=\"ln imp-step\">⇒ reflex ∠D = 360° − 150° = 210°</span>\n<span class=\"ln becuz\">ABCD is the union of △ABD and △BCD (D lies inside △ABC), so its interior at D is the sector containing B, the complement of ∠ADC; at A, B, C the interior angles are no larger than those of △ABC, hence &lt; 180°.</span>\n<span class=\"ln\">Check: 30° + 90° + 30° + 210° = 360°, the angle sum of a quadrilateral.</span>\n<span class=\"ln arrow-step\">⇒ ABCD is a non-convex dart with ∠A = ∠C = 30°.</span>\n<span class=\"ln\"><span class=\"box\">Yes — e.g. the symmetric dart ABCD (axis BD) with AB = BC, ∠A = ∠C = 30°, ∠B = 90° and reflex ∠D = 210°</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q4",
            "number": "4",
            "isHard": true,
            "text": "Consider three non-collinear points A, B, C and draw the lines AB, BC, CA. For every possible location of point D in the plane outside these lines, decide if ABCD is self-intersecting, non-convex, or convex. (Hint: the three lines divide the plane into 7 regions.)",
            "answer": {
              "answerKey": "1 region gives a convex quadrilateral, 4 regions give non-convex quadrilaterals, and 2 regions give self-intersecting quadrilaterals.",
              "schoolMethod": "<div class=\"diagram\"><svg viewbox=\"0 0 360 400\" width=\"350\">\n<polygon class=\"svgfill2\" points=\"300.0,260.0 60.0,260.0 180.0,60.0\" stroke=\"none\"></polygon>\n<polygon fill=\"none\" points=\"0.0,0.0 144.0,0.0 180.0,60.0 60.0,260.0 0.0,260.0\" stroke=\"none\"></polygon>\n<polygon fill=\"none\" points=\"360.0,360.0 360.0,400.0 0.0,400.0 0.0,360.0 60.0,260.0 300.0,260.0\" stroke=\"none\"></polygon>\n<polygon class=\"svgfill\" points=\"216.0,0.0 360.0,0.0 360.0,260.0 300.0,260.0 180.0,60.0\" stroke=\"none\"></polygon>\n<polygon class=\"svgfill2\" points=\"144.0,0.0 216.0,0.0 180.0,60.0\" stroke=\"none\"></polygon>\n<polygon class=\"svgfill2\" points=\"60.0,260.0 0.0,360.0 0.0,260.0\" stroke=\"none\"></polygon>\n<polygon class=\"svgfill2\" points=\"360.0,260.0 360.0,360.0 300.0,260.0\" stroke=\"none\"></polygon>\n<line class=\"svgline\" x1=\"210\" x2=\"30\" y1=\"10\" y2=\"310\"></line>\n<line class=\"svgline\" x1=\"150\" x2=\"330\" y1=\"10\" y2=\"310\"></line>\n<line class=\"svgline\" x1=\"5\" x2=\"355\" y1=\"260\" y2=\"260\"></line>\n<polygon class=\"svgline\" fill=\"none\" points=\"180,60 60,260 300,260\"></polygon>\n<text class=\"svglabel\" x=\"174\" y=\"54\">A</text>\n<text class=\"svglabel\" x=\"46\" y=\"256\">B</text>\n<text class=\"svglabel\" x=\"308\" y=\"256\">C</text>\n<text class=\"svglabel\" font-size=\"13\" text-anchor=\"middle\" x=\"180\" y=\"195\">1</text>\n<text class=\"svglabel\" font-size=\"9\" text-anchor=\"middle\" x=\"180\" y=\"206\">non-convex</text>\n<text class=\"svglabel\" font-size=\"13\" text-anchor=\"middle\" x=\"88\" y=\"165\">2</text>\n<text class=\"svglabel\" font-size=\"9\" text-anchor=\"middle\" x=\"88\" y=\"176\">self-int.</text>\n<text class=\"svglabel\" font-size=\"13\" text-anchor=\"middle\" x=\"180\" y=\"300\">3</text>\n<text class=\"svglabel\" font-size=\"9\" text-anchor=\"middle\" x=\"180\" y=\"311\">self-int.</text>\n<text class=\"svglabel\" font-size=\"13\" text-anchor=\"middle\" x=\"272\" y=\"165\">4</text>\n<text class=\"svglabel\" font-size=\"9\" text-anchor=\"middle\" x=\"272\" y=\"176\">convex</text>\n<text class=\"svglabel\" font-size=\"13\" text-anchor=\"middle\" x=\"180\" y=\"26\">5</text>\n<text class=\"svglabel\" font-size=\"9\" text-anchor=\"middle\" x=\"180\" y=\"37\">non-convex</text>\n<text class=\"svglabel\" font-size=\"13\" text-anchor=\"middle\" x=\"18\" y=\"290\">6</text>\n<text class=\"svglabel\" font-size=\"9\" text-anchor=\"middle\" x=\"18\" y=\"301\">non-convex</text>\n<text class=\"svglabel\" font-size=\"13\" text-anchor=\"middle\" x=\"342\" y=\"290\">7</text>\n<text class=\"svglabel\" font-size=\"9\" text-anchor=\"middle\" x=\"342\" y=\"301\">non-convex</text>\n<rect class=\"svgfill\" x=\"28\" y=\"330\" width=\"12\" height=\"12\"></rect>\n<text class=\"svglabel\" font-size=\"10\" x=\"46\" y=\"340\">convex: 4</text>\n<rect class=\"svgfill2\" x=\"138\" y=\"330\" width=\"12\" height=\"12\"></rect>\n<text class=\"svglabel\" font-size=\"10\" x=\"156\" y=\"340\">non-convex: 1, 5, 6, 7</text>\n<rect fill=\"none\" stroke=\"#8a8a8a\" x=\"276\" y=\"330\" width=\"12\" height=\"12\"></rect>\n<text class=\"svglabel\" font-size=\"10\" x=\"294\" y=\"340\">self-int.: 2, 3</text>\n</svg></div>\n<span class=\"ln given\">Given: non-collinear points A, B, C; the lines AB, BC, CA divide the plane into 7 regions (numbered 1-7).</span>\n<span class=\"ln\">For every position of D in a region, join A-B-C-D-A to form quadrilateral ABCD.</span>\n<hr class=\"sep\">\n<span class=\"ln\">Region 1 - D inside &#8710;ABC: D lies inside the triangle of A, B, C</span>\n<span class=\"ln indent\">&#8658; reflex angle at D &#8658; non-convex.</span>\n<span class=\"ln\">Region 2 - D opposite AB: segment CD meets segment AB</span>\n<span class=\"ln indent\">&#8658; two sides cross &#8658; self-intersecting.</span>\n<span class=\"ln\">Region 3 - D opposite BC: segment AD meets segment BC &#8658; self-intersecting.</span>\n<span class=\"ln\">Region 4 - D opposite CA: no vertex lies inside the triangle of the other three</span>\n<span class=\"ln indent\">&#8658; all angles &#8804; 180&#176; &#8658; convex.</span>\n<span class=\"ln\">Region 5 - D beyond A: A lies inside &#8710;BCD &#8658; non-convex.</span>\n<span class=\"ln\">Region 6 - D beyond B: B lies inside &#8710;ACD &#8658; non-convex.</span>\n<span class=\"ln\">Region 7 - D beyond C: C lies inside &#8710;ABD &#8658; non-convex.</span>\n<hr class=\"sep\">\n<span class=\"ln imp-step\">&#8756; convex = 1 (region 4), non-convex = 4 (regions 1, 5, 6, 7), self-intersecting = 2 (regions 2, 3).</span>\n<span class=\"ln\"><span class=\"box\">1 convex, 4 non-convex, 2 self-intersecting</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q5",
            "number": "5",
            "isHard": false,
            "text": "Can a quadrilateral be both self-intersecting and non-planar?",
            "answer": {
              "answerKey": "No.",
              "schoolMethod": "<span class=\"ln given\">Given: a self-intersecting quadrilateral — two non-adjacent sides cross each other.</span>\n<span class=\"ln\">To prove: it is planar, i.e. all four vertices lie in one plane.</span>\n<span class=\"ln tiny-gap\">Proof:</span>\n<span class=\"ln\">1. Let the crossing sides be AB and CD, and let them meet at P.</span>\n<span class=\"ln becuz\">two distinct intersecting lines determine exactly one plane,</span>\n<span class=\"ln imp-step\">∴ lines AB and CD lie in one plane;</span>\n<span class=\"ln indent\">A, B lie on line AB and C, D lie on line CD</span>\n<span class=\"ln arrow-step\">⇒ A, B, C, D are coplanar.</span>\n<span class=\"ln\">2. Degenerate cases:</span>\n<span class=\"ln indent\">(a) if the two lines coincide, all four points are collinear ⇒ still coplanar;</span>\n<span class=\"ln indent\">(b) if the crossing is at a common endpoint of the sides (a degenerate 4-gon),</span>\n<span class=\"ln indent2\">all four points still lie on two lines through that point ⇒ coplanar.</span>\n<span class=\"ln imp-step\">∴ in every case the four vertices are coplanar, so a self-intersecting</span>\n<span class=\"ln indent\">quadrilateral cannot be non-planar.</span>\n<span class=\"ln tiny-gap\">Hence proved.</span>\n<span class=\"ln\"><span class=\"box\">No — a self-intersecting quadrilateral must be planar</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          }
        ]
      },
      {
        "id": "ex12.2",
        "title": "Exercise Set 12.2",
        "questions": [
          {
            "id": "q1",
            "number": "1",
            "isHard": false,
            "text": "True or false?\n\n(i) A parallelogram with a right angle is a rectangle.\n\n(ii) A rhombus with perpendicular diagonals is a square.\n\n(iii) If the diagonals of a parallelogram are equal, then it is a rectangle.",
            "answer": {
              "answerKey": "(i) True. (ii) False. (iii) True.",
              "schoolMethod": "<span class=\"ln tiny-gap\">(i) A parallelogram with a right angle is a rectangle.</span>\n<span class=\"ln given\">Given: ABCD is a parallelogram with ∠A = 90°.</span>\n<span class=\"ln\">To prove: ABCD is a rectangle.</span>\n<span class=\"ln becuz\">AB ∥ DC and AD is a transversal, opposite sides of a parallelogram are parallel,</span>\n<span class=\"ln indent\">∠A + ∠D = 180°, co-interior angles are supplementary.</span>\n<span class=\"ln\">90° + ∠D = 180° ⇒ ∠D = 90°, substituting ∠A = 90°.</span>\n<span class=\"ln becuz\">∠C = ∠A = 90°, opposite angles of a parallelogram are equal;</span>\n<span class=\"ln indent\">∠B = ∠D = 90°, opposite angles of a parallelogram are equal.</span>\n<span class=\"ln imp-step\">∴ all four interior angles of ABCD are 90° ⇒ ABCD is a rectangle.</span>\n<span class=\"ln\"><span class=\"box\">True</span> <span class=\"ans-tag\">Ans.</span></span>\n<hr class=\"sep\">\n<div class=\"diagram\"><svg viewbox=\"0 0 340 190\" width=\"300\">\n<polygon class=\"svgline\" fill=\"none\" points=\"180,15 240,95 180,175 120,95\"></polygon>\n<line class=\"svgline\" x1=\"120\" x2=\"240\" y1=\"95\" y2=\"95\"></line>\n<line class=\"svgline\" x1=\"180\" x2=\"180\" y1=\"15\" y2=\"175\"></line>\n<text class=\"svglabel\" x=\"168\" y=\"10\">Q</text>\n<text class=\"svglabel\" x=\"248\" y=\"99\">R</text>\n<text class=\"svglabel\" x=\"168\" y=\"184\">S</text>\n<text class=\"svglabel\" x=\"100\" y=\"99\">P</text>\n<text class=\"svglabel\" x=\"188\" y=\"90\">O</text>\n<text class=\"svglabel\" font-size=\"12\" x=\"118\" y=\"112\">PR = 6 cm</text>\n<text class=\"svglabel\" font-size=\"12\" x=\"188\" y=\"130\">QS = 8 cm</text>\n</svg></div>\n\n<span class=\"ln tiny-gap\">(ii) A rhombus with perpendicular diagonals is a square.</span>\n<span class=\"ln given\">Counterexample: rhombus PQRS with diagonals PR = 6 cm, QS = 8 cm, meeting at O.</span>\n<span class=\"ln becuz\">diagonals of a rhombus bisect each other at 90°, so OP = 3 cm, OQ = 4 cm, ∠POQ = 90°,</span>\n<span class=\"ln indent\">PQ = √(3² + 4²) = 5 cm by Pythagoras in △POQ, and likewise every side is 5 cm — a valid rhombus.</span>\n<span class=\"ln becuz\">PR ≠ QS (6 cm ≠ 8 cm), so the diagonals are unequal and PQRS is not a square.</span>\n<span class=\"ln arrow-step\">⇒ a rhombus with perpendicular diagonals need not be a square.</span>\n<span class=\"ln\"><span class=\"box\">False</span> <span class=\"ans-tag\">Ans.</span></span>\n<hr class=\"sep\">\n<span class=\"ln tiny-gap\">(iii) If the diagonals of a parallelogram are equal, it is a rectangle.</span>\n<span class=\"ln given\">Given: ABCD is a parallelogram with AC = BD.</span>\n<span class=\"ln\">To prove: ABCD is a rectangle.</span>\n<span class=\"ln\">In △ABC and △DCB: AB = DC (opposite sides of a parallelogram), BC = CB (common), AC = DB (given).</span>\n<span class=\"ln imp-step\">∴ △ABC ≅ △DCB by SSS.</span>\n<span class=\"ln arrow-step\">⇒ ∠ABC = ∠DCB by CPCT.</span>\n<span class=\"ln becuz\">AB ∥ DC and BC is a transversal ⇒ ∠ABC + ∠DCB = 180°, co-interior angles supplementary,</span>\n<span class=\"ln indent\">2∠ABC = 180° ⇒ ∠ABC = ∠DCB = 90°.</span>\n<span class=\"ln becuz\">∠CDA = ∠ABC = 90° and ∠DAB = ∠DCB = 90°, opposite angles of a parallelogram are equal,</span>\n<span class=\"ln indent\">∴ all four interior angles are 90° ⇒ ABCD is a rectangle.</span>\n<span class=\"ln\"><span class=\"box\">True</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q2",
            "number": "2",
            "isHard": false,
            "text": "The diagonal AC of a parallelogram ABCD bisects ∠A. Show that it also bisects ∠C and that ABCD is a rhombus.",
            "answer": {
              "answerKey": "AC also bisects ∠C, and AB = BC = CD = DA, so ABCD is a rhombus.",
              "schoolMethod": "<span class=\"ln given\">Given: ABCD is a parallelogram; diagonal AC bisects ∠A, i.e. ∠DAC = ∠BAC.</span>\n<span class=\"ln\">To prove: (i) AC bisects ∠C; (ii) ABCD is a rhombus.</span>\n<span class=\"ln tiny-gap\">Proof:</span>\n<span class=\"ln becuz\">AB ∥ DC and AC is a transversal ⇒ ∠BAC = ∠DCA, alternate interior angles;</span>\n<span class=\"ln indent\">AD ∥ BC and AC is a transversal ⇒ ∠DAC = ∠BCA, alternate interior angles.</span>\n<span class=\"ln becuz\">∠DAC = ∠BAC, given (AC bisects ∠A)</span>\n<span class=\"ln imp-step\">∴ ∠DCA = ∠BCA ⇒ AC bisects ∠C.</span>\n<hr class=\"sep\">\n<span class=\"ln\">In △ABC: ∠BAC = ∠DAC (given) and ∠DAC = ∠BCA (alternate interior angles, AD ∥ BC),</span>\n<span class=\"ln indent\">∴ ∠BAC = ∠BCA.</span>\n<span class=\"ln arrow-step\">⇒ BC = AB, sides opposite to equal angles of a triangle are equal.</span>\n<span class=\"ln becuz\">AB = DC and BC = AD, opposite sides of a parallelogram are equal,</span>\n<span class=\"ln imp-step\">∴ AB = BC = CD = DA ⇒ ABCD is a rhombus.</span>\n<span class=\"ln\"><span class=\"box\">AC bisects ∠C and ABCD is a rhombus</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q3",
            "number": "3",
            "isHard": false,
            "text": "The following questions examine converses of true properties. Answer them with Yes or No. If your answer is No, what extra condition can you add so that the answer becomes Yes?\n\n(i) If the diagonals of a quadrilateral ABCD bisect its angles, must ABCD be a rhombus?\n\n(ii) If the diagonals of a quadrilateral ABCD bisect each other at right angles, must ABCD be a rhombus?\n\n(iii) If the diagonals of a quadrilateral ABCD are of equal length, must ABCD be a rectangle? (In the ancient Indian study of quadrilaterals, equality of diagonals was considered significant. Quadrilaterals were first classified according to whether their diagonals were equal or not, before considering equality of sides.)",
            "answer": {
              "answerKey": "(i) Yes. (ii) Yes. (iii) No — e.g. an isosceles trapezium has equal diagonals but is not a rectangle; add that ABCD is a parallelogram.",
              "schoolMethod": "<span class=\"ln tiny-gap\">(i) Diagonals bisect the angles ⇒ rhombus?</span>\n<span class=\"ln given\">Given: quadrilateral ABCD; AC bisects ∠A and ∠C and BD bisects ∠B and ∠D.</span>\n<span class=\"ln\">To prove: ABCD is a rhombus.</span>\n<span class=\"ln\">In △ABC and △ADC: ∠BAC = ∠DAC (AC bisects ∠A), AC = AC (common), ∠BCA = ∠DCA (AC bisects ∠C).</span>\n<span class=\"ln imp-step\">∴ △ABC ≅ △ADC by ASA ⇒ AB = AD and BC = DC by CPCT.</span>\n<span class=\"ln\">In △ABD and △CBD: ∠ABD = ∠CBD (BD bisects ∠B), BD = BD (common), ∠ADB = ∠CDB (BD bisects ∠D).</span>\n<span class=\"ln imp-step\">∴ △ABD ≅ △CBD by ASA ⇒ AB = BC and AD = DC by CPCT.</span>\n<span class=\"ln arrow-step\">⇒ AB = BC = CD = DA ⇒ ABCD is a rhombus.</span>\n<span class=\"ln\"><span class=\"box\">Yes</span> <span class=\"ans-tag\">Ans.</span></span>\n<hr class=\"sep\">\n<span class=\"ln tiny-gap\">(ii) Diagonals bisect each other at right angles ⇒ rhombus?</span>\n<span class=\"ln given\">Given: diagonals AC, BD of ABCD bisect each other at O at right angles</span>\n<span class=\"ln indent\">(OA = OC, OB = OD, ∠AOB = ∠BOC = ∠COD = ∠DOA = 90°).</span>\n<span class=\"ln\">To prove: ABCD is a rhombus.</span>\n<span class=\"ln\">In △AOB and △COB: OA = OC, ∠AOB = ∠COB = 90°, OB = OB (common) ⇒ △AOB ≅ △COB (SAS) ⇒ AB = CB (CPCT).</span>\n<span class=\"ln\">In △COB and △COD: OC = OC (common), ∠COB = ∠COD = 90°, OB = OD ⇒ △COB ≅ △COD (SAS) ⇒ CB = CD (CPCT).</span>\n<span class=\"ln\">In △COD and △DOA: OD = OD (common), ∠COD = ∠DOA = 90°, OC = OA ⇒ △COD ≅ △DOA (SAS) ⇒ CD = DA (CPCT).</span>\n<span class=\"ln arrow-step\">⇒ AB = BC = CD = DA ⇒ ABCD is a rhombus.</span>\n<span class=\"ln\"><span class=\"box\">Yes</span> <span class=\"ans-tag\">Ans.</span></span>\n<hr class=\"sep\">\n<span class=\"ln tiny-gap\">(iii) Equal diagonals ⇒ rectangle?</span>\n<span class=\"ln given\">Counterexample: isosceles trapezium PQRS with PQ ∥ SR, PQ = 10 cm, SR = 6 cm, PS = QR = 5 cm.</span>\n<div class=\"diagram\"><svg viewbox=\"0 0 320 190\" width=\"290\">\n<polygon class=\"svgline\" fill=\"none\" points=\"55,160 265,160 230,55 90,55\"></polygon>\n<line class=\"svgline\" x1=\"55\" x2=\"230\" y1=\"160\" y2=\"55\"></line>\n<line class=\"svgline\" x1=\"265\" x2=\"90\" y1=\"160\" y2=\"55\"></line>\n<text class=\"svglabel\" x=\"38\" y=\"176\">P</text>\n<text class=\"svglabel\" x=\"272\" y=\"176\">Q</text>\n<text class=\"svglabel\" x=\"236\" y=\"50\">R</text>\n<text class=\"svglabel\" x=\"74\" y=\"50\">S</text>\n<text class=\"svglabel\" font-size=\"12\" x=\"140\" y=\"178\">PQ ∥ SR</text>\n</svg></div>\n<span class=\"ln\">In △SPQ and △RQP: PS = QR = 5 cm, base angles ∠SPQ = ∠RQP, PQ = QP (common).</span>\n<span class=\"ln imp-step\">∴ △SPQ ≅ △RQP by SAS ⇒ PR = QS by CPCT — diagonals are equal.</span>\n<span class=\"ln becuz\">PQ ≠ SR (10 cm ≠ 6 cm), so PQRS is not a rectangle.</span>\n<span class=\"ln arrow-step\">⇒ equal diagonals alone do not force a rectangle.</span>\n<span class=\"ln\">Extra condition: the diagonals must also bisect each other, i.e. ABCD must be a parallelogram.</span>\n<span class=\"ln\"><span class=\"box\">No; add: ABCD is a parallelogram (diagonals bisect each other)</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q4",
            "number": "4",
            "isHard": true,
            "text": "Let ABCD be a parallelogram with AB ≠ BC. Show that the pairwise intersection points of the four angle bisectors form the vertices of a rectangle (see Fig. 12.11). Why did we assume AB ≠ BC?\n\n![ch12-ex12-2-q4-fig12-11](/figs/maths-0904ch12-ex12-2-q4-fig12-11.png)",
            "answer": {
              "answerKey": "The inner quadrilateral has four right angles, so it is a rectangle. If AB = BC, ABCD is a rhombus and all four bisectors concur at a single point, so AB ≠ BC is needed.",
              "schoolMethod": "<span class=\"ln given\">Given: parallelogram ABCD with AB ≠ BC; the internal bisectors of ∠A, ∠B, ∠C, ∠D meet pairwise at S, R, Q, P forming quadrilateral PQRS</span>\n<span class=\"ln indent\">(∠A,∠B bisectors at S; ∠B,∠C at R; ∠C,∠D at Q; ∠D,∠A at P).</span>\n<span class=\"ln\">To prove: (i) PQRS is a rectangle; (ii) why AB ≠ BC is assumed.</span>\n<span class=\"ln tiny-gap\">Proof of (i):</span>\n<span class=\"ln becuz\">AD ∥ BC and AB is a transversal ⇒ ∠A + ∠B = 180°, co-interior angles supplementary,</span>\n<span class=\"ln indent\">⇒ (1/2)∠A + (1/2)∠B = 90°.</span>\n<span class=\"ln\">In △ASB: ∠SAB = (1/2)∠A and ∠SBA = (1/2)∠B (AS, BS are bisectors),</span>\n<span class=\"ln indent\">∠SAB + ∠SBA + ∠ASB = 180° (angle sum of a triangle) ⇒ 90° + ∠ASB = 180° ⇒ ∠ASB = 90°.</span>\n<span class=\"ln arrow-step\">⇒ ∠PSR = ∠ASB = 90°, vertically opposite angles (A–S–P and B–S–R are the two bisectors).</span>\n<span class=\"ln\">Same argument in the other three corner triangles:</span>\n<span class=\"ln indent\">△BCR ⇒ ∠BRC = 90° ⇒ ∠SRQ = 90°;  △CDQ ⇒ ∠CQD = 90° ⇒ ∠RQP = 90°;  △DAP ⇒ ∠APD = 90° ⇒ ∠QPS = 90°,</span>\n<span class=\"ln indent\">vertical angles in each case.</span>\n<span class=\"ln imp-step\">∴ all four interior angles of PQRS are 90° ⇒ PQRS is a rectangle.</span>\n<hr class=\"sep\">\n<span class=\"ln tiny-gap\">Proof of (ii):</span>\n<span class=\"ln\">If AB = BC, the parallelogram is a rhombus.</span>\n<span class=\"ln becuz\">in a rhombus each diagonal bisects the interior angles, so the bisectors of ∠A and ∠C lie along AC</span>\n<span class=\"ln indent\">and those of ∠B and ∠D lie along BD; all four bisectors concur at the diagonals’ intersection O.</span>\n<span class=\"ln arrow-step\">⇒ no inner quadrilateral is formed — hence AB ≠ BC.</span>\n<span class=\"ln\"><span class=\"box\">PQRS is a rectangle; if AB = BC all four bisectors meet at one point</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          }
        ]
      },
      {
        "id": "ex12.3",
        "title": "Exercise Set 12.3",
        "questions": [
          {
            "id": "q1",
            "number": "1",
            "isHard": false,
            "text": "(i) If P, Q, R are the midpoints of sides AB, AC, BC respectively of △ABC, show that △PQR is congruent to △QPA and to two other triangles which you should identify.\n\n(ii) Suppose someone erases △ABC, leaving only △PQR on the paper. Can you reconstruct △ABC from △PQR?\n\n![ch12-ex12-3-q1-fig12-22](/figs/maths-0904ch12-ex12-3-q1-fig12-22.png)",
            "answer": {
              "answerKey": "△PQR ≅ △QPA ≅ △RBP ≅ △CRQ (SSS). Yes — △ABC can be reconstructed: through P, Q, R draw lines parallel to QR, PR, PQ; their pairwise intersections are A, B, C.",
              "schoolMethod": "<span class=\"ln tiny-gap\">(i) The four small triangles:</span>\n<span class=\"ln given\">Given: P, Q, R are the midpoints of AB, AC, BC of △ABC.</span>\n<span class=\"ln\">To prove: △PQR ≅ △QPA, and name two more triangles congruent to △PQR.</span>\n<span class=\"ln becuz\">PQ ∥ BC and PQ = ½BC by the Midpoint Theorem, and BR = RC = ½BC (R is the midpoint of BC),</span>\n<span class=\"ln indent\">∴ PQ = BR = RC;</span>\n<span class=\"ln becuz\">PR = ½AC by the Midpoint Theorem in △ABC, and AQ = QC = ½AC (Q is the midpoint of AC),</span>\n<span class=\"ln indent\">∴ PR = AQ = QC;</span>\n<span class=\"ln becuz\">QR = ½AB by the Midpoint Theorem, and AP = PB = ½AB (P is the midpoint of AB),</span>\n<span class=\"ln indent\">∴ QR = AP = PB.</span>\n<span class=\"ln\">In △PQR and △QPA: PQ = QP (common), QR = PA and PR = QA (shown above).</span>\n<span class=\"ln imp-step\">∴ △PQR ≅ △QPA by SSS.</span>\n<span class=\"ln\">Similarly, △PQR ≅ △RBP (PR = RP common, PQ = BR, QR = PB) and △PQR ≅ △CRQ (QR = RQ common, PQ = RC, PR = QC), both by SSS.</span>\n<span class=\"ln\"><span class=\"box\">△PQR ≅ △QPA ≅ △RBP ≅ △CRQ; the other two are △RBP and △CRQ</span> <span class=\"ans-tag\">Ans.</span></span>\n<hr class=\"sep\">\n<span class=\"ln tiny-gap\">(ii) Reconstructing △ABC from △PQR alone:</span>\n<span class=\"ln given\">Given: only △PQR remains; A, B, C are erased.</span>\n<span class=\"ln\">To determine: can △ABC be reconstructed?</span>\n<span class=\"ln becuz\">PQ ∥ BC, PR ∥ AC and QR ∥ AB (Midpoint Theorem in △ABC),</span>\n<span class=\"ln indent\">draw through P a line ∥ QR, through Q a line ∥ PR, and through R a line ∥ PQ;</span>\n<span class=\"ln indent2\">let them meet pairwise at A (∥ lines through P, Q), B (through P, R) and C (through Q, R).</span>\n<span class=\"ln\">APQR is a parallelogram (AP ∥ QR, AQ ∥ PR) ⇒ AP = QR and AQ = PR.</span>\n<span class=\"ln\">PBQR is a parallelogram (PB ∥ QR, PQ ∥ BR) ⇒ PB = QR = AP, so P is the midpoint of AB.</span>\n<span class=\"ln\">PQCR is a parallelogram ⇒ QC = PR = AQ (Q is midpoint of AC) and RC = PQ = BR (R is midpoint of BC).</span>\n<span class=\"ln imp-step\">∴ △ABC is reconstructed, uniquely up to congruence.</span>\n<span class=\"ln\"><span class=\"box\">Yes — draw through P ∥ QR, through Q ∥ PR, through R ∥ PQ</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q2",
            "number": "2",
            "isHard": false,
            "text": "In △ABC, let M and N be midpoints of AB and AC respectively. Let D be any point on BC. Show that MN bisects AD.",
            "answer": {
              "answerKey": "MN meets AD at its midpoint O, so AO = OD.",
              "schoolMethod": "<div class=\"diagram\"><svg viewbox=\"0 0 360 230\" width=\"330\">\n<polygon class=\"svgline\" fill=\"none\" points=\"180,30 40,200 320,200\"></polygon>\n<line class=\"svgline\" x1=\"110\" x2=\"250\" y1=\"115\" y2=\"115\"></line>\n<line class=\"svgline\" x1=\"180\" x2=\"240\" y1=\"30\" y2=\"200\"></line>\n<circle cx=\"210\" cy=\"115\" fill=\"#b3372c\" r=\"3\"></circle>\n<text class=\"svglabel\" x=\"170\" y=\"22\">A</text>\n<text class=\"svglabel\" x=\"22\" y=\"212\">B</text>\n<text class=\"svglabel\" x=\"328\" y=\"212\">C</text>\n<text class=\"svglabel\" x=\"94\" y=\"108\">M</text>\n<text class=\"svglabel\" x=\"256\" y=\"108\">N</text>\n<text class=\"svglabel\" x=\"218\" y=\"110\">O</text>\n<text class=\"svglabel\" x=\"240\" y=\"220\">D</text>\n</svg></div>\n<span class=\"ln given\">Given: in △ABC, M and N are the midpoints of AB and AC; D is any point on BC; AD meets MN at O.</span>\n<span class=\"ln\">To prove: MN bisects AD, i.e. AO = OD.</span>\n<span class=\"ln becuz\">MN ∥ BC by the Midpoint Theorem,</span>\n<span class=\"ln indent\">∴ MO ∥ BD (parts of the parallel lines MN, BC).</span>\n<span class=\"ln\">In △ABD: M is the midpoint of AB and MO ∥ BD.</span>\n<span class=\"ln imp-step\">∴ O is the midpoint of AD by the converse of the Midpoint Theorem ⇒ AO = OD.</span>\n<span class=\"ln\"><span class=\"box\">MN bisects AD</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q3",
            "number": "3",
            "isHard": false,
            "text": "In a quadrilateral ABCD, suppose AB ∥ DC and AB ≠ CD. Suppose G and H are the midpoints of AC and BD respectively. Prove that GH ∥ AB. (Why did we assume AB ≠ CD?)",
            "answer": {
              "answerKey": "GH ∥ AB (and ∥ DC); if AB = CD then ABCD is a parallelogram, G = H, and GH is degenerate.",
              "schoolMethod": "<div class=\"diagram\"><svg viewbox=\"0 0 340 210\" width=\"320\">\n<polygon class=\"svgline\" fill=\"none\" points=\"50,50 290,50 250,180 110,180\"></polygon>\n<line class=\"svgline\" x1=\"50\" x2=\"250\" y1=\"50\" y2=\"180\"></line>\n<line class=\"svgline\" x1=\"290\" x2=\"110\" y1=\"50\" y2=\"180\"></line>\n<line class=\"svgline\" x1=\"150\" x2=\"200\" y1=\"115\" y2=\"115\"></line>\n<line class=\"svgline\" x1=\"110\" x2=\"190\" y1=\"180\" y2=\"50\"></line>\n<circle cx=\"150\" cy=\"115\" fill=\"#b3372c\" r=\"3\"></circle>\n<circle cx=\"200\" cy=\"115\" fill=\"#b3372c\" r=\"3\"></circle>\n<circle cx=\"190\" cy=\"50\" fill=\"#b3372c\" r=\"3\"></circle>\n<text class=\"svglabel\" x=\"34\" y=\"46\">A</text>\n<text class=\"svglabel\" x=\"296\" y=\"46\">B</text>\n<text class=\"svglabel\" x=\"256\" y=\"196\">C</text>\n<text class=\"svglabel\" x=\"94\" y=\"196\">D</text>\n<text class=\"svglabel\" x=\"140\" y=\"106\">G</text>\n<text class=\"svglabel\" x=\"206\" y=\"106\">H</text>\n<text class=\"svglabel\" x=\"196\" y=\"42\">E</text>\n<text class=\"svglabel\" font-size=\"12\" x=\"120\" y=\"34\">AB ∥ DC</text>\n</svg></div>\n<span class=\"ln given\">Given: ABCD with AB ∥ DC, AB ≠ CD; G, H are the midpoints of AC, BD.</span>\n<span class=\"ln\">To prove: GH ∥ AB.</span>\n<span class=\"ln tiny-gap\">Construction: join DG and produce it to meet AB at E.</span>\n<span class=\"ln\">In △CGD and △AGE: ∠CGD = ∠AGE (vertically opposite angles), CG = AG (G is the midpoint of AC),</span>\n<span class=\"ln indent\">∠DCG = ∠EAG (alternate interior angles, DC ∥ AB with transversal AC).</span>\n<span class=\"ln imp-step\">∴ △CGD ≅ △AGE by ASA ⇒ DG = EG by CPCT ⇒ G is the midpoint of DE.</span>\n<span class=\"ln\">In △DEB: G is the midpoint of DE and H is the midpoint of BD.</span>\n<span class=\"ln arrow-step\">⇒ GH ∥ EB by the Midpoint Theorem, and E lies on AB ⇒ GH ∥ AB.</span>\n<hr class=\"sep\">\n<span class=\"ln tiny-gap\">Why AB ≠ CD:</span>\n<span class=\"ln\">If AB = CD with AB ∥ DC, one pair of opposite sides is equal and parallel ⇒ ABCD is a parallelogram.</span>\n<span class=\"ln becuz\">the diagonals of a parallelogram bisect each other, so the midpoints G, H of AC, BD coincide (G = H),</span>\n<span class=\"ln arrow-step\">⇒ GH collapses to a point and parallelism of GH is undefined — hence AB ≠ CD.</span>\n<span class=\"ln\"><span class=\"box\">GH ∥ AB; AB ≠ CD stops G and H from coinciding</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q4",
            "number": "4",
            "isHard": false,
            "text": "Suppose the midpoints of sides AB, BC, CD and DA of a quadrilateral ABCD are P, Q, R and S respectively.\n\n(i) Show that PR and QS bisect each other.\n\n(ii) Show that if AC = BD, then PR and QS are perpendicular. Is the converse true?",
            "answer": {
              "answerKey": "(i) PR and QS bisect each other. (ii) Yes — the converse is true: PR ⊥ QS if and only if AC = BD.",
              "schoolMethod": "<div class=\"diagram\"><svg viewbox=\"0 0 340 250\" width=\"320\">\n<polygon class=\"svgline\" fill=\"none\" points=\"60,60 300,80 270,210 80,190\"></polygon>\n<polygon class=\"svgline\" fill=\"none\" points=\"180,70 285,145 175,200 70,125\"></polygon>\n<line class=\"svgline\" x1=\"180\" x2=\"175\" y1=\"70\" y2=\"200\"></line>\n<line class=\"svgline\" x1=\"285\" x2=\"70\" y1=\"145\" y2=\"125\"></line>\n<circle cx=\"180\" cy=\"70\" fill=\"#b3372c\" r=\"3\"></circle>\n<circle cx=\"285\" cy=\"145\" fill=\"#b3372c\" r=\"3\"></circle>\n<circle cx=\"175\" cy=\"200\" fill=\"#b3372c\" r=\"3\"></circle>\n<circle cx=\"70\" cy=\"125\" fill=\"#b3372c\" r=\"3\"></circle>\n<text class=\"svglabel\" x=\"44\" y=\"56\">A</text>\n<text class=\"svglabel\" x=\"306\" y=\"76\">B</text>\n<text class=\"svglabel\" x=\"276\" y=\"228\">C</text>\n<text class=\"svglabel\" x=\"62\" y=\"208\">D</text>\n<text class=\"svglabel\" x=\"186\" y=\"64\">P</text>\n<text class=\"svglabel\" x=\"292\" y=\"140\">Q</text>\n<text class=\"svglabel\" x=\"181\" y=\"218\">R</text>\n<text class=\"svglabel\" x=\"52\" y=\"120\">S</text>\n</svg></div>\n<span class=\"ln given\">Given: P, Q, R, S are the midpoints of AB, BC, CD, DA of quadrilateral ABCD.</span>\n<span class=\"ln\">To prove: (i) PR and QS bisect each other; (ii) AC = BD ⇒ PR ⊥ QS, and check the converse.</span>\n<span class=\"ln tiny-gap\">(i)</span>\n<span class=\"ln becuz\">PQ ∥ AC and PQ = ½AC (Midpoint Theorem in △ABC, P and Q midpoints);</span>\n<span class=\"ln indent\">SR ∥ AC and SR = ½AC (Midpoint Theorem in △ADC, S and R midpoints),</span>\n<span class=\"ln indent2\">∴ PQ ∥ SR and PQ = SR ⇒ PQRS is a parallelogram (one pair of opposite sides equal and parallel).</span>\n<span class=\"ln arrow-step\">⇒ PR, QS bisect each other (diagonals of a parallelogram bisect each other).</span>\n<span class=\"ln\"><span class=\"box\">PR and QS bisect each other</span> <span class=\"ans-tag\">Ans.</span></span>\n<hr class=\"sep\">\n<span class=\"ln tiny-gap\">(ii)</span>\n<span class=\"ln\">Given: AC = BD. In △BAD, P, S are midpoints of AB, DA ⇒ PS = ½BD (Midpoint Theorem).</span>\n<span class=\"ln becuz\">PQ = ½AC = ½BD = PS,</span>\n<span class=\"ln indent\">∴ in parallelogram PQRS the adjacent sides PQ = PS ⇒ PQRS is a rhombus ⇒ PR ⊥ QS (diagonals of a rhombus are perpendicular).</span>\n<span class=\"ln\">Converse: if PR ⊥ QS, PQRS (a parallelogram with perpendicular diagonals) is a rhombus ⇒ PQ = PS.</span>\n<span class=\"ln becuz\">PQ = ½AC and PS = ½BD ⇒ ½AC = ½BD,</span>\n<span class=\"ln imp-step\">⇒ AC = BD.</span>\n<span class=\"ln\"><span class=\"box\">AC = BD ⇒ PR ⊥ QS; yes, the converse is true</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q5",
            "number": "5",
            "isHard": true,
            "text": "Suppose PQRS is the Varignon parallelogram of ABCD.\n\n(i) Copy only PQRS on another paper. Show how you will recreate a congruent copy A′B′C′D′ of ABCD from PQRS. This will be relevant when we return to study tilings at the end of this chapter. (Hint: How will you place vertex A′? How will you place B′, C′ and D′?)\n\n(ii) There are multiple ways to construct A′B′C′D′ in (i). Justify why the quadrilateral A′B′C′D′ you constructed is congruent to ABCD. You may need to show why S is collinear with the points A′ and D′ that you constructed, and similarly for P, Q and R. (Hint: Use congruence of triangles, for example ΔSDR ≅ ΔSD′R.)\n\n(iii) Show that if PQRS is a square, then AC and BD are perpendicular and equal. Prove the converse.",
            "answer": {
              "answerKey": "(i)–(ii) PQRS alone does not determine ABCD up to congruence: two convex quadrilaterals can share the same Varignon parallelogram without being congruent. The reflection construction gives a congruent copy only when A′ matches A’s position relative to PQRS. (iii) PQRS is a square if and only if AC = BD and AC ⊥ BD.",
              "schoolMethod": "<div class=\"diagram\"><svg viewbox=\"0 0 260 260\" width=\"230\">\n<polygon class=\"svgline\" fill=\"none\" points=\"40,220 220,220 220,40 40,40\"></polygon>\n<polygon class=\"svgline\" fill=\"none\" points=\"130,220 220,130 130,40 40,130\"></polygon>\n<circle cx=\"130\" cy=\"220\" fill=\"#b3372c\" r=\"3\"></circle>\n<circle cx=\"220\" cy=\"130\" fill=\"#b3372c\" r=\"3\"></circle>\n<circle cx=\"130\" cy=\"40\" fill=\"#b3372c\" r=\"3\"></circle>\n<circle cx=\"40\" cy=\"130\" fill=\"#b3372c\" r=\"3\"></circle>\n<text class=\"svglabel\" x=\"24\" y=\"238\">A</text>\n<text class=\"svglabel\" x=\"226\" y=\"238\">B</text>\n<text class=\"svglabel\" x=\"226\" y=\"36\">C</text>\n<text class=\"svglabel\" x=\"22\" y=\"36\">D</text>\n<text class=\"svglabel\" x=\"136\" y=\"240\">P</text>\n<text class=\"svglabel\" x=\"228\" y=\"126\">Q</text>\n<text class=\"svglabel\" x=\"136\" y=\"34\">R</text>\n<text class=\"svglabel\" x=\"22\" y=\"126\">S</text>\n</svg></div>\n<span class=\"ln tiny-gap\">(i) Can ABCD be recreated from only PQRS?</span>\n<span class=\"ln given\">Given: PQRS is the Varignon parallelogram (midpoints of AB, BC, CD, DA) of ABCD.</span>\n<span class=\"ln imp-step\">Claim tested: PQRS alone recreates a congruent copy of ABCD. This is FALSE.</span>\n<span class=\"ln\">Counterexample 1 (a square): A(0,0), B(4,0), C(4,4), D(0,4) — convex; AB = BC = 4.</span>\n<span class=\"ln indent\">Its midpoints are P(2,0), Q(4,2), R(2,4), S(0,2).</span>\n<span class=\"ln\">Counterexample 2 (convex, no three consecutive vertices collinear): A′(1, ½), B′(3, −½), C′(5, 4½), D′(−1, 3½).</span>\n<span class=\"ln indent\">Its midpoints are again P(2,0), Q(4,2), R(2,4), S(0,2) — the same PQRS.</span>\n<span class=\"ln becuz\">A′B′ = √(2² + 1²) = √5 ≠ 4 = AB and B′C′ = √(2² + 5²) = √29 ≠ 4 = BC,</span>\n<span class=\"ln arrow-step\">⇒ the two quadrilaterals are not congruent, although their Varignon parallelograms coincide.</span>\n<span class=\"ln\"><span class=\"box\">PQRS alone does not determine ABCD up to congruence</span> <span class=\"ans-tag\">Ans.</span></span>\n<hr class=\"sep\">\n<span class=\"ln tiny-gap\">(ii) What the reflection construction really does:</span>\n<span class=\"ln\">Choose any A′. Let B′ be the reflection of A′ across P (P the midpoint of A′B′), C′ the reflection of B′ across Q, D′ the reflection of C′ across R.</span>\n<span class=\"ln becuz\">PQRS is a parallelogram, so P + R = Q + S (its diagonals bisect each other),</span>\n<span class=\"ln indent\">after the three reflections S is automatically the midpoint of A′D′:</span>\n<span class=\"ln indent2\">S, A′, D′ are collinear (likewise P, A′, B′; Q, B′, C′; R, C′, D′),</span>\n<span class=\"ln arrow-step\">⇒ A′B′C′D′ is some quadrilateral with Varignon parallelogram PQRS.</span>\n<span class=\"ln becuz\">by (i), moving A′ changes the side lengths,</span>\n<span class=\"ln imp-step\">∴ A′B′C′D′ ≅ ABCD only when A′ sits exactly where A sits relative to PQRS — extra information PQRS alone does not contain.</span>\n<span class=\"ln\"><span class=\"box\">Reflections always close up at S; congruence needs A′ at A’s position relative to PQRS</span> <span class=\"ans-tag\">Ans.</span></span>\n<hr class=\"sep\">\n<span class=\"ln tiny-gap\">(iii) When is PQRS a square?</span>\n<span class=\"ln given\">Given: PQRS is the Varignon parallelogram of ABCD. PQ ∥ AC, PQ = ½AC; PS ∥ BD, PS = ½BD (Midpoint Theorem).</span>\n<span class=\"ln\">To prove: PQRS is a square ⇔ AC = BD and AC ⊥ BD.</span>\n<span class=\"ln tiny-gap\">Proof (⇒):</span>\n<span class=\"ln becuz\">PQRS a square ⇒ PQ = PS and ∠SPQ = 90°,</span>\n<span class=\"ln indent\">PQ = PS ⇒ ½AC = ½BD ⇒ AC = BD;</span>\n<span class=\"ln indent\">PQ ∥ AC and PS ∥ BD, and PQ ⊥ PS ⇒ AC ⊥ BD (lines parallel to perpendicular lines are perpendicular).</span>\n<span class=\"ln tiny-gap\">Proof (⇐):</span>\n<span class=\"ln becuz\">AC = BD ⇒ PQ = PS ⇒ PQRS (a parallelogram) is a rhombus; AC ⊥ BD with PQ ∥ AC, PS ∥ BD ⇒ ∠SPQ = 90°,</span>\n<span class=\"ln arrow-step\">⇒ a rhombus with a right angle is a square.</span>\n<span class=\"ln\"><span class=\"box\">PQRS is a square ⇔ AC = BD and AC ⊥ BD</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          }
        ]
      },
      {
        "id": "ex12.4",
        "title": "Exercise Set 12.4",
        "questions": [
          {
            "id": "q1",
            "number": "1",
            "isHard": false,
            "text": "Justify why the plane cannot be tiled with a regular pentagon. (Hint: Read the first 3 sentences of 'Think and Reflect' in the section on tiling.) (There are many ways to tile the plane using a suitable irregular pentagon. The most recent method was found in 2015.)\n\n![ch12-ex12-4-q1-pentagon](/figs/maths-0904ch12-ex12-4-q1-pentagon.png)",
            "answer": {
              "answerKey": "A regular pentagon cannot tile the plane: at a pentagon vertex O, 108°b + 180°a = 360° with b ≥ 1 has no whole-number solution (the only non-negative solution is b = 0, a = 2).",
              "schoolMethod": "<span class=\"ln given\">Given: regular pentagon ABCDE (5 equal sides, 5 equal angles); congruent copies to tile the plane without gaps or overlaps.</span>\n<span class=\"ln\">To prove: the plane cannot be tiled by congruent copies of a regular pentagon.</span>\n<span class=\"ln becuz\">sum of interior angles of a pentagon = (5 − 2) × 180° = 540°, angle-sum property of a polygon,</span>\n<span class=\"ln indent\">each interior angle = 540° ÷ 5 = 108°, all five angles are equal.</span>\n<span class=\"ln tiny-gap\">Take a vertex O of one pentagon in a supposed tiling:</span>\n<span class=\"ln becuz\">no pentagon can have O in its interior, for it would overlap the first pentagon near O;</span>\n<span class=\"ln indent\">every pentagon containing O has O either as a vertex (contributing 108°) or on the interior of a side (contributing a straight 180°).</span>\n<span class=\"ln\">Let b = number of pentagons with a vertex at O (b ≥ 1) and a = number with O on a side (a ≥ 0).</span>\n<span class=\"ln imp-step\">108b + 180a = 360°, angles around point O sum to 360°.</span>\n<span class=\"ln becuz\">a = 0 ⇒ 108b = 360° ⇒ b = 360° ÷ 108° = 10/3, not a whole number;</span>\n<span class=\"ln indent\">a = 1 ⇒ 108b = 180° ⇒ b = 180° ÷ 108° = 5/3, not a whole number;</span>\n<span class=\"ln indent2\">a ≥ 2 ⇒ 180a ≥ 360°, and with b ≥ 1 the sum is ≥ 108° + 360° = 468° &gt; 360°.</span>\n<span class=\"ln arrow-step\">⇒ no whole numbers b ≥ 1, a ≥ 0 satisfy 108b + 180a = 360° — contradiction.</span>\n<span class=\"ln\"><span class=\"box\">A regular pentagon cannot tile the plane</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q2",
            "number": "2",
            "isHard": false,
            "text": "Draw a non-convex 4-gon DART. Show how we can tile the plane with copies of DART. Both methods that we discussed earlier will work. Which do you prefer?",
            "answer": {
              "answerKey": "Both methods tile the plane with the non-convex DART — (1) four copies around a point (∠D + ∠A + ∠R + ∠T = 360°, ∠R reflex) then 180° half-turns about side midpoints, (2) a Varignon-parallelogram grid with copies placed in the Method 1 relative positions and gap copies filled in; Method 1 is preferred because each copy is forced by its shared edge.",
              "schoolMethod": "<div class=\"diagram\"><svg viewbox=\"0 0 290 200\" width=\"280\">\n<polygon class=\"svgline\" fill=\"none\" points=\"40,100 250,30 145,100 250,170\"></polygon>\n<polygon class=\"svgdash\" points=\"145,65 198,65 198,135 145,135\"></polygon>\n<circle cx=\"145\" cy=\"65\" fill=\"#b3372c\" r=\"2.5\"></circle>\n<circle cx=\"198\" cy=\"65\" fill=\"#b3372c\" r=\"2.5\"></circle>\n<circle cx=\"198\" cy=\"135\" fill=\"#b3372c\" r=\"2.5\"></circle>\n<circle cx=\"145\" cy=\"135\" fill=\"#b3372c\" r=\"2.5\"></circle>\n<text class=\"svglabel\" x=\"20\" y=\"104\">D</text>\n<text class=\"svglabel\" x=\"256\" y=\"26\">A</text>\n<text class=\"svglabel\" font-size=\"12\" x=\"130\" y=\"90\">R</text>\n<text class=\"svglabel\" x=\"256\" y=\"174\">T</text>\n<text class=\"svglabel\" font-size=\"11\" x=\"134\" y=\"57\">P</text>\n<text class=\"svglabel\" font-size=\"11\" x=\"204\" y=\"57\">Q</text>\n<text class=\"svglabel\" font-size=\"11\" x=\"204\" y=\"150\">S</text>\n<text class=\"svglabel\" font-size=\"11\" x=\"128\" y=\"150\">U</text>\n</svg></div>\n<span class=\"ln given\">Given: non-convex quadrilateral DART in order D–A–R–T (D outer tip, A and T wing tips, R the notch, reflex ∠R &gt; 180°); congruent copies of DART.</span>\n<span class=\"ln\">To show: copies of DART tile the plane (two methods), and state a preferred method.</span>\n<span class=\"ln becuz\">∠D + ∠A + ∠R + ∠T = 360°, angle sum of a quadrilateral (reflex angle at R included).</span>\n<span class=\"ln tiny-gap\">(i) Method 1 — four copies around a point, then half-turns:</span>\n<span class=\"ln\">Place 4 congruent copies around a common point O, one angle of DART at O each, in cyclic order ∠D, ∠A, ∠R, ∠T.</span>\n<span class=\"ln becuz\">the four angles sum to 360°, so the copies fit around O with no gap and no overlap;</span>\n<span class=\"ln indent\">consecutive copies share the side DA, AR, RT, TD in turn — the same side of DART, equal in length by congruence — so their edges match exactly.</span>\n<span class=\"ln\">At any exposed edge, take its midpoint M and rotate a copy through 180° about M.</span>\n<span class=\"ln becuz\">a half-turn about M sends the edge onto itself with endpoints swapped,</span>\n<span class=\"ln indent\">so the new copy matches along that edge exactly and is congruent to DART.</span>\n<span class=\"ln arrow-step\">⇒ repeat at every exposed edge of every copy placed: the pattern extends across the whole plane with no gaps and no overlaps.</span>\n<div class=\"diagram\"><svg viewbox=\"0 0 350 336\" width=\"330\">\n<polygon class=\"svgfill\" points=\"102,168 246,120 174,168 246,216\"></polygon>\n<polygon class=\"svgfill2\" points=\"246,120 102,168 174,120 102,72\"></polygon>\n<polygon class=\"svgfill\" points=\"318,120 174,168 246,120 174,72\"></polygon>\n<polygon class=\"svgfill2\" points=\"318,216 174,264 246,216 174,168\"></polygon>\n<polygon class=\"svgfill\" points=\"246,216 102,264 174,216 102,168\"></polygon>\n<polygon class=\"svgfill2\" points=\"30,168 174,120 102,168 174,216\"></polygon>\n<polygon class=\"svgfill\" points=\"30,72 174,24 102,72 174,120\"></polygon>\n<polygon class=\"svgfill2\" points=\"102,72 246,24 174,72 246,120\"></polygon>\n<polygon class=\"svgfill\" points=\"174,168 318,120 246,168 318,216\"></polygon>\n<polygon class=\"svgfill2\" points=\"174,72 318,24 246,72 318,120\"></polygon>\n<polygon class=\"svgfill\" points=\"174,264 318,216 246,264 318,312\"></polygon>\n<polygon class=\"svgfill2\" points=\"102,264 246,216 174,264 246,312\"></polygon>\n<polygon class=\"svgfill\" points=\"30,264 174,216 102,264 174,312\"></polygon>\n<polygon class=\"svgline\" fill=\"none\" points=\"102,168 246,120 174,168 246,216\"></polygon>\n<polygon class=\"svgline\" fill=\"none\" points=\"246,120 102,168 174,120 102,72\"></polygon>\n<polygon class=\"svgline\" fill=\"none\" points=\"318,120 174,168 246,120 174,72\"></polygon>\n<polygon class=\"svgline\" fill=\"none\" points=\"318,216 174,264 246,216 174,168\"></polygon>\n<polygon class=\"svgline\" fill=\"none\" points=\"246,216 102,264 174,216 102,168\"></polygon>\n<polygon class=\"svgline\" fill=\"none\" points=\"30,168 174,120 102,168 174,216\"></polygon>\n<polygon class=\"svgline\" fill=\"none\" points=\"30,72 174,24 102,72 174,120\"></polygon>\n<polygon class=\"svgline\" fill=\"none\" points=\"102,72 246,24 174,72 246,120\"></polygon>\n<polygon class=\"svgline\" fill=\"none\" points=\"174,168 318,120 246,168 318,216\"></polygon>\n<polygon class=\"svgline\" fill=\"none\" points=\"174,72 318,24 246,72 318,120\"></polygon>\n<polygon class=\"svgline\" fill=\"none\" points=\"174,264 318,216 246,264 318,312\"></polygon>\n<polygon class=\"svgline\" fill=\"none\" points=\"102,264 246,216 174,264 246,312\"></polygon>\n<polygon class=\"svgline\" fill=\"none\" points=\"30,264 174,216 102,264 174,312\"></polygon>\n<text class=\"svglabel\" x=\"84\" y=\"173\">D</text>\n<text class=\"svglabel\" x=\"253\" y=\"117\">A</text>\n<text class=\"svglabel\" font-size=\"12\" x=\"180\" y=\"160\">R</text>\n<text class=\"svglabel\" x=\"253\" y=\"220\">T</text>\n<text class=\"svglabel\" font-size=\"11\" text-anchor=\"middle\" x=\"175\" y=\"330\">central DART with half-turn neighbours</text>\n</svg></div>\n<hr class=\"sep\">\n<span class=\"ln tiny-gap\">(ii) Method 2 — Varignon parallelogram grid:</span>\n<span class=\"ln\">Let P, Q, S, U be the midpoints of DA, AR, RT, TD (dashed in the first diagram).</span>\n<span class=\"ln becuz\">in △DAR, PQ ∥ DR and PQ = ½DR by the Midpoint Theorem (P, Q midpoints of DA, AR);</span>\n<span class=\"ln indent\">in △DTR, US ∥ DR and US = ½DR by the Midpoint Theorem (U, S midpoints of TD, RT),</span>\n<span class=\"ln indent2\">∴ PQ ∥ US and PQ = US ⇒ PQSU is a parallelogram — the Varignon parallelogram of DART.</span>\n<span class=\"ln\">Tile the plane with a grid of congruent copies of PQSU; parallelograms tile the plane.</span>\n<span class=\"ln\">Place copies of DART with their side-midpoints at the vertices of grid parallelograms, in the same relative positions as in the Method 1 patch — not one DART simply inside one cell.</span>\n<span class=\"ln arrow-step\">⇒ placed copies meet exactly at vertices; place a congruent DART copy in each remaining gap ⇒ the plane is tiled with no gaps and no overlaps.</span>\n<hr class=\"sep\">\n<span class=\"ln tiny-gap\">Which method is preferred?</span>\n<span class=\"ln imp-step\">Method 1 is preferred: each new copy is forced by the shared edge and its midpoint half-turn, so every step can be checked directly.</span>\n<span class=\"ln indent\">Method 2 first needs a block of copies placed in the Method 1 positions and the gap copies then recognised.</span>\n<span class=\"ln\"><span class=\"box\">Both methods tile the plane with DART; Method 1 (half-turns) is preferred</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          }
        ]
      },
      {
        "id": "ex12.end",
        "title": "End-of-Chapter Exercises",
        "questions": [
          {
            "id": "q1",
            "number": "1",
            "isHard": false,
            "text": "Using a fact about parallelograms, show how to tile the plane using any given triangle. (Hint: Can you use the parallelogram tiling in the introduction?)",
            "answer": {
              "answerKey": "Two congruent copies of any triangle form a parallelogram; parallelograms tile the plane, so the triangle also tiles the plane.",
              "schoolMethod": "<div class=\"diagram\"><svg viewbox=\"0 0 330 210\" width=\"320\">\n<polygon class=\"svgline\" fill=\"none\" points=\"40,30 140,30 170,110 70,110\"></polygon>\n<polygon class=\"svgline\" fill=\"none\" points=\"140,30 240,30 270,110 170,110\"></polygon>\n<polygon class=\"svgline\" fill=\"none\" points=\"70,110 170,110 200,190 100,190\"></polygon>\n<polygon class=\"svgline\" fill=\"none\" points=\"170,110 270,110 300,190 200,190\"></polygon>\n<line class=\"svgdash\" x1=\"40\" y1=\"30\" x2=\"170\" y2=\"110\"></line>\n<line class=\"svgdash\" x1=\"140\" y1=\"30\" x2=\"270\" y2=\"110\"></line>\n<line class=\"svgdash\" x1=\"70\" y1=\"110\" x2=\"200\" y2=\"190\"></line>\n<line class=\"svgdash\" x1=\"170\" y1=\"110\" x2=\"300\" y2=\"190\"></line>\n<circle cx=\"105\" cy=\"70\" fill=\"#b3372c\" r=\"2.6\"></circle>\n<text class=\"svglabel\" x=\"24\" y=\"28\">A</text>\n<text class=\"svglabel\" x=\"146\" y=\"28\">B</text>\n<text class=\"svglabel\" x=\"176\" y=\"126\">C</text>\n<text class=\"svglabel\" x=\"54\" y=\"126\">D</text>\n<text class=\"svglabel\" font-size=\"11\" x=\"108\" y=\"74\">M</text>\n<text class=\"svglabel\" font-size=\"11\" x=\"150\" y=\"150\">translation</text>\n</svg></div>\n<span class=\"ln given\">Given: Any triangle ABC.</span>\n<span class=\"ln tiny-gap\">To prove: copies of △ABC can be tiled over the whole plane with no gaps and no overlaps, using a parallelogram.</span>\n<span class=\"ln tiny-gap\">Construction:</span>\n<span class=\"ln\">1. Locate M, the midpoint of side AC.</span>\n<span class=\"ln becuz\">every line segment has exactly one midpoint,</span>\n<span class=\"ln indent\">so M exists and AM = MC.</span>\n<span class=\"ln\">2. Rotate △ABC through 180° about M; let A → C, C → A and B → D. Join the image points to get quadrilateral ABCD.</span>\n<span class=\"ln becuz\">a half-turn about M swaps the ends of AC, and rotation by 180° is a rigid motion,</span>\n<span class=\"ln indent\">so the image of B is a point D with M the midpoint of BD.</span>\n<span class=\"ln tiny-gap\">Proof:</span>\n<span class=\"ln\">△ABC ≅ △CDA under the half-turn about M (A ↔ C, B → D).</span>\n<span class=\"ln becuz\">a rigid motion preserves side lengths and angles,</span>\n<span class=\"ln imp-step\">⇒ AB = CD and AD = BC (by CPCT).</span>\n<span class=\"ln becuz\">a quadrilateral with both pairs of opposite sides equal is a parallelogram,</span>\n<span class=\"ln arrow-step\">∴ ABCD is a parallelogram, so AB ∥ CD and AD ∥ BC.</span>\n<span class=\"ln\">Let the interior angles of ABCD be α at A and C, and β at B and D.</span>\n<span class=\"ln becuz\">co-interior angles between parallel lines are supplementary,</span>\n<span class=\"ln imp-step\">∴ α + β = 180°.</span>\n<span class=\"ln\">Tile the plane by translating ABCD along AB and along AD, row after row.</span>\n<span class=\"ln becuz\">translations are rigid motions, so every copy is congruent to ABCD and copies meet edge to edge,</span>\n<span class=\"ln indent\">leaving no gap and no overlap.</span>\n<span class=\"ln\">At any vertex of the grid four copies meet; the four angles there are α, β, α, β.</span>\n<span class=\"ln becuz\">opposite vertices of congruent parallelograms carry equal angles,</span>\n<span class=\"ln imp-step\">∴ α + β + α + β = 180° + 180° = 360°, so the angles close exactly at every vertex.</span>\n<span class=\"ln\">The diagonal AC splits each parallelogram into the two congruent copies △ABC and △CDA.</span>\n<span class=\"ln becuz\">a diagonal divides a parallelogram into two congruent triangles,</span>\n<span class=\"ln arrow-step\">∴ the parallelogram tiling is also a tiling by copies of △ABC.</span>\n<span class=\"ln\"><span class=\"box\">Any triangle ABC tiles the plane: two copies form parallelogram ABCD, which tiles the plane and each of its copies is split into two △ABC</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q2",
            "number": "2",
            "isHard": false,
            "text": "Mark the midpoint of the line drawn on the paper (see Fig. 12.33), given that the horizontal lines are equally spaced. Justify your answer.\n\n![ch12-end-q2-fig12-33](/figs/maths-0904ch12-end-q2-fig12-33.png)",
            "answer": {
              "answerKey": "The midpoint is where the slanted segment crosses the fourth horizontal line (halfway between its endpoints on the second and sixth lines).",
              "schoolMethod": "<span class=\"ln given\">Given: equally spaced parallel horizontal rules l_0, l_1, …, l_n and a straight segment XY with X on l_0 and Y on l_n (in the figure X lies on the 2nd rule and Y on the 6th rule, so n = 4).</span>\n<span class=\"ln tiny-gap\">To find: the midpoint M of XY, with justification.</span>\n<span class=\"ln tiny-gap\">Justification:</span>\n<span class=\"ln\">1. Draw a perpendicular to the rules through X; it meets every rule, because parallel lines are everywhere equidistant.</span>\n<span class=\"ln becuz\">coplanar equally spaced parallel lines cut off equal intercepts on any perpendicular,</span>\n<span class=\"ln imp-step\">⇒ the intercept from l_0 to l_k has the same length on the perpendicular as on XY.</span>\n<span class=\"ln\">2. Count the rules: X is on l_0 and Y is on l_n, so XY is cut into n equal parts by the n − 1 rules between them.</span>\n<span class=\"ln becuz\">each rule adds one equal part,</span>\n<span class=\"ln arrow-step\">⇒ each part = XY / n.</span>\n<span class=\"ln\">3. Case n even: n = 2k, take M = XY ∩ l_k.</span>\n<span class=\"ln indent\">Then XM = k · (XY / n) = k · XY / (2k) = XY / 2 = MY.</span>\n<span class=\"ln\">Case n odd: n = 2k + 1, take the rule midway between l_k and l_{k+1}; it meets XY at its midpoint.</span>\n<span class=\"ln becuz\">the gap between two adjacent rules is split into two equal halves by that line,</span>\n<span class=\"ln indent\">so XM = MY = XY / 2.</span>\n<span class=\"ln\">4. In the given figure the endpoints lie on the 2nd and 6th rules, i.e. n = 4, k = 2.</span>\n<span class=\"ln imp-step\">∴ M is the point where XY crosses the 4th rule, halfway between the 2nd and 6th rules.</span>\n<span class=\"ln\">Check: joining the ends of XY to M makes two triangles with a right angle, equal vertical angles at M, and equal legs, so they are congruent (ASA) and XM = MY.</span>\n<span class=\"ln\"><span class=\"box\">M is the point where the segment crosses the 4th horizontal rule (the rule midway between the 2nd and the 6th)</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q3",
            "number": "3",
            "isHard": false,
            "text": "You know that the sum of angles of a quadrilateral is 360°, even for a non-convex quadrilateral (Recall the proof.) Now consider a self-intersecting quadrilateral ABCD, where AB and CD intersect at point E. Show that ∠A + ∠B + ∠C + ∠D < 360°. Can you construct ABCD such that ∠A + ∠B + ∠C + ∠D = 2°?",
            "answer": {
              "answerKey": "∠A+∠B+∠C+∠D = 360°−2∠AED, so the sum is less than 360°. Yes: choose ∠AED=179° to obtain 2°.",
              "schoolMethod": "<div class=\"diagram\"><svg viewbox=\"0 0 300 170\" width=\"290\">\n<line class=\"svgline\" x1=\"30\" y1=\"40\" x2=\"270\" y2=\"130\"></line>\n<line class=\"svgline\" x1=\"30\" y1=\"130\" x2=\"270\" y2=\"40\"></line>\n<text class=\"svglabel\" x=\"16\" y=\"36\">A</text>\n<text class=\"svglabel\" x=\"276\" y=\"146\">B</text>\n<text class=\"svglabel\" x=\"16\" y=\"146\">C</text>\n<text class=\"svglabel\" x=\"276\" y=\"36\">D</text>\n<circle cx=\"150\" cy=\"85\" fill=\"#b3372c\" r=\"2.8\"></circle>\n<text class=\"svglabel\" font-size=\"12\" x=\"156\" y=\"80\">E</text>\n<path class=\"svgred\" d=\"M 135 79.4 A 16 16 0 0 1 165 79.4\"></path>\n<text class=\"svglabel\" font-size=\"11\" x=\"168\" y=\"64\">∠AED</text>\n</svg></div>\n<span class=\"ln given\">Given: a self-intersecting quadrilateral ABCD in which the straight segments AB and CD meet at E, with A–E–B and C–E–D.</span>\n<span class=\"ln tiny-gap\">To prove: (i) ∠A + ∠B + ∠C + ∠D &lt; 360°; (ii) decide whether the sum can equal 2°.</span>\n<span class=\"ln tiny-gap\">Proof:</span>\n<span class=\"ln\">1. The crossing divides the figure into two triangles, △ADE and △BCE.</span>\n<span class=\"ln\">2. In △ADE: ∠A + ∠D + ∠AED = 180°</span>\n<span class=\"ln becuz\">the angle sum of a triangle is 180°.</span>\n<span class=\"ln\">3. In △BCE: ∠B + ∠C + ∠BEC = 180°</span>\n<span class=\"ln becuz\">the angle sum of a triangle is 180°.</span>\n<span class=\"ln\">4. Adding the two equations:</span>\n<span class=\"ln indent\">∠A + ∠B + ∠C + ∠D + ∠AED + ∠BEC = 360°</span>\n<span class=\"ln becuz\">adding equals to equals preserves equality.</span>\n<span class=\"ln\">5. ∠AED = ∠BEC</span>\n<span class=\"ln becuz\">vertically opposite angles formed by two intersecting lines are equal.</span>\n<span class=\"ln imp-step\">6. ∴ ∠A + ∠B + ∠C + ∠D = 360° − 2∠AED</span>\n<span class=\"ln becuz\">substituting ∠BEC = ∠AED in step 4 and rearranging.</span>\n<span class=\"ln\">7. The crossing point E lies strictly between A and B and between C and D, so 0° &lt; ∠AED &lt; 180°.</span>\n<span class=\"ln becuz\">a non-degenerate triangle has each interior angle strictly between 0° and 180°,</span>\n<span class=\"ln arrow-step\">⇒ 2∠AED &gt; 0° ⇒ ∠A + ∠B + ∠C + ∠D = 360° − 2∠AED &lt; 360°.</span>\n<span class=\"ln tiny-gap\">(ii) Can the sum be 2°?</span>\n<span class=\"ln\">Set 360° − 2∠AED = 2°.</span>\n<span class=\"ln becuz\">solving the linear equation gives 2∠AED = 358°,</span>\n<span class=\"ln imp-step\">⇒ ∠AED = 179°.</span>\n<span class=\"ln\">Draw two lines meeting at E at 179°; take A, B on one line on opposite sides of E and C, D on the other line on opposite sides of E, with AE = BE and CE = DE chosen so the four points are not collinear.</span>\n<span class=\"ln becuz\">then △ADE and △BCE are non-degenerate with ∠AED = ∠BEC = 179°,</span>\n<span class=\"ln indent\">so ∠A + ∠D = 1° and ∠B + ∠C = 1°.</span>\n<span class=\"ln arrow-step\">∴ such a crossed quadrilateral exists and its angle sum is exactly 2°.</span>\n<span class=\"ln\"><span class=\"box\">∠A + ∠B + ∠C + ∠D = 360° − 2∠AED &lt; 360°, and 2° is possible by taking ∠AED = ∠BEC = 179°</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q4",
            "number": "4",
            "isHard": false,
            "text": "In a parallelogram ABCD, two points P and Q are taken on diagonal BD such that DP = BQ (see Fig. 12.34). Show that APCQ is a parallelogram.\n\n![ch12-end-q4-fig12-34](/figs/maths-0904ch12-end-q4-fig12-34.png)",
            "answer": {
              "answerKey": "The diagonals AC and PQ bisect each other at O; hence APCQ is a parallelogram.",
              "schoolMethod": "<span class=\"ln given\">Given: parallelogram ABCD with diagonals AC and BD meeting at O; points P, Q on BD with DP = BQ, in the order D–P–O–Q–B.</span>\n<span class=\"ln tiny-gap\">To prove: APCQ is a parallelogram.</span>\n<span class=\"ln tiny-gap\">Proof:</span>\n<span class=\"ln\">1. OA = OC and OB = OD</span>\n<span class=\"ln becuz\">the diagonals of a parallelogram bisect each other.</span>\n<span class=\"ln\">2. DP = BQ</span>\n<span class=\"ln becuz\">this is given in the question.</span>\n<span class=\"ln\">3. OD − DP = OB − BQ</span>\n<span class=\"ln becuz\">subtracting equal quantities from equal quantities preserves equality (step 1 and step 2).</span>\n<span class=\"ln imp-step\">4. ⇒ OP = OQ</span>\n<span class=\"ln becuz\">on the line BD we have OD − DP = OP and OB − BQ = OQ because D–P–O–Q–B.</span>\n<span class=\"ln\">5. Consider quadrilateral APCQ.</span>\n<span class=\"ln indent\">Its diagonals are AC and PQ, and they meet at O.</span>\n<span class=\"ln\">6. OA = OC (step 1) and OP = OQ (step 4).</span>\n<span class=\"ln becuz\">a quadrilateral whose diagonals bisect each other is a parallelogram,</span>\n<span class=\"ln arrow-step\">∴ APCQ is a parallelogram.</span>\n<span class=\"ln\"><span class=\"box\">APCQ is a parallelogram</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q5",
            "number": "5",
            "isHard": false,
            "text": "A right-triangle shaped cutout of a paper is folded such that point A touches point B (Fig. 12.35). Show that the crease line can be used to find the midpoint of not only AB but also that of AC.\n\n![ch12-end-q5-fig12-35](/figs/maths-0904ch12-end-q5-fig12-35.png)",
            "answer": {
              "answerKey": "The crease is the perpendicular bisector of AB; since it is parallel to BC and passes through the midpoint of AB, it also passes through the midpoint of AC.",
              "schoolMethod": "<span class=\"ln given\">Given: right-angled △ABC with ∠ABC = 90°; the paper is folded so that A falls on B; the crease MN meets AB at M and AC at N.</span>\n<span class=\"ln tiny-gap\">To prove: M is the midpoint of AB and N is the midpoint of AC.</span>\n<span class=\"ln tiny-gap\">Proof:</span>\n<span class=\"ln\">1. The fold maps A onto B, and every point of the crease MN stays fixed.</span>\n<span class=\"ln becuz\">folding is a reflection in the crease line, and reflection preserves distances,</span>\n<span class=\"ln imp-step\">⇒ every point X on MN satisfies XA = XB, so MN is the perpendicular bisector of AB.</span>\n<span class=\"ln\">2. The perpendicular bisector of a segment meets the segment at its midpoint and is perpendicular to it.</span>\n<span class=\"ln becuz\">the locus of points equidistant from A and B is exactly the perpendicular bisector of AB,</span>\n<span class=\"ln arrow-step\">⇒ M is the midpoint of AB and MN ⊥ AB.</span>\n<span class=\"ln\">3. BC ⊥ AB</span>\n<span class=\"ln becuz\">∠ABC = 90° is given.</span>\n<span class=\"ln\">4. MN ⊥ AB and BC ⊥ AB</span>\n<span class=\"ln becuz\">two lines perpendicular to the same line in one plane are parallel to each other,</span>\n<span class=\"ln imp-step\">∴ MN ∥ BC.</span>\n<span class=\"ln\">5. In △ABC, M is the midpoint of AB (step 2) and MN ∥ BC (step 4), with N on AC.</span>\n<span class=\"ln becuz\">by the converse of the Midpoint Theorem, a line through the midpoint of one side parallel to a second side bisects the third side,</span>\n<span class=\"ln arrow-step\">⇒ AN = NC, i.e. N is the midpoint of AC.</span>\n<span class=\"ln tiny-gap\">Hence proved.</span>\n<span class=\"ln\"><span class=\"box\">The crease MN meets AB at its midpoint M and AC at its midpoint N — the same crease finds both midpoints</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q6",
            "number": "6",
            "isHard": true,
            "text": "You saw how to use the Midpoint Theorem to divide a given triangle into 4 congruent triangles. Can we divide a triangle into 3 congruent triangles? This exercise shows us how to do that and more, provided we are allowed to cut and reassemble.\n\n(i) Draw medians AP, BQ and CR of ΔABC, meeting in a common point M. Cut along each median to get 6 triangles. Show with justification how to assemble the 6 pieces into 3 congruent triangles! (Hint: Align ΔMPB and ΔMPC along equal sides PB and PC, matching P with itself and B with C.) Prove that you get a triangle. What are its side lengths?\n\n*(ii) Repeat the procedure with each of the 3 assembled triangles you got in (i). Show that each of the resulting 9 triangles has sides AB/3, BC/3 and AC/3.\n\nThe procedure and the result above were unnoticed till 2014, when they were discovered by Lee Sallows, an amateur mathematician!\n\n(iii) Can we next ask about the possibility of cutting a triangle and reassembling it into 2 congruent triangles. You were asked this question in the chapter Measuring Space: Perimeter and Area. Can you solve this now? (Hint: Use median AP in ΔABC and then a median of ΔAPB.)\n\nFor any two given figures with straight sides, we can ask whether one figure can be cut (using only straight cuts) into pieces and reassembled to make the other. This notion is called scissors congruence. The figures need not be in the plane. Research on such questions at a higher level is ongoing.",
            "answer": {
              "answerKey": "(i) Three congruent triangles with sides $\\dfrac{2}{3}$ of the three medians. (ii) Nine congruent triangles, each with side lengths $\\dfrac{AB}{3}$, $\\dfrac{BC}{3}$, $\\dfrac{AC}{3}$. (iii) Three pieces can be reassembled into two congruent triangles.",
              "schoolMethod": "<div class=\"diagram\"><svg viewbox=\"0 0 320 200\" width=\"310\">\n<polygon class=\"svgline\" fill=\"none\" points=\"40,30 260,40 130,170\"></polygon>\n<line class=\"svgline\" x1=\"40\" y1=\"30\" x2=\"195\" y2=\"105\"></line>\n<line class=\"svgline\" x1=\"260\" y1=\"40\" x2=\"85\" y2=\"100\"></line>\n<line class=\"svgline\" x1=\"130\" y1=\"170\" x2=\"150\" y2=\"35\"></line>\n<circle cx=\"143.3\" cy=\"80\" fill=\"#b3372c\" r=\"2.8\"></circle>\n<text class=\"svglabel\" x=\"24\" y=\"26\">A</text>\n<text class=\"svglabel\" x=\"266\" y=\"36\">B</text>\n<text class=\"svglabel\" x=\"124\" y=\"186\">C</text>\n<text class=\"svglabel\" font-size=\"11\" x=\"149\" y=\"76\">M</text>\n<text class=\"svglabel\" font-size=\"11\" x=\"200\" y=\"112\">P</text>\n<text class=\"svglabel\" font-size=\"11\" x=\"76\" y=\"92\">Q</text>\n<text class=\"svglabel\" font-size=\"11\" x=\"143\" y=\"26\">R</text>\n<text class=\"svglabel\" font-size=\"11\" x=\"222\" y=\"132\">assembled △</text>\n<polygon class=\"svgline\" fill=\"none\" points=\"210,140 300,150 245,190\"></polygon>\n</svg></div>\n<span class=\"ln given\">Given: △ABC with medians AP, BQ, CR meeting at the centroid M (P, Q, R midpoints of BC, CA, AB); the six small triangles are cut along the three medians.</span>\n<span class=\"ln tiny-gap\">(i) To prove: the six pieces assemble into 3 congruent triangles, and to state their side lengths.</span>\n<span class=\"ln\">1. M divides each median in the ratio 2 : 1 from the vertex</span>\n<span class=\"ln becuz\">M is the centroid of △ABC, and the centroid divides every median in the ratio 2 : 1.</span>\n<span class=\"ln imp-step\">⇒ AM = (2/3)AP, MP = (1/3)AP; BM = (2/3)BQ, MQ = (1/3)BQ; CM = (2/3)CR, MR = (1/3)CR.</span>\n<span class=\"ln\">2. Take △MPB and △MPC. Glue them along the equal sides PB and PC so that P matches P and B matches C, the two triangles lying on opposite sides of the common segment. Call the two images of M as M1 and M2.</span>\n<span class=\"ln becuz\">PB = PC because P is the midpoint of BC,</span>\n<span class=\"ln indent\">so the two triangles fit exactly along that side.</span>\n<span class=\"ln\">3. ∠MPB + ∠MPC = 180°</span>\n<span class=\"ln becuz\">B–P–C is a straight line of △ABC, so the adjacent angles there are supplementary.</span>\n<span class=\"ln\">4. After gluing, ∠M1PB + ∠M2PB = ∠MPB + ∠MPC = 180°</span>\n<span class=\"ln becuz\">B has been matched with C, so the angle at P in the second piece is ∠MPC.</span>\n<span class=\"ln imp-step\">⇒ M1–P–M2 is a straight line.</span>\n<span class=\"ln\">5. M1M2 = M1P + PM2 = (1/3)AP + (1/3)AP = (2/3)AP</span>\n<span class=\"ln becuz\">each piece contributes MP = (1/3)AP on that line.</span>\n<span class=\"ln\">6. The other two sides of the joined figure are BM1 = BM = (2/3)BQ and BM2 = CM = (2/3)CR</span>\n<span class=\"ln becuz\">rigid motion preserves lengths, and B has been matched with C so CM becomes BM2.</span>\n<span class=\"ln arrow-step\">∴ the six pieces form one triangle with sides (2/3)AP, (2/3)BQ, (2/3)CR.</span>\n<span class=\"ln\">7. The same gluing works for the pairs (△MQC, △MQA) along QC = QA and (△MRA, △MRB) along RA = RB.</span>\n<span class=\"ln becuz\">each pair has equal adjacent sides on a straight line, exactly as in steps 2–6,</span>\n<span class=\"ln indent\">so each pair gives a triangle with the same three sides.</span>\n<span class=\"ln imp-step\">∴ the 3 assembled triangles are congruent to each other (SSS), each with sides (2/3)AP, (2/3)BQ, (2/3)CR.</span>\n<span class=\"ln\"><span class=\"box\">3 congruent triangles, each with sides two-thirds of the three medians: (2/3)AP, (2/3)BQ, (2/3)CR</span> <span class=\"ans-tag\">Ans.</span></span>\n<hr class=\"sep\">\n<span class=\"ln tiny-gap\">(ii) To prove: repeating the process on each of the 3 triangles gives 9 triangles with sides AB/3, BC/3, AC/3.</span>\n<span class=\"ln\">1. Work in △ABC: extend MP to N so that PN = PM, and join BN, CN.</span>\n<span class=\"ln becuz\">in quadrilateral BMCN the diagonals BC and MN bisect each other at P (BP = PC and MP = PN),</span>\n<span class=\"ln imp-step\">⇒ BMCN is a parallelogram.</span>\n<span class=\"ln\">2. ⇒ BN = CM = (2/3)CR and CN = BM = (2/3)BQ</span>\n<span class=\"ln becuz\">opposite sides of a parallelogram are equal.</span>\n<span class=\"ln\">3. Also MN = MP + PN = (1/3)AP + (1/3)AP = (2/3)AP = AM</span>\n<span class=\"ln becuz\">MP = PN = (1/3)AP by the centroid property.</span>\n<span class=\"ln imp-step\">⇒ △BMN has the three sides (2/3)AP, (2/3)BQ, (2/3)CR, so △BMN ≅ the assembled triangle of part (i) (SSS).</span>\n<span class=\"ln\">4. Note first that AM = MN and A, M, P, N lie on one line.</span>\n<span class=\"ln becuz\">AM = (2/3)AP while MN = MP + PN = (1/3)AP + (1/3)AP = (2/3)AP, and all four points lie on the median AP,</span>\n<span class=\"ln imp-step\">⇒ M is the midpoint of AN.</span>\n<span class=\"ln\">5. Median from B of △BMN: its foot is P, the midpoint of MN.</span>\n<span class=\"ln indent\">So the median is BP = BC/2</span>\n<span class=\"ln becuz\">P is the midpoint of BC.</span>\n<span class=\"ln\">6. Median from N: let X be the midpoint of BM. In △ABM the points R and X are the midpoints of AB and BM.</span>\n<span class=\"ln indent\">⇒ RX ∥ AM and RX = AM/2 = MP = PN</span>\n<span class=\"ln becuz\">by the Midpoint Theorem, and AM/2 = (2/3)AP / 2 = (1/3)AP = MP = PN.</span>\n<span class=\"ln indent\">So RPNX has RX equal and parallel to PN ⇒ RPNX is a parallelogram ⇒ NX = RP = AC/2</span>\n<span class=\"ln becuz\">RP = AC/2 by the Midpoint Theorem in △ABC, since R and P are the midpoints of AB and BC.</span>\n<span class=\"ln\">7. Median from M: let Y be the midpoint of BN. In △BCN the points P and Y are the midpoints of BC and BN.</span>\n<span class=\"ln indent\">⇒ PY ∥ CN and PY = CN/2 = BM/2 = MQ</span>\n<span class=\"ln becuz\">by the Midpoint Theorem; CN = BM and MQ = BM/2 because M divides median BQ in the ratio 2 : 1.</span>\n<span class=\"ln indent\">So PQMY has PY equal and parallel to MQ ⇒ PQMY is a parallelogram ⇒ MY = PQ = AB/2</span>\n<span class=\"ln becuz\">PQ = AB/2 by the Midpoint Theorem in △ABC, since P and Q are the midpoints of BC and CA.</span>\n<span class=\"ln imp-step\">8. ⇒ the three medians of △BMN are BC/2, AC/2 and AB/2.</span>\n<span class=\"ln\">9. Applying part (i) to each of the 3 congruent triangles cuts each into 3, giving 3 × 3 = 9 congruent triangles.</span>\n<span class=\"ln becuz\">by part (i) each new triangle has sides equal to two-thirds of the medians of its own triangle,</span>\n<span class=\"ln indent\">and those medians are BC/2, AC/2, AB/2.</span>\n<span class=\"ln indent\">(2/3)(BC/2) = BC/3, (2/3)(AC/2) = AC/3, (2/3)(AB/2) = AB/3.</span>\n<span class=\"ln arrow-step\">∴ each of the 9 triangles has sides AB/3, BC/3 and AC/3.</span>\n<span class=\"ln\"><span class=\"box\">9 congruent triangles, each with sides AB/3, BC/3, AC/3</span> <span class=\"ans-tag\">Ans.</span></span>\n<hr class=\"sep\">\n<span class=\"ln tiny-gap\">(iii) To cut △ABC into 3 pieces that reassemble into 2 congruent triangles.</span>\n<span class=\"ln\">1. Cut along median AP (P the midpoint of BC): the pieces are △APB and △APC.</span>\n<span class=\"ln becuz\">a median joins a vertex to the midpoint of the opposite side.</span>\n<span class=\"ln\">2. In △APB cut along the median PD, where D is the midpoint of AB.</span>\n<span class=\"ln becuz\">P is a vertex of △APB and D is the midpoint of the opposite side AB.</span>\n<span class=\"ln indent\">The three pieces are △APC, △APD and △BPD.</span>\n<span class=\"ln\">3. Rotate △BPD by 180° about D. Then B → A (because D is the midpoint of AB) and P → P′ with D the midpoint of PP′.</span>\n<span class=\"ln becuz\">a half-turn about the midpoint of a segment swaps its endpoints,</span>\n<span class=\"ln imp-step\">⇒ P, D, P′ are collinear and PP′ = 2PD.</span>\n<span class=\"ln\">4. PD = AC/2 and PD ∥ AC</span>\n<span class=\"ln becuz\">in △ABC, P and D are midpoints of BC and AB, so by the Midpoint Theorem PD is half of AC and parallel to it.</span>\n<span class=\"ln imp-step\">⇒ PP′ = 2PD = AC.</span>\n<span class=\"ln\">5. The rotated piece △AP′D and △APD join along the common side AD, and P–D–P′ is a straight line, so together they form △APP′.</span>\n<span class=\"ln\">6. The sides of △APP′ are AP, AP′ = BP = PC (rotation preserves BP, and P is the midpoint of BC), and PP′ = AC.</span>\n<span class=\"ln becuz\">△APC has the sides AP, PC and AC as well,</span>\n<span class=\"ln arrow-step\">⇒ △APP′ ≅ △APC (SSS).</span>\n<span class=\"ln\"><span class=\"box\">3 pieces (△APC, △APD, △BPD) reassemble into 2 congruent triangles △APC and △APP′</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q7",
            "number": "7",
            "isHard": false,
            "text": "A more general midpoint theorem and its converse. In a quadrilateral ABCD, suppose AB ∥ DC. Recall that such ABCD is called a trapezium. Let E be the midpoint of AD. A line drawn through E intersects side BC at F.\n\n(i) If EF ∥ AB, then show that F is the midpoint of BC. Conclude that EF = (AB+CD)/2.\n\n(ii) If F is the midpoint of BC, then show that EF ∥ AB.\n\nThere are at least two ways to solve (ii). Do it directly by using the midpoint M of BD and showing that EM and FM are the same lines. Or use (i) along with the same idea used in the second proof of the converse of the Midpoint Theorem. Which way do you think is simpler?\n\n![ch12-end-q7-fig12-36](/figs/maths-0904ch12-end-q7-fig12-36.png)",
            "answer": {
              "answerKey": "(i) F is the midpoint of BC and EF=$\\dfrac{AB+CD}{2}$. (ii) EF∥AB.",
              "schoolMethod": "<span class=\"ln given\">Given: trapezium ABCD with AB ∥ DC, E the midpoint of AD, and a line through E meeting BC at F.</span>\n<span class=\"ln tiny-gap\">(i) To prove: if EF ∥ AB then F is the midpoint of BC, and EF = (AB + CD)/2.</span>\n<span class=\"ln\">1. EF ∥ AB and AB ∥ DC</span>\n<span class=\"ln becuz\">lines parallel to the same line are parallel to each other,</span>\n<span class=\"ln imp-step\">⇒ EF ∥ DC as well.</span>\n<span class=\"ln\">2. Join diagonal BD and let it meet EF at G.</span>\n<span class=\"ln\">3. In △ABD: E is the midpoint of AD and EG ∥ AB.</span>\n<span class=\"ln becuz\">by the converse of the Midpoint Theorem a line through the midpoint of one side parallel to a second side bisects the third side,</span>\n<span class=\"ln arrow-step\">⇒ G is the midpoint of BD.</span>\n<span class=\"ln\">4. In △BCD: G is the midpoint of BD and GF ∥ DC.</span>\n<span class=\"ln becuz\">the converse of the Midpoint Theorem again,</span>\n<span class=\"ln arrow-step\">⇒ F is the midpoint of BC.</span>\n<span class=\"ln\">5. In △ABD, EG is the line joining the midpoints of AD and BD</span>\n<span class=\"ln becuz\">by the Midpoint Theorem, EG = AB/2.</span>\n<span class=\"ln\">6. In △BCD, GF joins the midpoints of BD and BC</span>\n<span class=\"ln becuz\">by the Midpoint Theorem, GF = DC/2.</span>\n<span class=\"ln\">7. EF = EG + GF</span>\n<span class=\"ln becuz\">G lies on EF between E and F.</span>\n<span class=\"ln imp-step\">⇒ EF = AB/2 + DC/2 = (AB + CD)/2.</span>\n<span class=\"ln\"><span class=\"box\">F is the midpoint of BC and EF = (AB + CD)/2</span> <span class=\"ans-tag\">Ans.</span></span>\n<hr class=\"sep\">\n<span class=\"ln tiny-gap\">(ii) To prove: if F is the midpoint of BC then EF ∥ AB.</span>\n<span class=\"ln\">1. Let M be the midpoint of diagonal BD. Join EM and MF.</span>\n<span class=\"ln\">2. In △ABD, E and M are the midpoints of AD and BD</span>\n<span class=\"ln becuz\">by the Midpoint Theorem, EM ∥ AB.</span>\n<span class=\"ln\">3. In △BCD, M and F are the midpoints of BD and BC</span>\n<span class=\"ln becuz\">by the Midpoint Theorem, MF ∥ DC.</span>\n<span class=\"ln\">4. MF ∥ DC and DC ∥ AB</span>\n<span class=\"ln becuz\">lines parallel to the same line are parallel,</span>\n<span class=\"ln imp-step\">⇒ MF ∥ AB.</span>\n<span class=\"ln\">5. EM and MF both pass through M and both are parallel to AB.</span>\n<span class=\"ln becuz\">through a given point there is exactly one line parallel to a given line (Playfair's axiom),</span>\n<span class=\"ln arrow-step\">⇒ EM and MF are the same line, so E, M, F are collinear and EF ∥ AB.</span>\n<span class=\"ln\"><span class=\"box\">EF ∥ AB</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q8",
            "number": "8",
            "isHard": false,
            "text": "The diagonals AC and BD of a parallelogram ABCD intersect at O. A line through O meets AB and CD at points P and Q respectively. Show that O is the midpoint of PQ. (Multiple proofs are possible. Which is the simplest?)\n\n![ch12-end-q8-fig12-37](/figs/maths-0904ch12-end-q8-fig12-37.png)",
            "answer": {
              "answerKey": "OP=OQ; therefore O is the midpoint of PQ.",
              "schoolMethod": "<span class=\"ln given\">Given: parallelogram ABCD with diagonals AC and BD meeting at O; a line through O meets AB at P and CD at Q.</span>\n<span class=\"ln tiny-gap\">To prove: O is the midpoint of PQ, i.e. OP = OQ.</span>\n<span class=\"ln tiny-gap\">Proof:</span>\n<span class=\"ln\">1. OA = OC</span>\n<span class=\"ln becuz\">the diagonals of a parallelogram bisect each other.</span>\n<span class=\"ln\">2. AB ∥ CD and AC is a transversal</span>\n<span class=\"ln becuz\">opposite sides of a parallelogram are parallel,</span>\n<span class=\"ln imp-step\">⇒ ∠OAP = ∠OCQ (alternate interior angles).</span>\n<span class=\"ln\">3. ∠AOP = ∠COQ</span>\n<span class=\"ln becuz\">vertically opposite angles formed by the lines AC and PQ are equal.</span>\n<span class=\"ln\">4. In △OAP and △OCQ: ∠OAP = ∠OCQ (step 2), OA = OC (step 1), ∠AOP = ∠COQ (step 3).</span>\n<span class=\"ln becuz\">by the ASA congruence criterion, △OAP ≅ △OCQ with the correspondence O ↔ O, A ↔ C, P ↔ Q.</span>\n<span class=\"ln arrow-step\">⇒ OP = OQ (CPCT).</span>\n<span class=\"ln\">5. P, O, Q all lie on the same straight line through O.</span>\n<span class=\"ln becuz\">a point that is equidistant from the ends of a segment lying on a line through it is the midpoint of that segment,</span>\n<span class=\"ln imp-step\">∴ O is the midpoint of PQ.</span>\n<span class=\"ln\"><span class=\"box\">OP = OQ, so O is the midpoint of PQ</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q9",
            "number": "9",
            "isHard": true,
            "text": "ABCD is a trapezium with parallel sides AD = 3 cm and BC = 5 cm. E and F are the midpoints of the non-parallel sides. Find the ratio of the areas of the 4-gons AEFD and EBCF.\n\n![ch12-end-q9-fig12-38](/figs/maths-0904ch12-end-q9-fig12-38.png)",
            "answer": {
              "answerKey": "Area(AEFD) : Area(EBCF) = 7 : 9.",
              "schoolMethod": "<span class=\"ln given\">Given: trapezium ABCD with AD ∥ BC, AD = 3 cm, BC = 5 cm, and E, F the midpoints of the non-parallel sides AB and DC.</span>\n<span class=\"ln tiny-gap\">To find: Area(AEFD) : Area(EBCF).</span>\n<span class=\"ln tiny-gap\">Solution:</span>\n<span class=\"ln\">1. EF = (AD + BC)/2 = (3 + 5)/2 = 4 cm</span>\n<span class=\"ln becuz\">the line joining the midpoints of the non-parallel sides of a trapezium is parallel to the bases and equals their mean (part (i) of Q7), so EF ∥ AD ∥ BC.</span>\n<span class=\"ln\">2. Drop a perpendicular from A to BC, meeting EF at G and BC at H; let AH = h.</span>\n<span class=\"ln\">3. In △ABH, E is the midpoint of AB and EG ∥ BH</span>\n<span class=\"ln becuz\">EF ∥ BC, and by the converse of the Midpoint Theorem G is the midpoint of AH,</span>\n<span class=\"ln imp-step\">⇒ AG = GH = h/2, so each of the two 4-gons has height h/2.</span>\n<span class=\"ln\">4. Area(AEFD) = ½(AD + EF) × h/2 = ½(3 + 4)(h/2) = 7h/4 sq cm</span>\n<span class=\"ln becuz\">the area of a trapezium is half the sum of the parallel sides times the height.</span>\n<span class=\"ln\">5. Area(EBCF) = ½(EF + BC) × h/2 = ½(4 + 5)(h/2) = 9h/4 sq cm</span>\n<span class=\"ln becuz\">the same area formula with the parallel sides EF and BC.</span>\n<span class=\"ln imp-step\">6. ∴ Area(AEFD) : Area(EBCF) = (7h/4) : (9h/4) = 7 : 9</span>\n<span class=\"ln becuz\">dividing both terms by the positive quantity h/4 does not change the ratio.</span>\n<span class=\"ln\"><span class=\"box\">Area(AEFD) : Area(EBCF) = 7 : 9</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q10",
            "number": "10",
            "isHard": false,
            "text": "Consider 4 points A, B, C, D in the plane with no three collinear. Answer the following questions. Some answers may require you to consider different cases, depending on how the points are positioned in the plane.\n\n(i) How many different quadrilaterals do they form if the quadrilateral is allowed to be self-intersecting or non-convex?\n\n(ii) How many of these quadrilaterals are self-intersecting? How many are convex?",
            "answer": {
              "answerKey": "There are 3 different cyclic orders. If the points are in convex position, 1 quadrilateral is convex and 2 are self-intersecting. If one point lies inside the triangle of the other three, all 3 are non-convex and simple; none is convex or self-intersecting.",
              "schoolMethod": "<div class=\"diagram\"><svg viewbox=\"0 0 330 170\" width=\"320\">\n<polygon class=\"svgline\" fill=\"none\" points=\"30,40 110,30 120,130 20,120\"></polygon>\n<text class=\"svglabel\" font-size=\"11\" x=\"56\" y=\"20\">case 1: convex position</text>\n<text class=\"svglabel\" x=\"22\" y=\"36\">A</text>\n<text class=\"svglabel\" x=\"114\" y=\"26\">B</text>\n<text class=\"svglabel\" x=\"124\" y=\"146\">C</text>\n<text class=\"svglabel\" x=\"4\" y=\"140\">D</text>\n<polygon class=\"svgline\" fill=\"none\" points=\"30,40 120,130\"></polygon>\n<polygon class=\"svgline\" fill=\"none\" points=\"110,30 20,120\"></polygon>\n<polygon class=\"svgline\" fill=\"none\" points=\"200,40 300,35 250,140\"></polygon>\n<circle cx=\"248\" cy=\"80\" fill=\"#b3372c\" r=\"3\"></circle>\n<text class=\"svglabel\" font-size=\"11\" x=\"230\" y=\"20\">case 2: D inside</text>\n<text class=\"svglabel\" x=\"192\" y=\"36\">A</text>\n<text class=\"svglabel\" x=\"304\" y=\"32\">B</text>\n<text class=\"svglabel\" x=\"244\" y=\"158\">C</text>\n<text class=\"svglabel\" x=\"254\" y=\"80\">D</text>\n<line class=\"svgline\" x1=\"248\" y1=\"80\" x2=\"200\" y2=\"40\"></line>\n<line class=\"svgline\" x1=\"248\" y1=\"80\" x2=\"300\" y2=\"35\"></line>\n<line class=\"svgline\" x1=\"248\" y1=\"80\" x2=\"250\" y2=\"140\"></line>\n</svg></div>\n<span class=\"ln given\">Given: four points A, B, C, D in a plane, no three collinear.</span>\n<span class=\"ln tiny-gap\">To find: (i) the number of different quadrilaterals (self-intersecting or non-convex allowed); (ii) how many are self-intersecting and how many are convex.</span>\n<span class=\"ln tiny-gap\">Solution:</span>\n<span class=\"ln\">(i) 1. A quadrilateral is fixed by the cyclic order of its four vertices; the same order read backwards gives the same four sides.</span>\n<span class=\"ln\">2. Fix A first. The remaining B, C, D can be arranged in 3! = 6 ways.</span>\n<span class=\"ln becuz\">each order and its reverse give the same quadrilateral, so every quadrilateral is counted twice,</span>\n<span class=\"ln imp-step\">⇒ number of different quadrilaterals = 6 / 2 = 3,</span>\n<span class=\"ln indent\">namely A-B-C-D-A, A-B-D-C-A and A-C-B-D-A.</span>\n<span class=\"ln\">(ii) There are two possible positions of the four points.</span>\n<span class=\"ln\">Case 1 — all four on their convex hull (say in order A, B, C, D):</span>\n<span class=\"ln indent\">A-B-C-D-A runs round the boundary with no crossing ⇒ 1 convex quadrilateral;</span>\n<span class=\"ln indent\">A-B-D-C-A and A-C-B-D-A each use the two diagonals AC and BD as sides, and the diagonals cross inside ⇒ 2 self-intersecting quadrilaterals.</span>\n<span class=\"ln\">Case 2 — D strictly inside △ABC:</span>\n<span class=\"ln indent\">each of the 3 orders uses two sides of △ABC and two segments from D, and no two non-adjacent sides meet</span>\n<span class=\"ln becuz\">every segment from D to a vertex lies inside △ABC except at its endpoint, so it cannot meet the opposite side,</span>\n<span class=\"ln indent\">⇒ all 3 are simple; each has a reflex angle at D, so all 3 are non-convex, none convex and none self-intersecting.</span>\n<span class=\"ln imp-step\">∴ 3 quadrilaterals in all: in convex position 1 convex + 2 self-intersecting; with one point inside, 3 non-convex simple ones.</span>\n<span class=\"ln\"><span class=\"box\">(i) 3 quadrilaterals. (ii) Convex position: 1 convex, 2 self-intersecting. One point inside the triangle: 0 convex, 0 self-intersecting, 3 non-convex</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q11",
            "number": "11",
            "isHard": true,
            "text": "Suppose P is a point on side AB of ΔABC and the line through P parallel to BC meets AC in point Q. For parts (i) to (iii), assume AP = 1, AQ = √5, and see Fig. 12.39.\n\n(i) If PB = 2 find QC. (Hint: See the dotted line)\n\n*(ii) If PB = 1/3 find QC. (Hint: See the dotted lines)\n\n*(iii) If PB = 2/3 find QC. (Hint: Divide both PB and AP suitably.)\n\n*(iv) Show that if AP/PB is a rational number, then AP/PB = AQ/QC. In Grade 10, you will prove this equality without assuming that AP/PB is rational. That will require a new idea.\n\n![ch12-end-q11-fig12-39](/figs/maths-0904ch12-end-q11-fig12-39.png)",
            "answer": {
              "answerKey": "(i) QC=2√5. (ii) QC=$\\dfrac{\\sqrt{5}}{3}$. (iii) QC=$\\dfrac{2\\sqrt{5}}{3}$. (iv) If $\\dfrac{AP}{PB}$=$\\dfrac{m}{n}$ in positive integers, equal-intercept construction gives $\\dfrac{AQ}{QC}$=$\\dfrac{m}{n}$.",
              "schoolMethod": "<span class=\"ln given\">Given: in △ABC, P lies on AB and the line through P parallel to BC meets AC at Q; AP = 1 and AQ = √5.</span>\n<span class=\"ln tiny-gap\">To find: (i) QC if PB = 2; (ii) QC if PB = 1/3; (iii) QC if PB = 2/3; (iv) prove AP/PB = AQ/QC when AP/PB is rational.</span>\n<span class=\"ln tiny-gap\">Reasoning used throughout:</span>\n<span class=\"ln\">PQ ∥ BC, and any line parallel to BC cuts AB and AC in equal proportions.</span>\n<span class=\"ln becuz\">by the Equal Intercept Theorem, equally spaced points on AB correspond to equally spaced points on AC when the joining lines are parallel to BC (it follows step by step from the converse of the Midpoint Theorem).</span>\n<span class=\"ln tiny-gap\">(i) PB = 2</span>\n<span class=\"ln\">AP = 1, PB = 2 ⇒ AP : PB = 1 : 2</span>\n<span class=\"ln becuz\">both lengths are given.</span>\n<span class=\"ln\">Mark the midpoint M of PB: PM = MB = 1, so AP = PM = MB = 1.</span>\n<span class=\"ln becuz\">PB = 2, so its halves are 1 each.</span>\n<span class=\"ln\">Through M draw MN ∥ BC meeting AC at N.</span>\n<span class=\"ln\">The three parallel lines PQ, MN, BC cut AB into three equal parts of 1 unit each.</span>\n<span class=\"ln becuz\">the Equal Intercept Theorem on transversal AB,</span>\n<span class=\"ln arrow-step\">⇒ they cut AC into three equal parts: AQ = QN = NC = √5.</span>\n<span class=\"ln imp-step\">∴ QC = QN + NC = √5 + √5 = 2√5.</span>\n<span class=\"ln\"><span class=\"box\">(i) QC = 2√5</span> <span class=\"ans-tag\">Ans.</span></span>\n<hr class=\"sep\">\n<span class=\"ln tiny-gap\">(ii) PB = 1/3</span>\n<span class=\"ln\">AP = 1, PB = 1/3 ⇒ AP : PB = 3 : 1</span>\n<span class=\"ln becuz\">1 ÷ (1/3) = 3.</span>\n<span class=\"ln\">Divide AP into 3 equal parts of 1/3 each; PB itself is 1/3, i.e. 1 part.</span>\n<span class=\"ln becuz\">3 × (1/3) = 1 = AP.</span>\n<span class=\"ln\">Draw lines through the division points parallel to BC.</span>\n<span class=\"ln becuz\">the Equal Intercept Theorem: AB is cut into 4 equal parts of length 1/3 (3 in AP, 1 in PB),</span>\n<span class=\"ln arrow-step\">⇒ AC is cut into 4 equal parts (3 in AQ, 1 in QC), each of length AQ/3 = √5/3.</span>\n<span class=\"ln imp-step\">∴ QC = √5/3.</span>\n<span class=\"ln\"><span class=\"box\">(ii) QC = √5/3</span> <span class=\"ans-tag\">Ans.</span></span>\n<hr class=\"sep\">\n<span class=\"ln tiny-gap\">(iii) PB = 2/3</span>\n<span class=\"ln\">AP = 1, PB = 2/3 ⇒ AP : PB = 3 : 2</span>\n<span class=\"ln becuz\">1 ÷ (2/3) = 3/2.</span>\n<span class=\"ln\">Divide AP into 3 equal parts of 1/3 each and PB into 2 equal parts of 1/3 each.</span>\n<span class=\"ln becuz\">3 × (1/3) = 1 and 2 × (1/3) = 2/3.</span>\n<span class=\"ln\">Draw lines through all the division points parallel to BC.</span>\n<span class=\"ln becuz\">the Equal Intercept Theorem: AB is cut into 5 equal parts of length 1/3 (3 in AP, 2 in PB),</span>\n<span class=\"ln arrow-step\">⇒ AC is cut into 5 equal parts (3 in AQ, 2 in QC), each of length AQ/3 = √5/3.</span>\n<span class=\"ln imp-step\">∴ QC = 2 × √5/3 = 2√5/3.</span>\n<span class=\"ln\"><span class=\"box\">(iii) QC = 2√5/3</span> <span class=\"ans-tag\">Ans.</span></span>\n<hr class=\"sep\">\n<span class=\"ln tiny-gap\">(iv) To prove: if AP/PB is rational then AP/PB = AQ/QC.</span>\n<span class=\"ln\">1. Let AP/PB = m/n where m, n are positive integers.</span>\n<span class=\"ln becuz\">AP/PB is a positive rational number, so it can be written as a ratio of positive integers.</span>\n<span class=\"ln\">2. Let k = AP/m = PB/n, i.e. AP = mk and PB = nk.</span>\n<span class=\"ln becuz\">from AP/PB = m/n by cross multiplication.</span>\n<span class=\"ln\">3. Divide AP into m equal parts and PB into n equal parts, each of length k.</span>\n<span class=\"ln becuz\">AP = mk and PB = nk, so the parts are equal and of length k.</span>\n<span class=\"ln\">4. Through every division point draw a line parallel to BC, together with PQ and BC themselves.</span>\n<span class=\"ln\">5. These parallels cut AB into (m + n) equal parts of length k.</span>\n<span class=\"ln becuz\">by construction, m parts lie in AP and n parts lie in PB.</span>\n<span class=\"ln imp-step\">6. ⇒ by the Equal Intercept Theorem they cut AC into (m + n) equal parts, each of some length c.</span>\n<span class=\"ln\">7. AQ contains m of those parts and QC contains n of them</span>\n<span class=\"ln becuz\">because AP corresponds to AQ and PB to QC under the parallel lines.</span>\n<span class=\"ln indent\">⇒ AQ = mc and QC = nc.</span>\n<span class=\"ln arrow-step\">8. ∴ AQ/QC = mc/nc = m/n = AP/PB.</span>\n<span class=\"ln becuz\">dividing numerator and denominator by the positive number c does not change the ratio.</span>\n<span class=\"ln\"><span class=\"box\">(iv) If AP/PB = m/n (m, n positive integers) then AQ/QC = m/n, so AP/PB = AQ/QC</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q12",
            "number": "12",
            "isHard": false,
            "text": "(i) Suppose ABCD is a parallelogram and M, N are midpoints of AB and CD respectively. Show that segments DM and BN trisect segment AC.\n\n(ii) Use part (i) to find a procedure to trisect any given segment PQ. Find two other ways to trisect PQ, one using Exercise 11 above and a third using the Centroid Theorem.\n\n![ch12-end-q12-fig12-40](/figs/maths-0904ch12-end-q12-fig12-40.png)",
            "answer": {
              "answerKey": "The two intersections of DM and BN with AC divide AC into three equal parts. A segment can be trisected using this parallelogram construction, equal parallel intercepts, or the Centroid Theorem.",
              "schoolMethod": "<span class=\"ln given\">Given: parallelogram ABCD with M the midpoint of AB and N the midpoint of CD; DM meets AC at X and BN meets AC at Y.</span>\n<span class=\"ln tiny-gap\">(i) To prove: DM and BN trisect AC, i.e. AX = XY = YC.</span>\n<span class=\"ln\">1. AB = DC and AB ∥ DC</span>\n<span class=\"ln becuz\">opposite sides of a parallelogram are equal and parallel.</span>\n<span class=\"ln\">2. MB = AB/2 and DN = DC/2</span>\n<span class=\"ln becuz\">M and N are the midpoints of AB and CD.</span>\n<span class=\"ln imp-step\">⇒ MB = DN (halves of equal segments) and MB ∥ DN (they lie on the parallel lines AB and DC).</span>\n<span class=\"ln\">3. Quadrilateral MBND has one pair of opposite sides equal and parallel</span>\n<span class=\"ln becuz\">a quadrilateral with a pair of opposite sides equal and parallel is a parallelogram,</span>\n<span class=\"ln arrow-step\">⇒ MBND is a parallelogram, hence DM ∥ BN.</span>\n<span class=\"ln\">4. In △ABY: M is the midpoint of AB and MX ∥ BY (since MX lies on DM and BY lies on BN).</span>\n<span class=\"ln becuz\">by the converse of the Midpoint Theorem,</span>\n<span class=\"ln imp-step\">⇒ X is the midpoint of AY, so AX = XY.</span>\n<span class=\"ln\">5. In △CDX: N is the midpoint of CD and NY ∥ DX (since NY lies on BN and DX lies on DM).</span>\n<span class=\"ln becuz\">by the converse of the Midpoint Theorem,</span>\n<span class=\"ln imp-step\">⇒ Y is the midpoint of CX, so CY = YX.</span>\n<span class=\"ln arrow-step\">6. ∴ AX = XY = YC, i.e. DM and BN trisect AC.</span>\n<span class=\"ln becuz\">both AX and CY equal XY.</span>\n<span class=\"ln\"><span class=\"box\">(i) AX = XY = YC — DM and BN trisect AC</span> <span class=\"ans-tag\">Ans.</span></span>\n<hr class=\"sep\">\n<span class=\"ln tiny-gap\">(ii) To trisect any given segment PQ — three procedures.</span>\n<span class=\"ln\">Method 1 — parallelogram construction (part (i)):</span>\n<span class=\"ln indent\">Draw a ray PA making an acute angle with PQ and mark any point A on it.</span>\n<span class=\"ln indent\">Through Q draw a line parallel to PA, and through A a line parallel to PQ; let them meet at B.</span>\n<span class=\"ln becuz\">opposite sides of a parallelogram are parallel, so PAQB is a parallelogram with diagonal PQ.</span>\n<span class=\"ln indent\">Let M, N be the midpoints of the opposite sides PA and QB; join BM and AN.</span>\n<span class=\"ln becuz\">this is exactly the configuration of part (i) with the roles of the sides and the diagonal matched,</span>\n<span class=\"ln arrow-step\">⇒ BM and AN meet PQ at points X, Y with PX = XY = YQ.</span>\n<span class=\"ln\">Method 2 — equal parallel intercepts (Exercise 11):</span>\n<span class=\"ln indent\">Draw a ray PX making an acute angle with PQ and mark three equal segments PA = AB = BC on it.</span>\n<span class=\"ln becuz\">equal intercepts are needed on the first transversal.</span>\n<span class=\"ln indent\">Join C to Q. Through A and B draw lines parallel to CQ meeting PQ at X and Y.</span>\n<span class=\"ln becuz\">by the Equal Intercept Theorem, the equal intercepts PA = AB = BC on PX give equal intercepts on PQ,</span>\n<span class=\"ln arrow-step\">⇒ PX = XY = YQ.</span>\n<span class=\"ln\">Method 3 — Centroid Theorem:</span>\n<span class=\"ln indent\">Draw any line through Q (not PQ) and mark R and S on opposite sides of Q with RQ = QS; join P to R and P to S.</span>\n<span class=\"ln becuz\">then Q is the midpoint of RS, so PQ is the median of △PRS from the vertex P.</span>\n<span class=\"ln indent\">Let T be the midpoint of PR and join S to T; let the medians PQ and ST meet at G.</span>\n<span class=\"ln becuz\">the medians of a triangle meet at the centroid, and the centroid divides each median in the ratio 2 : 1 from the vertex,</span>\n<span class=\"ln indent\">⇒ PG : GQ = 2 : 1, i.e. GQ = PQ/3.</span>\n<span class=\"ln indent\">Bisect the segment PG at M.</span>\n<span class=\"ln becuz\">PG = 2 · GQ, so half of PG equals GQ,</span>\n<span class=\"ln arrow-step\">⇒ PM = MG = GQ, so P, M, G, Q trisect PQ.</span>\n<span class=\"ln\"><span class=\"box\">(ii) Trisect PQ by the parallelogram construction of (i), by equal parallel intercepts, or by the Centroid Theorem (PG : GQ = 2 : 1, then bisect PG)</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q13",
            "number": "13",
            "isHard": true,
            "text": "Is the Midpoint Theorem for Quadrilaterals (Theorem 9) true when the quadrilateral is non-convex? How about when it is self-intersecting? Experiment and check. The pictures may look strange, but the theorem appears to be true.\n\n(i) Can you explain why is this so? See the geometric reasoning in the text.\n\n(ii) There is one exception: In a very special case the Varignon parallelogram becomes a single segment. When will this happen?\n\n*(iii) Does your reasoning apply even when ABCD is non-planar?",
            "answer": {
              "answerKey": "(i) Yes for non-convex and self-intersecting quadrilaterals. (ii) When AC∥BD, the midpoint parallelogram degenerates to a segment. (iii) Yes; the midpoint quadrilateral remains planar and is a parallelogram.",
              "schoolMethod": "<div class=\"diagram\"><svg viewbox=\"0 0 330 190\" width=\"320\">\n<polygon class=\"svgline\" fill=\"none\" points=\"40,40 240,30 120,150 60,90\"></polygon>\n<line class=\"svgdash\" x1=\"40\" y1=\"40\" x2=\"120\" y2=\"150\"></line>\n<line class=\"svgdash\" x1=\"240\" y1=\"30\" x2=\"60\" y2=\"90\"></line>\n<circle cx=\"140\" cy=\"35\" fill=\"#b3372c\" r=\"3\"></circle>\n<circle cx=\"180\" cy=\"90\" fill=\"#b3372c\" r=\"3\"></circle>\n<circle cx=\"90\" cy=\"120\" fill=\"#b3372c\" r=\"3\"></circle>\n<circle cx=\"50\" cy=\"65\" fill=\"#b3372c\" r=\"3\"></circle>\n<polygon class=\"svgline\" fill=\"none\" points=\"140,35 180,90 90,120 50,65\"></polygon>\n<text class=\"svglabel\" x=\"24\" y=\"36\">A</text>\n<text class=\"svglabel\" x=\"246\" y=\"28\">B</text>\n<text class=\"svglabel\" x=\"112\" y=\"168\">C</text>\n<text class=\"svglabel\" x=\"42\" y=\"106\">D</text>\n<text class=\"svglabel\" font-size=\"11\" x=\"146\" y=\"28\">P</text>\n<text class=\"svglabel\" font-size=\"11\" x=\"186\" y=\"94\">Q</text>\n<text class=\"svglabel\" font-size=\"11\" x=\"82\" y=\"136\">R</text>\n<text class=\"svglabel\" font-size=\"11\" x=\"34\" y=\"62\">S</text>\n</svg></div>\n<span class=\"ln given\">Given: quadrilateral ABCD (possibly non-convex or self-intersecting) with P, Q, R, S the midpoints of AB, BC, CD, DA.</span>\n<span class=\"ln tiny-gap\">To prove: (i) PQRS is a parallelogram in these cases too; (ii) find when it becomes a single segment; (iii) decide the non-planar case.</span>\n<span class=\"ln tiny-gap\">Proof:</span>\n<span class=\"ln\">(i) 1. In △ABC, P and Q are the midpoints of AB and BC.</span>\n<span class=\"ln becuz\">by the Midpoint Theorem, PQ ∥ AC and PQ = AC/2.</span>\n<span class=\"ln\">2. In △ADC, R and S are the midpoints of CD and DA.</span>\n<span class=\"ln becuz\">by the Midpoint Theorem, SR ∥ AC and SR = AC/2.</span>\n<span class=\"ln imp-step\">⇒ PQ ∥ SR and PQ = SR, because both are parallel to AC and equal to AC/2.</span>\n<span class=\"ln\">3. In △ABD, PS ∥ BD and PS = BD/2; in △CBD, QR ∥ BD and QR = BD/2</span>\n<span class=\"ln becuz\">by the Midpoint Theorem in each triangle.</span>\n<span class=\"ln arrow-step\">⇒ PQRS is a parallelogram (a pair of opposite sides equal and parallel).</span>\n<span class=\"ln\">4. Nothing in steps 1–3 used convexity: the Midpoint Theorem was applied only to the four triangles formed by the diagonals, and each of those is an ordinary (planar, non-degenerate) triangle.</span>\n<span class=\"ln becuz\">the theorem needs only a triangle and the midpoints of two of its sides,</span>\n<span class=\"ln indent\">so the proof goes through unchanged for non-convex and for self-intersecting quadrilaterals.</span>\n<span class=\"ln tiny-gap\">(ii) When does PQRS become one segment?</span>\n<span class=\"ln\">1. From (i), PQ ∥ AC ∥ SR and PS ∥ BD ∥ QR.</span>\n<span class=\"ln\">2. Suppose AC ∥ BD.</span>\n<span class=\"ln becuz\">then PQ ∥ AC ∥ BD ∥ QR, and PQ and QR share the point Q,</span>\n<span class=\"ln indent\">so P, Q, R lie on one straight line (there is only one line through Q parallel to AC);</span>\n<span class=\"ln indent\">similarly S lies on that same line because SR ∥ PQ passes through R.</span>\n<span class=\"ln imp-step\">⇒ all four midpoints are collinear, so the parallelogram PQRS collapses to the single segment PR (or QS).</span>\n<span class=\"ln tiny-gap\">(iii) Non-planar ABCD.</span>\n<span class=\"ln\">1. In △ABC and △ADC the three vertices of each triangle always lie in one plane</span>\n<span class=\"ln becuz\">any three non-collinear points determine a unique plane.</span>\n<span class=\"ln\">2. Hence PQ ∥ AC, PQ = AC/2 and SR ∥ AC, SR = AC/2 still hold by the Midpoint Theorem in each of those planar triangles.</span>\n<span class=\"ln imp-step\">⇒ PQ and SR are equal and parallel, so they lie in one plane; therefore P, Q, R, S are coplanar and PQRS is a planar parallelogram.</span>\n<span class=\"ln becuz\">a pair of equal and parallel segments always lies in a single plane, and a quadrilateral with one pair of opposite sides equal and parallel is a parallelogram.</span>\n<span class=\"ln\"><span class=\"box\">(i) Yes — the theorem holds for non-convex and self-intersecting quadrilaterals. (ii) PQRS becomes a segment exactly when AC ∥ BD. (iii) Yes — in space the four midpoints stay coplanar and form a parallelogram</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q14",
            "number": "14",
            "isHard": false,
            "text": "Let P, Q, R, S be four points on sides AB, BC, CD and DA respectively of a quadrilateral ABCD. Suppose PQRS is a parallelogram. Must P, Q, R and S be midpoints of the respective sides? This can be considered a possible converse question to Theorem 9.",
            "answer": {
              "answerKey": "No. In a square of side 4, choosing each point one unit from the next corner produces a smaller square PQRS, although no chosen point is a midpoint.",
              "schoolMethod": "<div class=\"diagram\"><svg viewbox=\"0 0 260 260\" width=\"240\">\n<polygon class=\"svgline\" fill=\"none\" points=\"40,40 220,40 220,220 40,220\"></polygon>\n<polygon class=\"svgline\" points=\"70,40 220,70 190,220 40,190\"></polygon>\n<text class=\"svglabel\" x=\"24\" y=\"34\">A</text>\n<text class=\"svglabel\" x=\"226\" y=\"34\">B</text>\n<text class=\"svglabel\" x=\"226\" y=\"238\">C</text>\n<text class=\"svglabel\" x=\"24\" y=\"238\">D</text>\n<text class=\"svglabel\" font-size=\"12\" x=\"62\" y=\"32\">P</text>\n<text class=\"svglabel\" font-size=\"12\" x=\"224\" y=\"80\">Q</text>\n<text class=\"svglabel\" font-size=\"12\" x=\"186\" y=\"238\">R</text>\n<text class=\"svglabel\" font-size=\"12\" x=\"30\" y=\"186\">S</text>\n<text class=\"svglabel\" font-size=\"11\" x=\"118\" y=\"130\">PQRS</text>\n</svg></div>\n<span class=\"ln given\">Given: P, Q, R, S are points on the sides AB, BC, CD, DA of quadrilateral ABCD and PQRS is a parallelogram.</span>\n<span class=\"ln tiny-gap\">To find: must P, Q, R, S be the midpoints?</span>\n<span class=\"ln tiny-gap\">Counterexample:</span>\n<span class=\"ln\">1. Take ABCD to be a square of side 4 with A(0,0), B(4,0), C(4,4), D(0,4).</span>\n<span class=\"ln\">2. Let P be on AB with AP = 1, Q on BC with BQ = 1, R on CD with CR = 1, S on DA with DS = 1.</span>\n<span class=\"ln becuz\">each point is taken one unit from the next corner, going round the square,</span>\n<span class=\"ln imp-step\">⇒ PB = QC = RD = SA = 4 − 1 = 3.</span>\n<span class=\"ln\">3. None of P, Q, R, S is a midpoint</span>\n<span class=\"ln becuz\">a midpoint of a side of length 4 would be 2 units from each corner, and 1 ≠ 2.</span>\n<span class=\"ln\">4. In the four right triangles △SAP, △PBQ, △QCR, △RDS:</span>\n<span class=\"ln indent\">SA = PB = QC = RD = 3 and AP = BQ = CR = DS = 1, and each included angle is 90°.</span>\n<span class=\"ln becuz\">every interior angle of a square is a right angle, so the triangles are congruent by SAS,</span>\n<span class=\"ln imp-step\">⇒ PQ = QR = RS = SP (CPCT).</span>\n<span class=\"ln\">5. In right △PBQ, ∠BPQ + ∠BQP = 90°</span>\n<span class=\"ln becuz\">the acute angles of a right triangle are complementary.</span>\n<span class=\"ln\">6. ∠APS = ∠BQP (CPCT from step 4), so ∠APS + ∠BPQ = 90°.</span>\n<span class=\"ln becuz\">substituting ∠BQP for ∠APS in step 5.</span>\n<span class=\"ln imp-step\">⇒ ∠SPQ = 180° − (∠APS + ∠BPQ) = 180° − 90° = 90°</span>\n<span class=\"ln becuz\">A–P–B is a straight line, so the angles at P on it add to 180°.</span>\n<span class=\"ln\">7. The same argument at Q, R and S gives ∠PQR = ∠QRS = ∠RSP = 90°.</span>\n<span class=\"ln arrow-step\">⇒ PQRS is a square, hence a parallelogram, although none of P, Q, R, S is a midpoint.</span>\n<span class=\"ln\"><span class=\"box\">No — the converse is false: in a square of side 4 the points at distance 1 from the corners form a square PQRS, yet no chosen point is a midpoint</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q15",
            "number": "15",
            "isHard": false,
            "text": "(i) Complete the following proof of the Midpoint Theorem. Extend segment PQ beyond Q until point S. By how much should we extend PQ?\n\nIt would be good to be able to prove that ΔAPQ ≅ ΔCSQ. (Why?) Use this as a guide to specify the location of S and then complete this proof.\n\n(ii) Give a similar proof of the converse of the Midpoint Theorem (Theorem 7). Start by extending PQ up to a suitable point S.\n\n![ch12-end-q15-fig12-41](/figs/maths-0904ch12-end-q15-fig12-41.png)",
            "answer": {
              "answerKey": "(i) Extend to S so that QS=PQ; then △APQ≅△CSQ and PBCS is a parallelogram. (ii) For the converse, extend to S so that PS=BC; again PBCS is a parallelogram and Q is the midpoint of AC.",
              "schoolMethod": "<span class=\"ln given\">Given: △ABC with P the midpoint of AB and Q the midpoint of AC.</span>\n<span class=\"ln tiny-gap\">(i) To prove: PQ ∥ BC and PQ = BC/2 (the Midpoint Theorem), by extending PQ beyond Q to a point S.</span>\n<span class=\"ln\">1. Extend PQ beyond Q to S so that QS = PQ, and join C to S.</span>\n<span class=\"ln becuz\">with Q the midpoint of PS, the two triangles △APQ and △CSQ will have two equal sides and the included angle.</span>\n<span class=\"ln\">2. In △APQ and △CSQ: AQ = CQ (Q is the midpoint of AC), ∠AQP = ∠CQS (vertically opposite angles), PQ = SQ (construction).</span>\n<span class=\"ln becuz\">by the SAS congruence criterion, △APQ ≅ △CSQ with the correspondence A ↔ C, P ↔ S, Q ↔ Q.</span>\n<span class=\"ln imp-step\">3. ⇒ AP = CS and ∠APQ = ∠CSQ (CPCT).</span>\n<span class=\"ln\">4. ∠APQ = ∠CSQ are alternate interior angles for the transversal PS cutting the lines AB and CS.</span>\n<span class=\"ln becuz\">equal alternate interior angles imply the lines are parallel,</span>\n<span class=\"ln arrow-step\">⇒ AB ∥ CS, and in particular PB ∥ CS.</span>\n<span class=\"ln\">5. AP = PB (P is the midpoint of AB) and AP = CS (step 3), so PB = CS.</span>\n<span class=\"ln becuz\">a quadrilateral with one pair of opposite sides equal and parallel is a parallelogram,</span>\n<span class=\"ln imp-step\">⇒ PBCS is a parallelogram.</span>\n<span class=\"ln\">6. ⇒ PS ∥ BC and PS = BC</span>\n<span class=\"ln becuz\">opposite sides of a parallelogram are equal and parallel.</span>\n<span class=\"ln\">7. PS = PQ + QS = 2PQ</span>\n<span class=\"ln becuz\">QS = PQ by construction.</span>\n<span class=\"ln arrow-step\">⇒ 2PQ = BC, so PQ = BC/2, and PQ ∥ BC because Q lies on PS.</span>\n<span class=\"ln\"><span class=\"box\">(i) Extend PQ to S with QS = PQ: △APQ ≅ △CSQ, PBCS is a parallelogram, hence PQ ∥ BC and PQ = BC/2</span> <span class=\"ans-tag\">Ans.</span></span>\n<hr class=\"sep\">\n<span class=\"ln tiny-gap\">(ii) To prove the converse (Theorem 7): P is the midpoint of AB, PQ ∥ BC meets AC at Q ⇒ Q is the midpoint of AC.</span>\n<span class=\"ln\">1. Extend PQ beyond Q to S so that PS = BC, and join C to S.</span>\n<span class=\"ln becuz\">the extension keeps PS on the line PQ, which is parallel to BC.</span>\n<span class=\"ln\">2. PS ∥ BC (collinear segments lie on the same line) and PS = BC (construction).</span>\n<span class=\"ln becuz\">a quadrilateral with one pair of opposite sides equal and parallel is a parallelogram,</span>\n<span class=\"ln imp-step\">⇒ PBCS is a parallelogram.</span>\n<span class=\"ln\">3. ⇒ CS = PB and CS ∥ PB</span>\n<span class=\"ln becuz\">opposite sides of a parallelogram are equal and parallel.</span>\n<span class=\"ln\">4. AP = PB (P is the midpoint of AB), so AP = CS and AP ∥ CS.</span>\n<span class=\"ln becuz\">both AP and PB lie on the same line AB.</span>\n<span class=\"ln\">5. In △APQ and △CSQ: ∠PAQ = ∠SCQ (alternate interior angles, AP ∥ CS with transversal AC), AP = CS (step 4), ∠APQ = ∠CSQ (alternate interior angles, AP ∥ CS with transversal PS).</span>\n<span class=\"ln becuz\">by the ASA congruence criterion, △APQ ≅ △CSQ with the correspondence A ↔ C, P ↔ S, Q ↔ Q.</span>\n<span class=\"ln imp-step\">6. ⇒ AQ = CQ (CPCT).</span>\n<span class=\"ln arrow-step\">∴ Q is the midpoint of AC.</span>\n<span class=\"ln\"><span class=\"box\">(ii) Extend PQ to S with PS = BC: PBCS is a parallelogram, △APQ ≅ △CSQ (ASA), so AQ = CQ — i.e. Q is the midpoint of AC</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q16",
            "number": "16",
            "isHard": true,
            "text": "Review all the properties of a rhombus/rectangle/square that you proved in Grade 8. Formulate a converse of each. Decide if the converse is true. There are many possibilities here!",
            "answer": {
              "answerKey": "Examples: (a) diagonals bisecting each other at right angles ⇒ rhombus (true); (b) diagonals bisecting the angles ⇒ rhombus (true); (c) perpendicular diagonals ⇒ rhombus (false); (d) equal diagonals ⇒ rectangle (false in general); (e) equal, bisecting diagonals ⇒ rectangle (true); (f) equal perpendicular diagonals ⇒ square (false in general); (g) equal, perpendicular diagonals that bisect each other ⇒ square (true).",
              "schoolMethod": "<div class=\"diagram\"><svg viewbox=\"0 0 330 150\" width=\"320\">\n<polygon class=\"svgline\" fill=\"none\" points=\"30,90 150,20 270,90 150,120\"></polygon>\n<line class=\"svgdash\" x1=\"30\" y1=\"90\" x2=\"270\" y2=\"90\"></line>\n<line class=\"svgdash\" x1=\"150\" y1=\"20\" x2=\"150\" y2=\"120\"></line>\n<text class=\"svglabel\" x=\"14\" y=\"86\">P</text>\n<text class=\"svglabel\" x=\"142\" y=\"14\">Q</text>\n<text class=\"svglabel\" x=\"276\" y=\"86\">R</text>\n<text class=\"svglabel\" x=\"142\" y=\"140\">S</text>\n<text class=\"svglabel\" font-size=\"10\" x=\"76\" y=\"108\">kite: PR ⊥ QS</text>\n<polygon class=\"svgline\" fill=\"none\" points=\"200,40 300,40 310,120 190,120\"></polygon>\n<line class=\"svgdash\" x1=\"200\" y1=\"40\" x2=\"310\" y2=\"120\"></line>\n<line class=\"svgdash\" x1=\"300\" y1=\"40\" x2=\"190\" y2=\"120\"></line>\n<text class=\"svglabel\" x=\"186\" y=\"36\">W</text>\n<text class=\"svglabel\" x=\"304\" y=\"36\">X</text>\n<text class=\"svglabel\" x=\"316\" y=\"136\">Y</text>\n<text class=\"svglabel\" x=\"176\" y=\"136\">Z</text>\n<text class=\"svglabel\" font-size=\"10\" x=\"216\" y=\"86\">WY = XZ</text>\n</svg></div>\n<span class=\"ln given\">Given: the properties of a rhombus, a rectangle and a square proved in Grade 8.</span>\n<span class=\"ln tiny-gap\">To do: write converses of those properties and decide whether each converse is true.</span>\n<span class=\"ln tiny-gap\">Rhombus:</span>\n<span class=\"ln\">(a) If the diagonals of a quadrilateral bisect each other at right angles, then it is a rhombus.</span>\n<span class=\"ln becuz\">bisecting diagonals make it a parallelogram, and in the two triangles about the crossing the sides are equal by SAS (common side = half diagonal, the other halves equal, included angle 90°), so all four sides are equal — TRUE.</span>\n<span class=\"ln\">(b) If both diagonals of a quadrilateral bisect its interior angles, then it is a rhombus.</span>\n<span class=\"ln becuz\">the diagonal is a common side and the bisected angles give equal angles by ASA in △ABC and △ADC, hence AB = AD and CB = CD, and repeating with the other diagonal gives all sides equal — TRUE.</span>\n<span class=\"ln\">(c) If the diagonals of a quadrilateral are perpendicular, then it is a rhombus.</span>\n<span class=\"ln becuz\">a kite with PQ = PS = 5 cm and RQ = RS = 8 cm has PR ⊥ QS, yet PQ ≠ RQ — FALSE (counterexample).</span>\n<span class=\"ln tiny-gap\">Rectangle:</span>\n<span class=\"ln\">(d) If the diagonals of a quadrilateral are equal, then it is a rectangle.</span>\n<span class=\"ln becuz\">an isosceles trapezium with bases 6 cm and 10 cm and legs 5 cm has equal diagonals (each = √(21 + 64) = √85 cm) but is not a rectangle — FALSE (counterexample).</span>\n<span class=\"ln\">(e) If the diagonals of a quadrilateral are equal and bisect each other, then it is a rectangle.</span>\n<span class=\"ln becuz\">bisecting diagonals give a parallelogram, and in a parallelogram equal diagonals make triangles ABC and DCB congruent by SSS, so ∠B = ∠C; co-interior angles between AB and DC give ∠B + ∠C = 180°, hence every angle is 90° — TRUE.</span>\n<span class=\"ln\">(f) If all four interior angles of a quadrilateral are equal, then it is a rectangle.</span>\n<span class=\"ln becuz\">the angle sum is 360°, so each angle = 360°/4 = 90° — TRUE.</span>\n<span class=\"ln tiny-gap\">Square:</span>\n<span class=\"ln\">(g) If the diagonals of a quadrilateral are equal, perpendicular and bisect each other, then it is a square.</span>\n<span class=\"ln becuz\">equal bisecting diagonals make it a rectangle (part (e)) and perpendicular bisecting diagonals make it a rhombus (part (a)), and a figure that is both is a square — TRUE.</span>\n<span class=\"ln\">(h) If a quadrilateral has all four sides equal and all four angles equal, then it is a square.</span>\n<span class=\"ln becuz\">equal sides give a rhombus and equal angles give a rectangle (part (f)), hence a square — TRUE.</span>\n<span class=\"ln\">(i) If the diagonals of a quadrilateral are equal and perpendicular, then it is a square.</span>\n<span class=\"ln becuz\">take a kite with perpendicular diagonals PR = QS = 10 cm meeting at O with OP = OR = 5 cm, OQ = 3 cm, OS = 7 cm; then PQ = QR = √(5² + 3²) = √34 cm and RS = SP = √(5² + 7²) = √74 cm, so the sides are not all equal although the diagonals are equal and perpendicular — FALSE (counterexample).</span>\n<span class=\"ln\"><span class=\"box\">Rhombus: (a) true, (b) true, (c) false. Rectangle: (d) false, (e) true, (f) true. Square: (g) true, (h) true, (i) false</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q17",
            "number": "17",
            "isHard": true,
            "text": "Show that the sum of angles of a non-planar quadrilateral is always less than 360°. Can you find a non-planar quadrilateral ABCD for which ∠A + ∠B + ∠C + ∠D = 2°?\n\n(Hint: Think of a diagonal, say AC, as a hinge around which triangles ABC and ADC can rotate.) What happens to each angle of ABCD as you do this rotation?",
            "answer": {
              "answerKey": "For a genuinely folded quadrilateral, the angle sum is less than 360°. Yes; by choosing two very thin triangles and continuously rotating one about AC, the sum can be made exactly 2°.",
              "schoolMethod": "<div class=\"diagram\"><svg viewbox=\"0 0 300 170\" width=\"290\">\n<line class=\"svgline\" x1=\"60\" y1=\"40\" x2=\"60\" y2=\"140\"></line>\n<line class=\"svgline\" x1=\"60\" y1=\"40\" x2=\"230\" y2=\"70\"></line>\n<line class=\"svgline\" x1=\"60\" y1=\"140\" x2=\"230\" y2=\"110\"></line>\n<line class=\"svgline\" x1=\"60\" y1=\"40\" x2=\"170\" y2=\"20\"></line>\n<line class=\"svgline\" x1=\"60\" y1=\"140\" x2=\"170\" y2=\"160\"></line>\n<line class=\"svgline\" x1=\"170\" y1=\"20\" x2=\"170\" y2=\"160\"></line>\n<text class=\"svglabel\" x=\"44\" y=\"36\">A</text>\n<text class=\"svglabel\" x=\"44\" y=\"158\">C</text>\n<text class=\"svglabel\" x=\"234\" y=\"74\">B</text>\n<text class=\"svglabel\" x=\"234\" y=\"114\">D</text>\n<text class=\"svglabel\" font-size=\"11\" x=\"120\" y=\"100\">hinge AC</text>\n</svg></div>\n<span class=\"ln given\">Given: a non-planar quadrilateral ABCD; the diagonal AC is a hinge joining the rigid triangles ABC and ADC.</span>\n<span class=\"ln tiny-gap\">To prove: (i) ∠A + ∠B + ∠C + ∠D &lt; 360°; (ii) decide whether the sum can be 2°.</span>\n<span class=\"ln tiny-gap\">Proof:</span>\n<span class=\"ln\">(i) 1. In △ABC: ∠BAC + ∠B + ∠BCA = 180°</span>\n<span class=\"ln becuz\">the angle sum of a triangle is 180°.</span>\n<span class=\"ln\">2. In △ADC: ∠DAC + ∠D + ∠DCA = 180°</span>\n<span class=\"ln becuz\">the angle sum of a triangle is 180°.</span>\n<span class=\"ln\">3. Adding: (∠BAC + ∠DAC) + ∠B + (∠BCA + ∠DCA) + ∠D = 360°</span>\n<span class=\"ln becuz\">adding equals to equals preserves equality.</span>\n<span class=\"ln\">4. As △ADC is rotated out of the plane of △ABC about the hinge AC, the angles ∠B and ∠D do not change.</span>\n<span class=\"ln becuz\">each of them belongs to a rigid triangle whose side lengths never change,</span>\n<span class=\"ln indent\">so ∠B and ∠D are fixed during the whole rotation.</span>\n<span class=\"ln\">5. At the vertex A the rays AB, AC, AD are no longer in one plane once the figure is folded.</span>\n<span class=\"ln becuz\">the angle between AB and AD then becomes smaller than the flat sum ∠BAC + ∠DAC (the shortest way from ray AB to ray AD no longer passes through AC),</span>\n<span class=\"ln imp-step\">⇒ ∠A = ∠BAD &lt; ∠BAC + ∠DAC; likewise ∠C = ∠BCD &lt; ∠BCA + ∠DCA.</span>\n<span class=\"ln\">6. ∠A + ∠B + ∠C + ∠D &lt; (∠BAC + ∠DAC) + ∠B + (∠BCA + ∠DCA) + ∠D = 360°</span>\n<span class=\"ln becuz\">the two strict inequalities of step 5 are added to the fixed terms ∠B and ∠D of step 3.</span>\n<span class=\"ln arrow-step\">⇒ for every genuinely non-planar quadrilateral the angle sum is strictly less than 360°.</span>\n<span class=\"ln tiny-gap\">(ii) Can the sum be 2°?</span>\n<span class=\"ln\">1. Choose two very thin congruent triangles ABC and ADC on the common base AC, with ∠B = ∠D = 0.5°.</span>\n<span class=\"ln becuz\">each is isosceles with the base angles (180° − 0.5°)/2 = 89.75°.</span>\n<span class=\"ln\">2. Flat position: the figure is a planar quadrilateral, so ∠A + ∠B + ∠C + ∠D = 360°</span>\n<span class=\"ln becuz\">the angle sum of any planar quadrilateral is 360° (here ∠A = ∠C = 179.5°).</span>\n<span class=\"ln\">3. Fully folded position: D falls on B, so the rays AB and AD coincide and so do CB and CD.</span>\n<span class=\"ln becuz\">the two triangles then overlap exactly,</span>\n<span class=\"ln indent\">⇒ ∠A = 0° and ∠C = 0°, giving the sum 0° + 0.5° + 0° + 0.5° = 1°.</span>\n<span class=\"ln\">4. While the dihedral angle decreases continuously from 180° to 0°, ∠B and ∠D stay at 0.5° and ∠A, ∠C decrease continuously.</span>\n<span class=\"ln becuz\">rotation about the hinge is continuous, so every angle varies continuously,</span>\n<span class=\"ln imp-step\">⇒ the sum varies continuously from 360° down to 1°.</span>\n<span class=\"ln\">5. 1° &lt; 2° &lt; 360°, so by the intermediate value property the sum takes the value 2° at some position.</span>\n<span class=\"ln becuz\">a continuous function takes every value between two of its values; and at that position the figure is folded out of the plane, so it is non-planar.</span>\n<span class=\"ln arrow-step\">∴ a non-planar ABCD with ∠A + ∠B + ∠C + ∠D = 2° exists.</span>\n<span class=\"ln\"><span class=\"box\">The angle sum of a non-planar quadrilateral is always &lt; 360° (∠B, ∠D stay fixed while ∠A, ∠C decrease), and 2° is attainable by folding two very thin triangles continuously</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q18",
            "number": "18",
            "isHard": true,
            "text": "Let us see a third method to tile the plane using a 4-gon.\n\nFocus on only two coloured copies of SOME sharing a vertex. What do you see? It appears that each 4-gon is just a shifted copy of the other. Let us see exactly how. Draw two copies of SOME as shown in Fig. 12.42 so that the diagonals EO and E'O' are collinear with O = E'. Now place a cutout of one copy on top of SOME with diagonal EO drawn on it. Slide this cutout so that segment EO moves along EO' until EO matches E'O'. Verify that your cutout exactly matches S'O'ME'.\n\n(i) Prove the exact match of SOME with S'O'ME' using four parallelograms.\n\n(ii) Follow the described procedure along each diagonal of the starting coloured 4-gon in both directions to get 4 new 4-gons. Using these 4 copies, repeat the procedure 4 more times to place 4 new copies, resulting in a 3 by 3 grid of 9 copies exactly like the 9 coloured copies in Fig. 12.42. These 9 copies meet each other only at vertices and once again the blank spaces among them also form 4-gons congruent to SOME!\n\n![ch12-end-q18-fig12-42](/figs/maths-0904ch12-end-q18-fig12-42.png)",
            "answer": {
              "answerKey": "Sliding by the vector from E to O produces an exact translated copy; four parallelograms establish the matching sides. Repetition along both diagonals makes a grid with congruent quadrilaterals and congruent gaps.",
              "schoolMethod": "<span class=\"ln given\">Given: two copies SOME and S′O′M′E′ of a quadrilateral placed so that the diagonals EO and E′O′ are collinear with O = E′; a cutout of SOME is slid along the line of the diagonals until EO matches E′O′.</span>\n<span class=\"ln tiny-gap\">To prove: (i) the slid copy coincides exactly with S′O′M′E′, using four parallelograms; (ii) repeating the procedure gives a 3 × 3 grid of 9 copies with congruent 4-gon gaps.</span>\n<span class=\"ln tiny-gap\">Proof:</span>\n<span class=\"ln\">(i) 1. Sliding by the vector from E to O moves every point of the cutout by the same vector.</span>\n<span class=\"ln becuz\">a translation displaces all points by one common vector,</span>\n<span class=\"ln imp-step\">⇒ SS′ ∥ EO and SS′ = EO, and likewise MM′ ∥ EO with MM′ = EO; also EE′ = OO′ = EO.</span>\n<span class=\"ln\">2. Quadrilateral SES′E′: EE′ = SS′ and EE′ ∥ SS′.</span>\n<span class=\"ln becuz\">one pair of opposite sides equal and parallel makes a parallelogram,</span>\n<span class=\"ln indent\">⇒ SES′E′ is a parallelogram, so S′E′ = SE and S′E′ ∥ SE.</span>\n<span class=\"ln\">3. Quadrilateral OSS′O′: SS′ = OO′ and SS′ ∥ OO′ (both equal and parallel to EO).</span>\n<span class=\"ln becuz\">the same reason, so OSS′O′ is a parallelogram,</span>\n<span class=\"ln indent\">⇒ S′O′ = SO and S′O′ ∥ SO.</span>\n<span class=\"ln\">4. Quadrilateral EMM′E′: EE′ = MM′ and EE′ ∥ MM′ (both equal and parallel to EO).</span>\n<span class=\"ln becuz\">the same reason, so EMM′E′ is a parallelogram,</span>\n<span class=\"ln indent\">⇒ M′E′ = ME and M′E′ ∥ ME.</span>\n<span class=\"ln\">5. Quadrilateral OMM′O′: OO′ = MM′ and OO′ ∥ MM′.</span>\n<span class=\"ln becuz\">the same reason, so OMM′O′ is a parallelogram,</span>\n<span class=\"ln indent\">⇒ O′M′ = OM and O′M′ ∥ OM.</span>\n<span class=\"ln imp-step\">6. Hence all four sides of SOME match the four sides of S′O′M′E′ (steps 2–5), and the diagonals match too because a translation preserves lengths (E′O′ = EO and S′M′ = SM).</span>\n<span class=\"ln becuz\">a translation is a rigid motion, so distances and angles are preserved,</span>\n<span class=\"ln arrow-step\">⇒ S′O′M′E′ coincides exactly with SOME.</span>\n<span class=\"ln tiny-gap\">(ii) The 3 × 3 grid.</span>\n<span class=\"ln\">1. Repeat the slide along each diagonal of the starting copy, in both directions.</span>\n<span class=\"ln becuz\">the slides are by the vectors EO and by the vector of the other diagonal SM; adding these vectors repeatedly generates a lattice, and vector addition is commutative,</span>\n<span class=\"ln indent\">so the copies fit together without overlap and meet only at vertices.</span>\n<span class=\"ln\">2. From these, slide again to place four more copies, then four more, giving 3 × 3 = 9 copies.</span>\n<span class=\"ln\">3. Every blank region left among four neighbouring copies is bounded by four segments that are translates of the sides of SOME.</span>\n<span class=\"ln becuz\">each edge of a gap is an edge of some copy shifted by a combination of the two diagonal vectors,</span>\n<span class=\"ln indent\">so the gap has the same side lengths and the same angles as SOME, in order.</span>\n<span class=\"ln arrow-step\">⇒ each gap is a 4-gon congruent to SOME, and the copies plus gaps cover the plane exactly.</span>\n<span class=\"ln\"><span class=\"box\">(i) The four parallelograms SES′E′, OSS′O′, EMM′E′, OMM′O′ show the two 4-gons match exactly. (ii) Repeating the slide gives a 3 × 3 grid of 9 copies whose gaps are 4-gons congruent to SOME</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q19",
            "number": "19",
            "isHard": true,
            "text": "Is there a 4-gon with given side lengths?\n\n(i) Recall the following fact about triangles and check it by construction. For given positive numbers a, b, c, is there a triangle whose sides have these lengths? The answer is Yes exactly when the sum of any two numbers is greater than the third. If we arrange the numbers in increasing order (suppose a ≤ b ≤ c), then this amounts to requiring a + b > c. (Hint: Start by drawing a segment of length c.)\n\n(ii) Suppose a 4-gon has 2, 5, 11 as three side lengths. Can the length of the fourth side be 100? Can it be 10? Can it be 1? What are the possible lengths of the fourth side?\n\n(iii) For given positive numbers a, b, c, d, how will you decide if there is a 4-gon whose sides have these lengths?",
            "answer": {
              "answerKey": "(i) A triangle exists exactly when a+b>c. (ii) 100: no; 10: yes; 1: no; possible fourth side x satisfies 4<x<18. (iii) The longest side must be shorter than the sum of the other three.",
              "schoolMethod": "<div class=\"diagram\"><svg viewbox=\"0 0 330 120\" width=\"320\">\n<line class=\"svgline\" x1=\"30\" y1=\"60\" x2=\"200\" y2=\"60\"></line>\n<line class=\"svgline\" x1=\"30\" y1=\"60\" x2=\"130\" y2=\"20\"></line>\n<line class=\"svgline\" x1=\"130\" y1=\"20\" x2=\"200\" y2=\"60\"></line>\n<text class=\"svglabel\" font-size=\"11\" x=\"70\" y=\"46\">b</text>\n<text class=\"svglabel\" font-size=\"11\" x=\"160\" y=\"46\">a</text>\n<text class=\"svglabel\" font-size=\"11\" x=\"106\" y=\"82\">c</text>\n<line class=\"svgline\" x1=\"30\" y1=\"100\" x2=\"70\" y2=\"100\"></line>\n<line class=\"svgline\" x1=\"70\" y1=\"100\" x2=\"200\" y2=\"100\"></line>\n<line class=\"svgline\" x1=\"200\" y1=\"100\" x2=\"270\" y2=\"100\"></line>\n<text class=\"svglabel\" font-size=\"11\" x=\"26\" y=\"118\">x = 4</text>\n<text class=\"svglabel\" font-size=\"11\" x=\"266\" y=\"118\">x = 18</text>\n<text class=\"svglabel\" font-size=\"11\" x=\"104\" y=\"94\">2, 5, 11 flat</text>\n</svg></div>\n<span class=\"ln given\">Given: (i) positive numbers a, b, c; (ii) three sides of a 4-gon 2, 5, 11; (iii) four positive numbers a, b, c, d.</span>\n<span class=\"ln tiny-gap\">To find: (i) when a triangle with sides a, b, c exists; (ii) whether the fourth side can be 100, 10 or 1 and the possible range; (iii) the condition for a 4-gon.</span>\n<span class=\"ln tiny-gap\">Solution:</span>\n<span class=\"ln\">(i) 1. Draw a segment of length c. With centre at its two ends draw circles of radii a and b.</span>\n<span class=\"ln\">2. The circles meet at a point off the segment exactly when a + b &gt; c</span>\n<span class=\"ln becuz\">the two radii must reach each other; a + b = c gives the single degenerate point on the segment, and a + b &lt; c gives no meeting point at all.</span>\n<span class=\"ln\">3. Order the numbers a ≤ b ≤ c. Then a + c &gt; b and b + c &gt; a hold automatically (adding a positive number to c).</span>\n<span class=\"ln becuz\">only a + b &gt; c can fail,</span>\n<span class=\"ln arrow-step\">⇒ a triangle exists if and only if a + b &gt; c.</span>\n<span class=\"ln\">(ii) Let the fourth side be x.</span>\n<span class=\"ln\">1. The longest side must be shorter than the sum of the other three</span>\n<span class=\"ln becuz\">otherwise the three remaining sides, laid end to end, could not reach from one end of the longest side to the other.</span>\n<span class=\"ln\">2. If 11 is the longest: 11 &lt; 2 + 5 + x ⇒ x &gt; 4.</span>\n<span class=\"ln becuz\">subtracting 7 from both sides of 11 &lt; 7 + x.</span>\n<span class=\"ln\">3. If x is the longest: x &lt; 2 + 5 + 11 = 18.</span>\n<span class=\"ln becuz\">the same rule with x as the longest side.</span>\n<span class=\"ln imp-step\">⇒ 4 &lt; x &lt; 18.</span>\n<span class=\"ln\">4. Check: x = 100 gives 100 &gt; 18, so no; x = 10 lies in 4 &lt; 10 &lt; 18, so yes; x = 1 gives 1 &lt; 4, so no.</span>\n<span class=\"ln becuz\">each value is tested against the range 4 &lt; x &lt; 18.</span>\n<span class=\"ln\">(iii) For four positive numbers a ≤ b ≤ c ≤ d:</span>\n<span class=\"ln\">A quadrilateral with these sides exists exactly when d &lt; a + b + c.</span>\n<span class=\"ln becuz\">necessity: the three shorter sides must form a broken path joining the ends of the longest side, so their total must exceed it;</span>\n<span class=\"ln indent\">sufficiency: choose a diagonal length that satisfies the triangle inequality with both pairs of sides, build the two triangles on opposite sides of it, and they form the required quadrilateral.</span>\n<span class=\"ln arrow-step\">⇒ the condition is that the longest side be shorter than the sum of the other three.</span>\n<span class=\"ln\"><span class=\"box\">(i) a + b &gt; c (with a ≤ b ≤ c). (ii) 100: no; 10: yes; 1: no; the fourth side x must satisfy 4 &lt; x &lt; 18. (iii) The longest side must be shorter than the sum of the other three</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q20",
            "number": "20",
            "isHard": true,
            "text": "Counting diagonals of a polygon.\n\n(i) How should we define a diagonal of an n-gon? How many diagonals does an n-gon have? Make a table for small values of n. A 3-gon has no diagonals. A 4-gon has 2. How many diagonals does a 5-gon have? A 6-gon? Try to find a pattern and guess the answers for n = 7 and n = 8. Check your guesses by systematic counting.\n\n(ii) Can you guess a formula for the number of diagonals? How many diagonals get added when we increase the number of sides by 1? Can you now justify why the formula you guessed is true for all n?",
            "answer": {
              "answerKey": "Counts for n=3,4,5,6,7,8 are 0,2,5,9,14,20. D(n)=$\\dfrac{n(n-3)}{2}$, and adding one side to an n-gon adds n−1 diagonals.",
              "schoolMethod": "<div class=\"diagram\"><svg viewbox=\"0 0 330 150\" width=\"320\">\n<polygon class=\"svgline\" fill=\"none\" points=\"20,40 100,40 115,110 5,110\"></polygon>\n<line class=\"svgdash\" x1=\"20\" y1=\"40\" x2=\"115\" y2=\"110\"></line>\n<line class=\"svgdash\" x1=\"100\" y1=\"40\" x2=\"5\" y2=\"110\"></line>\n<polygon class=\"svgline\" fill=\"none\" points=\"170,80 200,30 260,45 250,110 185,115\"></polygon>\n<line class=\"svgdash\" x1=\"170\" y1=\"80\" x2=\"260\" y2=\"45\"></line>\n<line class=\"svgdash\" x1=\"170\" y1=\"80\" x2=\"250\" y2=\"110\"></line>\n<line class=\"svgdash\" x1=\"200\" y1=\"30\" x2=\"250\" y2=\"110\"></line>\n<line class=\"svgdash\" x1=\"200\" y1=\"30\" x2=\"185\" y2=\"115\"></line>\n<line class=\"svgdash\" x1=\"260\" y1=\"45\" x2=\"185\" y2=\"115\"></line>\n<text class=\"svglabel\" font-size=\"10\" x=\"30\" y=\"132\">n = 4: 2 diagonals</text>\n<text class=\"svglabel\" font-size=\"10\" x=\"176\" y=\"136\">n = 5: 5 diagonals</text>\n</svg></div>\n<span class=\"ln given\">Given: an n-sided polygon with n ≥ 3.</span>\n<span class=\"ln tiny-gap\">To find: (i) a definition of a diagonal and the number of diagonals for small n; (ii) a formula and its justification.</span>\n<span class=\"ln tiny-gap\">Solution:</span>\n<span class=\"ln\">(i) Definition: a diagonal of an n-gon is a line segment joining two non-adjacent vertices.</span>\n<span class=\"ln becuz\">segments joining adjacent vertices are the sides of the polygon, not diagonals.</span>\n<span class=\"ln\">Counting: n = 3 → 0; n = 4 → 2; n = 5 → 5; n = 6 → 9; n = 7 → 14; n = 8 → 20.</span>\n<span class=\"ln becuz\">the counts follow from the pattern: each new vertex joins to all earlier vertices except itself and its two neighbours, and the side between its two neighbours becomes a new diagonal,</span>\n<span class=\"ln indent\">so the increases are 2, 3, 4, 5, 6 … starting from 0: 0, 2, 5, 9, 14, 20.</span>\n<span class=\"ln\">(ii) 1. From each of the n vertices a diagonal can be drawn to n − 3 other vertices</span>\n<span class=\"ln becuz\">we must exclude the vertex itself and its two neighbours, i.e. 1 + 2 = 3 vertices.</span>\n<span class=\"ln\">2. Summing over all n vertices gives n(n − 3) diagonal ends.</span>\n<span class=\"ln becuz\">each vertex contributes n − 3 ends.</span>\n<span class=\"ln\">3. Every diagonal has two ends, so each diagonal has been counted twice.</span>\n<span class=\"ln becuz\">the segment AB is the same diagonal as BA.</span>\n<span class=\"ln imp-step\">⇒ D(n) = n(n − 3)/2.</span>\n<span class=\"ln\">4. Increasing the number of sides from n to n + 1:</span>\n<span class=\"ln indent\">D(n + 1) − D(n) = (n + 1)(n − 2)/2 − n(n − 3)/2</span>\n<span class=\"ln becuz\">substituting n + 1 into the formula and subtracting.</span>\n<span class=\"ln indent\">= [(n² − n − 2) − (n² − 3n)]/2 = (2n − 2)/2 = n − 1</span>\n<span class=\"ln becuz\">expanding both numerators over the common denominator and simplifying.</span>\n<span class=\"ln arrow-step\">⇒ each extra side adds n − 1 diagonals (the new vertex joins to n − 2 non-neighbours, plus the old side between its neighbours becomes a diagonal).</span>\n<span class=\"ln\"><span class=\"box\">Counts: 0, 2, 5, 9, 14, 20 for n = 3, 4, 5, 6, 7, 8; D(n) = n(n − 3)/2, and going from n to n + 1 sides adds n − 1 diagonals</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q21",
            "number": "21",
            "isHard": true,
            "text": "Sum of angles of a polygon. What is the sum of angles of a (planar non-self-intersecting) n-gon? We know that the answer is 180° for n = 3 and 360° for n = 4. Find the next few values. Then find a formula in terms of n and prove it.",
            "answer": {
              "answerKey": "The sums are 180°, 360°, 540°, 720°, 900°, 1080°, respectively; the general sum is (n−2)×180°.",
              "schoolMethod": "<div class=\"diagram\"><svg viewbox=\"0 0 300 150\" width=\"290\">\n<polygon class=\"svgline\" fill=\"none\" points=\"30,40 150,30 250,60 210,130 70,130\"></polygon>\n<line class=\"svgdash\" x1=\"30\" y1=\"40\" x2=\"250\" y2=\"60\"></line>\n<line class=\"svgdash\" x1=\"30\" y1=\"40\" x2=\"210\" y2=\"130\"></line>\n<text class=\"svglabel\" x=\"16\" y=\"36\">A</text>\n<text class=\"svglabel\" x=\"146\" y=\"22\">B</text>\n<text class=\"svglabel\" x=\"256\" y=\"58\">C</text>\n<text class=\"svglabel\" x=\"216\" y=\"146\">D</text>\n<text class=\"svglabel\" x=\"56\" y=\"146\">E</text>\n<text class=\"svglabel\" font-size=\"11\" x=\"140\" y=\"40\">△1</text>\n<text class=\"svglabel\" font-size=\"11\" x=\"140\" y=\"90\">△2</text>\n<text class=\"svglabel\" font-size=\"11\" x=\"96\" y=\"110\">△3</text>\n</svg></div>\n<span class=\"ln given\">Given: a planar non-self-intersecting n-gon (n ≥ 3) with n sides and n vertices.</span>\n<span class=\"ln tiny-gap\">To find: the angle sums for n = 3, 4, 5, 6, 7, 8, a formula in n, and its proof.</span>\n<span class=\"ln tiny-gap\">Solution:</span>\n<span class=\"ln\">n = 3: (3 − 2) × 180° = 180°</span>\n<span class=\"ln becuz\">a triangle is one triangle.</span>\n<span class=\"ln\">n = 4: (4 − 2) × 180° = 360°</span>\n<span class=\"ln becuz\">one diagonal splits it into 2 triangles.</span>\n<span class=\"ln\">n = 5: 3 × 180° = 540°; n = 6: 4 × 180° = 720°; n = 7: 5 × 180° = 900°; n = 8: 6 × 180° = 1080°</span>\n<span class=\"ln becuz\">for a convex polygon the diagonals from one vertex give 3, 4, 5 and 6 triangles; the induction below shows that every simple n-gon gives n − 2 triangles.</span>\n<span class=\"ln tiny-gap\">Proof of the formula (for every simple n-gon, convex or not):</span>\n<span class=\"ln\">1. Every simple polygon with n ≥ 4 vertices has an interior diagonal.</span>\n<span class=\"ln becuz\">ear argument: some vertex v is convex (the turns at the vertices add up to 360°, so not all can be reflex); if the triangle formed by v and its two neighbours contains no other vertex, the segment joining the neighbours is an interior diagonal, and if it does, the vertex w inside this triangle farthest from that segment gives the interior diagonal vw.</span>\n<span class=\"ln\">2. Such a diagonal splits the n-gon into two simple polygons with n1 and n2 vertices, where n1 + n2 = n + 2 and ni ≥ 3.</span>\n<span class=\"ln becuz\">the two endpoints of the diagonal belong to both pieces, and each piece has at least one further vertex.</span>\n<span class=\"ln\">3. By induction on n, each piece with ni vertices is cut into ni − 2 triangles.</span>\n<span class=\"ln becuz\">the base case n = 3 is a single triangle, and steps 1–2 reduce every larger polygon to two smaller ones.</span>\n<span class=\"ln imp-step\">⇒ the n-gon is cut into (n1 − 2) + (n2 − 2) = n − 2 non-overlapping triangles.</span>\n<span class=\"ln\">4. The angles of these triangles are exactly the pieces of the interior angles of the polygon</span>\n<span class=\"ln becuz\">the triangles meet only along diagonals, so an interior angle is either one triangle angle or a sum of triangle angles at a diagonal endpoint, never lost or counted twice.</span>\n<span class=\"ln arrow-step\">⇒ sum of the interior angles = (n − 2) × 180°</span>\n<span class=\"ln becuz\">each of the n − 2 triangles contributes 180°.</span>\n<span class=\"ln\"><span class=\"box\">For n = 3, 4, 5, 6, 7, 8 the sums are 180°, 360°, 540°, 720°, 900°, 1080°, and in general the sum is (n − 2) × 180°</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q22",
            "number": "22",
            "isHard": true,
            "text": "Multiple converses to a theorem. Let us see how multiple statements can be considered converses to the Midpoint Theorem and how Theorem 7 is one of them.\n\nTo formulate a converse we should express the original statement in \"If ... then ...\" form. For a complex statement, there may be multiple ways to do it. For the Midpoint Theorem, there starts with ΔABC and points P and Q on sides AB and AC respectively.\n\nThe theorem has two assumptions and two conclusions, which we have named for further discussion.\n\nAssumptions: (P MID) P is the midpoint of AB, and (Q MID) Q is the midpoint of AC.\n\nConclusions: (PRLL) PQ ∥ BC, and (HALF) PQ = BC/2.\n\nLet us use these four named conditions to discuss various possible statements.\n\n(i) A natural converse of the Midpoint Theorem would be: \"If (PRLL) and (HALF) are true, then (P MID) and (Q MID) are true.\" Write out this statement fully. Experiment and see that it seems to be true! Prove the statement. (Hint: Try to run a proof of the Midpoint Theorem backwards.)\n\n(ii) To see Theorem 7 as a converse of the Midpoint Theorem, we first write the Midpoint Theorem as follows: \"Suppose P is the midpoint of side AB of ΔABC and Q is a point on side AC. If Q is the midpoint of AC then PQ ∥ BC.\" (Also PQ = BC/2, but let us set that aside for now.) Write the converse of the same sentence in quotes in keeping the first sentence the same. Verify that Theorem 7 is what you get! (And PQ = BC/2 also follows.) Now write Theorem 7 in terms of the four named conditions.\n\n(iii) The discussion so far suggests that it is reasonable to take two of the four listed statements as assumptions and ask if the other two are true. Verify that only one such combination remains to be examined. \"If (P MID) and (HALF) are true, then can we conclude (Q MID) and/or (PRLL)?\" Write this out in words. This is a precise version of question (1) stated before Theorem 7. Can you answer it?\n\nIn the text, why did we focus only on Theorem 7 among the multiple possibilities? Because Theorem 7 turns out to be particularly useful. It is still important to pursue various avenues while exploring a subject: often it is only after examining multiple possibilities that we can judge what is most valuable.",
            "answer": {
              "answerKey": "(i) Yes: similarity gives AP=PB and AQ=QC. (ii) If P is midpoint of AB and PQ∥BC, then Q is midpoint of AC (and PQ=$\\dfrac{BC}{2}$). (iii) No: P midpoint and PQ=$\\dfrac{BC}{2}$ alone imply neither Q is midpoint nor PQ∥BC.",
              "schoolMethod": "<div class=\"diagram\"><svg viewbox=\"0 0 300 170\" width=\"290\">\n<polygon class=\"svgline\" fill=\"none\" points=\"60,140 180,140 240,80\"></polygon>\n<line class=\"svgline\" x1=\"120\" y1=\"140\" x2=\"78\" y2=\"134\"></line>\n<circle cx=\"120\" cy=\"140\" fill=\"#b3372c\" r=\"2.6\"></circle>\n<circle cx=\"78\" cy=\"134\" fill=\"#b3372c\" r=\"2.6\"></circle>\n<text class=\"svglabel\" x=\"48\" y=\"136\">A</text>\n<text class=\"svglabel\" x=\"174\" y=\"156\">B</text>\n<text class=\"svglabel\" x=\"246\" y=\"76\">C</text>\n<text class=\"svglabel\" font-size=\"11\" x=\"126\" y=\"152\">P</text>\n<text class=\"svglabel\" font-size=\"11\" x=\"66\" y=\"128\">Q</text>\n<text class=\"svglabel\" font-size=\"10\" x=\"196\" y=\"140\">counterexample: Q on AC</text>\n<text class=\"svglabel\" font-size=\"10\" x=\"196\" y=\"152\">with PQ = BC/2</text>\n</svg></div>\n<span class=\"ln given\">Given: △ABC with P on AB and Q on AC; the four named conditions (P MID), (Q MID), (PRLL), (HALF).</span>\n<span class=\"ln tiny-gap\">To prove: (i) (PRLL) + (HALF) ⇒ (P MID) + (Q MID); (ii) write the converse that gives Theorem 7; (iii) settle (P MID) + (HALF).</span>\n<span class=\"ln tiny-gap\">(i)</span>\n<span class=\"ln\">1. Full statement: If P lies on AB, Q lies on AC, PQ ∥ BC and PQ = BC/2, then P is the midpoint of AB and Q is the midpoint of AC.</span>\n<span class=\"ln\">2. In △APQ and △ABC: ∠APQ = ∠ABC and ∠AQP = ∠ACB</span>\n<span class=\"ln becuz\">corresponding angles for the transversal AB (resp. AC) cutting PQ ∥ BC.</span>\n<span class=\"ln imp-step\">⇒ △APQ ∼ △ABC by AA similarity.</span>\n<span class=\"ln\">3. ⇒ AP/AB = AQ/AC = PQ/BC</span>\n<span class=\"ln becuz\">corresponding sides of similar triangles are proportional.</span>\n<span class=\"ln\">4. PQ/BC = 1/2</span>\n<span class=\"ln becuz\">condition (HALF) says PQ = BC/2.</span>\n<span class=\"ln imp-step\">⇒ AP/AB = 1/2 and AQ/AC = 1/2, i.e. AB = 2AP and AC = 2AQ.</span>\n<span class=\"ln\">5. P lies on AB and Q lies on AC, so AB = AP + PB and AC = AQ + QC.</span>\n<span class=\"ln becuz\">subtracting gives PB = AP and QC = AQ,</span>\n<span class=\"ln arrow-step\">⇒ (P MID) and (Q MID) are true.</span>\n<span class=\"ln\"><span class=\"box\">(i) Yes — similarity with PQ/BC = 1/2 gives AP = PB and AQ = QC</span> <span class=\"ans-tag\">Ans.</span></span>\n<hr class=\"sep\">\n\n<span class=\"ln tiny-gap\">(ii)</span>\n<span class=\"ln\">1. Given sentence: “Suppose P is the midpoint of side AB of △ABC and Q is a point on side AC. If Q is the midpoint of AC then PQ ∥ BC.”</span>\n<span class=\"ln\">2. Converse: “Suppose P is the midpoint of side AB of △ABC and Q is a point on side AC. If PQ ∥ BC then Q is the midpoint of AC.”</span>\n<span class=\"ln becuz\">only the ‘if’ and ‘then’ parts are interchanged and the rest of the sentence is kept,</span>\n<span class=\"ln imp-step\">⇒ this is exactly Theorem 7 (the converse of the Midpoint Theorem); and PQ = BC/2 also follows by the Midpoint Theorem applied afterwards.</span>\n<span class=\"ln\">3. In terms of the four conditions: (P MID) and (PRLL) ⇒ (Q MID) (and therefore (HALF) as well).</span>\n<span class=\"ln\"><span class=\"box\">(ii) If P is the midpoint of AB and PQ ∥ BC then Q is the midpoint of AC — this is Theorem 7: (P MID) + (PRLL) ⇒ (Q MID)</span> <span class=\"ans-tag\">Ans.</span></span>\n<hr class=\"sep\">\n<span class=\"ln tiny-gap\">(iii)</span>\n<span class=\"ln\">1. Two assumptions must be chosen from the four; the pair (Q MID) and (HALF) is the mirror of (P MID) and (PRLL) under swapping the names of B and C, so the only combination left unexamined is:</span>\n<span class=\"ln imp-step\">“If (P MID) and (HALF) are true, can we conclude (Q MID) and/or (PRLL)?”</span>\n<span class=\"ln\">2. Answer: NO — neither conclusion follows.</span>\n<span class=\"ln\">3. Counterexample: take △ABC with AB = 2, AC = √10 and cos A = 3/√10 (∠A is the acute angle of a right triangle with legs 1 and 3, so it is constructible). Let P be the midpoint of AB and Q the point of AC with AQ = AC/10.</span>\n<span class=\"ln\">4. AP = 1</span>\n<span class=\"ln becuz\">P is the midpoint of AB and AB = 2, so (P MID) is true.</span>\n<span class=\"ln\">5. BC² = AB² + AC² − 2·AB·AC·cos A</span>\n<span class=\"ln becuz\">the cosine rule in △ABC,</span>\n<span class=\"ln indent\">= 4 + 10 − 2·2·√10·(3/√10) = 14 − 12 = 2 ⇒ BC = √2.</span>\n<span class=\"ln\">6. AQ = AC/10 = √10/10 = 1/√10, and PQ² = AP² + AQ² − 2·AP·AQ·cos A</span>\n<span class=\"ln becuz\">the cosine rule in △APQ,</span>\n<span class=\"ln indent\">= 1 + 1/10 − 2·1·(1/√10)·(3/√10) = 11/10 − 6/10 = 1/2 ⇒ PQ = 1/√2 = √2/2.</span>\n<span class=\"ln imp-step\">⇒ PQ = BC/2, so (HALF) is true.</span>\n<span class=\"ln\">7. Q is not the midpoint of AC</span>\n<span class=\"ln becuz\">AQ/QC = (AC/10)/(9AC/10) = 1/9 ≠ 1, so (Q MID) is false.</span>\n<span class=\"ln\">8. PQ is not parallel to BC</span>\n<span class=\"ln becuz\">if PQ ∥ BC then △APQ ∼ △ABC (AA: shared ∠A and corresponding angles at P, B), so AP/AB = AQ/AC; but AP/AB = 1/2 and AQ/AC = 1/10.</span>\n<span class=\"ln arrow-step\">⇒ (PRLL) is false as well.</span>\n<span class=\"ln\"><span class=\"box\">(iii) No — (P MID) + (HALF) implies neither (Q MID) nor (PRLL); counterexample: AB = 2, AC = √10, cos A = 3/√10, P the midpoint of AB, AQ = AC/10</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q23",
            "number": "23",
            "isHard": true,
            "text": "Validity of tiling methods. Show using reasoning that each of the three tiling methods we saw produces a tiling of the plane using the given 4-gon. You have to prove that when we place new copies using any of the three procedures, the entire plane is covered with no gaps and no overlaps. First, think carefully about what it means to prove this. Then find a proof for each procedure.",
            "answer": {
              "answerKey": "The half-turn method matches complete edges; the vertex method uses the 360° angle sum; the translation method builds congruent translated cells and congruent gaps.",
              "schoolMethod": "<span class=\"ln given\">Given: a planar quadrilateral (4-gon) and the three tiling procedures seen in the chapter: half-turn about a side midpoint, four copies around a vertex, and the translation method of Exercise 18.</span>\n<span class=\"ln tiny-gap\">To prove: each procedure covers the whole plane with no gaps and no overlaps.</span>\n<span class=\"ln tiny-gap\">Proof:</span>\n<span class=\"ln\">Method 1 — half-turn about the midpoint of a side:</span>\n<span class=\"ln indent\">1. Rotate a copy of the 4-gon by 180° about the midpoint M of one of its sides.</span>\n<span class=\"ln becuz\">a half-turn about the midpoint of a segment swaps its two endpoints,</span>\n<span class=\"ln indent\">⇒ the rotated copy shares that whole side with the original: the two interiors lie on opposite sides of the side line, so they neither overlap nor leave a gap along it.</span>\n<span class=\"ln indent\">2. Repeat at every side that is still exposed.</span>\n<span class=\"ln becuz\">each new copy is again the image under a rigid motion, so all copies are congruent and every pair matches along a complete side,</span>\n<span class=\"ln indent\">⇒ the pattern is edge to edge everywhere.</span>\n<span class=\"ln indent\">3. Around any vertex of the pattern the four copies contribute one copy of each interior angle ∠A, ∠B, ∠C, ∠D.</span>\n<span class=\"ln becuz\">half-turns pair the angles of adjacent copies, so each of the four angles occurs exactly once,</span>\n<span class=\"ln indent\">and ∠A + ∠B + ∠C + ∠D = 360°, the full turn.</span>\n<span class=\"ln arrow-step\">⇒ no gap and no overlap at any vertex, and no gap along any edge: the plane is exactly covered.</span>\n<span class=\"ln\">Method 2 — fitting four copies around a point:</span>\n<span class=\"ln indent\">1. Place four copies around a common vertex P so that ∠A, ∠B, ∠C, ∠D meet there in cyclic order, adjacent copies sharing a full side.</span>\n<span class=\"ln becuz\">a quadrilateral has angle sum 360°, so the four angles fill the whole turn at P,</span>\n<span class=\"ln indent\">⇒ nothing is left uncovered and no two interiors overlap around P.</span>\n<span class=\"ln indent\">2. Grow the pattern outwards by half-turns about the midpoints of the newly exposed sides.</span>\n<span class=\"ln becuz\">the half-turn matches complete sides (Method 1) and repeats the same four-angle arrangement at every new vertex,</span>\n<span class=\"ln arrow-step\">⇒ every vertex of the growing figure has a 360° angle sum and every edge is shared: the plane is covered without gaps or overlaps.</span>\n<span class=\"ln\">Method 3 — the translation grid of Exercise 18:</span>\n<span class=\"ln indent\">1. Slide copies of SOME along its two diagonal vectors, in both directions.</span>\n<span class=\"ln becuz\">Exercise 18 shows that a slide by a diagonal vector maps the 4-gon exactly onto a copy, and that translations commute,</span>\n<span class=\"ln indent\">⇒ the copies form a lattice in which every copy is a translate of SOME, hence congruent to it.</span>\n<span class=\"ln indent\">2. Each blank cell of the lattice is bounded by four segments that are translates of the sides of SOME.</span>\n<span class=\"ln becuz\">every edge of a gap is an edge of a neighbouring copy, displaced by a combination of the same two diagonal vectors,</span>\n<span class=\"ln indent\">⇒ each gap is itself a translate of SOME, so it is a congruent 4-gon (Exercise 18(ii)).</span>\n<span class=\"ln arrow-step\">3. The congruent copies fill all the cells and the congruent gaps fill all the rest, so the plane is covered with no gaps and no overlaps.</span>\n<span class=\"ln\"><span class=\"box\">All three procedures tile the plane: half-turns match complete edges with 360° at every vertex; four copies fill the 360° turn and half-turns extend it; the translation lattice consists of congruent copies and congruent gaps</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q24",
            "number": "24",
            "isHard": true,
            "text": "What fraction of the square is shaded?\n\n![ch12-end-q24-fig12-43](/figs/maths-0904ch12-end-q24-fig12-43.png)",
            "answer": {
              "answerKey": "The shaded fraction is $\\dfrac{1}{5}$ of the square.",
              "schoolMethod": "<span class=\"ln given\">Given: ABCD is a square.</span>\n<span class=\"ln\">AG = GB = BH = HC = CD = DE = EF = FA</span>\n<span class=\"ln given\">To Find: What fraction of the square is shaded?</span>\n<span class=\"ln tiny-gap\">Find:</span>\n<span class=\"ln\">Let AG = GB = BH = HC = CD = DE = EF = FA = a</span>\n<span class=\"ln imp-step\">∴ AB = BC = CD = DA = 2a</span>\n<span class=\"ln tiny-gap\">Now, ∵ EF = BH (given) and EF ∥ BH (∵ given ABCD is a square)</span>\n<span class=\"ln imp-step\">∴ EFBH is a ∥gm ⇒ <span class=\"box\">FB ∥ EH</span></span>\n<span class=\"ln\">Similarly, <span class=\"box\">AD ∥ GC</span></span>\n<span class=\"ln tiny-gap\">Now, In △AED & △BAF</span>\n<span class=\"ln indent\">∠AED = ∠BAF [∵ each 90°]; AE = BA [∵ each side of a square]; ED = AF [∵ given]</span>\n<span class=\"ln imp-step\">∴ △AED ≅ △BAF [SAS] ⇒ ∠EAD = ∠ABF [CPCT] —— (i)</span>\n<span class=\"ln\">Let ∠EAD = ∠ABF = θ —— (ii)</span>\n<span class=\"ln tiny-gap\">Now, In △ABF,</span>\n<span class=\"ln indent\">∠FAB + ∠ABF + ∠BFA = 180° [A.S.P. of △]</span>\n<span class=\"ln indent\">⇒ 90° + ∠ABF + ∠BFA = 180° [∵ given]</span>\n<span class=\"ln indent\">⇒ 90° + θ + ∠BFA = 180° [∵ From (ii)]</span>\n<span class=\"ln imp-step\">⇒ <span class=\"box\">∠BFA = 90° − θ</span> —— (iii)</span>\n<span class=\"ln tiny-gap\">Now, In △AFP</span>\n<span class=\"ln indent\">∠AFP + ∠FAP + ∠APF = 180° [A.S.P. of △]</span>\n<span class=\"ln indent\">⇒ ∠BFA + ∠EAD + ∠APF = 180° [∵ ∠AFP & ∠BFA denote the same angle. Also, ∠FAP & ∠EAD denote the same angle]</span>\n<span class=\"ln indent\">⇒ 90° − θ + θ + ∠APF = 180° [∵ From (iii) & (ii)]</span>\n<span class=\"ln indent\">⇒ 90° + ∠APF = 180°</span>\n<span class=\"ln imp-step\">⇒ <span class=\"box\">∠APF = 90°</span> —— (iv)</span>\n<span class=\"ln\">Now, ∠APF = ∠SPQ = 90° [∵ V.O.A.]</span>\n<span class=\"ln tiny-gap\">Now, ∵ FB ∥ EH</span>\n<span class=\"ln indent\">∴ PQ ∥ SR</span>\n<span class=\"ln\">Also, ∵ AD ∥ GC</span>\n<span class=\"ln indent\">∴ PS ∥ QR</span>\n<span class=\"ln imp-step\">⇒ PQRS is a ∥gm [∵ opp. sides are ∥]</span>\n<span class=\"ln\">And, in ∥gm, ∵ one ∠APF is 90°, therefore, all the ∠s are 90°.</span>\n<span class=\"ln imp-step\">∴ PQRS is a rectangle.</span>\n<span class=\"ln\">⇒ ∠PQR = ∠QRS = ∠RSP = ∠SPQ = 90° —— (v)</span>\n<span class=\"ln tiny-gap\">Now, In △APB & △BQC,</span>\n<span class=\"ln indent\">AB = BC [∵ side of a square]</span>\n<span class=\"ln indent\">∠APB = ∠BQC [each 90° because APD & BQF are straight lines, ∠SPQ = ∠PQR = 90°]</span>\n<span class=\"ln indent\">∠ABP = ∠BCQ [each = θ, ∵ ∠ABF = θ [From (ii)], ∴ ∠QBC = 90° − θ & ∵ ∠BQC = 90°, ∴ ∠BCQ = θ [A.S.P. of △]]</span>\n<span class=\"ln imp-step\">∴ △APB ≅ △BQC [AAS case]</span>\n<span class=\"ln\">⇒ PB = QC [CPCT]</span>\n<span class=\"ln\">⇒ 1/2 PB = 1/2 QC</span>\n<span class=\"ln imp-step\">⇒ PQ = QR [∵ AG = BG & GQ ∥ AP, In △ABP, BQ = PQ (Converse of mid-point theorem.)]</span>\n<span class=\"ln tiny-gap\">Now, ∵ PQ = QR & PQRS was already a rectangle</span>\n<span class=\"ln imp-step\">∴ PQRS proved to be a square!</span>\n<span class=\"ln tiny-gap\">Now, Let PQ = QB = x</span>\n<span class=\"ln indent\">⇒ ES = SR = x</span>\n<span class=\"ln\">So, RH = 1/2 QB [∵ mid point theorem in △QCB]</span>\n<span class=\"ln indent\">⇒ RH = 1/2 x</span>\n<span class=\"ln tiny-gap\">Now, EH = ES + SR + RH</span>\n<span class=\"ln indent\">= x + x + 1/2 x</span>\n<span class=\"ln imp-step\">= <span class=\"box\">5x/2</span> —— (v)</span>\n<span class=\"ln tiny-gap\">But, ∵ EC = 2a & CH = a,</span>\n<span class=\"ln\">In △ECH,</span>\n<span class=\"ln indent\">(2a)² + (a)² = (EH)² [∵ Pythagoras theorem]</span>\n<span class=\"ln indent\">⇒ EH = √(4a² + a²)</span>\n<span class=\"ln imp-step\">⇒ EH = √5 a —— (vi)</span>\n<span class=\"ln tiny-gap\">Now, From (v) & (vi):</span>\n<span class=\"ln\">5x/2 = √5 a</span>\n<span class=\"ln imp-step\">⇒ x = 2a/√5</span>\n<span class=\"ln tiny-gap\">Now, Fraction of the square shaded = area of PQRS / area of ABCD</span>\n<span class=\"ln\">= (2a/√5)² / (2a)²</span>\n<span class=\"ln\">= (4a²/5) / 4a²</span>\n<span class=\"ln\"><span class=\"box\">1/5</span> <span class=\"ans-tag\">Ans.</span></span>",
              "coordinateMethod": "<span class=\"ln given\">Given: square ABCD of side 2; P, Q, R, S are the midpoints of AB, BC, CD, DA; the lines AQ, BR, CS, DP enclose the shaded quadrilateral KLMN, where K = AQ ∩ DP, L = AQ ∩ BR, M = CS ∩ BR, N = CS ∩ DP.</span>\n<span class=\"ln tiny-gap\">To find: the fraction of the square that is shaded.</span>\n<span class=\"ln tiny-gap\">Solution (synthetic, no coordinates):</span>\n<span class=\"ln\">1. Let O be the centre of the square. The half-turn about O sends A ↔ C, B ↔ D, P ↔ R, Q ↔ S.</span>\n<span class=\"ln becuz\">a half-turn is a rigid motion carrying the square onto itself,</span>\n<span class=\"ln imp-step\">⇒ line AQ maps to line CS and line DP maps to line BR ⇒ AQ ∥ CS and DP ∥ BR.</span>\n<span class=\"ln\">2. In right △ABQ: AB = 2, BQ = 1 ⇒ tan ∠BAQ = 1/2; in right △DAP: DA = 2, AP = 1 ⇒ tan ∠ADP = 1/2.</span>\n<span class=\"ln becuz\">both are 1-by-2 right triangles,</span>\n<span class=\"ln imp-step\">⇒ ∠BAQ = ∠ADP = α.</span>\n<span class=\"ln\">3. In △AKD: ∠KAD = 90° − α and ∠KDA = α</span>\n<span class=\"ln becuz\">∠DAB = 90° is the angle of the square, K lies on AQ, and P, K, D are collinear,</span>\n<span class=\"ln imp-step\">⇒ ∠AKD = 180° − (90° − α) − α = 90°, so AQ ⊥ DP.</span>\n<span class=\"ln\">4. KLMN is a rectangle</span>\n<span class=\"ln becuz\">KL, MN lie on AQ, CS with AQ ∥ CS; LM, NK lie on BR, DP with BR ∥ DP; and ∠LKN = ∠AKD = 90° (a parallelogram with a right angle is a rectangle).</span>\n<span class=\"ln\">5. Distance between DP and BR: drop BH ⊥ DP.</span>\n<span class=\"ln becuz\">in right △BHP and △DAP: ∠BHP = ∠DAP = 90° and ∠BPH = ∠DPA, so △BHP ∼ △DAP,</span>\n<span class=\"ln indent\">DP = √(DA² + AP²) = √5 (1-by-2 right triangle) ⇒ BH/DA = PB/DP ⇒ BH = 2 × 1/√5 = 2/√5.</span>\n<span class=\"ln becuz\">B lies on BR and BR ∥ DP, so BH is the distance between the parallel lines DP and BR.</span>\n<span class=\"ln\">6. Distance between AQ and CS: drop CH′ ⊥ AQ.</span>\n<span class=\"ln becuz\">in right △CH′Q and △ABQ: ∠CH′Q = ∠ABQ = 90° and ∠CQH′ = ∠AQB (QC is opposite QB and QH′ is opposite QA), so △CH′Q ∼ △ABQ,</span>\n<span class=\"ln indent\">AQ = √(AB² + BQ²) = √5 ⇒ CH′/AB = CQ/AQ ⇒ CH′ = 2 × 1/√5 = 2/√5.</span>\n<span class=\"ln becuz\">C lies on CS and CS ∥ AQ, so CH′ is the distance between the parallel lines AQ and CS.</span>\n<span class=\"ln imp-step\">7. KL lies on AQ between DP and BR, and AQ ⊥ DP ⇒ KL = 2/√5; KN lies on DP between AQ and CS, and DP ⊥ AQ ⇒ KN = 2/√5.</span>\n<span class=\"ln\">8. Area(KLMN) = KL × KN = (2/√5)(2/√5) = 4/5 sq units, while Area(ABCD) = 2² = 4 sq units.</span>\n<span class=\"ln arrow-step\">⇒ shaded fraction = (4/5) ÷ 4 = 1/5.</span>\n<span class=\"ln\"><span class=\"box\">The shaded region is 1/5 of the square</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          }
        ]
      },
      {
        "id": "ex12.reflect",
        "title": "Think and Reflect",
        "questions": [
          {
            "id": "q1",
            "number": "1",
            "isHard": false,
            "page": 51,
            "text": "Can we use any given quadrilateral to tile the plane? If not, which quadrilaterals can be used and which cannot?",
            "answer": {
              "answerKey": "Every simple quadrilateral can tile the plane.",
              "schoolMethod": "<span class=\"ln given\">Given: Any simple quadrilateral ABCD (convex or concave).</span>\n<span class=\"ln given\">To prove: ABCD can tile the plane without gaps or overlaps.</span>\n<span class=\"ln becuz\">∠A + ∠B + ∠C + ∠D = 360° (∵ Angle sum property of a quadrilateral)</span>\n<span class=\"ln becuz\">Let M be the midpoint of side AB ⇒ AM = MB (∵ Definition of midpoint)</span>\n<span class=\"ln imp-step\">Rotate a congruent copy of ABCD by 180° about M ⇒ Segment AB maps onto itself with A ↔ B (∵ Half-turn is an isometry)</span>\n<span class=\"ln arrow-step\">⇒ Adjacent copies share side AB seamlessly with no gap or overlap (∵ Opposite-facing half-turns match boundaries)</span>\n<span class=\"ln imp-step\">Repeat the 180° rotation about the midpoints of BC, CD, and DA ⇒ concave reflex interior angles also tessellate cleanly (∵ Isometry preserves incidence and boundary)</span>\n<span class=\"ln becuz\">Sum of interior angles meeting around a vertex = ∠A + ∠B + ∠C + ∠D = 360° (∵ Complete angle at a point)</span>\n<span class=\"ln imp-step\">∵ Every simple quadrilateral can tile the plane.</span>\n<span class=\"ln\"><span class=\"box\">Every simple quadrilateral can tile the plane</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q2",
            "number": "2",
            "isHard": false,
            "page": 52,
            "text": "Informally, a quadrilateral is a figure with four straight sides, as in the first figure ABCD in Fig. 12.2 below. But consider the other six figures in Fig. 12.2: the five plane figures NOPE, SILY, DART, CUTS, OPENS, and the non-planar BENT. Should we call all these figures quadrilaterals? If you answer 'no' for any of them, how will you define a quadrilateral so that such a figure is excluded? As you can see, some care is needed to precisely define what we think of as a quadrilateral.",
            "answer": {
              "answerKey": "No; only ABCD (convex) and DART (concave) are quadrilaterals. BENT, OPENS, CUTS, NOPE, and SILY are excluded.",
              "schoolMethod": "<span class=\"ln given\">Given: Figures ABCD (convex), NOPE, SILY, DART (concave), CUTS, OPENS, and BENT.</span>\n<span class=\"ln given\">To find: Which figures are quadrilaterals and the exact conditions excluding the others.</span>\n<span class=\"ln becuz\">BENT has vertices not in one plane ⇒ excluded by the planarity condition (∵ all four vertices must lie in a single plane)</span>\n<span class=\"ln becuz\">OPENS is not closed ⇒ excluded by the closedness condition (∵ segments must form a closed cycle)</span>\n<span class=\"ln becuz\">CUTS has non-vertex points lying on more than one segment ⇒ excluded by the simplicity condition (∵ every non-vertex point must lie on exactly one segment)</span>\n<span class=\"ln becuz\">NOPE has three collinear vertices ⇒ excluded by the non-collinearity condition (∵ it produces a degenerate triangle-like figure)</span>\n<span class=\"ln becuz\">SILY has collinear or overlapping adjacent sides ⇒ excluded by non-collinearity and segment-uniqueness (∵ adjacent segments must not overlap)</span>\n<span class=\"ln imp-step\">DART is simple, closed, planar, with four non-collinear vertices ⇒ included as a concave quadrilateral (∵ satisfies all defining axioms)</span>\n<span class=\"ln imp-step\">∵ ABCD and DART are quadrilaterals; BENT, OPENS, CUTS, NOPE, and SILY are excluded.</span>\n<span class=\"ln\"><span class=\"box\">No; exclude BENT (planarity), OPENS (closedness), CUTS (every non-vertex point on one segment), NOPE (3 collinear vertices), SILY (overlapping adjacent sides); DART is included</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q3",
            "number": "3",
            "isHard": false,
            "page": 53,
            "text": "Can we similarly define a quadrilateral ABCD?",
            "answer": {
              "answerKey": "Quadrilateral ABCD is the simple closed plane figure formed by AB, BC, CD, DA: A, B, C, D coplanar, no three collinear, and each non-vertex point on exactly one segment.",
              "schoolMethod": "<span class=\"ln given\">Given: Four distinct points A, B, C, and D.</span>\n<span class=\"ln given\">To define: Quadrilateral ABCD precisely.</span>\n<span class=\"ln becuz\">A, B, C, and D lie in one plane ⇒ planarity holds (∵ given condition)</span>\n<span class=\"ln becuz\">No three of A, B, C, and D are collinear ⇒ non-collinearity holds (∵ given condition)</span>\n<span class=\"ln becuz\">AB, BC, CD, and DA form a closed loop ⇒ closedness holds (∵ endpoint incidence)</span>\n<span class=\"ln becuz\">Every non-vertex point lies on exactly one segment ⇒ simplicity holds (∵ no self-intersection)</span>\n<span class=\"ln imp-step\">∵ Quadrilateral ABCD is the simple closed plane figure formed by segments AB, BC, CD, and DA.</span>\n<span class=\"ln\"><span class=\"box\">Quadrilateral ABCD is the simple closed plane figure formed by AB, BC, CD, DA with A, B, C, D coplanar, no three collinear, and each non-vertex point on one segment</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q4",
            "number": "4",
            "isHard": false,
            "page": 59,
            "text": "The angles of a quadrilateral add up to 360°. Therefore, if the opposite angles are equal, what can we say about adjacent angles? Is the converse of your answer true? Conclude that Theorem 3 can also be stated as follows. \"If each pair of adjacent angles in a quadrilateral ABCD... then ABCD is a parallelogram.\" Fill in the blank.",
            "answer": {
              "answerKey": "Adjacent angles are supplementary; the converse is true; blank: “is supplementary”.",
              "schoolMethod": "<span class=\"ln given\">Given: Quadrilateral ABCD with ∠A = ∠C and ∠B = ∠D.</span>\n<span class=\"ln given\">To prove: Adjacent angles are supplementary, the converse holds, and the restated Theorem 3.</span>\n<span class=\"ln becuz\">∠A + ∠B + ∠C + ∠D = 360° (∵ angle sum property of a quadrilateral)</span>\n<span class=\"ln arrow-step\">⇒ ∠A + ∠B + ∠A + ∠B = 360° (∵ ∠C = ∠A and ∠D = ∠B)</span>\n<span class=\"ln arrow-step\">⇒ 2(∠A + ∠B) = 360° (∵ combining like terms)</span>\n<span class=\"ln arrow-step\">⇒ ∠A + ∠B = 180° (∵ dividing both sides by 2)</span>\n<span class=\"ln becuz\">∠B + ∠C = 180°, ∠C + ∠D = 180°, ∠D + ∠A = 180° (∵ substitution of equal opposite angles)</span>\n<span class=\"ln arrow-step\">Converse: ∠A + ∠B = 180° and ∠B + ∠C = 180° ⇒ ∠A = ∠C (∵ subtracting ∠B from both sides)</span>\n<span class=\"ln arrow-step\">∠B + ∠C = 180° and ∠C + ∠D = 180° ⇒ ∠B = ∠D (∵ subtracting ∠C from both sides)</span>\n<span class=\"ln imp-step\">∵ ABCD is a parallelogram; Theorem 3: “If each pair of adjacent angles in a quadrilateral ABCD is supplementary, then ABCD is a parallelogram.”</span>\n<span class=\"ln\"><span class=\"box\">Adjacent angles are supplementary; converse is true; is supplementary</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q5",
            "number": "5",
            "isHard": false,
            "page": 62,
            "text": "Try to prove directly that the four smaller triangles are congruent. You will see that no congruence test applies, because many quantities are unknown.",
            "answer": {
              "answerKey": "No congruence test applies directly until the Midpoint Theorem is proved first.",
              "schoolMethod": "<span class=\"ln given\">Given: Triangle ABC with D, E, and F as midpoints of BC, CA, and AB, forming four smaller triangles △AEF, △FBD, △EDC, and △DEF.</span>\n<span class=\"ln given\">To prove: No congruence test applies directly to prove all four smaller triangles congruent.</span>\n<span class=\"ln becuz\">AF = FB = ½AB, BD = DC = ½BC, CE = EA = ½CA (∵ definition of midpoint)</span>\n<span class=\"ln imp-step\">Lengths of DE, EF, FD in terms of AB, BC, CA are not yet known ⇒ SSS cannot be applied directly (∵ third-side equalities are unproved)</span>\n<span class=\"ln imp-step\">Directions and parallelism of DE, EF, FD are not yet established ⇒ included angles are unknown (∵ Midpoint Theorem not yet proved)</span>\n<span class=\"ln becuz\">SAS, ASA, AAS, and RHS cannot be applied directly (∵ required angles and sides are unknown)</span>\n<span class=\"ln imp-step\">First prove the Midpoint Theorem step by step ⇒ only then do congruence relations among the four triangles follow (∵ logical dependency)</span>\n<span class=\"ln imp-step\">∵ No congruence test applies directly without first proving the Midpoint Theorem.</span>\n<span class=\"ln\"><span class=\"box\">No congruence test applies directly; first prove the Midpoint Theorem</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q6",
            "number": "6",
            "isHard": false,
            "page": 63,
            "text": "Read the statement of the Midpoint Theorem again. The following questions seem natural to ask. What can we say about (1) a segment PQ (with P on side AB and Q on AC) that is parallel to the third side and has half the length, and (2) the line that passes through the midpoint of one side and is parallel to another side? We will address question (1) in Exercise 22 at the end of the chapter. For now, experiment and see if you can make a guess about question (2). It appears that this line must bisect the remaining side! Let us try to justify this.",
            "answer": {
              "answerKey": "Q bisects AC (AQ = QC); part (1) is deferred to Exercise 22.",
              "schoolMethod": "<span class=\"ln given\">Given: In △ABC, P is the midpoint of AB (AP = PB), and the line l through P parallel to BC meets AC at Q.</span>\n<span class=\"ln given\">To prove: Q is the midpoint of AC, i.e. AQ = QC (part (1) is deferred to Exercise 22).</span>\n<span class=\"ln becuz\">Let line m through Q be drawn parallel to AB meeting BC at R (∵ unique parallel-line construction)</span>\n<span class=\"ln becuz\">PQ ∥ BC and QR ∥ PB ⇒ PBRQ is a parallelogram (∵ opposite sides parallel)</span>\n<span class=\"ln arrow-step\">⇒ PB = RQ (∵ opposite sides of a parallelogram are equal)</span>\n<span class=\"ln becuz\">AP = PB (∵ given, P is the midpoint of AB)</span>\n<span class=\"ln arrow-step\">⇒ AP = RQ (∵ transitivity)</span>\n<span class=\"ln becuz\">∠APQ = ∠QRC (∵ corresponding angles, AB ∥ QR and transversal PR)</span>\n<span class=\"ln becuz\">∠PAQ = ∠RQC (∵ corresponding angles, AB ∥ QR and transversal AC)</span>\n<span class=\"ln becuz\">∠AQP = ∠RCQ (∵ corresponding angles, PQ ∥ BC and transversal AC)</span>\n<span class=\"ln imp-step\">△APQ ≅ △QRC (∵ ASA congruence rule)</span>\n<span class=\"ln arrow-step\">⇒ AQ = QC (∵ CPCT)</span>\n<span class=\"ln imp-step\">∵ Q bisects AC; part (1) is deferred to Exercise 22.</span>\n<span class=\"ln\"><span class=\"box\">Q bisects AC (AQ = QC); part (1) deferred to Exercise 22</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q7",
            "number": "7",
            "isHard": false,
            "page": 66,
            "text": "Give another proof of the Centroid Theorem using a clever construction that we will describe only partly and ask you to complete. Once again let M be the intersection point of the two medians CP and BQ. We want to show that the intersection point of line AM with side BC is the midpoint of BC. For this, extend AM up to a carefully chosen point S such that BSCM becomes a parallelogram. (Hint: To arrange MC ∥ BS, first note that PM and MC are along the same line. Now where should M be on segment AS? Does your placement of S also prove MB ∥ CS?)",
            "answer": {
              "answerKey": "Line AM meets BC at its midpoint; the centroid divides the median in the ratio 2:1.",
              "schoolMethod": "<div class=\"diagram\"><svg viewbox=\"0 0 360 295\" width=\"300\">\n<polygon class=\"svgline\" fill=\"none\" points=\"180,40 50,210 310,210\"></polygon>\n<line class=\"svgline\" x1=\"310\" x2=\"115\" y1=\"210\" y2=\"125\"></line>\n<line class=\"svgline\" x1=\"50\" x2=\"245\" y1=\"210\" y2=\"125\"></line>\n<line class=\"svgline\" x1=\"180\" x2=\"180\" y1=\"40\" y2=\"267\"></line>\n<line class=\"svgline\" x1=\"50\" x2=\"180\" y1=\"210\" y2=\"267\"></line>\n<line class=\"svgline\" x1=\"310\" x2=\"180\" y1=\"210\" y2=\"267\"></line>\n<circle cx=\"180\" cy=\"153\" fill=\"#b3372c\" r=\"3\"></circle>\n<circle cx=\"115\" cy=\"125\" fill=\"#b3372c\" r=\"2.5\"></circle>\n<circle cx=\"245\" cy=\"125\" fill=\"#b3372c\" r=\"2.5\"></circle>\n<text class=\"svglabel\" x=\"172\" y=\"32\">A</text>\n<text class=\"svglabel\" x=\"32\" y=\"226\">B</text>\n<text class=\"svglabel\" x=\"316\" y=\"226\">C</text>\n<text class=\"svglabel\" x=\"100\" y=\"118\">P</text>\n<text class=\"svglabel\" x=\"252\" y=\"118\">Q</text>\n<text class=\"svglabel\" x=\"188\" y=\"150\">M</text>\n<text class=\"svglabel\" x=\"188\" y=\"284\">S</text>\n</svg></div>\n\n<span class=\"ln given\">Given: In △ABC, P and Q are the midpoints of AB and AC respectively; medians CP and BQ meet at M.</span>\n<span class=\"ln given\">To prove: Mark S on ray AM beyond M with AM = MS; show BMCS is a parallelogram and deduce that line AM meets BC at its midpoint.</span>\n<span class=\"ln becuz\">Choose S on ray AM beyond M such that AM = MS ⇒ M is the midpoint of AS (∵ construction)</span>\n<span class=\"ln becuz\">In △ABS, P is the midpoint of AB and M is the midpoint of AS ⇒ PM ∥ BS (∵ Midpoint Theorem)</span>\n<span class=\"ln becuz\">P, M, C are collinear (M lies on median CP) ⇒ CM ∥ BS (∵ substitution)</span>\n<span class=\"ln becuz\">In △ACS, Q is the midpoint of AC and M is the midpoint of AS ⇒ QM ∥ CS (∵ Midpoint Theorem)</span>\n<span class=\"ln becuz\">Q, M, B are collinear (M lies on median BQ) ⇒ BM ∥ CS (∵ substitution)</span>\n<span class=\"ln imp-step\">∵ BMCS is a parallelogram (∵ both pairs of opposite sides are parallel: BM ∥ CS and CM ∥ BS)</span>\n<span class=\"ln becuz\">Diagonals BC and MS of parallelogram BMCS bisect each other (∵ diagonals of a parallelogram bisect each other)</span>\n<span class=\"ln arrow-step\">⇒ The common midpoint lies on line AM (S, M, A are collinear), so line AM meets BC at its midpoint.</span>\n<span class=\"ln imp-step\">∵ Line AM meets BC at its midpoint; centroid divides the median in the ratio 2:1.</span>\n<span class=\"ln\"><span class=\"box\">Line AM meets BC at its midpoint; the centroid divides the median in the ratio 2:1</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q8",
            "number": "8",
            "isHard": false,
            "page": 70,
            "text": "Suppose we have a tiling of the plane. Consider any vertex. As we go around this vertex and consider the angles made by consecutive lines, the total of these angles must be 360°. This suggests an idea. What if we take 4 copies of SOME and fit them together around a common point so that each angle is used once as we go around?",
            "answer": {
              "answerKey": "The angle sum is 360°, but a valid tiling also requires matching side lengths along common rays.",
              "schoolMethod": "<span class=\"ln given\">Given: Quadrilateral SOME with interior angles labelled 1, 2, 3, 4 in order, with ∠1 + ∠2 + ∠3 + ∠4 = 360°.</span>\n<span class=\"ln given\">To prove: Whether 4 copies of SOME can fit around a common point O using each angle once, and whether that suffices for tiling.</span>\n<span class=\"ln becuz\">∠1 + ∠2 + ∠3 + ∠4 = 360° (∵ angle sum property of a quadrilateral)</span>\n<span class=\"ln imp-step\">Four copies placed with angles 1, 2, 3, 4 around O ⇒ angle sum around O is 360° (∵ complete angle)</span>\n<span class=\"ln becuz\">Common rays meeting at O must carry equal side lengths of adjacent copies ⇒ edge-matching condition required (∵ geometric compatibility)</span>\n<span class=\"ln imp-step\">In general, irregular SOME does not have equal sides along all common rays ⇒ arbitrary Fig. 12.27 clusters need not tile (∵ side-length mismatch)</span>\n<span class=\"ln imp-step\">∵ The angles sum to 360°, but valid tiling requires matching side lengths along common rays.</span>\n<span class=\"ln\"><span class=\"box\">The angle sum is 360°, but a valid tiling also requires matching side lengths along common rays</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q9",
            "number": "9",
            "isHard": false,
            "page": 69,
            "text": "Before you see the answer in Fig. 12.28, see the hints below and try to find a tiling using the given irregular 4-gon SOME. First, trace SOME on paper with its four angles labelled 1, 2, 3, 4. Remember that they add up to 360°. Cut out 15 identical copies.",
            "answer": {
              "answerKey": "Half-turn pairing about side midpoints enables extension; arbitrary 4-copy clusters fail without matching side lengths.",
              "schoolMethod": "<span class=\"ln given\">Given: 15 congruent cut-outs of quadrilateral SOME with angles 1, 2, 3, 4 satisfying ∠1 + ∠2 + ∠3 + ∠4 = 360°.</span>\n<span class=\"ln given\">To prove: Whether the 15 cut-outs tile around vertices and extend across the plane.</span>\n<span class=\"ln becuz\">∠1 + ∠2 + ∠3 + ∠4 = 360° (∵ angle sum property of a quadrilateral)</span>\n<span class=\"ln imp-step\">15 copies ⇒ at most 3 complete 4-angle clusters at a vertex (∵ 15 = 3 × 4 + 3)</span>\n<span class=\"ln becuz\">Fitting around O without gaps requires equal side lengths along common rays ⇒ not guaranteed for all Fig. 12.27 arrangements (∵ side-length mismatch)</span>\n<span class=\"ln imp-step\">Half-turn (180° rotation) about a side midpoint matches equal sides automatically ⇒ extends cleanly without gaps (∵ half-turn isometry)</span>\n<span class=\"ln imp-step\">∵ 15 copies can test local clusters, and half-turn pairing about side midpoints is the reliable extension method.</span>\n<span class=\"ln\"><span class=\"box\">Half-turn pairing about side midpoints enables extension; arbitrary 4-copy clusters fail without matching side lengths</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q10",
            "number": "10",
            "isHard": false,
            "page": 70,
            "text": "There are multiple ways of doing this, as shown in Fig. 12.27. Can you use any of these ways to continue fitting further copies of SOME to tile the plane? Try it with the 15 copies you made!\n\n![fig12-27](/figs/maths-0904ch12-reflect-fig12-27.png)",
            "answer": {
              "answerKey": "Not all Fig. 12.27 arrangements extend; 180° rotation about side midpoints extends.",
              "schoolMethod": "<span class=\"ln given\">Given: Arrangements of 4 copies of SOME from Fig. 12.27 and 15 cut-outs.</span>\n<span class=\"ln given\">To prove: Which Fig. 12.27 arrangements continue to tile the plane.</span>\n<span class=\"ln imp-step\">Arbitrary Fig. 12.27 4-copy arrangements ⇒ do not all extend to tile the plane (∵ side lengths along common rays may not match)</span>\n<span class=\"ln becuz\">Angles 1, 2, 3, 4 around a point sum to 360° ⇒ necessary angle condition only (∵ angle sum property of a quadrilateral)</span>\n<span class=\"ln imp-step\">Method 1 (180° rotation about side midpoints) ⇒ equal sides coincide along every shared edge (∵ half-turn isometry)</span>\n<span class=\"ln imp-step\">∵ Only the half-turn (180° rotation about side midpoints) arrangement is guaranteed to extend for any quadrilateral SOME.</span>\n<span class=\"ln\"><span class=\"box\">Not all Fig. 12.27 arrangements extend; 180° rotation about side midpoints extends</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q11",
            "number": "11",
            "isHard": false,
            "page": 70,
            "text": "Here is how one can tile! Recreate it with your pieces.\n\n![fig12-28](/figs/maths-0904ch12-reflect-fig12-28.png)",
            "answer": {
              "answerKey": "Fig. 12.28 is recreated by 180° rotations about the side midpoints in turn.",
              "schoolMethod": "<span class=\"ln given\">Given: Any simple quadrilateral SOME with interior angles labelled 1, 2, 3, 4 in order, and congruent cut-outs of SOME.</span>\n<span class=\"ln given\">To prove: Recreate Fig. 12.28 using 180° rotations about side midpoints.</span>\n<span class=\"ln becuz\">Take two congruent copies of SOME sharing edge SO (∵ given cut-outs)</span>\n<span class=\"ln becuz\">Rotate the second copy by 180° about the midpoint of SO ⇒ SO maps onto itself with endpoints swapped (∵ half-turn swaps endpoints)</span>\n<span class=\"ln arrow-step\">⇒ Interiors of the two copies lie on opposite sides of SO with no overlap (∵ half-turn about the midpoint)</span>\n<span class=\"ln becuz\">Repeat the 180° rotation about the midpoints of OM, ME, and ES in turn for every added copy (∵ Book Method 1)</span>\n<span class=\"ln becuz\">Angles 1, 2, 3, 4 meet around each vertex with sum 360° (∵ angle sum property of a quadrilateral)</span>\n<span class=\"ln imp-step\">∵ Fig. 12.28 is recreated as a gapless, overlapless tiling.</span>\n<span class=\"ln\"><span class=\"box\">Fig. 12.28 is recreated by 180° rotations about the side midpoints in turn</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q12",
            "number": "12",
            "isHard": false,
            "page": 70,
            "text": "How can we understand the figure? There seems to be a repeating pattern. (1) Can you precisely describe a procedure to draw the pattern so that someone can draw the tiling on their own, based only on your description? (2) Can you justify why your procedure works?",
            "answer": {
              "answerKey": "(1) Place SOME, rotate 180° about each side midpoint in turn, and repeat at every new edge; (2) half-turns swap endpoints, put interiors on opposite sides, and the angles sum to 360°.",
              "schoolMethod": "<span class=\"ln given\">Given: Quadrilateral SOME with angles 1, 2, 3, 4 satisfying ∠1 + ∠2 + ∠3 + ∠4 = 360°.</span>\n<span class=\"ln given\">To prove: (1) a reproducible procedure to draw Fig. 12.28; (2) justification of why it works.</span>\n<span class=\"ln becuz\">Place one copy of SOME and mark the midpoints of all four sides in turn (∵ construction)</span>\n<span class=\"ln becuz\">Rotate a congruent copy of SOME by 180° about each side midpoint in turn (∵ half-turn about a midpoint)</span>\n<span class=\"ln becuz\">At every new edge of every added copy, repeat the 180° rotation about its midpoint in turn (∵ iterative rule)</span>\n<span class=\"ln becuz\">The 180° rotation maps the shared side onto itself with endpoints swapped (∵ half-turn property)</span>\n<span class=\"ln arrow-step\">⇒ Interiors of adjacent copies lie on opposite sides of the shared edge with an exact length match (∵ no overlap)</span>\n<span class=\"ln becuz\">Around each vertex, angles 1, 2, 3, 4 meet with sum 360° (∵ angle sum property of a quadrilateral)</span>\n<span class=\"ln imp-step\">∵ The description is self-contained and justified.</span>\n<span class=\"ln\"><span class=\"box\">(1) Place SOME, rotate 180° about each side midpoint in turn, repeat at every new edge; (2) half-turns swap endpoints, put interiors on opposite sides, and the angles sum to 360°</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q13",
            "number": "13",
            "isHard": false,
            "page": 71,
            "text": "Now repeat this procedure at each edge of every copy of SOME that you add. Verify that this will result in a tiling! Two steps of a possible continuation are shown in Fig. 12.30. The first step (Fig. 12.30 A) adds 4 copies around the starting copy and the second step (Fig. 12.30 B) adds 4 more copies. Note two interesting things about the second step: (1) each new copy can be obtained by rotating any one of its neighbours, and both ways give the same result. (2) The new copies fit perfectly. Can you explain these facts by reasoning? This is needed to prove that the method works!\n\n![fig12-30](/figs/maths-0904ch12-reflect-fig12-30.png)",
            "answer": {
              "answerKey": "(1) Half-turns about either shared-edge midpoint fix the same corner copy (equivalently, successive half-turns give a translation); (2) edges match and angles sum to 360° without overlap.",
              "schoolMethod": "<span class=\"ln given\">Given: Starting copy SOME, Step 1 (Fig. 12.30 A) adding 4 copies, and Step 2 (Fig. 12.30 B) adding 4 corner copies.</span>\n<span class=\"ln given\">To prove: (1) both adjacent neighbours’ half-turns give the same corner copy; (2) all copies fit without gaps or overlaps.</span>\n<span class=\"ln becuz\">The corner copy lies adjacent to two Step-1 neighbours along two shared edges (∵ Fig. 12.30 B)</span>\n<span class=\"ln becuz\">A half-turn about either shared-edge midpoint swaps endpoints and fixes the corner copy’s position (∵ half-turn uniqueness)</span>\n<span class=\"ln becuz\">Equivalently, successive half-turns produce a translation matching the lattice image (∵ composition of half-turns)</span>\n<span class=\"ln arrow-step\">⇒ Both neighbour rotations yield the identical corner copy (∵ same shared edges and vertices)</span>\n<span class=\"ln becuz\">Shared edges have equal lengths and interiors lie on opposite sides (∵ half-turn isometry)</span>\n<span class=\"ln becuz\">Angles meeting around each vertex sum to 360° (∵ angle sum property of a quadrilateral)</span>\n<span class=\"ln imp-step\">∵ Both facts hold and the method yields a tiling.</span>\n<span class=\"ln\"><span class=\"box\">(1) Half-turns about either shared-edge midpoint fix the same corner copy (equivalently, successive half-turns give a translation); (2) edges match and angles sum to 360° without overlap</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q14",
            "number": "14",
            "isHard": false,
            "page": 71,
            "text": "Do you see which of the three possibilities shown in Fig. 12.27 occurs in the tiling?",
            "answer": {
              "answerKey": "Angles 1, 2, 3, 4 each once around a point in cyclic order, with equal sides meeting along the rays.",
              "schoolMethod": "<span class=\"ln given\">Given: Fig. 12.27 vertex arrangements and the half-turn tiling of SOME (Fig. 12.28).</span>\n<span class=\"ln given\">To prove: Identify descriptively which Fig. 12.27 possibility occurs in the tiling.</span>\n<span class=\"ln becuz\">In Fig. 12.28, four copies of SOME meet around each interior vertex (∵ half-turn construction)</span>\n<span class=\"ln becuz\">Each of the four angles 1, 2, 3, 4 appears once around the vertex in cyclic order (∵ half-turn incidence)</span>\n<span class=\"ln becuz\">Equal sides of adjacent copies meet along the common rays (∵ half-turn preserves side length)</span>\n<span class=\"ln becuz\">∠1 + ∠2 + ∠3 + ∠4 = 360° (∵ angle sum property of a quadrilateral)</span>\n<span class=\"ln imp-step\">∵ The Fig. 12.27 case with angles 1, 2, 3, 4 each once around a point in cyclic order and equal sides along rays occurs.</span>\n<span class=\"ln\"><span class=\"box\">Angles 1, 2, 3, 4 each once around a point in cyclic order, with equal sides meeting along the rays</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q15",
            "number": "15",
            "isHard": false,
            "page": 72,
            "text": "Before we explain Method 2, let us conduct a thought experiment. Remember the Varignon parallelogram for 4-gons (Theorem 9). Imagine that we have drawn this parallelogram in each copy of SOME in the tiling shown earlier in Fig. 12.28. Visualise what the picture looks like. Fig. 12.31 shows the result. It appears that the Varignon parallelograms form a grid, giving the same parallelogram tiling we saw in the introduction!\n\n![fig12-31](/figs/maths-0904ch12-reflect-fig12-31.png)",
            "answer": {
              "answerKey": "Yes; the side-midpoints form common vertices, the parallelogram sides are parallel to the diagonals of SOME, and half-turn images on opposite sides form a grid.",
              "schoolMethod": "<span class=\"ln given\">Given: A tiling of SOME (Fig. 12.28) with the Varignon parallelogram (Theorem 9) drawn in each copy.</span>\n<span class=\"ln given\">To prove: The Varignon parallelograms form a grid tiling.</span>\n<span class=\"ln becuz\">Joining the midpoints of consecutive sides of SOME gives its Varignon parallelogram (∵ Theorem 9)</span>\n<span class=\"ln becuz\">The sides of each Varignon parallelogram are parallel to the diagonals of SOME (∵ Midpoint Theorem)</span>\n<span class=\"ln becuz\">Two adjacent copies of SOME share a side having the same midpoint (∵ common midpoint)</span>\n<span class=\"ln arrow-step\">⇒ Their Varignon parallelograms share that midpoint as a common vertex (∵ incidence)</span>\n<span class=\"ln becuz\">Adjacent parallelograms are half-turn images sharing an edge or vertex on opposite sides (∵ half-turn about the midpoint)</span>\n<span class=\"ln imp-step\">∵ They join seamlessly into a parallelogram grid.</span>\n<span class=\"ln\"><span class=\"box\">Yes; the side-midpoints form common vertices, the parallelogram sides are parallel to the diagonals of SOME, and half-turn images on opposite sides form a grid</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q16",
            "number": "16",
            "isHard": false,
            "page": 72,
            "text": "This suggests an idea. What if we start by drawing just the simple grid tiling made by the Varignon parallelogram of SOME? Can we use this grid to construct the new tiling by SOME?",
            "answer": {
              "answerKey": "Yes, the Varignon parallelogram grid can be used to construct the tiling by SOME.",
              "schoolMethod": "<span class=\"ln given\">Given: The Varignon parallelogram PQRT of quadrilateral SOME (P, Q, R, T midpoints of SO, OM, ME, ES), tiled as a uniform grid of congruent parallelograms.</span>\n<span class=\"ln given\">To prove: Whether this grid can be used to construct a tiling of the plane by SOME itself.</span>\n<span class=\"ln imp-step\">Yes, the simple grid tiling made by the Varignon parallelogram of SOME can be used to construct the new tiling by SOME (∵ every quadrilateral tiles the plane by 180° rotations about the midpoints of its sides).</span>\n<span class=\"ln becuz\">In any quadrilateral SOME, joining the midpoints of consecutive sides forms the Varignon parallelogram PQRT (∵ by the Midpoint Theorem, opposite sides are ∥ to the same diagonal and equal to half its length)</span>\n<span class=\"ln becuz\">The area of the Varignon parallelogram PQRT is exactly half the area of SOME (∵ the four corner triangles outside PQRT together equal half the area of SOME)</span>\n<span class=\"ln arrow-step\">When congruent copies of PQRT are tiled in a uniform edge-to-edge grid, the vertices of each grid parallelogram mark the exact positions of the four side-midpoints of a copy of SOME ⇒ placing copies of SOME with their side-midpoints on grid vertices aligns them precisely (∵ midpoint matching)</span>\n<span class=\"ln arrow-step\">Each placed copy of SOME sits anchored on one parallelogram of the grid, and the vacant gaps formed between adjacent placed copies are bounded by edges matching rotated copies of SOME ⇒ placing 180°-rotated copies in the gaps covers the plane without gaps or overlaps (∵ half-turn isometry)</span>\n<span class=\"ln\"><span class=\"box\">Yes, the Varignon parallelogram grid can be used to construct the tiling by SOME</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q17",
            "number": "17",
            "isHard": false,
            "page": 72,
            "text": "A grid of Varignon parallelograms of SOME is given in Fig. 12.32. To begin with, focus only on the 9 green coloured copies of SOME in Fig. 12.31. We will first place only these 9 copies in Fig. 12.32. The corresponding parallelograms are shaded in Fig. 12.32. Place 9 copies of SOME so as to match the way the green coloured copies of SOME are placed in Fig. 12.31 (You were asked to give a precise description of how to do this in Exercise Set 12.3, Q5.) If done carefully, you will observe that each 4-gon you placed meets other placed copies exactly at vertices. Now see how 4 copies of SOME are made automatically in the gaps! Carefully place four more copies of SOME in these gaps. Continuing this process with more copies of SOME will give us the desired tiling.\n\n![fig12-32](/figs/maths-0904ch12-reflect-fig12-32.png)",
            "answer": {
              "answerKey": "The 9 green copies leave 4 congruent gaps that accommodate 4 rotated copies of SOME, continuing the tiling endlessly.",
              "schoolMethod": "<span class=\"ln given\">Given: 9 green copies of SOME placed on the 9 shaded Varignon parallelograms of Fig. 12.32, matching Fig. 12.31; 4 enclosed gaps lie between them.</span>\n<span class=\"ln given\">To prove: Place 9 copies on the shaded parallelograms; the 4 gaps fit 4 rotated copies of SOME; continuing gives a tiling.</span>\n<span class=\"ln imp-step\">Step 1: Identify the 9 shaded Varignon parallelograms in Fig. 12.32 corresponding to the 9 green copies of SOME in Fig. 12.31 (∵ each green copy’s four side-midpoints form one of these shaded parallelograms).</span>\n<span class=\"ln imp-step\">Step 2: Place 9 congruent copies of SOME on the 9 shaded parallelograms such that the four side-midpoints of each copy coincide with the four vertices of its shaded parallelogram (becuz opposite sides of each parallelogram are ∥ and equal to half the diagonals of SOME).</span>\n<span class=\"ln imp-step\">Step 3: Observe that each placed green copy meets neighbouring green copies strictly at its vertices (∵ adjacent green copies share side-midpoints through 180° rotation symmetry).</span>\n<span class=\"ln arrow-step\">Step 4: Locate the 4 enclosed empty gap regions trapped between the 9 green copies of SOME (∵ each gap is bounded by four segments equal in length to the four sides of SOME in reverse order).</span>\n<span class=\"ln arrow-step\">Step 5: Rotate 4 more congruent copies of SOME by 180° about the side-midpoints and place them into the 4 gaps (⇒ every corresponding side length and interior angle fits flush with zero overlap).</span>\n<span class=\"ln arrow-step\">Step 6: Check any shared vertex where four copies meet; each copy contributes one distinct interior angle of SOME (∵ ∠S + ∠O + ∠M + ∠E = 360°, filling the full angle around the vertex).</span>\n<span class=\"ln imp-step\">Step 7: Continue placing green and rotated copies alternately across the entire Varignon grid (⇒ the entire plane is tiled by SOME without any gaps or overlaps).</span>\n<span class=\"ln\"><span class=\"box\">The 9 green copies leave 4 congruent gaps that accommodate 4 rotated copies of SOME, continuing the tiling endlessly</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q18",
            "number": "18",
            "isHard": false,
            "page": 73,
            "text": "It should be emphasised that our procedure needs to be justified to assure us that it will always work. We will not do this here, but invite you to try it on your own!",
            "answer": {
              "answerKey": "Hence proved that the Varignon-grid construction always produces a valid, gap-free tiling for any quadrilateral SOME.",
              "schoolMethod": "<span class=\"ln given\">Given: A general quadrilateral SOME with midpoints P, Q, R, T of sides SO, OM, ME, ES respectively, forming a Varignon parallelogram PQRT tiled in a uniform edge-to-edge grid.</span>\n<span class=\"ln given\">To prove: Placing congruent copies of SOME on alternate parallelograms (with side-midpoints matching grid vertices) always leaves gaps congruent to SOME rotated by 180°, ensuring a gap-free, overlap-free tiling.</span>\n<span class=\"ln becuz\">By the Midpoint Theorem, in △SEM, RT ∥ SM and RT = ½SM, and in △SOM, PQ ∥ SM and PQ = ½SM (⇒ PQ ∥ RT and PQ = RT).</span>\n<span class=\"ln becuz\">Similarly, in △SOE, PT ∥ OE and PT = ½OE, and in △MOE, QR ∥ OE and QR = ½OE (⇒ PT ∥ QR and PT = QR).</span>\n<span class=\"ln imp-step\">Thus PQRT is a parallelogram whose sides are ∥ to and equal to half the diagonals of SOME (∵ both pairs of opposite sides are equal and ∥).</span>\n<span class=\"ln imp-step\">Now rotate a copy of SOME by 180° about midpoint P of side SO (⇒ point S maps to O, O maps to S, and side SO maps onto itself in reverse orientation).</span>\n<span class=\"ln becuz\">Under this 180° rotation about P, side SE maps to a segment ∥ SE and equal in length to SE (∵ a 180° rotation preserves length and maps every line to a ∥ line).</span>\n<span class=\"ln arrow-step\">The interior angle ∠OSE maps to an equal alternate interior angle at O (⇒ the rotated copy fits flush along side SO with no gap or overlap).</span>\n<span class=\"ln imp-step\">Repeating this 180° rotation about each midpoint P, Q, R, T produces four neighbouring copies sharing full sides SO, OM, ME, ES respectively (∵ adjacent copies lock edge-to-edge).</span>\n<span class=\"ln arrow-step\">Consider any enclosed gap region S’O’M’E’ trapped between four green copies around an unshaded parallelogram (∵ its four sides equal SO, OM, ME, ES and its four angles equal ∠S, ∠O, ∠M, ∠E).</span>\n<span class=\"ln arrow-step\">Joining diagonal S’M’ divides the gap into △S’O’M’ and △S’E’M’ (⇒ △S’O’M’ ≅ △SOM by SAS since S’O’ = SO, ∠O’ = ∠O, O’M’ = OM).</span>\n<span class=\"ln becuz\">Similarly, △S’E’M’ ≅ △SEM by SAS (∵ S’E’ = SE, ∠E’ = ∠E, E’M’ = EM), proving the entire gap region S’O’M’E’ ≅ SOME.</span>\n<span class=\"ln becuz\">At every vertex where four copies meet, the four distinct interior angles meet once each (⇒ ∠S + ∠O + ∠M + ∠E = 360°, leaving no gap or overlap).</span>\n<span class=\"ln imp-step\">∵ The Varignon-grid procedure always works for any quadrilateral SOME (∵ it depends only on the Midpoint Theorem, 180° rotation, and the 360° angle sum of a quadrilateral).</span>\n<span class=\"ln\"><span class=\"box\">Hence proved that the Varignon-grid construction always produces a valid, gap-free tiling for any quadrilateral SOME</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q19",
            "number": "19",
            "isHard": false,
            "page": 74,
            "text": "A Cutting-edge Discovery\n\nThe following shape—the first of its kind!—that leads to aperiodic tilings was discovered only recently in 2023 by a team of four mathematicians (Smith, Myers, Kaplan and Goodman-Strauss).\n\nCut out 15 identical copies of the following shape (known as the 'hat') and start to tile with it. Do you see any pattern? You will find that the hat shape will tile the plane endlessly, but without ever quite repeating the same pattern. That is why it is called an 'aperiodic' tiling.\n\n![hat](/figs/maths-0904ch12-reflect-hat.png)",
            "answer": {
              "answerKey": "No repeating pattern is formed; the ‘hat’ tiles the plane endlessly in an aperiodic (non-repeating) manner.",
              "schoolMethod": "<span class=\"ln given\">Given: 15 identical cutouts of the ‘hat’ shape (the aperiodic monotile discovered in 2023 by Smith, Myers, Kaplan, and Goodman-Strauss).</span>\n<span class=\"ln given\">To find: What pattern or tiling behaviour the 15 hat cutouts show.</span>\n<span class=\"ln imp-step\">Observation 1: Arranging the 15 identical cutouts of the ‘hat’ shape edge-to-edge fills the local region tightly without gaps or overlaps (∵ the boundary edges and angles are compatible under rotation and reflection).</span>\n<span class=\"ln imp-step\">Observation 2: The ‘hat’ is a 13-sided polygon formed by joining 8 congruent kites from a hexagonal grid (∵ its sides align along the kite edges of the underlying grid).</span>\n<span class=\"ln arrow-step\">Observation 3: No single repeating block or translational pattern appears across the arrangement (∵ shifting the tiling in any straight-line direction never makes it coincide with itself).</span>\n<span class=\"ln arrow-step\">Observation 4: Some copies of the hat must be flipped (reflected) to fit snugly alongside the unflipped copies (⇒ the tiling requires both the hat and its mirror image to remain gap-free).</span>\n<span class=\"ln becuz\">Observation 5: Unlike a periodic tiling such as the Varignon parallelogram grid of SOME, the hat produces an aperiodic tiling (∵ it covers the plane endlessly without ever repeating the same global pattern).</span>\n<span class=\"ln imp-step\">Conclusion: The ‘hat’ shape discovered in 2023 by Smith, Myers, Kaplan, and Goodman-Strauss is a true aperiodic monotile (∵ it tiles the infinite plane non-periodically using a single shape and its reflection).</span>\n<span class=\"ln\"><span class=\"box\">No repeating pattern is formed; the ‘hat’ tiles the plane endlessly in an aperiodic (non-repeating) manner</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          }
        ]
      }
    ]
  },
  {
    "id": "ch13",
    "number": 13,
    "title": "Two Variables, One Line",
    "slug": "two-variables-one-line",
    "code": "0904ch13",
    "partTwo": true,
    "exercises": [
      {
        "id": "ex13.1",
        "title": "Exercise Set 13.1",
        "questions": [
          {
            "id": "q1",
            "number": "1",
            "isHard": false,
            "text": "Write a linear equation in two variables in which a = 3, b = 0 and c = −1/5.",
            "answer": {
              "answerKey": "3x+0y−1/5=0 (equivalently 15x−1=0).",
              "schoolMethod": "<span class=\"ln given\">Given: a linear equation ax + by + c = 0 with a = 3, b = 0, c = −1/5.</span>\n<span class=\"ln\">Substituting the values in ax + by + c = 0:</span>\n<span class=\"ln indent\">3x + 0y + (−1/5) = 0  (∵ a = 3, b = 0, c = −1/5)</span>\n<span class=\"ln imp-step\">⇒ 3x + 0y − 1/5 = 0.</span>\n<span class=\"ln\"><span class=\"box\">3x + 0y − 1/5 = 0</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q2",
            "number": "2",
            "isHard": false,
            "text": "Complete the following table after expressing the given linear equations in standard form.\n\n| Linear equation in two variables | Standard Form | Coefficient of x | Coefficient of y | Constant term |\n|---|---|---|---|---|\n| y − 15 = √2x | | | | |\n| 3y − 2x = 0 | | | | |\n| 5x = 3y | | | | |\n| x = 8 | | | | |\n| 3y = 1 | | | | |",
            "answer": {
              "answerKey": "(i) √2x−y+15=0: (√2,−1,15); (ii) 2x−3y=0: (2,−3,0); (iii) 5x−3y=0: (5,−3,0); (iv) x−8=0: (1,0,−8); (v) 3y−1=0: (0,3,−1).",
              "schoolMethod": "<span class=\"ln given\">Given: linear equations in two variables; standard form ax + by + c = 0 (written with a ≥ 0).</span>\n<span class=\"ln\">(i) y − 15 = √2x ⇒ −√2x + y − 15 = 0 ⇒ √2x − y + 15 = 0  (∵ multiplied by −1 so that a ≥ 0)</span>\n<span class=\"ln\">(ii) 3y − 2x = 0 ⇒ −2x + 3y + 0 = 0 ⇒ 2x − 3y + 0 = 0  (∵ multiplied by −1 so that a ≥ 0)</span>\n<span class=\"ln\">(iii) 5x = 3y ⇒ 5x − 3y + 0 = 0  (∵ transposing 3y to LHS)</span>\n<span class=\"ln\">(iv) x = 8 ⇒ x + 0y − 8 = 0  (∵ transposing 8 and inserting 0y)</span>\n<span class=\"ln\">(v) 3y = 1 ⇒ 0x + 3y − 1 = 0  (∵ transposing 1 and inserting 0x)</span>\n<table class=\"question-table\">\n<thead><tr><th>Linear equation</th><th>Standard form</th><th>a</th><th>b</th><th>c</th></tr></thead>\n<tbody>\n<tr><td>y − 15 = √2x</td><td>√2x − y + 15 = 0</td><td>√2</td><td>−1</td><td>15</td></tr>\n<tr><td>3y − 2x = 0</td><td>2x − 3y + 0 = 0</td><td>2</td><td>−3</td><td>0</td></tr>\n<tr><td>5x = 3y</td><td>5x − 3y + 0 = 0</td><td>5</td><td>−3</td><td>0</td></tr>\n<tr><td>x = 8</td><td>x + 0y − 8 = 0</td><td>1</td><td>0</td><td>−8</td></tr>\n<tr><td>3y = 1</td><td>0x + 3y − 1 = 0</td><td>0</td><td>3</td><td>−1</td></tr>\n</tbody></table>\n<span class=\"ln\"><span class=\"box\">(√2,−1,15), (2,−3,0), (5,−3,0), (1,0,−8), (0,3,−1)</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q3",
            "number": "3",
            "isHard": false,
            "text": "(i) The cost of a notebook is twice the cost of a pen. Consider the cost of a notebook to be ₹t and that of a pen to be ₹p. Charlie wrote t = 2p, whereas Meera wrote p = 2t. Which of these two representations is correct?\n\n(ii) In a one-day International Cricket match between India and Sri Lanka played in Nagpur, two Indian batsmen together scored 176 runs. Manisha expressed this situation as x + y = 176, where the number of runs scored by one batsman is x, and the number of runs scored by the other is y. Is this a correct representation?",
            "answer": {
              "answerKey": "(i) Charlie is correct: t=2p. (ii) Yes, x+y=176.",
              "schoolMethod": "<span class=\"ln tiny-gap\">(i) Notebook ₹t, pen ₹p:</span>\n<span class=\"ln given\">Given: cost of a notebook = ₹t, cost of a pen = ₹p.</span>\n<span class=\"ln\">Cost of a notebook = 2 × cost of a pen</span>\n<span class=\"ln imp-step\">⇒ t = 2p.</span>\n<span class=\"ln becuz\">Meera wrote p = 2t, which says the pen costs twice the notebook — opposite of the given condition,</span>\n<span class=\"ln arrow-step\">∴ Charlie’s representation t = 2p is correct.</span>\n<span class=\"ln\"><span class=\"box\">Charlie: t = 2p</span> <span class=\"ans-tag\">Ans.</span></span>\n<hr class=\"sep\">\n<span class=\"ln tiny-gap\">(ii) Two batsmen scored 176 runs together:</span>\n<span class=\"ln given\">Given: runs of the two batsmen are x and y, and together they scored 176.</span>\n<span class=\"ln\">Sum of the runs = 176  (∵ “together” means the sum)</span>\n<span class=\"ln imp-step\">⇒ x + y = 176.</span>\n<span class=\"ln arrow-step\">∴ Manisha’s representation is correct.</span>\n<span class=\"ln\"><span class=\"box\">Yes, x + y = 176</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          }
        ]
      },
      {
        "id": "ex13.2",
        "title": "Exercise Set 13.2",
        "questions": [
          {
            "id": "q1",
            "number": "1",
            "isHard": false,
            "text": "Verify if the ordered pair (4, 3) is a solution of 5x − 6y = 2. Explain your reasoning.",
            "answer": {
              "answerKey": "Yes, (4, 3) is a solution: 5(4) − 6(3) = 2.",
              "schoolMethod": "<span class=\"ln given\">Given: the equation 5x − 6y = 2 and the ordered pair (4, 3).</span>\n<span class=\"ln\">LHS = 5x − 6y = 5(4) − 6(3)  (∵ substituting x = 4, y = 3)</span>\n<span class=\"ln indent\">= 20 − 18 = 2 = RHS.</span>\n<span class=\"ln imp-step\">∴ LHS = RHS, so (4, 3) satisfies 5x − 6y = 2.</span>\n<span class=\"ln\"><span class=\"box\">Yes, (4, 3) is a solution</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q2",
            "number": "2",
            "isHard": false,
            "text": "Find any two solutions for each of the following equations:\n\n(i) 7x − 3y = 21    (ii) 2x + 3y = 5",
            "answer": {
              "answerKey": "(i) (0, −7), (3, 0). (ii) (1, 1), (4, −1).",
              "schoolMethod": "<span class=\"ln tiny-gap\">(i) 7x − 3y = 21</span>\n<span class=\"ln\">Let x = 0 ⇒ 7(0) − 3y = 21 ⇒ −3y = 21 ⇒ y = −7  (∵ dividing by −3) ⇒ (0, −7).</span>\n<span class=\"ln\">Let y = 0 ⇒ 7x − 3(0) = 21 ⇒ 7x = 21 ⇒ x = 3  (∵ dividing by 7) ⇒ (3, 0).</span>\n<span class=\"ln imp-step\">∴ two solutions: (0, −7) and (3, 0).</span>\n<hr class=\"sep\">\n<span class=\"ln tiny-gap\">(ii) 2x + 3y = 5</span>\n<span class=\"ln\">Let x = 1 ⇒ 2(1) + 3y = 5 ⇒ 3y = 3 ⇒ y = 1  (∵ transposing 2, dividing by 3) ⇒ (1, 1).</span>\n<span class=\"ln\">Let x = 4 ⇒ 2(4) + 3y = 5 ⇒ 3y = −3 ⇒ y = −1  (∵ transposing 8, dividing by 3) ⇒ (4, −1).</span>\n<span class=\"ln imp-step\">∴ two solutions: (1, 1) and (4, −1).</span>\n<span class=\"ln\"><span class=\"box\">(i) (0, −7), (3, 0);  (ii) (1, 1), (4, −1)</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q3",
            "number": "3",
            "isHard": false,
            "text": "In the equations given below, m and n are unknown constants: 2mx + 3y = 7; 4x + ny = −10. If (2, −1) is the solution of both equations, find the values of m and n.",
            "answer": {
              "answerKey": "m = 5/2 and n = 18.",
              "schoolMethod": "<span class=\"ln given\">Given: 2mx + 3y = 7 and 4x + ny = −10, with (2, −1) a solution of both.</span>\n<span class=\"ln\">In 2mx + 3y = 7: 2m(2) + 3(−1) = 7  (∵ (2, −1) satisfies it)</span>\n<span class=\"ln indent\">⇒ 4m − 3 = 7 ⇒ 4m = 10 ⇒ m = 5/2.</span>\n<span class=\"ln\">In 4x + ny = −10: 4(2) + n(−1) = −10  (∵ (2, −1) satisfies it)</span>\n<span class=\"ln indent\">⇒ 8 − n = −10 ⇒ n = 18.</span>\n<span class=\"ln imp-step\">∴ m = 5/2 and n = 18.</span>\n<span class=\"ln\"><span class=\"box\">m = 5/2, n = 18</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q4",
            "number": "4",
            "isHard": false,
            "text": "Find two solutions which lie in different quadrants for each of the following linear equations. Identify the quadrants in which the points lie.\n\n(i) 5x + 3y = 7    (ii) 5x − 3y = 7    (iii) −5x + 3y = 7    (iv) −5x − 3y = 7\n\nVerify your solutions by representing the linear equations on a graph paper.",
            "answer": {
              "answerKey": "(i) (2,−1) QIV, (−1,4) QII; (ii) (2,1) QI, (−1,−4) QIII; (iii) (1,4) QI, (−2,−1) QIII; (iv) (1,−4) QIV, (−2,1) QII.",
              "schoolMethod": "<div class=\"diagram\"><svg viewbox=\"0 0 420 420\" width=\"380\">\n<line x1=\"28.0\" x2=\"28.0\" y1=\"405.0\" y2=\"15.0\" stroke=\"#e3ddc9\" stroke-width=\"0.7\"></line>\n<line x1=\"15.0\" x2=\"405.0\" y1=\"392.0\" y2=\"392.0\" stroke=\"#e3ddc9\" stroke-width=\"0.7\"></line>\n<line x1=\"54.0\" x2=\"54.0\" y1=\"405.0\" y2=\"15.0\" stroke=\"#e3ddc9\" stroke-width=\"0.7\"></line>\n<line x1=\"15.0\" x2=\"405.0\" y1=\"366.0\" y2=\"366.0\" stroke=\"#e3ddc9\" stroke-width=\"0.7\"></line>\n<line x1=\"80.0\" x2=\"80.0\" y1=\"405.0\" y2=\"15.0\" stroke=\"#e3ddc9\" stroke-width=\"0.7\"></line>\n<line x1=\"15.0\" x2=\"405.0\" y1=\"340.0\" y2=\"340.0\" stroke=\"#e3ddc9\" stroke-width=\"0.7\"></line>\n<line x1=\"106.0\" x2=\"106.0\" y1=\"405.0\" y2=\"15.0\" stroke=\"#e3ddc9\" stroke-width=\"0.7\"></line>\n<line x1=\"15.0\" x2=\"405.0\" y1=\"314.0\" y2=\"314.0\" stroke=\"#e3ddc9\" stroke-width=\"0.7\"></line>\n<line x1=\"132.0\" x2=\"132.0\" y1=\"405.0\" y2=\"15.0\" stroke=\"#e3ddc9\" stroke-width=\"0.7\"></line>\n<line x1=\"15.0\" x2=\"405.0\" y1=\"288.0\" y2=\"288.0\" stroke=\"#e3ddc9\" stroke-width=\"0.7\"></line>\n<line x1=\"158.0\" x2=\"158.0\" y1=\"405.0\" y2=\"15.0\" stroke=\"#e3ddc9\" stroke-width=\"0.7\"></line>\n<line x1=\"15.0\" x2=\"405.0\" y1=\"262.0\" y2=\"262.0\" stroke=\"#e3ddc9\" stroke-width=\"0.7\"></line>\n<line x1=\"184.0\" x2=\"184.0\" y1=\"405.0\" y2=\"15.0\" stroke=\"#e3ddc9\" stroke-width=\"0.7\"></line>\n<line x1=\"15.0\" x2=\"405.0\" y1=\"236.0\" y2=\"236.0\" stroke=\"#e3ddc9\" stroke-width=\"0.7\"></line>\n<line x1=\"236.0\" x2=\"236.0\" y1=\"405.0\" y2=\"15.0\" stroke=\"#e3ddc9\" stroke-width=\"0.7\"></line>\n<line x1=\"15.0\" x2=\"405.0\" y1=\"184.0\" y2=\"184.0\" stroke=\"#e3ddc9\" stroke-width=\"0.7\"></line>\n<line x1=\"262.0\" x2=\"262.0\" y1=\"405.0\" y2=\"15.0\" stroke=\"#e3ddc9\" stroke-width=\"0.7\"></line>\n<line x1=\"15.0\" x2=\"405.0\" y1=\"158.0\" y2=\"158.0\" stroke=\"#e3ddc9\" stroke-width=\"0.7\"></line>\n<line x1=\"288.0\" x2=\"288.0\" y1=\"405.0\" y2=\"15.0\" stroke=\"#e3ddc9\" stroke-width=\"0.7\"></line>\n<line x1=\"15.0\" x2=\"405.0\" y1=\"132.0\" y2=\"132.0\" stroke=\"#e3ddc9\" stroke-width=\"0.7\"></line>\n<line x1=\"314.0\" x2=\"314.0\" y1=\"405.0\" y2=\"15.0\" stroke=\"#e3ddc9\" stroke-width=\"0.7\"></line>\n<line x1=\"15.0\" x2=\"405.0\" y1=\"106.0\" y2=\"106.0\" stroke=\"#e3ddc9\" stroke-width=\"0.7\"></line>\n<line x1=\"340.0\" x2=\"340.0\" y1=\"405.0\" y2=\"15.0\" stroke=\"#e3ddc9\" stroke-width=\"0.7\"></line>\n<line x1=\"15.0\" x2=\"405.0\" y1=\"80.0\" y2=\"80.0\" stroke=\"#e3ddc9\" stroke-width=\"0.7\"></line>\n<line x1=\"366.0\" x2=\"366.0\" y1=\"405.0\" y2=\"15.0\" stroke=\"#e3ddc9\" stroke-width=\"0.7\"></line>\n<line x1=\"15.0\" x2=\"405.0\" y1=\"54.0\" y2=\"54.0\" stroke=\"#e3ddc9\" stroke-width=\"0.7\"></line>\n<line x1=\"392.0\" x2=\"392.0\" y1=\"405.0\" y2=\"15.0\" stroke=\"#e3ddc9\" stroke-width=\"0.7\"></line>\n<line x1=\"15.0\" x2=\"405.0\" y1=\"28.0\" y2=\"28.0\" stroke=\"#e3ddc9\" stroke-width=\"0.7\"></line>\n<line class=\"svgline\" x1=\"15.0\" x2=\"405.0\" y1=\"210.0\" y2=\"210.0\"></line>\n<line class=\"svgline\" x1=\"210.0\" x2=\"210.0\" y1=\"405.0\" y2=\"15.0\"></line>\n<text class=\"svglabel\" font-size=\"11\" x=\"397.0\" y=\"224.0\">x</text>\n<text class=\"svglabel\" font-size=\"11\" x=\"218.0\" y=\"27.0\">y</text>\n<text class=\"svglabel\" font-size=\"10\" x=\"198.0\" y=\"224.0\">O</text>\n<line class=\"svgline\" stroke-width=\"1.2\" x1=\"363.4\" y1=\"405.0\" x2=\"129.4\" y2=\"15.0\"></line>\n<line class=\"svgline\" stroke-width=\"1.2\" x1=\"129.4\" y1=\"405.0\" x2=\"363.4\" y2=\"15.0\"></line>\n<line class=\"svgline\" stroke-width=\"1.2\" x1=\"56.6\" y1=\"405.0\" x2=\"290.6\" y2=\"15.0\"></line>\n<line class=\"svgline\" stroke-width=\"1.2\" x1=\"290.6\" y1=\"405.0\" x2=\"56.6\" y2=\"15.0\"></line>\n<text class=\"svglabel\" font-size=\"14\" x=\"347.0\" y=\"67.0\">I</text>\n<text class=\"svglabel\" font-size=\"14\" x=\"61.0\" y=\"67.0\">II</text>\n<text class=\"svglabel\" font-size=\"14\" x=\"61.0\" y=\"353.0\">III</text>\n<text class=\"svglabel\" font-size=\"14\" x=\"347.0\" y=\"353.0\">IV</text>\n<circle cx=\"262.0\" cy=\"236.0\" fill=\"#b3372c\" r=\"3\"></circle>\n<text class=\"svglabel\" font-size=\"12\" x=\"268.0\" y=\"230.0\">A</text>\n<circle cx=\"184.0\" cy=\"106.0\" fill=\"#b3372c\" r=\"3\"></circle>\n<text class=\"svglabel\" font-size=\"12\" x=\"190.0\" y=\"100.0\">B</text>\n<circle cx=\"262.0\" cy=\"184.0\" fill=\"#b3372c\" r=\"3\"></circle>\n<text class=\"svglabel\" font-size=\"12\" x=\"268.0\" y=\"178.0\">C</text>\n<circle cx=\"184.0\" cy=\"314.0\" fill=\"#b3372c\" r=\"3\"></circle>\n<text class=\"svglabel\" font-size=\"12\" x=\"190.0\" y=\"308.0\">D</text>\n<circle cx=\"236.0\" cy=\"106.0\" fill=\"#b3372c\" r=\"3\"></circle>\n<text class=\"svglabel\" font-size=\"12\" x=\"242.0\" y=\"100.0\">E</text>\n<circle cx=\"158.0\" cy=\"236.0\" fill=\"#b3372c\" r=\"3\"></circle>\n<text class=\"svglabel\" font-size=\"12\" x=\"164.0\" y=\"230.0\">F</text>\n<circle cx=\"236.0\" cy=\"314.0\" fill=\"#b3372c\" r=\"3\"></circle>\n<text class=\"svglabel\" font-size=\"12\" x=\"242.0\" y=\"308.0\">G</text>\n<circle cx=\"158.0\" cy=\"184.0\" fill=\"#b3372c\" r=\"3\"></circle>\n<text class=\"svglabel\" font-size=\"12\" x=\"164.0\" y=\"178.0\">H</text>\n</svg></div>\n<span class=\"ln given\">Given: four linear equations; scale 1 cm = 1 unit on both axes.</span>\n<span class=\"ln tiny-gap\">(i) 5x + 3y = 7</span>\n<span class=\"ln\">Let x = 2 ⇒ 5(2) + 3y = 7 ⇒ y = -1  ⇒ (2, -1) lies in Quadrant IV.</span>\n<span class=\"ln\">Let x = -1 ⇒ y = 4 ⇒ (-1, 4) lies in Quadrant II.</span>\n<span class=\"ln\">Plot A(2, −1) and B(−1, 4), join them: the line is 5x + 3y = 7.</span>\n<span class=\"ln tiny-gap\">(ii) 5x − 3y = 7</span>\n<span class=\"ln\">Let x = 2 ⇒ 5(2) − 3y = 7 ⇒ y = 1  ⇒ (2, 1) lies in Quadrant I.</span>\n<span class=\"ln\">Let x = -1 ⇒ y = -4 ⇒ (-1, -4) lies in Quadrant III.</span>\n<span class=\"ln\">Plot C(2, 1) and D(−1, −4), join them: the line is 5x − 3y = 7.</span>\n<span class=\"ln tiny-gap\">(iii) −5x + 3y = 7</span>\n<span class=\"ln\">Let x = 1 ⇒ −5(1) + 3y = 7 ⇒ y = 4  ⇒ (1, 4) lies in Quadrant I.</span>\n<span class=\"ln\">Let x = -2 ⇒ y = -1 ⇒ (-2, -1) lies in Quadrant III.</span>\n<span class=\"ln\">Plot E(1, 4) and F(−2, −1), join them: the line is −5x + 3y = 7.</span>\n<span class=\"ln tiny-gap\">(iv) −5x − 3y = 7</span>\n<span class=\"ln\">Let x = 1 ⇒ −5(1) − 3y = 7 ⇒ y = -4  ⇒ (1, -4) lies in Quadrant IV.</span>\n<span class=\"ln\">Let x = -2 ⇒ y = 1 ⇒ (-2, 1) lies in Quadrant II.</span>\n<span class=\"ln\">Plot G(1, −4) and H(−2, 1), join them: the line is −5x − 3y = 7.</span>\n<span class=\"ln\"><span class=\"box\">(i) (2,−1) QIV, (−1,4) QII; (ii) (2,1) QI, (−1,−4) QIII; (iii) (1,4) QI, (−2,−1) QIII; (iv) (1,−4) QIV, (−2,1) QII</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q5",
            "number": "5",
            "isHard": false,
            "text": "Consider the graph of the equation 3x − 7y = 21 shown below. Does the point C (2, 3) lie on the line? Does it satisfy the equation? Can points that do not lie on the line satisfy the equation?\n\n![ch13-ex13-2-q5-graph](/figs/maths-0904ch13-ex13-2-q5-graph.png)",
            "answer": {
              "answerKey": "C(2, 3) is not on the line: 3(2) − 7(3) = −15 ≠ 21. No off-line point can satisfy the equation.",
              "schoolMethod": "<span class=\"ln given\">Given: 3x − 7y = 21 and the point C(2, 3).</span>\n<span class=\"ln\">LHS = 3(2) − 7(3)  (∵ x = 2, y = 3)</span>\n<span class=\"ln indent\">= 6 − 21 = −15, but RHS = 21.</span>\n<span class=\"ln becuz\">LHS ≠ RHS (−15 ≠ 21), C(2, 3) does not satisfy the equation,</span>\n<span class=\"ln arrow-step\">⇒ C does not lie on the line.</span>\n<span class=\"ln\">Can points off the line satisfy the equation? No</span>\n<span class=\"ln indent\">(∵ the graph consists of all and only the points whose coordinates satisfy the equation).</span>\n<span class=\"ln\"><span class=\"box\">C(2, 3): not on the line, does not satisfy it; No, off-line points cannot satisfy it</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q6",
            "number": "6",
            "isHard": false,
            "text": "State whether the following sentences are True or False. Justify your answer.\n\n(i) A linear equation in two variables has only one solution.\n\n(ii) The graph of a linear equation in two variables always passes through the origin.\n\n(iii) A linear equation in two variables can never have rational solutions.\n\n(iv) x = 3 is a valid linear equation in two variables.\n\n(v) The equation 2x + 3y = 7 has infinitely many solutions.\n\n(vi) The point (1, 2) is a solution of the equation 2x + 3y = 7.",
            "answer": {
              "answerKey": "(i) F  (ii) F  (iii) F  (iv) T  (v) T  (vi) F.",
              "schoolMethod": "<span class=\"ln tiny-gap\">(i) A linear equation in two variables has only one solution.</span>\n<span class=\"ln imp-step\">False.</span>\n<span class=\"ln becuz\">for every real x a real y follows, e.g. x + y = 5 has (1, 4), (2, 3), (0, 5), … infinitely many.</span>\n<span class=\"ln tiny-gap\">(ii) Its graph always passes through the origin.</span>\n<span class=\"ln imp-step\">False.</span>\n<span class=\"ln becuz\">the graph passes through (0, 0) only when c = 0; x + y = 5 does not (0 + 0 ≠ 5).</span>\n<span class=\"ln tiny-gap\">(iii) It can never have rational solutions.</span>\n<span class=\"ln imp-step\">False.</span>\n<span class=\"ln becuz\">x + y = 1 has the rational solution (1/2, 1/2).</span>\n<span class=\"ln tiny-gap\">(iv) x = 3 is a valid linear equation in two variables.</span>\n<span class=\"ln imp-step\">True.</span>\n<span class=\"ln becuz\">x = 3 is 1x + 0y − 3 = 0, i.e. ax + by + c = 0 with a = 1, b = 0, c = −3 (a, b not both zero).</span>\n<span class=\"ln tiny-gap\">(v) 2x + 3y = 7 has infinitely many solutions.</span>\n<span class=\"ln imp-step\">True.</span>\n<span class=\"ln becuz\">y = (7 − 2x)/3 gives a unique y for every real x.</span>\n<span class=\"ln tiny-gap\">(vi) (1, 2) is a solution of 2x + 3y = 7.</span>\n<span class=\"ln imp-step\">False.</span>\n<span class=\"ln becuz\">2(1) + 3(2) = 8 ≠ 7.</span>\n<span class=\"ln\"><span class=\"box\">(i) F  (ii) F  (iii) F  (iv) T  (v) T  (vi) F</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q7",
            "number": "7",
            "isHard": false,
            "text": "(i) Compare the solutions of the equations 3x + 4y = 7 and 6x + 8y = 14. Argue that they have the same set of solutions, that is, every solution of one is also a solution of the other.\n\n(ii) Show that the equations ax + by = c and kax + kby = kc, with k ≠ 0, have the same set of solutions.",
            "answer": {
              "answerKey": "(i) The equations are equivalent (divide by 2), so the solution sets are equal. (ii) Multiplying/dividing by k ≠ 0 gives each from the other, so the solution sets are equal.",
              "schoolMethod": "<span class=\"ln tiny-gap\">(i) 3x + 4y = 7 and 6x + 8y = 14:</span>\n<span class=\"ln\">Let (x₁, y₁) solve 3x + 4y = 7 ⇒ 3x₁ + 4y₁ = 7</span>\n<span class=\"ln indent\">⇒ 2(3x₁ + 4y₁) = 14  (∵ multiplying by 2) ⇒ 6x₁ + 8y₁ = 14 ⇒ (x₁, y₁) solves 6x + 8y = 14.</span>\n<span class=\"ln\">Conversely, let (x₂, y₂) solve 6x + 8y = 14 ⇒ dividing by 2 (≠ 0) gives 3x₂ + 4y₂ = 7.</span>\n<span class=\"ln imp-step\">∴ every solution of one is a solution of the other: same solution set.</span>\n<hr class=\"sep\">\n<span class=\"ln tiny-gap\">(ii) ax + by = c and kax + kby = kc (k ≠ 0):</span>\n<span class=\"ln\">If ax₁ + by₁ = c, multiply by k ⇒ kax₁ + kby₁ = kc, so (x₁, y₁) solves the second.</span>\n<span class=\"ln\">If kax₂ + kby₂ = kc, divide by k (valid since k ≠ 0) ⇒ ax₂ + by₂ = c, so (x₂, y₂) solves the first.</span>\n<span class=\"ln imp-step\">∴ both equations have exactly the same solution set.</span>\n<span class=\"ln\"><span class=\"box\">Both pairs have the same solution set</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          }
        ]
      },
      {
        "id": "ex13.3",
        "title": "Exercise Set 13.3",
        "questions": [
          {
            "id": "q1",
            "number": "1",
            "isHard": false,
            "text": "The following diagrams represent ski hills. Rank the hills in order of their steepness, from least to greatest.\n\n![ch13-ex13-3-q1-ski](/figs/maths-0904ch13-ex13-3-q1-ski.png)",
            "answer": {
              "answerKey": "B, C, A (slopes 6/11 ≈ 0.545 < 4/5 = 0.8 < 6/7 ≈ 0.857).",
              "schoolMethod": "<span class=\"ln given\">Given: slope (steepness) = vertical rise / horizontal run.</span>\n<span class=\"ln\">Hill A: 60/70 = 6/7 ≈ 0.857  (∵ dividing by 10)</span>\n<span class=\"ln\">Hill B: 60/110 = 6/11 ≈ 0.545  (∵ dividing by 10)</span>\n<span class=\"ln\">Hill C: 80/100 = 4/5 = 0.800  (∵ dividing by 20)</span>\n<span class=\"ln becuz\">0.545 < 0.800 < 0.857,</span>\n<span class=\"ln imp-step\">∴ steepness order from least to greatest: B, C, A.</span>\n<span class=\"ln\"><span class=\"box\">B, C, A</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q2",
            "number": "2",
            "isHard": false,
            "text": "The ramp at a loading dock rises 2.5 metres over a run of 4 metres. Find the slope of the ramp.\n\n![ch13-ex13-3-q2-ramp](/figs/maths-0904ch13-ex13-3-q2-ramp.png)",
            "answer": {
              "answerKey": "Slope = 5/8 = 0.625.",
              "schoolMethod": "<span class=\"ln given\">Given: vertical rise = 2.5 m, horizontal run = 4 m.</span>\n<span class=\"ln\">Slope = rise/run = 2.5/4 = 25/40  (∵ multiplying by 10) = 5/8  (∵ dividing by 5).</span>\n<span class=\"ln\"><span class=\"box\">Slope = 5/8 = 0.625</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q3",
            "number": "3",
            "isHard": false,
            "text": "Find the slope of the line l in each of the following diagrams.\n\n![ch13-ex13-3-q3-i](/figs/maths-0904ch13-ex13-3-q3-i.png)\n\n![ch13-ex13-3-q3-ii](/figs/maths-0904ch13-ex13-3-q3-ii.png)\n\n![ch13-ex13-3-q3-iii](/figs/maths-0904ch13-ex13-3-q3-iii.png)\n\n![ch13-ex13-3-q3-iv](/figs/maths-0904ch13-ex13-3-q3-iv.png)",
            "answer": {
              "answerKey": "(i) 0; (ii) −1; (iii) 2/3; (iv) undefined.",
              "schoolMethod": "<span class=\"ln given\">Given: slope m = (y₂ − y₁)/(x₂ − x₁).</span>\n<span class=\"ln tiny-gap\">(i) Horizontal line:</span>\n<span class=\"ln\">y₁ = y₂ ⇒ m = 0/(x₂ − x₁) = 0  (∵ x₁ ≠ x₂, 0 divided by a non-zero number is 0).</span>\n<span class=\"ln imp-step\">∴ m = 0.</span>\n<span class=\"ln tiny-gap\">(ii) Through (−4, 4) and (4, −4):</span>\n<span class=\"ln\">m = (−4 − 4)/(4 − (−4)) = −8/8 = −1.</span>\n<span class=\"ln tiny-gap\">(iii) Through (−4, −2) and (2, 2):</span>\n<span class=\"ln\">m = (2 − (−2))/(2 − (−4)) = 4/6 = 2/3.</span>\n<span class=\"ln tiny-gap\">(iv) Vertical line:</span>\n<span class=\"ln\">x₁ = x₂ ⇒ m = (y₂ − y₁)/0,</span>\n<span class=\"ln becuz\">division by zero is not defined,</span>\n<span class=\"ln imp-step\">∴ the slope is undefined.</span>\n<span class=\"ln\"><span class=\"box\">(i) 0;  (ii) −1;  (iii) 2/3;  (iv) undefined</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q4",
            "number": "4",
            "isHard": false,
            "text": "An accessibility ramp for wheelchairs is to be made alongside the staircase. The guidelines given for the slope of the ramp is 1 cm vertical rise to 12 cm horizontal length. What should be the horizontal length of the ramp if the total height of the stairs is 18 cm?\n\n![ch13-ex13-3-q4-wheelchair](/figs/maths-0904ch13-ex13-3-q4-wheelchair.png)",
            "answer": {
              "answerKey": "216 cm = 2.16 m.",
              "schoolMethod": "<span class=\"ln given\">Given: guideline slope = 1 cm rise per 12 cm length; stair height (rise) = 18 cm.</span>\n<span class=\"ln\">Let the ramp’s horizontal length be x cm.</span>\n<span class=\"ln\">rise/length = 1/12 ⇒ 18/x = 1/12  (∵ substituting)</span>\n<span class=\"ln\">⇒ x = 18 × 12 = 216  (∵ cross-multiplying)</span>\n<span class=\"ln imp-step\">∴ x = 216 cm = 2.16 m.</span>\n<span class=\"ln\"><span class=\"box\">216 cm = 2.16 m</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          }
        ]
      },
      {
        "id": "ex13.4",
        "title": "Exercise Set 13.4",
        "questions": [
          {
            "id": "q1",
            "number": "1",
            "isHard": false,
            "text": "A family buys movie tickets and snack boxes on two days. If a ticket costs ₹x and a snack box costs ₹y, write equations for (i) 2 tickets and 3 snack boxes cost ₹850; (ii) 4 tickets and 1 snack box cost ₹1100.",
            "answer": {
              "answerKey": "2x+3y=850 and 4x+y=1100.",
              "schoolMethod": "(i) Two tickets cost 2x and three snack boxes cost 3y, so **2x+3y=850**.\n\n(ii) Four tickets cost 4x and one snack box costs y, so **4x+y=1100**. These equations model the two purchases."
            }
          },
          {
            "id": "q2",
            "number": "2",
            "isHard": false,
            "text": "A taxi fare consists of fixed charge ₹x plus ₹y per kilometre. Sahil travels 6 km for ₹122 and Meena 8 km for ₹160. Form a pair of equations.",
            "answer": {
              "answerKey": "x+6y=122 and x+8y=160.",
              "schoolMethod": "Fixed charge is x, and the distance charge is y per kilometre. For 6 km, the total is x+6y=122. For 8 km, it is x+8y=160. Hence the system is **x+6y=122, x+8y=160**."
            }
          },
          {
            "id": "q3",
            "number": "3",
            "isHard": false,
            "text": "Adult tickets cost ₹150 and children’s tickets cost ₹100. There are 200 people and ₹25,000 is collected. If x adult and y child tickets are sold, form the equations.",
            "answer": {
              "answerKey": "x+y=200 and 150x+100y=25,000; solution x=100, y=100.",
              "schoolMethod": "Total attendance gives **x+y=200**. Ticket revenue gives **150x+100y=25,000**, or 3x+2y=500 after dividing by 50. From x+y=200, 2x+2y=400. Subtracting this from 3x+2y=500 gives x=100, so y=100. Thus 100 adult tickets and 100 children’s tickets fit the data."
            }
          }
        ]
      },
      {
        "id": "ex13.5",
        "title": "Exercise Set 13.5",
        "questions": [
          {
            "id": "q1",
            "number": "1",
            "isHard": false,
            "text": "Form a pair of linear equations for each of the following problems and find their solutions.\n\n(i) The sum of two integers is +5 and their difference is −21. Find the two numbers.\n\n(ii) The difference between two numbers is 26 and one number is three times the other. Find the numbers.\n\n(iii) The coach of a cricket team buys 7 bats and 6 balls for ₹8880. Later, she buys 3 bats and 5 balls for ₹4000. Find the cost of each bat and each ball.\n\n(iv) The taxi charges in a city consist of a fixed charge together with the charge for the distance covered for every km. For a distance of 10 km, the total amount paid is ₹155 and for a journey of 15 km, the total amount paid is ₹220. What is the fixed charge and the charge per km? How much does a person have to pay for travelling a distance of 25 km?\n\n(v) A fraction becomes equal to 9/11 if 2 is added to both the numerator and the denominator. If 3 is added to both the numerator and the denominator, it becomes equal to 5/6. Find the fraction.\n\n(vi) If we add 1 to the numerator and subtract 1 from the denominator, a fraction reduces to 1. It becomes equal to 1/2 if we add 1 only to the denominator. What is the fraction?\n\n(vii) Five years ago, Nuri was thrice as old as Sonu. Ten years later, Nuri will be twice as old as Sonu. How old are Nuri and Sonu?\n\n(viii) The sum of the digits of a two-digit number is 9. Also, nine times this number is twice the number obtained by reversing the order of the digits. Find the number.\n\n(ix) Meena went to a bank to withdraw ₹2000. She asked the cashier to give her ₹50 and ₹100 notes only. Meena got 25 notes in all. Find how many notes of ₹50 and ₹100 did she receive?\n\n(x) A lending library has a fixed charge for the first three days and an additional charge for each day thereafter. Saritha paid ₹27 for a book kept for seven days, while Susy paid ₹21 for the book she kept for five days. Find the fixed charge and the charge for each extra day.",
            "answer": {
              "answerKey": "(i) −8 and 13; (ii) 39 and 13; (iii) bat ₹1200, ball ₹80; (iv) fixed ₹25, ₹13/km, 25 km costs ₹350; (v) $\\dfrac{7}{9}$; (vi) $\\dfrac{3}{5}$; (vii) Nuri 50, Sonu 20; (viii) 18; (ix) ten ₹50 notes and fifteen ₹100 notes; (x) fixed ₹15, then ₹3 per extra day.",
              "schoolMethod": "**(i)** Let the integers be x,y. x+y=5 and x−y=−21. Adding gives 2x=−16 ⇒ x=−8; hence y=13.\n\n**(ii)** Let the larger number x and smaller y. x−y=26 and x=3y. Thus 3y−y=26 ⇒ y=13, x=39.\n\n**(iii)** Let bat cost b and ball cost c. 7b+6c=8880 ...(1), 3b+5c=4000 ...(2). Multiply (1) by 5 and (2) by 6: 35b+30c=44400; 18b+30c=24000. Subtract: 17b=20400, so b=₹1200. Substitute into (2): 3600+5c=4000 ⇒ c=₹80.\n\n**(iv)** Let fixed charge f and per-km fare r. f+10r=155, f+15r=220. Subtracting gives 5r=65 ⇒ r=₹13/km. Then f=155−130=₹25. For 25 km, fare=25+13×25=**₹350**.\n\n**(v)** Let the fraction be $\\dfrac{x}{y}$. $\\dfrac{x+2}{y+2}$=$\\dfrac{9}{11}$ ⇒ 11x−9y=−4 ...(1). $\\dfrac{x+3}{y+3}$=$\\dfrac{5}{6}$ ⇒ 6x−5y=−3 ...(2). Multiplying (1) by 5 and (2) by 9: 55x−45y=−20, 54x−45y=−27. Thus x=7; substituting in (2), 42−5y=−3 ⇒ y=9. Fraction=**$\\dfrac{7}{9}$**.\n\n**(vi)** $\\dfrac{x+1}{y-1}$=1 gives y=x+2. Also $\\dfrac{x}{y+1}$=$\\dfrac{1}{2}$ gives 2x=y+1. Substitute: 2x=x+3 ⇒ x=3 and y=5. The fraction is **$\\dfrac{3}{5}$**.\n\n**(vii)** Let current ages be N and S. N−5=3(S−5) ⇒ N=3S−10. N+10=2(S+10) ⇒ N=2S+10. Equating, 3S−10=2S+10 ⇒ S=20, N=50.\n\n**(viii)** Let tens digit a and units digit b. a+b=9. The number is 10a+b, reversed is 10b+a, and 9(10a+b)=2(10b+a). Simplify: 88a=11b, hence b=8a. Therefore 9a=9 ⇒ a=1,b=8, number **18**.\n\n**(ix)** Let x be the number of ₹50 notes and y the number of ₹100 notes. x+y=25 and 50x+100y=2000, i.e. x+2y=40. Subtract x+y=25: y=15, so x=10.\n\n**(x)** Let F be the fee for the first three days and r the charge for each additional day. F+4r=27 and F+2r=21. Subtract: 2r=6 ⇒ r=₹3; F=21−6=₹15."
            }
          },
          {
            "id": "q2",
            "number": "2",
            "isHard": false,
            "text": "Form a pair of linear equations and find their common solutions graphically.\n\n10 students of Grade 9 took part in a Mathematics quiz. If the number of girls is 4 more than the number of boys, find the number of boys and girls who took part in the quiz.",
            "answer": {
              "answerKey": "3 boys and 7 girls.",
              "schoolMethod": "Let b be boys and g be girls. Total students: b+g=10. “Four more girls than boys” gives g−b=4. We add the equations: 2g=14 ⇒ g=7; then b=3.\n\nFor a graph, write g=10−b and g=b+4. We plot the first through (0,10),(10,0), and the second through (0,4),(3,7). They intersect at **(b,g)=(3,7)**, giving 3 boys and 7 girls."
            }
          },
          {
            "id": "q3",
            "number": "3",
            "isHard": false,
            "text": "Use the ratios a₁/a₂, b₁/b₂, c₁/c₂, to determine whether the lines representing the following pairs of linear equations intersect at a point, are parallel or are coincident.\n\n(i) 5x − 4y + 8 = 0; 7x + 6y − 9 = 0\n\n(ii) 9x + 3y + 12 = 0; 18x + 6y + 24 = 0\n\n(iii) 6x − 3y + 10 = 0; 2x − y + 9 = 0",
            "answer": {
              "answerKey": "(i) Intersect at one point; (ii) coincident; (iii) parallel and distinct.",
              "schoolMethod": "(i) $\\dfrac{a₁}{a₂}$=$\\dfrac{5}{7}$, $\\dfrac{b₁}{b₂}$=−$\\dfrac{4}{6}$=−$\\dfrac{2}{3}$; these differ. So the lines intersect at one point. Solving 5x−4y=−8 and 7x+6y=9 gives 29x=−6, so x=−$\\dfrac{6}{29}$ and y=$\\dfrac{101}{58}$.\n\n(ii) $\\dfrac{18}{9}$=$\\dfrac{6}{3}$=$\\dfrac{24}{12}$=2. All coefficient and constant ratios agree, so the equations describe **coincident lines** and have infinitely many common solutions.\n\n(iii) $\\dfrac{6}{2}$=3 and $\\dfrac{-3}{-1}$=3, but $\\dfrac{10}{9}$≠3. Coefficients are proportional while constants are not, so the lines are **parallel and distinct**; there is no common solution."
            }
          },
          {
            "id": "q4",
            "number": "4",
            "isHard": false,
            "text": "Which of the following pairs of linear equations have solutions? If they have solutions, find them graphically.\n\n(i) x + y = 5, 2x + 2y = 10\n\n(ii) x − y = 8, 3x − 3y = 16\n\n(iii) 2x + y − 6 = 0, 4x − 2y − 4 = 0\n\n(iv) 2x − 2y − 2 = 0, 4x − 4y − 5 = 0",
            "answer": {
              "answerKey": "(i) Coincident, infinitely many solutions; (ii) no solution; (iii) (2,2); (iv) no solution.",
              "schoolMethod": "(i) Dividing the second equation by 2 gives x+y=5, the first equation itself. The graphs coincide, so every point on x+y=5 is a common solution.\n\n(ii) The equations reduce to x−y=8 and x−y=$\\dfrac{16}{3}$. These are distinct parallel lines; there is **no solution**.\n\n(iii) 2x+y=6 and 4x−2y=4. Doubling the first gives 4x+2y=12. We add the second: 8x=16 ⇒ x=2; then y=2. The graphs intersect at **(2,2)**.\n\n(iv) The first reduces to x−y=1 and the second to x−y=$\\dfrac{5}{4}$. The lines are parallel and distinct, so there is no solution."
            }
          },
          {
            "id": "q5",
            "number": "5",
            "isHard": false,
            "text": "Half the perimeter of a rectangular garden, whose length is 4 m more than its width, is 36 m. Find the dimensions of the garden.",
            "answer": {
              "answerKey": "Length 20 m; width 16 m.",
              "schoolMethod": "Let width=w m, length=l m. Half the perimeter is l+w=36, and l=w+4. Substitute: (w+4)+w=36 ⇒ 2w=32 ⇒ w=16 m. Then l=20 m. We check: l+w=36 and l−w=4."
            }
          },
          {
            "id": "q6",
            "number": "6",
            "isHard": false,
            "text": "Given the linear equation 2x + 3y − 8 = 0, write another linear equation in two variables so that the graphs of the pair formed represent (i) intersecting lines (ii) parallel lines (iii) coincident lines.",
            "answer": {
              "answerKey": "Examples: (i) x+y−1=0; (ii) 4x+6y−10=0; (iii) 4x+6y−16=0.",
              "schoolMethod": "(i) **Intersecting:** We choose x+y−1=0. Its x:y coefficient ratio 1:1 differs from 2:3, so there is one intersection.\n\n(ii) **Parallel, distinct:** We choose 4x+6y−10=0. The x and y coefficients are twice those of the original, but the constant −10 is not twice −8 (which would be −16). So the lines are parallel but not coincident.\n\n(iii) **Coincident:** multiply the whole original equation by 2, obtaining **4x+6y−16=0**. Both equations represent the same line."
            }
          },
          {
            "id": "q7",
            "number": "7",
            "isHard": false,
            "text": "Here is a problem that was posed by Mahāvīrāchārya in Gaṇita sāra saṅgraha (c. 850 CE).\n\nThe price of 9 citrons and 7 fragrant wood-apples taken together is 107; and the price of 7 citrons and 9 fragrant wood-apples taken together is 101.\n\nO mathematician, tell me quickly the price of each citron and of each fragrant wood-apple.\n\n(Hint: The given problem can be modelled as\n\n9x + 7y = 107\n7x + 9y = 101\n\nCan you figure out a way of solving these equations without directly using elimination or the substitution method? What is special in this pair of equations? The x and y coefficients are interchanged in the 2 equations.\n\nWhat will happen if we add the pair of equations? What will happen if we subtract the pair of equations? Can the resulting equations be solved to find the values of x and y?)",
            "answer": {
              "answerKey": "Citron ₹8; fragrant wood-apple ₹5.",
              "schoolMethod": "We add the equations: 16x+16y=208 ⇒ x+y=13. Subtract the second equation from the first: 2x−2y=6 ⇒ x−y=3. We add these simpler equations: 2x=16, so x=8. Then y=13−8=5. Therefore one citron costs **₹8** and one fragrant wood-apple **₹5**."
            }
          },
          {
            "id": "q8",
            "number": "8",
            "isHard": false,
            "text": "5 pencils and 7 pens together cost ₹50, whereas 7 pencils and 5 pens together cost ₹46. Find the cost of each pencil and pen.",
            "answer": {
              "answerKey": "Pencil ₹3; pen ₹5.",
              "schoolMethod": "Let pencil cost be p and pen cost be q. 5p+7q=50 and 7p+5q=46. Adding: 12p+12q=96 ⇒ p+q=8. Subtracting the first from the second: 2p−2q=−4 ⇒ p−q=−2. We add the last two relations: 2p=6 ⇒ p=3; hence q=5. We check: 5(3)+7(5)=50 and 7(3)+5(5)=46."
            }
          },
          {
            "id": "q9",
            "number": "9",
            "isHard": false,
            "text": "Find the height of the stool.\n\n![ch13-ex13-5-q9-stool](/figs/maths-0904ch13-ex13-5-q9-stool.png)",
            "answer": {
              "answerKey": "Stool height = 55 cm; cat height = 30 cm.",
              "schoolMethod": "Let s be stool height and c be cat height. In the first picture, the cat is on the stool, so s+c=85. In the second, the cat is on the floor and the stool seat is 25 cm above its head, so s−c=25. We add the equations: 2s=110 ⇒ **s=55 cm**. Then c=85−55=30 cm. The stool is 55 cm high."
            }
          }
        ]
      },
      {
        "id": "ex13.end",
        "title": "End-of-Chapter Exercises",
        "questions": [
          {
            "id": "q1",
            "number": "1",
            "isHard": false,
            "text": "The graph of the line y = 3x, passing through (0, 0) and (2, 6) is given below.\n\n(i) Identify the slope of the line from the graph and explain how you calculated it using the two points on the line.\n\n(ii) What is the y-intercept of the line? Explain its significance.\n\n(iii) A water tank is being filled so that the water level y (in cm) after x minutes follows this graph.\n\n(a) How high is the water after 5 minutes?\n\n(b) How many minutes will it take for the water to reach a height of 21 cm?\n\n(iv) Without drawing a new graph, determine whether the point (4, 10) lies on this line. Justify your answer.\n\n(v) Plot the point where this line intersects the line x = 3. Explain how you found the coordinates.\n\n![ch13-end-q1-graph](/figs/maths-0904ch13-end-q1-graph.png)",
            "answer": {
              "answerKey": "Slope 3; y-intercept 0; 15 cm after 5 min; 7 min for 21 cm; (4,10) is not on line; intersection (3,9).",
              "schoolMethod": "(i) Slope m=$\\dfrac{y₂-y₁}{x₂-x₁}$=$\\dfrac{6-0}{2-0}$=**3**.\n\n(ii) At x=0, y=0, so the y-intercept is 0. In the tank context, the water level starts at 0 cm.\n\n(iii)(a) At x=5, y=3(5)=**15 cm**. (b) For y=21, 21=3x, so x=**7 minutes**.\n\n(iv) At x=4 the line predicts y=3(4)=12, not 10. Therefore (4,10) does not lie on the line.\n\n(v) If x=3, then y=3×3=9. The intersection point is **(3,9)**."
            }
          },
          {
            "id": "q2",
            "number": "2",
            "isHard": false,
            "text": "In countries like the USA, temperature is measured in Fahrenheit, whereas in countries like India, it is measured in Celsius. Here is a linear equation that converts Celsius to Fahrenheit:\n\nF = (9/5)C + 32\n\n(i) Draw the graph of the linear equation above using Celsius on the x-axis and Fahrenheit on the y-axis.\n\n(ii) If the temperature is 30 °C, what is the temperature in Fahrenheit?\n\n(iii) If the temperature is 95 °F, what is the temperature in Celsius?\n\n(iv) If the temperature is 0 °C, what is the temperature in Fahrenheit and if the temperature is 0 °F, what is the temperature in Celsius?\n\n(v) Is there a temperature which is numerically the same in both Fahrenheit and Celsius? If yes, find it.",
            "answer": {
              "answerKey": "(i) Plot e.g. (0,32),(100,212), join them; (ii) 86°F; (iii) 35°C; (iv) 32°F and −$\\dfrac{160}{9}$°C ≈−17.8°C; (v) −40°.",
              "schoolMethod": "(i) The graph is a straight line. Useful points are: C=0 gives F=32; C=100 gives F=($\\dfrac{9}{5}$)(100)+32=212; C=−40 gives F=−40. We plot points (0,32), (100,212), and join them with a straight line.\n\n(ii) F=($\\dfrac{9}{5}$)(30)+32=54+32=**86°F**.\n\n(iii) 95=($\\dfrac{9}{5}$)C+32 ⇒ 63=($\\dfrac{9}{5}$)C ⇒ C=63×$\\dfrac{5}{9}$=**35°C**.\n\n(iv) At C=0, F=32°F. At F=0, 0=($\\dfrac{9}{5}$)C+32 ⇒ C=−$\\dfrac{160}{9}$≈**−17.78°C**.\n\n(v) We set F=C: C=($\\dfrac{9}{5}$)C+32 ⇒ −($\\dfrac{4}{5}$)C=32 ⇒ C=−40. Thus **−40°C=−40°F**."
            }
          },
          {
            "id": "q3",
            "number": "3",
            "isHard": false,
            "text": "Solve the following system of equations graphically:\n2x + y = 6, 2x − y − 2 = 0.",
            "answer": {
              "answerKey": "The lines intersect at (2,2).",
              "schoolMethod": "We rewrite the equations as y=6−2x and y=2x−2. For the first line, plot (0,6) and (3,0). For the second, plot (0,−2) and (1,0). We draw both straight lines; their intersection satisfies both equations. Algebraically checking the intersection: We add 2x+y=6 and 2x−y=2 to get 4x=8, so x=2; then y=2. The graphical solution is **(2,2)**."
            }
          },
          {
            "id": "q4",
            "number": "4",
            "isHard": false,
            "text": "Find the point of intersection of the lines shown on the cover page.",
            "answer": {
              "answerKey": "The lines 15x−10y−115=0 and 15x+100y−335=0 intersect at (9, 2).",
              "schoolMethod": "The cover gives the two lines **15x − 10y − 115 = 0** and **15x + 100y − 335 = 0**.\n\nRewrite and divide by 5:\n\n3x − 2y = 23 … (1)\n\n3x + 20y = 67 … (2)\n\nSubtract (1) from (2): 22y = 44, so y = 2.\n\nSubstitute y = 2 into (1): 3x − 4 = 23 ⇒ 3x = 27 ⇒ x = 9.\n\nCheck: 15(9) − 10(2) − 115 = 0 and 15(9) + 100(2) − 335 = 0.\n\n**Therefore, the point of intersection is (9, 2).**"
            }
          },
          {
            "id": "q5",
            "number": "5",
            "isHard": false,
            "text": "Give a formula to find the x-intercept of the line y = mx + c.",
            "answer": {
              "answerKey": "x-intercept = −$\\dfrac{c}{m}$ when m≠0.",
              "schoolMethod": "At the x-intercept, y=0. Substitute into y=mx+c: 0=mx+c ⇒ mx=−c. If m≠0, **x=−$\\dfrac{c}{m}$**. If m=0 and c≠0, the horizontal line never meets the x-axis; if m=c=0, the line is the x-axis itself and every point on it is an intercept."
            }
          },
          {
            "id": "q6",
            "number": "6",
            "isHard": false,
            "text": "A person is choosing between two mobile plans.\n\nPlan A: ₹50 monthly fee + ₹0.20 per minute of call time.\n\nPlan B: ₹30 monthly fee + ₹0.30 per minute of call time.\n\nFor how many minutes of calling per month is Plan A cheaper than Plan B? For how many minutes is Plan B cheaper? Also find the number of minutes at which both plans cost the same.",
            "answer": {
              "answerKey": "A is cheaper for more than 200 minutes; B for fewer than 200; equal at 200 minutes.",
              "schoolMethod": "For m call minutes, A(m)=50+0.20m and B(m)=30+0.30m. We set equal: 50+0.20m=30+0.30m ⇒ 20=0.10m ⇒ m=200. At 200 min both cost ₹90. If m<200, Plan B is cheaper because it has the lower fixed fee; if m>200, Plan A is cheaper because its per-minute charge is lower."
            }
          },
          {
            "id": "q7",
            "number": "7",
            "isHard": false,
            "text": "How many lines exist that\n\n(i) have a given slope?\n\n(ii) have a given slope and pass through a given point?",
            "answer": {
              "answerKey": "(i) Infinitely many; (ii) exactly one.",
              "schoolMethod": "(i) A fixed slope fixes only the direction. The line y=mx+c has that slope for every choice of intercept c, so there are **infinitely many** parallel lines.\n\n(ii) A fixed slope m and point (x₀,y₀) determine c uniquely: c=y₀−mx₀. Therefore exactly **one line** has that slope and passes through that point."
            }
          },
          {
            "id": "q8",
            "number": "8",
            "isHard": false,
            "text": "For what values of p does the pair of equations given below have a unique solution?\n4x + py + 8 = 0;  2x + 2y + 2 = 0.",
            "answer": {
              "answerKey": "p≠4.",
              "schoolMethod": "Two lines have a unique intersection when their x and y coefficients are not proportional, i.e. a₁b₂−a₂b₁≠0. Here 4(2)−2p=8−2p≠0 ⇒ p≠4. When p=4 the coefficient ratios agree and the lines are parallel but not coincident (constants do not match), so there is no unique solution."
            }
          },
          {
            "id": "q9",
            "number": "9",
            "isHard": false,
            "text": "Find the values of a and b for which the following system of equations has infinitely many solutions:\n(a + b)x − 2by = 5a + 2b + 1; 3x − y = 14.",
            "answer": {
              "answerKey": "a=5 and b=1.",
              "schoolMethod": "For coincident lines, all three ratios must agree. We write the first as (a+b)x−2by−(5a+2b+1)=0 and the second as 3x−y−14=0. The coefficient ratio requires $\\dfrac{a+b}{3}$=$\\dfrac{-2b}{-1}$=2b. Hence a+b=6b, so a=5b. The constant ratio gives $\\dfrac{5a+2b+1}{14}$=2b. Substitute a=5b: (25b+2b+1)=28b ⇒ b=1; thus a=5. These values make the first equation 6x−2y=28, twice the second equation."
            }
          },
          {
            "id": "q10",
            "number": "10",
            "isHard": false,
            "text": "Find the value of ‘k’ for which the following system of equations represents a pair of coincident lines:\nx + 2y = 3; (k − 1)x + (k + 1)y = k + 3.",
            "answer": {
              "answerKey": "k=3.",
              "schoolMethod": "We write the first as x+2y−3=0 and the second as (k−1)x+(k+1)y−(k+3)=0. For coincident lines, the second coefficient triple must be a scalar multiple λ of (1,2,−3). Thus k−1=λ and k+1=2λ. Subtracting gives 2=k−1, so k=3 and λ=2. We check the constant: −(k+3)=−6=2(−3), so all three coefficients are proportional. Therefore **k=3**."
            }
          },
          {
            "id": "q11",
            "number": "11",
            "isHard": false,
            "text": "(i) Robot 1 starts from the origin and traces a path by repeatedly moving 3 units to the right and then 4 units upward. Robot 2 starts from the point (10, 0) and repeatedly moves 1 unit to the right and then 2 units upward. Will the paths traced by these two robots intersect and if so, where?\n\n(ii) Robot 1 starts from (3, 0) and traces a path by repeatedly moving 5 units to the right and then 5 units upward. Robot 2 starts from the point (7, 0) and repeatedly moves 5 units to the right and then 3 units downwards. Will the paths traced by these two robots intersect and if so, where?",
            "answer": {
              "answerKey": "(i) Yes. The isolated intersections are (24, 28) and (33, 44); the paths also overlap along the segments from (26, 32) to (27, 32), from (27, 32) to (27, 34), from (28, 36) to (29, 36), from (30, 38) to (30, 40), and from (30, 40) to (31, 40). (ii) Yes. The first horizontal segments overlap from (7, 0) to (8, 0).",
              "schoolMethod": "We trace the **actual horizontal and vertical segments**, including their endpoints; comparing only the robots’ overall directions would miss overlaps.\n\n**(i)** Robot 1 has horizontal segments at heights 0, 4, 8, …, with each segment 3 units long, and vertical segments 4 units long. Robot 2 has horizontal segments at heights 0, 2, 4, …, with each segment 1 unit long, and vertical segments 2 units long. Comparing segments at the same height or on the same vertical line gives these common parts:\n\n• Isolated intersection points: **(24, 28)** and **(33, 44)**.\n• Shared horizontal segment at height 32: **from (26, 32) to (27, 32)**.\n• Shared vertical segment at x = 27: **from (27, 32) to (27, 34)**.\n• Shared horizontal segment at height 36: **from (28, 36) to (29, 36)**.\n• Shared vertical segment at x = 30: **from (30, 38) to (30, 40)**.\n• Shared horizontal segment at height 40: **from (30, 40) to (31, 40)**.\n\nThus, the paths share portions of five segments, besides the two isolated points. The endpoints listed for adjacent shared portions are intentionally repeated because the overlap changes from horizontal to vertical there.\n\n**(ii)** Robot 1’s first horizontal segment runs from (3, 0) to (8, 0). Robot 2’s first horizontal segment runs from (7, 0) to (12, 0). Hence they share the segment **from (7, 0) to (8, 0)**. After leaving the x-axis, Robot 1 moves upward while Robot 2 moves downward, so their later vertical/horizontal steps do not meet."
            }
          },
          {
            "id": "q12",
            "number": "12",
            "isHard": true,
            "text": "At a certain time, Jacob notices that his digital watch reads ‘a’ minutes after two o’clock. Fifteen minutes later, it reads ‘b’ minutes after three o’clock. He noticed that a is six times greater than b. What time was it when he looked at his watch for the second time?",
            "answer": {
              "answerKey": "3:09.",
              "schoolMethod": "From 2:a to 3:b, the elapsed time is (60−a)+b minutes. It is 15, so 60−a+b=15 ⇒ a−b=45. Given a=6b, 6b−b=45 ⇒ 5b=45 ⇒ b=9. The second reading is **3:09**."
            }
          },
          {
            "id": "q13",
            "number": "13",
            "isHard": true,
            "text": "The sum of the digits of a two-digit number is 15. The number obtained by interchanging the digits exceeds the given number by 9. Find the number.",
            "answer": {
              "answerKey": "78.",
              "schoolMethod": "Let the tens digit be x and units digit be y. x+y=15. The number is 10x+y; the reversed number is 10y+x. The difference condition is (10y+x)−(10x+y)=9 ⇒ 9(y−x)=9 ⇒ y−x=1. We add the two equations: x+y=15 and y−x=1 give 2y=16 ⇒ y=8, x=7. The number is **78**; reversed 87 is 9 greater."
            }
          },
          {
            "id": "q14",
            "number": "14",
            "isHard": true,
            "text": "In a cyclic quadrilateral ABCD, ∠A = (x + 7)°, ∠B = (y + 8)°, ∠C = (3y + 23)° and ∠D = (4x + 12)°. Find all four angles of the cyclic quadrilateral.",
            "answer": {
              "answerKey": "∠A=37°, ∠B=48°, ∠C=143°, ∠D=132°.",
              "schoolMethod": "Opposite angles of a cyclic quadrilateral are supplementary.\n\n(x+7)+(3y+23)=180 ⇒ x+3y=150 ...(1).\n\n(y+8)+(4x+12)=180 ⇒ 4x+y=160 ...(2).\n\nFrom (2), y=160−4x. Substitute in (1): x+3(160−4x)=150 ⇒ −11x=−330 ⇒ x=30, y=40. Therefore A=37°, B=48°, C=143°, D=132°. The opposite sums are 37+143=180 and 48+132=180."
            }
          },
          {
            "id": "q15",
            "number": "15",
            "isHard": true,
            "text": "A train moving with uniform speed for a certain distance takes 6 hours less if its speed is increased by 6 km/hour. It would have taken 6 hours more had its speed been decreased by 4 km/hour. Find the distance travelled and the speed of the train.",
            "answer": {
              "answerKey": "Speed 24 km/h; distance 720 km.",
              "schoolMethod": "Let original speed be v km/h and distance be d km. Original time is $\\dfrac{d}{v}$.\n\nWith increased speed: $\\dfrac{d}{v}$−$\\dfrac{d}{v+6}$=6 ⇒ $\\dfrac{6d}{v(v+6)}$=6 ⇒ d=v(v+6).\n\nWith decreased speed: $\\dfrac{d}{v-4}$−$\\dfrac{d}{v}$=6 ⇒ $\\dfrac{4d}{v(v-4)}$=6 ⇒ d=$\\dfrac{3v(v-4)}{2}$.\n\nEquate the expressions for d: v(v+6)=$\\dfrac{3v(v-4)}{2}$. Since v>4, divide by v: v+6=1.5v−6 ⇒ 0.5v=12 ⇒ v=24. Then d=24×30=**720 km**."
            }
          },
          {
            "id": "q16",
            "number": "16",
            "isHard": true,
            "text": "The age of a father is equal to the sum of the ages of his four children. After 20 years, the sum of the ages of the children will be twice the age of the father. Find the age of the father.",
            "answer": {
              "answerKey": "40 years.",
              "schoolMethod": "Let the father’s present age be F. The sum of the four children’s present ages is also F. After 20 years, each child ages by 20 years, so their combined age becomes F+4(20)=F+80. The father’s age becomes F+20. Given F+80=2(F+20), so F+80=2F+40 ⇒ **F=40 years**."
            }
          }
        ]
      },
      {
        "id": "ex13.reflect",
        "title": "Think and Reflect",
        "questions": [
          {
            "id": "q1",
            "number": "1",
            "isHard": false,
            "page": 88,
            "text": "Are (1, $\\frac{9}{2}$), (0, 6), (4, 1) and ($\\frac{1}{2}$, $\\frac{21}{4}$) solutions of the equation 3x + 2y = 12?\n\nCan you find any other solution? How many solutions can you find?",
            "answer": {
              "answerKey": "(1, 9/2), (0, 6) and (1/2, 21/4) are solutions; (4, 1) is not (3·4 + 2·1 = 14 ≠ 12). Another solution: (2, 3); there are infinitely many solutions.",
              "schoolMethod": "<span class=\"ln given\">Given: the equation 3x + 2y = 12 and the ordered pairs (1, 9/2), (0, 6), (4, 1), (1/2, 21/4).</span>\n<span class=\"ln\">Substitute each pair in the left side 3x + 2y and compare with 12:</span>\n<span class=\"ln indent\">(1, 9/2): 3(1) + 2(9/2) = 3 + 9 = 12 = RHS ⇒ a solution.</span>\n<span class=\"ln indent\">(0, 6): 3(0) + 2(6) = 0 + 12 = 12 = RHS ⇒ a solution.</span>\n<span class=\"ln indent\">(4, 1): 3(4) + 2(1) = 12 + 2 = 14 ≠ 12 ⇒ not a solution.</span>\n<span class=\"ln indent\">(1/2, 21/4): 3(1/2) + 2(21/4) = 3/2 + 21/2 = 24/2 = 12 = RHS ⇒ a solution.</span>\n<span class=\"ln imp-step\">∴ (1, 9/2), (0, 6), (1/2, 21/4) are solutions, while (4, 1) is not.</span>\n<span class=\"ln\">Another solution: (2, 3)  (∵ 3(2) + 2(3) = 6 + 6 = 12).</span>\n<span class=\"ln becuz\">for any chosen value of x we can solve 3x + 2y = 12 for y = (12 − 3x)/2, getting one solution for each x,</span>\n<span class=\"ln arrow-step\">⇒ we can find infinitely many solutions.</span>\n<span class=\"ln\"><span class=\"box\">(1, 9/2), (0, 6), (1/2, 21/4) are solutions, (4, 1) is not; e.g. (2, 3); infinitely many</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q2",
            "number": "2",
            "isHard": false,
            "page": 92,
            "text": "Four friends — Ranju, Meena, Farhan, and Toshi — are solving problems.\n\nRanju: I noticed something! If c = 0 in the standard form of a line ax + by + c = 0, then the line must pass through the origin. Look, if I substitute x = 0 and y = 0, in equation ax + by = 0, the equation is satisfied. So, the origin lies on the line! We can also say that the line passes through the origin.\n\nFarhan: Let us try for the equation 2x + 3y = 0. Here a = 2, b = 3 but c = 0. If we substitute x = 0, then we get 3y = 0 or y = 0. This means (0, 0) lies on the line. So yes, this line passes through the origin.\n\nToshi: Suppose our equation has b = c = 0, say, 5x = 0. This becomes x = 0 which is the equation of the y-axis. And the y-axis passes through the origin.\n\nMeena: And if we take a = c = 0, say, 7y = 0, that means y = 0, which is the equation of the x-axis that also passes through the origin.\n\nSo, they conclude: Whenever c = 0, the line ax + by + c = 0 will always pass through the origin, irrespective of the values of a or b. Do you agree with them?",
            "answer": {
              "answerKey": "Yes, I agree: if c = 0 then ax + by = 0 is satisfied by (0, 0), so the line passes through the origin; 5x = 0 is the y-axis and 7y = 0 is the x-axis, and both pass through the origin.",
              "schoolMethod": "<span class=\"ln given\">Given: a line in standard form ax + by + c = 0 with c = 0, so the equation is ax + by = 0 (a and b not both zero).</span>\n<span class=\"ln\">Substitute (x, y) = (0, 0): a(0) + b(0) = 0  (∵ c = 0)</span>\n<span class=\"ln imp-step\">⇒ 0 = 0 is true, so (0, 0) satisfies the equation, i.e. the line passes through the origin.</span>\n<span class=\"ln tiny-gap\">Check the special cases discussed by the friends:</span>\n<span class=\"ln\">Farhan: 2x + 3y = 0 with x = 0 gives 3y = 0 ⇒ y = 0 ⇒ (0, 0) lies on it.</span>\n<span class=\"ln\">Toshi: 5x = 0 with b = c = 0 gives x = 0, the y-axis, which passes through the origin.</span>\n<span class=\"ln\">Meena: 7y = 0 with a = c = 0 gives y = 0, the x-axis, which also passes through the origin.</span>\n<span class=\"ln becuz\">the case a = b = 0 is excluded in the standard form of a line, so c = 0 always leaves a genuine line through the origin,</span>\n<span class=\"ln arrow-step\">∴ their conclusion is correct.</span>\n<span class=\"ln\"><span class=\"box\">Yes, I agree: whenever c = 0, the line ax + by + c = 0 passes through the origin</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q3",
            "number": "3",
            "isHard": false,
            "page": 97,
            "text": "1. Consider the point on the line AB whose x-coordinate is 8. What is the y-coordinate of this point? Express this as an ordered pair.\n\n2. What is the x-coordinate of the point on the line AB whose y-coordinate is 6? Express this as an ordered pair.",
            "answer": {
              "answerKey": "(8, 9) and (6, 6).",
              "schoolMethod": "<span class=\"ln given\">Given: the line AB through A(2, 0) and B(4, 3); its slope is m = (3 − 0)/(4 − 2) = 3/2.</span>\n<span class=\"ln\">Equation of AB: y − 0 = (3/2)(x − 2), i.e. y = (3/2)(x − 2).</span>\n<span class=\"ln tiny-gap\">1. Point with x-coordinate 8:</span>\n<span class=\"ln\">y = (3/2)(8 − 2) = (3/2)(6) = 9  (∵ substituting x = 8)</span>\n<span class=\"ln imp-step\">⇒ the point is (8, 9).</span>\n<span class=\"ln tiny-gap\">2. Point with y-coordinate 6:</span>\n<span class=\"ln\">6 = (3/2)(x − 2) ⇒ x − 2 = 6 × 2/3 = 4  (∵ multiplying both sides by 2/3)</span>\n<span class=\"ln imp-step\">⇒ x = 6, so the point is (6, 6).</span>\n<span class=\"ln\"><span class=\"box\">(8, 9) and (6, 6)</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q4",
            "number": "4",
            "isHard": false,
            "page": 99,
            "text": "Can you use the points A, B and C to verify that the slope of this line is indeed −5?",
            "answer": {
              "answerKey": "Yes: slope AB = (−2 − 3)/(1 − 0) = −5, slope BC = (8 − (−2))/(−1 − 1) = −5 and slope AC = (8 − 3)/(−1 − 0) = −5, matching m = −5 in y = −5x + 3.",
              "schoolMethod": "<span class=\"ln given\">Given: A(0, 3), B(1, −2), C(−1, 8) on the line y = −5x + 3.</span>\n<span class=\"ln\">Slope using A and B = (y₂ − y₁)/(x₂ − x₁) = (−2 − 3)/(1 − 0) = −5/1 = −5.</span>\n<span class=\"ln\">Slope using B and C = (8 − (−2))/(−1 − 1) = 10/(−2) = −5.</span>\n<span class=\"ln\">Slope using A and C = (8 − 3)/(−1 − 0) = 5/(−1) = −5.</span>\n<span class=\"ln becuz\">the same value −5 is obtained whichever pair of points is used,</span>\n<span class=\"ln imp-step\">∴ the slope of the line is indeed −5, as read off from y = −5x + 3.</span>\n<span class=\"ln\"><span class=\"box\">Yes, the slope is −5</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q5",
            "number": "5",
            "isHard": false,
            "page": 104,
            "text": "The cost of one paratha and 2 bowls of dahi is ₹90. Also, the cost of 2 parathas and 7 bowls of dahi is ₹260. Can you figure out the cost of one paratha and one bowl of dahi and explain your reasoning?",
            "answer": {
              "answerKey": "One paratha ₹110/3 ≈ ₹36.67; one bowl of dahi ₹80/3 ≈ ₹26.67.",
              "schoolMethod": "<span class=\"ln given\">Given: 1 paratha + 2 bowls of dahi = ₹90; 2 parathas + 7 bowls of dahi = ₹260.</span>\n<span class=\"ln\">Let the cost of one paratha be ₹p and of one bowl of dahi be ₹d.</span>\n<span class=\"ln\">Then p + 2d = 90 ...(1) and 2p + 7d = 260 ...(2).</span>\n<span class=\"ln\">Multiply (1) by 2: 2p + 4d = 180 ...(3)  (∵ multiplying both sides by 2)</span>\n<span class=\"ln\">Subtract (3) from (2): (2p + 7d) − (2p + 4d) = 260 − 180  (∵ subtracting equal quantities from equal quantities)</span>\n<span class=\"ln indent\">⇒ 3d = 80 ⇒ d = 80/3.</span>\n<span class=\"ln\">From (1): p = 90 − 2d = 90 − 160/3 = (270 − 160)/3 = 110/3.</span>\n<span class=\"ln imp-step\">∴ one paratha costs ₹110/3 ≈ ₹36.67 and one bowl of dahi costs ₹80/3 ≈ ₹26.67.</span>\n<span class=\"ln\">Check: 110/3 + 2(80/3) = 270/3 = 90 ✓; 2(110/3) + 7(80/3) = 780/3 = 260 ✓.</span>\n<span class=\"ln\"><span class=\"box\">Paratha ₹110/3 ≈ ₹36.67; dahi ₹80/3 ≈ ₹26.67</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q6",
            "number": "6",
            "isHard": false,
            "page": 106,
            "text": "Solve the puzzle and discuss your strategy with your friends. Can you determine the value represented by each shape?\n\n![Shape puzzle grid](/figs/maths-0904ch13-reflect-p106-shapes.png)",
            "answer": {
              "answerKey": "Triangle = 6, rectangle = 8, circle = 4, hexagon = 7; the missing column sum is 21.",
              "schoolMethod": "<span class=\"ln given\">Given: a 4 × 4 grid of shapes; row sums (top to bottom) are 28, 30, 18, 20 and column sums (left to right) are ?, 30, 23, 22.</span>\n<span class=\"ln\">Let T = triangle, R = rectangle, C = circle and H = hexagon.</span>\n<span class=\"ln\">Row 1: 2T + 2R = 28 ⇒ T + R = 14 ...(1)  (∵ dividing by 2)</span>\n<span class=\"ln\">Column 4: T + R + 2C = 22 ...(2)</span>\n<span class=\"ln\">Using (1) in (2): 14 + 2C = 22 ⇒ 2C = 8 ⇒ C = 4.</span>\n<span class=\"ln\">Row 3: 3C + T = 18 ⇒ 12 + T = 18 ⇒ T = 6.</span>\n<span class=\"ln\">From (1): R = 14 − 6 = 8.</span>\n<span class=\"ln\">Row 4 check: 3C + R = 12 + 8 = 20 ✓ (matches the row sum).</span>\n<span class=\"ln\">Row 2: 2H + 2R = 30 ⇒ H + R = 15 ⇒ H = 15 − 8 = 7.</span>\n<span class=\"ln\">Column checks: 3R + T = 24 + 6 = 30 ✓;  R + H + 2C = 8 + 7 + 8 = 23 ✓;  T + R + 2C = 6 + 8 + 8 = 22 ✓.</span>\n<span class=\"ln imp-step\">Missing column sum = T + H + 2C = 6 + 7 + 8 = 21.</span>\n<span class=\"ln\"><span class=\"box\">Triangle = 6, rectangle = 8, circle = 4, hexagon = 7; ? = 21</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q7",
            "number": "7",
            "isHard": false,
            "page": 107,
            "text": "What if we had expressed y in terms of x, i.e., take Equation (2) and write y = $\\frac{1}{2}$(3 − x). Would we still get the same solution?",
            "answer": {
              "answerKey": "Yes: substituting y = (3 − x)/2 still gives x = 49/29, y = 19/29.",
              "schoolMethod": "<span class=\"ln given\">Given: 7x − 15y = 2 ...(1) and x + 2y = 3 ...(2); express y from (2): y = (3 − x)/2.</span>\n<span class=\"ln\">Substitute in (1): 7x − 15(3 − x)/2 = 2.</span>\n<span class=\"ln\">Multiply both sides by 2: 14x − 45 + 15x = 4  (∵ 2 × 7x = 14x, 2 × 2 = 4)</span>\n<span class=\"ln indent\">⇒ 29x = 49 ⇒ x = 49/29.</span>\n<span class=\"ln\">Then y = (3 − 49/29)/2 = ((87 − 49)/29)/2 = (38/29)/2 = 19/29.</span>\n<span class=\"ln becuz\">the earlier route x = 3 − 2y gave exactly the same values x = 49/29, y = 19/29,</span>\n<span class=\"ln imp-step\">∴ the solution is the same whichever variable is expressed in terms of the other.</span>\n<span class=\"ln\">Check: x + 2y = 49/29 + 38/29 = 87/29 = 3 ✓;  7x − 15y = 343/29 − 285/29 = 58/29 = 2 ✓.</span>\n<span class=\"ln\"><span class=\"box\">Yes: x = 49/29, y = 19/29</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q8",
            "number": "8",
            "isHard": false,
            "page": 109,
            "text": "The method used in solving this problem is called the Elimination Method because we eliminate one of the variables to obtain a linear equation in the other variable. In the example above, we eliminated y. Try the same problem by eliminating x instead of y. Also try to solve the two equations using the Substitution Method. Assess the pros and cons of each method.",
            "answer": {
              "answerKey": "Eliminating x: multiply by 7 and 9 → subtract → y = 4000, x = 2000. Substitution with x = (2000 + 3y)/7 also gives x = 2000, y = 4000. Elimination avoids fractions here; substitution is easiest when a coefficient is 1.",
              "schoolMethod": "<span class=\"ln given\">Given: 9x − 4y = 2000 ...(1) and 7x − 3y = 2000 ...(2).</span>\n<span class=\"ln tiny-gap\">(a) Elimination of x:</span>\n<span class=\"ln\">Multiply (1) by 7 and (2) by 9: 63x − 28y = 14000 ...(3);  63x − 27y = 18000 ...(4).</span>\n<span class=\"ln\">(4) − (3): (63x − 27y) − (63x − 28y) = 18000 − 14000</span>\n<span class=\"ln indent\">⇒ y = 4000.</span>\n<span class=\"ln\">Substitute in (1): 9x − 16000 = 2000 ⇒ 9x = 18000 ⇒ x = 2000.</span>\n<span class=\"ln imp-step\">∴ x = 2000, y = 4000 (monthly incomes ₹18000 and ₹14000).</span>\n<span class=\"ln tiny-gap\">(b) Substitution:</span>\n<span class=\"ln\">From (2): x = (2000 + 3y)/7.</span>\n<span class=\"ln\">In (1): 9(2000 + 3y)/7 − 4y = 2000 ⇒ 18000 + 27y − 28y = 14000  (∵ multiplying by 7)</span>\n<span class=\"ln indent\">⇒ −y = −4000 ⇒ y = 4000 ⇒ x = (2000 + 12000)/7 = 14000/7 = 2000.</span>\n<span class=\"ln imp-step\">Same solution by both methods.</span>\n<span class=\"ln tiny-gap\">Pros and cons:</span>\n<span class=\"ln\">Elimination: pros - no fractions, a variable is removed directly, works for any pair; cons - both equations must be scaled carefully.</span>\n<span class=\"ln\">Substitution: pros - general, easiest when some coefficient is 1; cons - here all coefficients are large, so fractions appear and the algebra is longer.</span>\n<span class=\"ln\"><span class=\"box\">x = 2000, y = 4000 by both methods; elimination is shorter here, substitution is simpler when a coefficient is 1</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q9",
            "number": "9",
            "isHard": false,
            "page": 109,
            "text": "Does a pair of linear equations always have a unique solution? Can you analyse this using the Elimination Method? While subtracting the equations to eliminate a particular variable, if the other variable remains, then clearly there is a unique solution. But what if the second variable gets eliminated too while eliminating the first variable? Can you think of a situation where this happens?",
            "answer": {
              "answerKey": "No. If both variables vanish, the pair is either the same line (0 = 0, infinitely many solutions) or contradictory (no solution): x − y = 10 with 10x − 10y = 100 gives 0 = 0; x − y = 10 with 10x − 10y = 101 gives 0 = 1.",
              "schoolMethod": "<span class=\"ln given\">Given: a pair a₁x + b₁y + c₁ = 0, a₂x + b₂y + c₂ = 0.</span>\n<span class=\"ln\">If, after elimination, the other variable remains, we get a single equation in it ⇒ unique solution.</span>\n<span class=\"ln\">If the second variable also vanishes, a statement with no variable is left, which is either true or false.</span>\n<span class=\"ln tiny-gap\">Case 1 - infinitely many solutions:</span>\n<span class=\"ln\">x − y = 10 ...(1);  10x − 10y = 100 ...(2).</span>\n<span class=\"ln\">(1) × 10: 10x − 10y = 100, which is exactly (2).</span>\n<span class=\"ln imp-step\">⇒ 0 = 0: every solution of one equation satisfies the other ⇒ infinitely many solutions.</span>\n<span class=\"ln tiny-gap\">Case 2 - no solution:</span>\n<span class=\"ln\">x − y = 10 ...(1);  10x − 10y = 101 ...(3).</span>\n<span class=\"ln\">(1) × 10: 10x − 10y = 100, but (3) says 10x − 10y = 101.</span>\n<span class=\"ln becuz\">the same left side cannot equal both 100 and 101,</span>\n<span class=\"ln imp-step\">⇒ 0 = 1, a contradiction ⇒ no solution (the lines are parallel).</span>\n<span class=\"ln\"><span class=\"box\">No - either infinitely many solutions (0 = 0) or none (a false statement); unique only when one variable remains</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q10",
            "number": "10",
            "isHard": false,
            "page": 110,
            "text": "How many solutions are there to the equations\n\n10x − 5y = 20 and 4x − 2y = 8?\n\nGive 3 more examples of pairs of equations that lead to 0 = 0 after subtraction, and therefore have infinitely many solutions. Can you find a simple rule to check when this happens?",
            "answer": {
              "answerKey": "10x − 5y = 20 and 4x − 2y = 8 both reduce to 2x − y = 4: infinitely many solutions. Examples: x + y = 2 & 3x + 3y = 6; 2x − 3y = 1 & 4x − 6y = 2; x − y = 0 & 5x − 5y = 0. Rule: a₁/a₂ = b₁/b₂ = c₁/c₂ (one equation is a non-zero multiple of the other).",
              "schoolMethod": "<span class=\"ln given\">Given: 10x − 5y = 20 ...(1) and 4x − 2y = 8 ...(2).</span>\n<span class=\"ln\">(1) ÷ 5: 2x − y = 4;   (2) ÷ 2: 2x − y = 4.</span>\n<span class=\"ln imp-step\">⇒ both equations describe the same line ⇒ infinitely many solutions.</span>\n<span class=\"ln tiny-gap\">3 more examples:</span>\n<span class=\"ln indent\">(i) x + y = 2 and 3x + 3y = 6   (second = 3 × first)</span>\n<span class=\"ln indent\">(ii) 2x − 3y = 1 and 4x − 6y = 2   (second = 2 × first)</span>\n<span class=\"ln indent\">(iii) x − y = 0 and 5x − 5y = 0   (second = 5 × first)</span>\n<span class=\"ln tiny-gap\">Rule:</span>\n<span class=\"ln\">Write both in standard form: a₁x + b₁y + c₁ = 0 and a₂x + b₂y + c₂ = 0.</span>\n<span class=\"ln imp-step\">If a₁/a₂ = b₁/b₂ = c₁/c₂ (= k ≠ 0), one equation is k times the other ⇒ infinitely many solutions.</span>\n<span class=\"ln becuz\">then (a₁, b₁, c₁) = k(a₂, b₂, c₂), so both equations are satisfied by exactly the same ordered pairs (x, y).</span>\n<span class=\"ln\"><span class=\"box\">Infinitely many; e.g. x + y = 2 & 3x + 3y = 6, 2x − 3y = 1 & 4x − 6y = 2, x − y = 0 & 5x − 5y = 0; rule a₁/a₂ = b₁/b₂ = c₁/c₂</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q11",
            "number": "11",
            "isHard": false,
            "page": 110,
            "text": "What if one of a₂, b₂, c₂ is zero?",
            "answer": {
              "answerKey": "The ratios must be read without dividing by zero: unique ⇔ a₁b₂ ≠ a₂b₁; infinitely many ⇔ a₁b₂ = a₂b₁, b₁c₂ = b₂c₁ and c₁a₂ = c₂a₁; none ⇔ a₁b₂ = a₂b₁ but the constant conditions fail. E.g. with c₂ = 0: x + y = 0 & 2x + 2y = 0 → infinite; x + y = 2 & 2x + 2y = 0 → none; x + y = 2 & 2x − 2y = 0 → unique.",
              "schoolMethod": "<span class=\"ln given\">Given: a₁x + b₁y + c₁ = 0, a₂x + b₂y + c₂ = 0 with a₂, b₂ not both zero, and one of a₂, b₂, c₂ equal to 0.</span>\n<span class=\"ln\">(the case a₂ = 0 is handled exactly like b₂ = 0 below.)</span>\n<span class=\"ln tiny-gap\">1. c₂ = 0 (the second line passes through the origin):</span>\n<span class=\"ln\">If c₁ = 0 too: x + y = 0 and 2x + 2y = 0 ⇒ both are x + y = 0 ⇒ infinitely many solutions.</span>\n<span class=\"ln\">If c₁ ≠ 0: x + y = 2 and 2x + 2y = 0 ⇒ 2x + 2y = 4 versus 0 ⇒ no solution.</span>\n<span class=\"ln\">If a₁/a₂ ≠ b₁/b₂: x + y = 2 and 2x − 2y = 0 ⇒ x = y = 1 ⇒ unique solution.</span>\n<span class=\"ln tiny-gap\">2. b₂ = 0 (the second line is vertical, e.g. x = 2):</span>\n<span class=\"ln indent\">x + y = 3 with x = 2 ⇒ unique solution (2, 1);</span>\n<span class=\"ln indent\">2x = 4 with x = 2 ⇒ the same line ⇒ infinitely many;</span>\n<span class=\"ln indent\">2x = 5 with x = 2 ⇒ parallel ⇒ no solution.</span>\n<span class=\"ln becuz\">division by 0 is undefined, so a ratio with a zero denominator cannot be formed,</span>\n<span class=\"ln imp-step\">∴ use cross-multiplication: unique if a₁b₂ ≠ a₂b₁; infinitely many if a₁b₂ = a₂b₁, b₁c₂ = b₂c₁ and c₁a₂ = c₂a₁; none if a₁b₂ = a₂b₁ but not both of the others.</span>\n<span class=\"ln\"><span class=\"box\">Use cross-multiplication: unique ⇔ a₁b₂ ≠ a₂b₁; infinite ⇔ all three cross products equal; none ⇔ a₁b₂ = a₂b₁ but constants disagree</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q12",
            "number": "12",
            "isHard": false,
            "page": 110,
            "text": "Does a pair of linear equations always have either a unique solution or infinitely many solutions?",
            "answer": {
              "answerKey": "No: a pair can also have no solution, e.g. x − y = 10 and 10x − 10y = 101 (parallel lines). The three possibilities are: unique solution, infinitely many solutions, or no solution.",
              "schoolMethod": "<span class=\"ln given\">Given: a pair of linear equations a₁x + b₁y + c₁ = 0, a₂x + b₂y + c₂ = 0.</span>\n<span class=\"ln\">Already seen: unique solution (one variable remains after elimination) and infinitely many solutions (both vanish, 0 = 0).</span>\n<span class=\"ln tiny-gap\">Counterexample to the claim:</span>\n<span class=\"ln\">x − y = 10 ...(1) and 10x − 10y = 101 ...(2).</span>\n<span class=\"ln\">(1) × 10: 10x − 10y = 100 ...(3)</span>\n<span class=\"ln becuz\">the left sides of (2) and (3) are equal but the right sides 101 and 100 are not,</span>\n<span class=\"ln imp-step\">⇒ no values of x and y satisfy both equations ⇒ no solution (the lines are parallel).</span>\n<span class=\"ln arrow-step\">∴ the three possibilities are: unique solution, infinitely many solutions, or no solution.</span>\n<span class=\"ln\"><span class=\"box\">No - a pair may also have no solution, e.g. x − y = 10 and 10x − 10y = 101</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q13",
            "number": "13",
            "isHard": false,
            "page": 111,
            "text": "Give 3 more examples of pairs of equations that have no solution. Can you find a simple rule to check when this will happen?",
            "answer": {
              "answerKey": "e.g. x + y = 1 & x + y = 2; 2x − 3y = 5 & 4x − 6y = 11; 3x + y = 2 & 6x + 2y = 7. Rule: a₁/a₂ = b₁/b₂ ≠ c₁/c₂.",
              "schoolMethod": "<span class=\"ln given\">Given: pairs a₁x + b₁y + c₁ = 0, a₂x + b₂y + c₂ = 0 having no common solution.</span>\n<span class=\"ln tiny-gap\">3 examples:</span>\n<span class=\"ln indent\">(i) x + y = 1 and x + y = 2  ⇒ subtracting gives 0 = −1, impossible.</span>\n<span class=\"ln indent\">(ii) 2x − 3y = 5 and 4x − 6y = 11  ⇒ the left side 4x − 6y equals 10 from the first equation but 11 from the second.</span>\n<span class=\"ln indent\">(iii) 3x + y = 2 and 6x + 2y = 7  ⇒ 6x + 2y equals 4 from the first equation but 7 from the second.</span>\n<span class=\"ln tiny-gap\">Rule:</span>\n<span class=\"ln\">After suitable multiplications the coefficients of x become equal and those of y become equal,</span>\n<span class=\"ln indent\">i.e. a₁ = k a₂ and b₁ = k b₂, while the constants stay different: c₁ ≠ k c₂ (k ≠ 0).</span>\n<span class=\"ln imp-step\">⇒ a₁/a₂ = b₁/b₂ ≠ c₁/c₂, and then the pair has no solution (the lines are parallel).</span>\n<span class=\"ln\"><span class=\"box\">e.g. x + y = 1 & x + y = 2; 2x − 3y = 5 & 4x − 6y = 11; 3x + y = 2 & 6x + 2y = 7; rule a₁/a₂ = b₁/b₂ ≠ c₁/c₂</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q14",
            "number": "14",
            "isHard": false,
            "page": 112,
            "text": "Are the converses of the above statements true?",
            "answer": {
              "answerKey": "Yes, the converses also hold, so the three ratio conditions are exact tests: unique ⇔ a₁/a₂ ≠ b₁/b₂; infinite ⇔ a₁/a₂ = b₁/b₂ = c₁/c₂; none ⇔ a₁/a₂ = b₁/b₂ ≠ c₁/c₂ (a₂, b₂, c₂ ≠ 0).",
              "schoolMethod": "<span class=\"ln given\">Given: the three rules (1) a₁/a₂ ≠ b₁/b₂ ⇒ unique solution, (2) a₁/a₂ = b₁/b₂ = c₁/c₂ ⇒ infinitely many, (3) a₁/a₂ = b₁/b₂ ≠ c₁/c₂ ⇒ no solution.</span>\n<span class=\"ln tiny-gap\">Converse of (1): unique solution ⇒ a₁/a₂ ≠ b₁/b₂.</span>\n<span class=\"ln\">If a₁/a₂ = b₁/b₂, elimination removes both variables and leaves 0 = 0 or a false statement,</span>\n<span class=\"ln imp-step\">⇒ the pair is never uniquely solvable in that case ⇒ the converse is true.</span>\n<span class=\"ln tiny-gap\">Converse of (2): infinitely many solutions ⇒ a₁/a₂ = b₁/b₂ = c₁/c₂.</span>\n<span class=\"ln becuz\">infinitely many solutions means both equations describe the same line, so all coefficients, including c₁ and c₂, are proportional,</span>\n<span class=\"ln imp-step\">⇒ the converse is true.</span>\n<span class=\"ln tiny-gap\">Converse of (3): no solution ⇒ a₁/a₂ = b₁/b₂ ≠ c₁/c₂.</span>\n<span class=\"ln becuz\">no common point means the lines are parallel, so a₁/a₂ = b₁/b₂; if c₁/c₂ equalled them too, the lines would coincide and have solutions,</span>\n<span class=\"ln imp-step\">⇒ the converse is true.</span>\n<span class=\"ln\"><span class=\"box\">Yes - all three converses hold, so each rule is an “if and only if”</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q15",
            "number": "15",
            "isHard": false,
            "page": 112,
            "text": "Can there be methods other than elimination and substitution to reduce a pair of linear equations in two variables to a linear equation in one variable? If so, describe them.",
            "answer": {
              "answerKey": "Yes: comparison method (express the same variable from both equations and equate), cross-multiplication method, graphical method (read the intersection), and matrix methods.",
              "schoolMethod": "<span class=\"ln given\">Given: a pair a₁x + b₁y + c₁ = 0, a₂x + b₂y + c₂ = 0.</span>\n<span class=\"ln tiny-gap\">1. Comparison method:</span>\n<span class=\"ln\">Express the same variable from both equations, e.g. y = (−a₁x − c₁)/b₁ and y = (−a₂x − c₂)/b₂,</span>\n<span class=\"ln imp-step\">then equate them: (−a₁x − c₁)/b₁ = (−a₂x − c₂)/b₂ ⇒ one linear equation in x.</span>\n<span class=\"ln tiny-gap\">2. Cross-multiplication method:</span>\n<span class=\"ln\">x/(b₁c₂ − b₂c₁) = y/(c₁a₂ − c₂a₁) = 1/(a₁b₂ − a₂b₁),</span>\n<span class=\"ln becuz\">these ratios come from eliminating each variable in turn,</span>\n<span class=\"ln indent\">⇒ x = (b₁c₂ − b₂c₁)/(a₁b₂ − a₂b₁), y = (c₁a₂ − c₂a₁)/(a₁b₂ − a₂b₁)  (when a₁b₂ ≠ a₂b₁).</span>\n<span class=\"ln tiny-gap\">3. Graphical method:</span>\n<span class=\"ln\">Draw both lines and read off the coordinates of their point of intersection.</span>\n<span class=\"ln tiny-gap\">4. Matrix method:</span>\n<span class=\"ln\">Write the pair as [a₁ b₁; a₂ b₂](x, y) = (−c₁, −c₂) and use the inverse of the coefficient matrix.</span>\n<span class=\"ln\"><span class=\"box\">Yes - comparison, cross-multiplication, graphical and matrix methods</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q16",
            "number": "16",
            "isHard": false,
            "page": 113,
            "text": "How do we find solutions from the graph? What can we say about the number of solutions when the two lines (i) intersect at a point, (ii) are parallel, (iii) are coincident?",
            "answer": {
              "answerKey": "Solutions are the points common to both lines: (i) lines intersect at a point → unique solution; (ii) parallel lines → no solution; (iii) coincident lines → infinitely many solutions.",
              "schoolMethod": "<span class=\"ln given\">Given: the graphs of two linear equations; a solution is an ordered pair satisfying both equations.</span>\n<span class=\"ln becuz\">a point satisfies both equations exactly when it lies on both lines,</span>\n<span class=\"ln imp-step\">⇒ the solutions are the points common to the two lines.</span>\n<span class=\"ln tiny-gap\">(i) Lines intersect at a point:</span>\n<span class=\"ln\">There is exactly one common point ⇒ unique solution, given by its coordinates.</span>\n<span class=\"ln tiny-gap\">(ii) Lines are parallel:</span>\n<span class=\"ln\">There is no common point ⇒ no solution.</span>\n<span class=\"ln tiny-gap\">(iii) Lines are coincident:</span>\n<span class=\"ln\">Every point of the line is common ⇒ infinitely many solutions.</span>\n<span class=\"ln\"><span class=\"box\">(i) intersect: one solution; (ii) parallel: no solution; (iii) coincident: infinitely many solutions</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          },
          {
            "id": "q17",
            "number": "17",
            "isHard": false,
            "page": 115,
            "text": "Can you prove that two lines of equal slope are parallel?\n\n(Hint: Consider the equations of the two lines to be y = mx + d₁ and y = mx + d₂)",
            "answer": {
              "answerKey": "Yes: if y = mx + d₁ and y = mx + d₂ (d₁ ≠ d₂) met at (x₀, y₀), then y₀ = mx₀ + d₁ = mx₀ + d₂ ⇒ d₁ = d₂, a contradiction; hence they have no common point and are parallel. If d₁ = d₂ they coincide.",
              "schoolMethod": "<span class=\"ln given\">Given: two lines l₁: y = mx + d₁ and l₂: y = mx + d₂ with the same slope m.</span>\n<span class=\"ln tiny-gap\">Proof (by contradiction):</span>\n<span class=\"ln\">Suppose l₁ and l₂ meet at a point P(x₀, y₀).</span>\n<span class=\"ln becuz\">P lies on both lines, its coordinates satisfy both equations:</span>\n<span class=\"ln indent\">y₀ = mx₀ + d₁ ...(1)  and  y₀ = mx₀ + d₂ ...(2)</span>\n<span class=\"ln\">(1) − (2): 0 = d₁ − d₂ ⇒ d₁ = d₂.</span>\n<span class=\"ln imp-step\">For two distinct lines d₁ ≠ d₂ - a contradiction ⇒ they cannot meet.</span>\n<span class=\"ln arrow-step\">∴ l₁ ∥ l₂.</span>\n<span class=\"ln tiny-gap\">Alternative view through the ratio rule:</span>\n<span class=\"ln\">mx − y + d₁ = 0 and mx − y + d₂ = 0 ⇒ a₁/a₂ = m/m = 1, b₁/b₂ = (−1)/(−1) = 1, c₁/c₂ = d₁/d₂ ≠ 1,</span>\n<span class=\"ln imp-step\">⇒ a₁/a₂ = b₁/b₂ ≠ c₁/c₂ ⇒ no solution ⇒ the lines are parallel.</span>\n<span class=\"ln\">Also: moving 1 unit right raises both lines by m, so the vertical gap d₁ − d₂ never changes and never becomes 0.</span>\n<span class=\"ln\">If d₁ = d₂ the two equations are identical and the lines coincide (a limiting case of being parallel).</span>\n<span class=\"ln\"><span class=\"box\">Yes - equal slopes with different intercepts give parallel lines; equal slopes and equal intercepts give the same line</span> <span class=\"ans-tag\">Ans.</span></span>"
            }
          }
        ]
      }
    ]
  },
  {
    "id": "ch14",
    "number": 14,
    "title": "Math of Space: Surface Area and Volume",
    "slug": "math-of-space-surface-area-and-volume",
    "code": "0904ch14",
    "partTwo": true,
    "exercises": [
      {
        "id": "ex14.1",
        "title": "Exercise Set 14.1",
        "questions": [
          {
            "id": "q1",
            "number": "1",
            "isHard": false,
            "text": "The volume of a cube is 64 cm³. What is its total surface area?",
            "answer": {
              "answerKey": "96 cm².",
              "schoolMethod": "If a is the side, a³=64 ⇒ a=4 cm. Total surface area S=6a²=6(4²)=**96 cm²**."
            }
          },
          {
            "id": "q2",
            "number": "2",
            "isHard": false,
            "text": "How many small cubes with side 20 cm can be packed tight in a cubical box with side 2 m?",
            "answer": {
              "answerKey": "1000 cubes.",
              "schoolMethod": "We convert 2 m to 200 cm. Along each edge, $\\dfrac{200}{20}$=10 small cubes fit. Total =10×10×10=**1000 cubes**."
            }
          },
          {
            "id": "q3",
            "number": "3",
            "isHard": false,
            "text": "The dimensions of a godown are 40 m × 25 m × 10 m. If it is filled with cuboidal boxes, each of dimensions 2 m × 1.25 m × 1 m, then find the number of boxes.",
            "answer": {
              "answerKey": "4000 boxes.",
              "schoolMethod": "Godown volume=40×25×10=10,000 m³. One box volume=2×1.25×1=2.5 m³. Since each dimension divides the corresponding godown dimension exactly, the packed count is ($\\dfrac{40}{2}$)($\\dfrac{25}{1.25}$)($\\dfrac{10}{1}$)=20×20×10=**4000 boxes**."
            }
          },
          {
            "id": "q4",
            "number": "4",
            "isHard": false,
            "text": "Two cubes each of volume 125 cm³ are joined end to end. Find the surface area of the resulting cuboid.",
            "answer": {
              "answerKey": "250 cm².",
              "schoolMethod": "Each cube has side ∛125=5 cm. Joined face-to-face, the cuboid measures 10 cm×5 cm×5 cm. Its total surface area is 2(lw+lh+wh)=2(10×5+10×5+5×5)=2(50+50+25)=**250 cm²**."
            }
          },
          {
            "id": "q5",
            "number": "5",
            "isHard": false,
            "text": "A cube of side 4 cm is cut into cubes of side 1 cm. What is the ratio of the surface areas of the original cube and all the cut-out cubes? (Note that there is no change in volume but a big change in the surface area). This property has major consequences in the biological world.)",
            "answer": {
              "answerKey": "1:4.",
              "schoolMethod": "Original surface area=6×4²=96 cm². There are 4³=64 small cubes; each has surface area 6×1²=6 cm², so their total surface area is 64×6=384 cm². Ratio=96:384=**1:4**. Volume is preserved, but cutting exposes new surfaces."
            }
          },
          {
            "id": "q6",
            "number": "6",
            "isHard": false,
            "text": "The surface areas of the three faces of a cuboid that meet at one of the corners of the cuboid are 6 cm², 15 cm², and 10 cm² respectively. What is the volume of the cuboid?",
            "answer": {
              "answerKey": "30 cm³.",
              "schoolMethod": "Let its edges be l,w,h. The face areas give lw=6, wh=15 and lh=10. Multiplying, (lwh)²=(lw)(wh)(lh)=6×15×10=900. Since volume is positive, lwh=√900=**30 cm³**."
            }
          },
          {
            "id": "q7",
            "number": "7",
            "isHard": true,
            "text": "A cube of side 5 cm is painted on all its faces. If it is sliced into 1 cm³ cubes, how many of these 1 cm³ cubes have\n\n(i) exactly three faces painted?\n\n(ii) exactly two faces painted?\n\n(iii) exactly one face painted?\n\n(iv) no face painted?\n\n![ch14-ex14-1-q7-cube](/figs/maths-0904ch14-ex14-1-q7-cube.png)",
            "answer": {
              "answerKey": "(i) 8; (ii) 36; (iii) 54; (iv) 27.",
              "schoolMethod": "(i) Exactly three painted faces occur only at the 8 corners: **8**.\n\n(ii) On each of 12 edges, the non-corner cubes have two painted faces. There are 5−2=3 such cubes per edge, so 12×3=**36**.\n\n(iii) On each of 6 faces, the interior face cubes (not edges) have one painted face. Each face has (5−2)²=9, so 6×9=**54**.\n\n(iv) Fully internal cubes have no painted faces. We count=(5−2)³=3³=**27**. We check: 8+36+54+27=125=5³."
            }
          },
          {
            "id": "q8",
            "number": "8",
            "isHard": true,
            "text": "Find a cuboid with edges whose lengths are integers (in cm), given that it has a total surface area of exactly 100 cm².\n\n(i) Is there more than one such cuboid?\n\n(ii) Can you find them all?\n\n(iii) Show that you have found them all.",
            "answer": {
              "answerKey": "Up to reordering, (1,2,16) cm and (2,4,7) cm; exactly two.",
              "schoolMethod": "Let integer edges be a≤b≤c. From 2(ab+bc+ca)=100, we need ab+bc+ca=50. Since a≤b≤c, 3a²≤50, so a≤4.\n\n**a=1:** b+c+bc=50 ⇒ (b+1)(c+1)=51=3×17 (the only factor pair with b≥1 and c≥b is 3×17). Thus (b,c)=(2,16).\n\n**a=2:** 2b+2c+bc=50 ⇒ (b+2)(c+2)=54. With b≥2 and c≥b, the valid factor pair is 6×9, giving (b,c)=(4,7).\n\n**a=3:** (b+3)(c+3)=59. Since 59 is prime, no pair with b≥3 exists.\n\n**a=4:** (b+4)(c+4)=66, but both factors are at least 8; no factor pair of 66 has both factors at least 8. Hence no further cases. The two cuboids are **1×2×16** and **2×4×7**. Their surface areas are respectively 2(2+16+32)=100 and 2(8+14+28)=100 cm²."
            }
          },
          {
            "id": "q9",
            "number": "9",
            "isHard": false,
            "text": "Suppose a swimming pool is being built in your school. Two choices are available for the dimensions of the pool: (A) 8 ft (depth) × 50 ft × 20 ft and (B) 6 ft (depth) × 100 ft × 15 ft. Which option would be suitable/appropriate for your school? Why? What parameters/aspects did you consider to make the choice? [1 cubic foot ≈ 28.3 litres]",
            "answer": {
              "answerKey": "A: 8,000 ft³ ≈ 226,400 L; B: 9,000 ft³ ≈ 254,700 L. B holds 1,000 ft³ (≈28,300 L) more water, but the suitable choice depends on available space, depth, safety, and intended use.",
              "schoolMethod": "**Option A:** Volume = depth × length × width = 8 × 50 × 20 = **8,000 ft³**.\nIn litres, 8,000 × 28.3 = **226,400 L**.\n\n**Option B:** Volume = 6 × 100 × 15 = **9,000 ft³**.\nIn litres, 9,000 × 28.3 = **254,700 L**.\n\nOption B holds 9,000 − 8,000 = **1,000 ft³** more water, equivalent to 1,000 × 28.3 = **28,300 L**. B is shallower but needs a 100 ft length; A is deeper and shorter. There is no universally correct choice: the answer should justify dimensions, site space, intended users, safety and cost."
            }
          }
        ]
      },
      {
        "id": "ex14.2",
        "title": "Exercise Set 14.2",
        "questions": [
          {
            "id": "q1",
            "number": "1",
            "isHard": false,
            "text": "Two cylinders, A and B, are given. The radius of cylinder B is twice that of cylinder A, and the height of cylinder B is half that of cylinder A. Find the ratio of the curved surface area of A to the curved surface area of B. Also find the ratio of the volume of A to the volume of B.",
            "answer": {
              "answerKey": "CSA ratio 1:1; volume ratio 1:2.",
              "schoolMethod": "Let cylinder A have radius r and height h. Then B has radius 2r and height $\\dfrac{h}{2}$.\n\nCSA(A)=2πrh. CSA(B)=2π(2r)($\\dfrac{h}{2}$)=2πrh, so the ratio is **1:1**.\n\nV(A)=πr²h. V(B)=π(2r)²($\\dfrac{h}{2}$)=2πr²h, so V(A):V(B)=**1:2**."
            }
          },
          {
            "id": "q2",
            "number": "2",
            "isHard": false,
            "text": "The radii of two cylinders are in the ratio 2:3, and their heights are in the ratio 3:2. Find (a) the ratio of their volumes, and (b) the ratio of their curved surface areas.",
            "answer": {
              "answerKey": "(a) 2:3; (b) 1:1.",
              "schoolMethod": "Let r₁:r₂=2:3 and h₁:h₂=3:2.\n\n(a) Volumes are proportional to r²h, so V₁:V₂=(2²×3):(3²×2)=12:18=**2:3**.\n\n(b) Curved areas are proportional to rh, so CSA₁:CSA₂=(2×3):(3×2)=**1:1**."
            }
          },
          {
            "id": "q3",
            "number": "3",
            "isHard": false,
            "text": "The edge of a cube measures r cm. The largest possible right circular cylinder is cut out of the cube. What do you think is the volume of the cylinder (in cm³)?",
            "answer": {
              "answerKey": "πr³/4 cm³.",
              "schoolMethod": "The cylinder’s height equals the cube’s edge, h=r. Its circular base is the largest circle that fits in a square face, so its diameter is r and radius is $\\dfrac{r}{2}$. Therefore V=π($\\dfrac{r}{2}$)²(r)=**πr³/4 cm³**."
            }
          },
          {
            "id": "q4",
            "number": "4",
            "isHard": true,
            "text": "The radius of the base of a cylinder is increased by 10%. At the same time, the height of the cylinder is decreased by x%. Given that the volume of the cylinder remains unchanged, find the value of x.",
            "answer": {
              "answerKey": "x≈17.36%.",
              "schoolMethod": "Let original volume be V=πr²h. New radius=1.1r and new height=(1−$\\dfrac{x}{100}$)h. Equal volumes give 1.1²(1−$\\dfrac{x}{100}$)=1. Thus 1−$\\dfrac{x}{100}$=$\\dfrac{1}{1.21}$=$\\dfrac{100}{121}$. Hence $\\dfrac{x}{100}$=$\\dfrac{21}{121}$ and x=$\\dfrac{2100}{121}$≈**17.36%**."
            }
          },
          {
            "id": "q5",
            "number": "5",
            "isHard": false,
            "text": "A solid metallic cube of side 12 cm is melted and recast into solid cylindrical rods, each having radius 2 cm and height 12 cm. Find:\n\n(i) the volume of the cube,\n\n(ii) the volume of one cylindrical rod,\n\n(iii) the approximate number of complete cylindrical rods that can be formed. (π ≈ 22/7)",
            "answer": {
              "answerKey": "(i) 1728 cm³; (ii) 48π=$\\dfrac{1056}{7}$≈150.86 cm³; (iii) 11 complete rods.",
              "schoolMethod": "(i) Cube volume=12³=**1728 cm³**.\n\n(ii) Rod volume=πr²h=π×2²×12=**48π cm³**. With π≈$\\dfrac{22}{7}$, this is $\\dfrac{1056}{7}$≈**150.86 cm³**.\n\n(iii) Number of rods by volume=$\\dfrac{1728}{48π}$=36/π≈11.46. Only whole rods can be made, so **11 complete rods** can be formed."
            }
          }
        ]
      },
      {
        "id": "ex14.3",
        "title": "Exercise Set 14.3",
        "questions": [
          {
            "id": "q1",
            "number": "1",
            "isHard": false,
            "text": "Find the total surface area of a cone, if its slant height is 21 m and diameter of its base is 24 m.",
            "answer": {
              "answerKey": "Total surface area = 396π m² ≈ 1244.07 m².",
              "schoolMethod": "Radius r=$\\dfrac{24}{2}$=12 m and slant height l=21 m. Total surface area of a cone = πr(l+r) = π×12×(21+12)=396π m². Using π≈3.14159, 396π≈**1244.07 m²**."
            }
          },
          {
            "id": "q2",
            "number": "2",
            "isHard": false,
            "text": "Find the curved surface area of a right circular cone whose slant height is 10 cm and base radius is 7 cm.",
            "answer": {
              "answerKey": "220 cm² (using π=$\\dfrac{22}{7}$).",
              "schoolMethod": "CSA=πrl=π×7×10=70π cm². Using π=$\\dfrac{22}{7}$, CSA=70×$\\dfrac{22}{7}$=**220 cm²**."
            }
          },
          {
            "id": "q3",
            "number": "3",
            "isHard": false,
            "text": "The height of a cone is 16 cm, and its base radius is 12 cm. Find the curved surface area and the total surface area of the cone.",
            "answer": {
              "answerKey": "CSA=240π cm²; TSA=384π cm².",
              "schoolMethod": "Slant height l=√(h²+r²)=√(16²+12²)=√400=20 cm.\n\nCSA=πrl=π×12×20=**240π cm²**.\n\nTSA=πr(l+r)=π×12×(20+12)=**384π cm²**."
            }
          },
          {
            "id": "q4",
            "number": "4",
            "isHard": false,
            "text": "A cone has a height of 15 cm. If its volume is 1570 cm³, find the radius of the base.",
            "answer": {
              "answerKey": "10 cm (using π≈3.14).",
              "schoolMethod": "V=($\\dfrac{1}{3}$)πr²h. Hence 1570=($\\dfrac{1}{3}$)πr²(15)=5πr². Thus r²=$\\dfrac{1570}{5\\pi}$=314/π. With π≈3.14, r²=100 and **r=10 cm**."
            }
          },
          {
            "id": "q5",
            "number": "5",
            "isHard": false,
            "text": "The curved surface area of a cone is 308 cm² and its slant height is 14 cm. Find (i) the radius of the base, (ii) the total surface area of the cone.",
            "answer": {
              "answerKey": "(i) 7 cm; (ii) 462 cm².",
              "schoolMethod": "(i) CSA=πrl=308. With l=14 and π=$\\dfrac{22}{7}$, 308=($\\dfrac{22}{7}$)×r×14=44r, so r=**7 cm**.\n\n(ii) Base area=πr²=($\\dfrac{22}{7}$)×49=154 cm². TSA=CSA+base area=308+154=**462 cm²**."
            }
          },
          {
            "id": "q6",
            "number": "6",
            "isHard": false,
            "text": "A joker's cap is in the form of a right circular cone of base radius 7 cm and height 24 cm. Find the area of the sheet required to make 10 such caps.",
            "answer": {
              "answerKey": "5500 cm².",
              "schoolMethod": "Slant height l=√(7²+24²)=√625=25 cm. A cap is open at its base, so only curved area is needed. One cap: πrl=($\\dfrac{22}{7}$)×7×25=550 cm². Ten caps require 10×550=**5500 cm²**."
            }
          },
          {
            "id": "q7",
            "number": "7",
            "isHard": true,
            "text": "What length of tarpaulin 3 m wide is required to make a conical tent of height 8 m and base radius 6 m? Assume that the extra length of material that is required for stitching margins and wastage in cutting is 20 cm.",
            "answer": {
              "answerKey": "Approximately 63.03 m.",
              "schoolMethod": "Slant height l=√(8²+6²)=√100=10 m. The conical tent has no base sheet, so tarpaulin area=CSA=πrl=π×6×10=60π m². With a 3 m wide roll, required length before allowance=$\\dfrac{60π}{3}$=20π≈62.832 m. We add 0.20 m for stitching/waste: **20π+0.2≈63.03 m**."
            }
          },
          {
            "id": "q8",
            "number": "8",
            "isHard": false,
            "text": "A right triangle with sides 6 cm, 8 cm and 10 cm is rotated through 360° about the side of 8 cm. Find the volume and the curved surface area of the solid so formed.",
            "answer": {
              "answerKey": "Volume=96π cm³; CSA=60π cm².",
              "schoolMethod": "The 8 cm side is the cone’s height, the other perpendicular side 6 cm becomes the base radius, and the hypotenuse 10 cm is the slant height. Thus V=($\\dfrac{1}{3}$)πr²h=($\\dfrac{1}{3}$)π×36×8=**96π cm³**. Curved area=πrl=π×6×10=**60π cm²**."
            }
          },
          {
            "id": "q9",
            "number": "9",
            "isHard": true,
            "text": "Suppose you have a cup in the shape of a right circular cone. Fill it with water to half the depth of the cone. What fraction of the volume of the cup is occupied by the water?\n\n![ch14-ex14-3-q9-cup](/figs/maths-0904ch14-ex14-3-q9-cup.png)",
            "answer": {
              "answerKey": "$\\dfrac{1}{8}$.",
              "schoolMethod": "The water fills a smaller cone similar to the full cup. Its height is half the original, so every linear dimension (including radius) is scaled by $\\dfrac{1}{2}$. Volumes of similar solids scale as the cube of the linear scale factor: ($\\dfrac{1}{2}$)³=**$\\dfrac{1}{8}$**. Only one-eighth of the cup’s volume is occupied."
            }
          }
        ]
      },
      {
        "id": "ex14.4",
        "title": "Exercise Set 14.4",
        "questions": [
          {
            "id": "q1",
            "number": "1",
            "isHard": false,
            "text": "A ball bearing has a radius of 0.7 cm. Find its surface area.",
            "answer": {
              "answerKey": "6.16 cm² approximately.",
              "schoolMethod": "Surface area of a sphere=4πr²=4π(0.7)²=1.96π. Using π=$\\dfrac{22}{7}$ gives 1.96×$\\dfrac{22}{7}$=**6.16 cm²**."
            }
          },
          {
            "id": "q2",
            "number": "2",
            "isHard": true,
            "text": "Two solid spheres made of the same metal have weights 5920 g and 740 g. Determine the radius of the larger sphere, if the diameter of the smaller one is 5 cm.",
            "answer": {
              "answerKey": "5 cm.",
              "schoolMethod": "For the same material, mass is proportional to volume. Volume ratio=5920:740=8:1. For spheres, volume ratio equals the cube of the radius ratio; thus ($\\dfrac{R}{r}$)³=8 ⇒ $\\dfrac{R}{r}$=2. The smaller sphere radius is $\\dfrac{5}{2}$=2.5 cm, so larger radius=2×2.5=**5 cm**."
            }
          },
          {
            "id": "q3",
            "number": "3",
            "isHard": false,
            "text": "The diameter of the moon is approximately one fourth the diameter of the earth. Given that the moon and earth are both roughly spherical, find the ratio of their surface areas.",
            "answer": {
              "answerKey": "Moon : Earth = 1:16.",
              "schoolMethod": "For spheres, surface area is proportional to the square of diameter. The diameter ratio (Moon:Earth)=1:4, so surface-area ratio=(1²):(4²)=**1:16**."
            }
          },
          {
            "id": "q4",
            "number": "4",
            "isHard": false,
            "text": "Find (i) the curved surface area and (ii) the total surface area of a hemisphere of radius 21 cm.",
            "answer": {
              "answerKey": "(i) 2772 cm²; (ii) 4158 cm².",
              "schoolMethod": "For a hemisphere, CSA=2πr² and TSA=3πr². With r=21 cm and π=$\\dfrac{22}{7}$, CSA=2×($\\dfrac{22}{7}$)×441=**2772 cm²**. TSA=3×($\\dfrac{22}{7}$)×441=**4158 cm²**."
            }
          },
          {
            "id": "q5",
            "number": "5",
            "isHard": false,
            "text": "Metal spheres, each of radius 2 cm, are packed into a rectangular box of internal dimensions 16 cm × 8 cm × 8 cm. When 16 spheres are packed, the box is filled with preservative liquid. Find the volume of this liquid. Round your answer to the nearest integer.",
            "answer": {
              "answerKey": "488 cm³ approximately.",
              "schoolMethod": "Box volume=16×8×8=1024 cm³. One sphere volume=($\\dfrac{4}{3}$)π(2³)=$\\dfrac{32\\pi}{3}$ cm³. Sixteen spheres occupy 16×$\\dfrac{32\\pi}{3}$=$\\dfrac{512\\pi}{3}$≈536.17 cm³. Liquid volume=1024−$\\dfrac{512\\pi}{3}$≈487.83 cm³, which rounds to **488 cm³**."
            }
          },
          {
            "id": "q6",
            "number": "6",
            "isHard": false,
            "text": "The radius of a sphere is increased by 10%. Show that the volume increases by approximately 33.1%.",
            "answer": {
              "answerKey": "Increase =33.1%.",
              "schoolMethod": "Let the original radius be r. The old volume is ($\\dfrac{4}{3}$)πr³. New radius=1.1r, so new volume=($\\dfrac{4}{3}$)π(1.1r)³=1.331($\\dfrac{4}{3}$)πr³. The new volume is 133.1% of the old volume; therefore the increase is **33.1%**."
            }
          },
          {
            "id": "q7",
            "number": "7",
            "isHard": true,
            "text": "The radius of a sphere is increased by x%. The volume of the sphere increases by 72.8%. Find the value of x.",
            "answer": {
              "answerKey": "x=20%.",
              "schoolMethod": "The volume factor is 1+$\\dfrac{72.8}{100}$=1.728. If the radius factor is 1+$\\dfrac{x}{100}$, then (1+$\\dfrac{x}{100}$)³=1.728. Since 1.2³=1.728, 1+$\\dfrac{x}{100}$=1.2, hence **x=20%**."
            }
          },
          {
            "id": "q8",
            "number": "8",
            "isHard": false,
            "text": "The hemispherical dome of a building needs to be painted (see Fig. 14.16). If the circumference of the base of the dome is 35.2 m, find the cost of painting it, given the cost of painting is ₹ 10 per 100 cm².\n\n![ch14-ex14-4-q8-dome](/figs/maths-0904ch14-ex14-4-q8-dome.png)",
            "answer": {
              "answerKey": "₹1,97,120.",
              "schoolMethod": "Base circumference 2πr=35.2 m. Using π=$\\dfrac{22}{7}$, r=35.2×$\\dfrac{7}{44}$=5.6 m. Curved surface area of a hemisphere=2πr²=2×($\\dfrac{22}{7}$)×(5.6)²=197.12 m². Since 1 m²=10,000 cm², area=1,971,200 cm²=19,712 lots of 100 cm². Cost=19,712×₹10=**₹1,97,120**."
            }
          }
        ]
      },
      {
        "id": "ex14.end",
        "title": "End-of-Chapter Exercises",
        "questions": [
          {
            "id": "q1",
            "number": "1",
            "isHard": false,
            "text": "Estimate how many scoops of ice cream can be obtained from a cuboidal container of dimensions 10 cm × 15 cm × 20 cm.\n\n![ch14-end-q1-icecream](/figs/maths-0904ch14-end-q1-icecream.png)",
            "answer": {
              "answerKey": "Approximately 45 average scoops, assuming each scoop is about a sphere of radius 2.5 cm.",
              "schoolMethod": "Container volume=10×15×20=3000 cm³. We assume one average scoop is approximated by a sphere of radius 2.5 cm. Its volume is ($\\dfrac{4}{3}$)π(2.5)³≈65.45 cm³. The theoretical quotient is $\\dfrac{3000}{65.45}$≈45.8, so the container contains about **45 full scoops** under this assumption. Scoop size and trapped air change the real count, so the result is an estimate, not an exact universal number."
            }
          },
          {
            "id": "q2",
            "number": "2",
            "isHard": false,
            "text": "A cube of integer side length a is made of unit cubes. Write an expression giving the number of unit cubes to be added to make a cube of side length a + 1.",
            "answer": {
              "answerKey": "3a²+3a+1.",
              "schoolMethod": "The existing cube contains a³ unit cubes. The larger cube contains (a+1)³. The extra cubes needed are (a+1)³−a³=a³+3a²+3a+1−a³=**3a²+3a+1**."
            }
          },
          {
            "id": "q3",
            "number": "3",
            "isHard": true,
            "text": "Solve the following:\n\n(i) Could a person drink enough water in a lifetime to fill an entire room the size of your classroom?\n\n(ii) Estimate the number of bricks used to build the walls of your classroom.\n\n![ch14-end-q3-bricks](/figs/maths-0904ch14-end-q3-bricks.png)",
            "answer": {
              "answerKey": "(i) Usually no; an 80-year drinking-water estimate is about 58 m³ versus a classroom around 150–200 m³. (ii) About 4100 bricks under the sample dimensions below (82 m² ÷ 0.020 m² per brick).",
              "schoolMethod": "(i) We assume a person drinks 2 L/day for 80 years. Water consumed≈2×365×80=58,400 L=**58.4 m³**. A sample classroom of 8 m×7 m×3 m has volume 168 m³, nearly three times as much. Under these assumptions the answer is **no**. A smaller room or higher daily water amount changes the comparison.\n\n(ii) We assume the classroom is 8 m×7 m with 3 m wall height. Gross wall area=perimeter×height=2(8+7)×3=90 m². Subtract about 8 m² for doors and windows, leaving 82 m². Approximate exposed face area of one brick is 0.20×0.10=0.020 m², so estimated brick count=$\\dfrac{82}{0.020}$=**4100 bricks**, before allowing for mortar and breakage. This is a transparent estimate, not a site measurement."
            }
          },
          {
            "id": "q4",
            "number": "4",
            "isHard": false,
            "text": "You are given two options: (A) one chocolate cube of side 50 mm, (B) hundred chocolate cubes of side 10 mm. Which option gives you more chocolate?",
            "answer": {
              "answerKey": "A gives 125 cm³; B gives 100 cm³, so A gives more.",
              "schoolMethod": "We convert units: 50 mm=5 cm, so A volume=5³=**125 cm³**. Each cube in B has side 10 mm=1 cm and volume 1 cm³; 100 cubes have total volume **100 cm³**. Option A gives 25 cm³ more chocolate."
            }
          },
          {
            "id": "q5",
            "number": "5",
            "isHard": false,
            "text": "If all the people in the world are crowded together in one location, how much area would it cover?\n\n![ch14-end-q5-crowd](/figs/maths-0904ch14-end-q5-crowd.png)",
            "answer": {
              "answerKey": "About 2000 km², using 8 billion people and 0.25 m² per person.",
              "schoolMethod": "For an estimate, take world population as about 8 billion and allocate 0.25 m² per person for very tightly packed standing people. Area=8×10⁹×0.25=2×10⁹ m². Since 1 km²=10⁶ m², this is **2000 km²**. This is equivalent to a square roughly √2000≈44.7 km on each side. The answer scales directly with the assumed space per person."
            }
          },
          {
            "id": "q6",
            "number": "6",
            "isHard": false,
            "text": "A school provides milk to its students in cylindrical glasses, each with a diameter of 7 cm. If each glass is filled with milk to a height of 12 cm, how many litres of milk are needed to serve 1600 students? Use 1000 cm³ = 1 litre.",
            "answer": {
              "answerKey": "About 739 L.",
              "schoolMethod": "Radius=$\\dfrac{7}{2}$=3.5 cm, height=12 cm. One glass volume=πr²h=π(3.5)²(12)=147π cm³. With π=$\\dfrac{22}{7}$, this is 462 cm³. For 1600 students: 462×1600=739,200 cm³=**739.2 L**."
            }
          },
          {
            "id": "q7",
            "number": "7",
            "isHard": false,
            "text": "The surface area of a sphere of radius 5 cm is five times the area of the curved surface of a cone of radius 4 cm. Find the height and the volume of the cone.",
            "answer": {
              "answerKey": "Height 3 cm; volume 16π cm³.",
              "schoolMethod": "Sphere surface area=4π(5²)=100π cm². This equals five times the cone’s CSA, so the cone CSA=20π cm². For radius 4, CSA=πrl=4πl; hence 4πl=20π ⇒ l=5 cm. Cone height h=√(l²−r²)=√(25−16)=3 cm. Volume=($\\dfrac{1}{3}$)πr²h=($\\dfrac{1}{3}$)π×16×3=**16π cm³**."
            }
          },
          {
            "id": "q8",
            "number": "8",
            "isHard": false,
            "text": "Take Earth to be a perfect sphere with radius 6370 km. Take Jupiter to be a perfect sphere with radius 69,900 km. Take the Sun to be a perfect sphere with radius 6,95,700 km. Compute approximately:\n\n(i) the ratio of the volume of Jupiter to the volume of the Earth;\n\n(ii) the ratio of the volume of the Sun to the volume of the Earth.\n\n(Calculator can be used.)",
            "answer": {
              "answerKey": "(i) ≈1321:1; (ii) ≈1,302,710:1.",
              "schoolMethod": "For spheres, V=($\\dfrac{4}{3}$)πr³, so the ratios are cubes of the radius ratios.\n\n(i) $\\dfrac{VJ}{VE}$=($\\dfrac{69,900}{6370}$)³≈**1321.34**. Jupiter’s volume is about 1321 times Earth’s.\n\n(ii) $\\dfrac{VS}{VE}$=($\\dfrac{695,700}{6370}$)³≈**1,302,710**. The Sun’s volume is about 1.30 million times Earth’s. The common factor ($\\dfrac{4}{3}$)π cancels."
            }
          },
          {
            "id": "q9",
            "number": "9",
            "isHard": false,
            "text": "Show that the volume of a sphere is equal to 2/3 of the volume of the smallest cylinder which encloses it.",
            "answer": {
              "answerKey": "Vsphere=($\\dfrac{2}{3}$)Vcylinder.",
              "schoolMethod": "Let the sphere radius be r. The smallest right circular cylinder enclosing it has radius r and height 2r. Cylinder volume=πr²(2r)=2πr³. Sphere volume=($\\dfrac{4}{3}$)πr³. Therefore Vsphere/Vcylinder=[($\\dfrac{4}{3}$)πr³]/(2πr³)=**$\\dfrac{2}{3}$**, as required."
            }
          },
          {
            "id": "q10",
            "number": "10",
            "isHard": true,
            "text": "Suppose the Earth is perfectly spherical. A string is wrapped tightly around the equator of the Earth. Another string, 1 metre longer, is placed around the Earth so that it forms a larger circle, staying the same distance above the ground everywhere.\n\nHow high above the ground is the second string?\n\nRepeat this for: (i) the Moon (ii) Jupiter (iii) a volleyball. Are you surprised by the three answers? Why or why not?\n\n![ch14-end-q10-globe](/figs/maths-0904ch14-end-q10-globe.png)",
            "answer": {
              "answerKey": "For every sphere, height =$\\dfrac{1}{2π}$ m≈0.159 m=15.9 cm.",
              "schoolMethod": "Let the original radius be R and the added height be h. The circumference increases from 2πR to 2π(R+h), an increase of 2πh. Since the added string is 1 m longer, 2πh=1 ⇒ h=$\\dfrac{1}{2π}$=0.15915 m≈**15.9 cm**. The original radius cancels, so the answer is the same for Earth, the Moon, Jupiter and a volleyball, assuming perfect spheres and a uniform gap."
            }
          },
          {
            "id": "q11",
            "number": "11",
            "isHard": true,
            "text": "We have a cylinder with a base radius of r cm and height h cm. A square pyramid is fitted inside. The square base of the pyramid lies on the base of the cylinder, its corners on the boundary of the cylinder. The apex of the pyramid lies on the top of the cylinder. Find the ratio of the volume of this pyramid to the volume of the cylinder.",
            "answer": {
              "answerKey": "2:(3π), i.e. $\\dfrac{2}{3\\pi}$:1.",
              "schoolMethod": "The square base is inscribed in the circle of radius r. Its diagonal is the circle’s diameter 2r. If the square side is s, s√2=2r, so s²=2r². Pyramid volume=($\\dfrac{1}{3}$)(base area)(height)=($\\dfrac{1}{3}$)(2r²)h=($\\dfrac{2}{3}$)r²h. Cylinder volume=πr²h. Thus the ratio is [($\\dfrac{2}{3}$)r²h] : [πr²h] = **$\\dfrac{2}{3\\pi}$:1**."
            }
          },
          {
            "id": "q12",
            "number": "12",
            "isHard": false,
            "text": "What is the change in volume when:\n\n(i) the length of a cuboid with dimensions l, w, h is increased by 1 unit?\n(a) 1 cubic unit   (b) (lwh + 1) cubic unit\n(c) wh cubic units   (d) lw cubic units\n(e) lh cubic units\n\n(ii) the radius of a cylinder with dimensions r, h is increased by 1 unit?\n(a) 1 cubic unit   (b) πr²h cubic units\n(c) πr² cubic units   (d) 2πrh + 2πh cubic units\n(e) 2πrh + πh cubic units\n\n*(iii) the radius of a sphere is decreased by 1 unit?",
            "answer": {
              "answerKey": "(i) wh; (ii) 2πrh+πh; (iii) decrease = 4πr²−4πr+$\\dfrac{4\\pi}{3}$.",
              "schoolMethod": "(i) Old V=lwh; new V=(l+1)wh. Change=(l+1)wh−lwh=**wh cubic units** (option c).\n\n(ii) Old V=πr²h; new V=π(r+1)²h. Increase=πh[(r+1)²−r²]=πh(2r+1)=**2πrh+πh cubic units** (option e).\n\n(iii) For r≥1, new radius r−1. Decrease=($\\dfrac{4}{3}$)πr³−($\\dfrac{4}{3}$)π(r−1)³=($\\dfrac{4}{3}$)π[3r²−3r+1]=**4πr²−4πr+$\\dfrac{4\\pi}{3}$ cubic units**. The signed change (new minus old) is the negative of this quantity."
            }
          },
          {
            "id": "q13",
            "number": "13",
            "isHard": false,
            "text": "Given a cube with volume V, express its total surface area S in terms of V.",
            "answer": {
              "answerKey": "S=6V^($\\dfrac{2}{3}$).",
              "schoolMethod": "If the cube side is a, then V=a³ ⇒ a=V^($\\dfrac{1}{3}$). Total surface area S=6a²=6(V^($\\dfrac{1}{3}$))²=**6V^($\\dfrac{2}{3}$)**."
            }
          },
          {
            "id": "q14",
            "number": "14",
            "isHard": false,
            "text": "Given a cube with total surface area S, express its volume V in terms of S.",
            "answer": {
              "answerKey": "V=($\\dfrac{S}{6}$)^($\\dfrac{3}{2}$).",
              "schoolMethod": "For side a, S=6a², so a=√($\\dfrac{S}{6}$). Volume V=a³=[√($\\dfrac{S}{6}$)]³=**($\\dfrac{S}{6}$)^($\\dfrac{3}{2}$)**."
            }
          },
          {
            "id": "q15",
            "number": "15",
            "isHard": false,
            "text": "A cylindrical glass of height 25 cm and radius 4 cm has water up to a height of 16 cm. A crow wants to drink water from this glass. The water must be at a height of 20 cm for the crow to reach it. There are some marbles lying around. How many marbles of radius 1 cm should the crow drop into the glass to make the water reach the required height?\n\n![ch14-end-q15-crow](/figs/maths-0904ch14-end-q15-crow.png)",
            "answer": {
              "answerKey": "48 marbles.",
              "schoolMethod": "The rise is 20−16=4 cm. The additional volume needed is the cylinder’s base area times the rise: π(4²)(4)=64π cm³. One marble displaces its own volume (fully submerged): ($\\dfrac{4}{3}$)π(1³)=$\\dfrac{4\\pi}{3}$ cm³. Number=64π÷$\\dfrac{4\\pi}{3}$=64×$\\dfrac{3}{4}$=**48 marbles**. The final water level 20 cm is below the glass height 25 cm."
            }
          },
          {
            "id": "q16",
            "number": "16",
            "isHard": false,
            "text": "Find the volume of ink in a new ball point pen. Take the necessary measurements and make approximations, as needed.",
            "answer": {
              "answerKey": "About 0.3 cm³ in the illustrative pen model.",
              "schoolMethod": "We use a sample measurement: We assume the ink reservoir is approximately cylindrical, with internal radius 1 mm=0.1 cm and ink length 9 cm. Cylinder volume=π(0.1)²(9)=0.09π≈0.283 cm³. Allow roughly 0.02 cm³ for the small ink-filled tip, giving an estimate of about **0.30 cm³** (0.30 mL). For a particular pen, measure its actual inner radius and ink length; changing either dimension changes the result."
            }
          },
          {
            "id": "q17",
            "number": "17",
            "isHard": true,
            "text": "Solve:\n\n(i) A ball of chapati dough of radius 6 cm is prepared. Estimate how many chapatis can be made from it?\n\n*(ii) Cut a coconut/muskmelon in half and find out the approximate volume of edible coconut flesh/fruit by taking the necessary measurements.\n\n![ch14-end-q17-dough](/figs/maths-0904ch14-end-q17-dough.png)",
            "answer": {
              "answerKey": "(i) About 10 chapatis under the sample assumptions. (ii) For a 5 cm-radius fruit, about 180 cm³ edible flesh under a 70% yield assumption.",
              "schoolMethod": "(i) Dough volume=($\\dfrac{4}{3}$)π(6³)=288π≈904.8 cm³. We assume one chapati uses a dough volume equivalent to a disk of radius 12 cm and average thickness 0.2 cm: V≈π(12²)(0.2)=28.8π≈90.5 cm³. Number≈$\\dfrac{904.8}{90.5}$≈10. Thus about **10 chapatis** can be made; actual count depends on size and thickness.\n\n(ii) As an example, approximate a half-muskmelon by a hemisphere of radius 5 cm. Half-sphere volume=($\\dfrac{2}{3}$)π(5³)≈261.8 cm³. If about 70% is edible flesh after excluding rind/seeds, edible volume≈0.70×261.8≈**183 cm³**. We measure the actual fruit and substitute its radius; this is only a worked estimate."
            }
          },
          {
            "id": "q18",
            "number": "18",
            "isHard": false,
            "text": "Looking at the Ganita Manjari, Grade 9, Part 2 textbook, Sheela wonders:\n\n(i) If all the pages of this textbook were laid out side-by-side on the floor would they cover the entire classroom floor?\n\n(ii) What is the maximum number of textbooks that can fit in an empty storeroom of dimensions 15 ft × 20 ft × 30 ft?",
            "answer": {
              "answerKey": "(i) About 8 m², usually not a classroom floor. (ii) About 303,000 by a pure volume estimate using a 20×28×1.5 cm book.",
              "schoolMethod": "(i) Suppose the book has about 150 pages, each approximately 20 cm×27 cm=0.054 m². Total area≈150×0.054=**8.1 m²**. A sample classroom floor 8 m×7 m=56 m² is much larger, so the pages would not cover it.\n\n(ii) Storeroom volume=15×20×30=9000 ft³. Since 1 ft³≈0.0283168 m³, that is about 254.85 m³. Approximate one book as 20 cm×28 cm×1.5 cm=840 cm³=0.00084 m³. Volume ratio=$\\dfrac{254.85}{0.00084}$≈303,393, so the idealized upper bound is about **303,000 books**. Real packing is lower because of gaps, orientation and access space."
            }
          },
          {
            "id": "q19",
            "number": "19",
            "isHard": true,
            "text": "If the entire human population decided to climb into one giant cube, how long would the side have to be?\n\n![ch14-end-q19-cube](/figs/maths-0904ch14-end-q19-cube.png)",
            "answer": {
              "answerKey": "About 824 m, using 8 billion people and 0.07 m³ per person’s body volume.",
              "schoolMethod": "For an order-of-magnitude estimate, take population as 8×10⁹ and average human body volume as approximately 0.07 m³. Total body volume≈8×10⁹×0.07=5.6×10⁸ m³. If tightly packed into one cube, side s satisfies s³=5.6×10⁸, so s=∛(5.6×10⁸)≈**824 m**. Real packing would require extra space, making the cube larger."
            }
          },
          {
            "id": "q20",
            "number": "20",
            "isHard": true,
            "text": "The Earth's surface has an estimated volume of 1.38 billion km³ of water. Suppose the Earth is a perfect sphere and all this water forms a uniform layer completely covering the Earth's surface, like a thin water bubble. Estimate the thickness of this water layer. The Earth's radius is ~6371 km.\n\n(i) Write an expression that gives the thickness of this water layer.\n\n(ii) Simplify the expression in (i) using a calculator.",
            "answer": {
              "answerKey": "t=[6371³+3$\\dfrac{1.38\\times10^9}{4\\pi}$]^($\\dfrac{1}{3}$)−6371≈2.704 km.",
              "schoolMethod": "(i) Let R=6371 km. The water shell volume equals the difference of sphere volumes:\n\n($\\dfrac{4}{3}$)π[(R+t)³−R³]=1.38×10⁹.\n\nSolving for t gives **t=[R³+3$\\dfrac{1.38\\times10^9}{4\\pi}$]^($\\dfrac{1}{3}$)−R**, with R=6371 km.\n\n(ii) Substitution gives t≈**2.704 km**, or about 2.7 km. The thin-shell approximation V≈4πR²t gives almost the same result."
            }
          },
          {
            "id": "q21",
            "number": "21",
            "isHard": true,
            "text": "Give the dimension of a cuboid whose volume is halved when its surface area is doubled.",
            "answer": {
              "answerKey": "The question does not specify the original solid or reference dimensions. Relative to a unit cube (volume 1 and total surface area 6), one approximate example is 2.361 × 2.361 × 0.0897 units: volume ≈0.5 and total surface area ≈12. This is not unique.",
              "schoolMethod": "The prompt does not state the starting cuboid, so the phrase “halved” and “doubled” needs a reference. To give a concrete example, take a **unit cube** as the reference: volume 1 unit³ and total surface area 6 unit². We seek a cuboid with dimensions a × a × c satisfying\n\n(a) a²c = $\\dfrac{1}{2}$\n\n(b) 2(a² + 2ac) = 12, so a² + 2ac = 6.\n\nFrom (a), c = $\\dfrac{1}{2a²}$. Substitute into (b): a² + $\\dfrac{1}{a}$ = 6, or a³ − 6a + 1 = 0. One positive root is approximately a = 2.361; then c = $\\dfrac{1}{2a²}$ ≈ 0.0897.\n\nThus one approximate example is **2.361 × 2.361 × 0.0897 units**. Its volume is about 0.5 unit³ and its total surface area about 12 unit². Other dimensions may also work; the original wording is ambiguous without a specified reference object."
            }
          },
          {
            "id": "q22",
            "number": "22",
            "isHard": false,
            "text": "Project: Find the volume of your house making necessary approximations. Present how you solved it.",
            "answer": {
              "answerKey": "Illustrative total interior volume ≈189 m³.",
              "schoolMethod": "Divide the house into simple cuboids and add their volumes. One sample layout, with 3 m ceiling height, is:\n\n| Room | Assumed dimensions (m) | Volume |\n|---|---|---:|\n| Living room | 5×4×3 | 60 m³ |\n| Bedroom 1 | 4×3×3 | 36 m³ |\n| Bedroom 2 | 4×3×3 | 36 m³ |\n| Kitchen | 3×3×3 | 27 m³ |\n| Bathroom | 2×2×3 | 12 m³ |\n| Corridor | 4×1.5×3 | 18 m³ |\n\nTotal=60+36+36+27+12+18=**189 m³**. This is an illustrative solution: We replace the assumed dimensions with measurements of the actual house, and include or exclude wall thickness consistently."
            }
          }
        ]
      },
      {
        "id": "ex14.reflect",
        "title": "Think and Reflect",
        "questions": [
          {
            "id": "q1",
            "number": "1",
            "isHard": false,
            "page": 124,
            "text": "Try to work out for yourself why this model explains the formula for the volume of a cuboid, i.e.,\n\nvolume = area of base × height.\n\nWrite the formula for the surface area and the volume of a cube.",
            "answer": {
              "answerKey": "Cuboid volume = base area × height. For a cube: total surface area = 6a² and volume = a³.",
              "schoolMethod": "If the base has length l and width w, one layer of unit-height cubes contains lw unit cubes. Stacking h such layers gives lwh cubes, so V = lwh = (lw)h = area of base × height. A cube has six square faces of area a² each, giving total surface area **6a²**. Its volume is **a³**."
            }
          }
        ]
      }
    ]
  }
];
