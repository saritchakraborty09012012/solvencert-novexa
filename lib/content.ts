import { IT_CHAPTERS } from './content-it';
import { EMPLOYABILITY_CHAPTERS } from './content-employability';
import { SST_CHAPTERS } from './content-sst';
import { ADVMATH_CHAPTERS } from './content-advmath';
import { ADVSCIENCE_CHAPTERS } from './content-advscience';
import { HINDI_CHAPTERS } from './content-hindi';
import { REVA_HINDI_CHAPTERS } from './content-hindi-reva';
import { IRAVATI_CHAPTERS } from './content-iravati';
import { ARTS_CHAPTERS } from './content-arts';
import { KAUSHAL_VIKAS_CHAPTERS } from './content-kaushal';
import { MATHS_PART2_CHAPTERS } from './content-maths-part2';
import { SST_CHAPTERS as SST_PART2_CHAPTERS } from './content-sst-part2';

export interface Chapter {
  id:       string;
  number:   number;
  title:    string;
  slug:     string;
  code:     string;
  description?: string;
  /** Part II chapter — show a "New" tag on its card. */
  partTwo?: boolean;
  exercises: Exercise[];
}

export interface Exercise {
  id:     string;
  title:  string;
  questions: Question[];
}

export interface Question {
  id:      string;
  number:  string;
  /** Printed book page this question appears on (Ganita Manjari Think & Reflect boxes). */
  page?:   number;
  text:    string;
  parts?:  string[];
  isHard:  boolean;
  answer:  Answer;
  /** Instruction shown above this question (e.g. shared exercise instructions). */
  instruction?: string;
  /** Sub-heading printed in the book above this question box (e.g. "Discussion"). */
  boxHeading?: string;
  /** Optional inline SVG figure shown below the question text. */
  figure?: { svg: string; caption?: string };
  /** Small disclaimer note tag shown under the School Level Solution
   *  (used for answers read off a graph, where values are approximate). */
  solNote?: string;
}

export interface Answer {
  answerKey:     string;
  schoolMethod:  string;
  trickMethod?:  string;
  /** Shorter coordinate solution, shown in its own tab next to the School Level Solution when present. */
  coordinateMethod?: string;
}

export interface Subject {
  id:       string;
  name:     string;
  slug:     string;
  book:     string;
  bookSlug: string;
  code:     string;
  icon:     string;
  color:    string;
  downloadUrl?: string;
  description?: string;
  /** Part II book — show a "New" tag wherever it is presented. */
  partTwo?: boolean;
  chapters: Chapter[];
}

// ─── MATHS (Ganita Manjari Part I, 2026) ──────────────────────────────────────
// Chapter codes: 0904ch01 through 0904ch08

const MATHS_CHAPTERS: Chapter[] = [
  {
    id: 'ch01', number: 1,
    title: 'Orienting Yourself: The Use of Coordinates',
    slug:  'orienting-yourself-the-use-of-coordinates',
    code:  '0904ch01',
    exercises: [
      {
        id: 'ex1.1', title: 'Exercise Set 1.1',
        questions: [
          {
            id: 'q1', number: '1', isHard: false,
            text: 'What is the x-coordinate of a point on the y-axis?',
            answer: {
              answerKey: 'The x-coordinate of any point on the y-axis is $\\boxed{0}$.',
              schoolMethod: `**Solution:**

A point on the y-axis lies exactly on the vertical axis. By the definition of the Cartesian coordinate system, any point on the y-axis has no horizontal displacement from the origin.

Therefore, the x-coordinate of any point on the y-axis is \$\\boxed{0}$.

*Examples:* The points $(0, 3)$, $(0, -5)$, $(0, 0)$ all lie on the y-axis.`,
            }
          },
          {
            id: 'q2', number: '2', isHard: false,
            text: 'Is there a similar generalisation for a point on the x-axis?',
            answer: {
              answerKey: 'Yes. The y-coordinate of any point on the x-axis is $\\boxed{0}$.',
              schoolMethod: `**Solution:**

Yes. A point on the x-axis lies on the horizontal axis, which means it has no vertical displacement from the origin.

Therefore, the y-coordinate of any point on the x-axis is \$\\boxed{0}$.

*Examples:* The points $(4, 0)$, $(-2, 0)$, $(0, 0)$ all lie on the x-axis.`,
            }
          },
          {
            id: 'q3', number: '3', isHard: false,
            text: 'Does point Q(y, x) ever coincide with point P(x, y)? Justify your answer.',
            answer: {
              answerKey: 'Yes, when $\\boxed{x = y}$. The two points coincide only when both coordinates are equal.',
              schoolMethod: `**Solution:**

Point $P = (x, y)$ and Point $Q = (y, x)$.

For $P$ and $Q$ to coincide, we need both coordinates to be equal:
$$x = y \\quad \\text{and} \\quad y = x$$

Both conditions say the same thing: $x = y$.

**Conclusion:** $Q(y, x)$ coincides with $P(x, y)$ **if and only if** \$\\boxed{x = y}$.

*Example:* If $x = 3, y = 3$, then $P = (3, 3) = Q$. ✓  
If $x = 2, y = 5$, then $P = (2, 5) \\neq Q = (5, 2)$. ✗`,
            }
          },
          {
            id: 'q4', number: '4', isHard: false,
            text: 'If x ≠ y, then (x, y) ≠ (y, x); and (x, y) = (y, x) if and only if x = y. Is this statement true? Give reasons.',
            answer: {
              answerKey: '$\boxed{\text{True}}$. An ordered pair is equal to another only when both the first elements and second elements are equal.',
              schoolMethod: `**Solution:**

Two ordered pairs $(a, b) = (c, d)$ if and only if $a = c$ **and** $b = d$.

**Part 1:** If $x \\neq y$, then $(x, y) \\neq (y, x)$

For $(x, y) = (y, x)$, we need $x = y$ (first elements equal) and $y = x$ (second elements equal).  
Both reduce to $x = y$. Since we assumed $x \\neq y$, this cannot hold.  
∴ $(x, y) \\neq (y, x)$ when $x \\neq y$. ✓

**Part 2:** $(x, y) = (y, x)$ if and only if $x = y$

If $x = y$: $(x, y) = (x, x) = (x, x) = (y, x)$ ✓  
If $(x, y) = (y, x)$: Then $x = y$ (from first elements) ✓

**The statement is \$\\boxed{\\text{TRUE}}$.**`,
            }
          },
        ]
      },
      {
        id: 'ex1.2', title: 'Exercise Set 1.2',
        questions: [
          {
            id: 'q1', number: '1', isHard: true,
            text: "Place Reiaan's rectangular study table with three of its feet at the points (8, 9), (11, 9) and (11, 6). What are the coordinates of the fourth foot?",
            answer: {
              answerKey: 'The fourth foot is at $\\boxed{(8, 6)}$.',
              schoolMethod: `**Solution:**

Given three feet of the rectangular table:
- $A = (8, 9)$
- $B = (11, 9)$  
- $C = (11, 6)$
- $D = ?$

**Step 1:** A rectangle has opposite sides equal and parallel.

From $A$ to $B$: the y-coordinate stays at 9, x goes from 8 to 11.  
From $C$: y is 6, x is 11.  

**Step 2:** The fourth vertex $D$ must complete the rectangle.

$D$ must have the same x-coordinate as $A$ (which is 8) and the same y-coordinate as $C$ (which is 6).

$$D = \\boxed{(8, 6)}$$

**Verification:** $AB \\parallel DC$ and $AD \\parallel BC$ ✓  
$AB = BC = 3$ units (it's a square table!) ✓`,
              trickMethod: `In a rectangle, opposite vertices have coordinates: if three vertices are $(x_1, y_1)$, $(x_1, y_2)$, $(x_2, y_2)$, the fourth is $(x_2, y_1)$.

Here: $(8,9)$, $(11,9)$, $(11,6)$ → fourth $= (8, 6)$.`,
            }
          },
          {
            id: 'q2', number: '2', isHard: false,
            text: "If the bathroom door has a hinge at B1 and opens into the bedroom, will it hit the wardrobe? Are there any other pieces of furniture it might hit?",
            answer: {
              answerKey: 'Answers depend on the specific figure coordinates. Check if the arc of the door overlaps with the wardrobe or other furniture positions.',
              schoolMethod: `**Solution:**

To determine if the door hits the wardrobe:

**Step 1:** The door swings in an arc. The radius of the arc = the width of the door.

**Step 2:** Plot the arc using the hinge $B_1$ as the centre, with radius = door width.

**Step 3:** Check if any furniture coordinates lie within or on this arc.

*If the arc overlaps with the wardrobe's coordinates:* The door will hit it.  
*If not:* It will open freely.

**Conclusion:** By examining the figure, trace the door's sweep and compare with furniture positions. If any furniture point falls within the circular arc, the door will hit it.`,
            }
          },
          {
            id: 'q3', number: '3', isHard: false,
            text: "Look at Reiaan's bathroom. (i) What are the coordinates of the four corners O, F, R, and P of the bathroom? (ii) What is the length and width of the bathroom? (iii) Would a 1-metre wide window fit in each wall?",
            answer: {
              answerKey: 'Read coordinates from the figure. Length and width = difference in respective coordinates. A 1-metre window fits if the wall length > 1 metre.',
              schoolMethod: `**Solution:**

**(i) Coordinates of corners:**  
Read directly from the coordinate plane in the figure.  
$O = (0, 0)$, $F$, $R$, $P$ — read from the graph.

**(ii) Length and Width:**  
$$\\text{Length} = |x_2 - x_1|, \\quad \\text{Width} = |y_2 - y_1|$$

**(iii) Window fit:**  
A 1-metre wide window fits if the wall is longer than 1 metre.  
Compare each wall's length with 1 metre.`,
            }
          },
        ]
      },
      {
        id: 'ex1.eoc', title: 'End-of-Chapter Exercises',
        questions: [
          {
            id: 'q1', number: '1', isHard: false,
            text: "What are the x-coordinate and y-coordinate of the point of intersection of the x-axis and y-axis?",
            answer: {
              answerKey: 'The origin $\\boxed{(0, 0)}$. Both coordinates are 0.',
              schoolMethod: `**Solution:**

The x-axis and y-axis intersect at the **origin**.

The origin has coordinates $(0, 0)$.

So: x-coordinate $= \\boxed{0}$, y-coordinate $= \\boxed{0}$.`,
            }
          },
          {
            id: 'q2', number: '2', isHard: false,
            text: "Point W has x-coordinate equal to –5. Can you predict the quadrant(s) where W might be? Are there any quadrants where W cannot be?",
            answer: {
              answerKey: 'W is in Quadrant $\boxed{\text{II or III}}$. It cannot be in Quadrant I or Quadrant IV (where x > 0).',
              schoolMethod: `**Solution:**

$W = (-5, y)$ for some value of $y$.

**Quadrant analysis for x-coordinate = –5 (negative):**

<table class="w-full text-sm border border-[var(--border)] rounded-lg overflow-hidden">
<thead class="bg-[var(--surface-2)]"><tr>
<th class="px-3 py-2 text-left font-semibold border-b border-[var(--border)]">Quadrant</th>
<th class="px-3 py-2 text-left font-semibold border-b border-[var(--border)]">x-sign</th>
<th class="px-3 py-2 text-left font-semibold border-b border-[var(--border)]">y-sign</th>
<th class="px-3 py-2 text-left font-semibold border-b border-[var(--border)]">Possible?</th>
</tr></thead>
<tbody>
<tr class="border-b border-[var(--border-subtle)]"><td class="px-3 py-2">I</td><td class="px-3 py-2">+</td><td class="px-3 py-2">+</td><td class="px-3 py-2">✗ (x = –5 &lt; 0)</td></tr>
<tr class="border-b border-[var(--border-subtle)]"><td class="px-3 py-2">II</td><td class="px-3 py-2">–</td><td class="px-3 py-2">+</td><td class="px-3 py-2">✓ (e.g., W = (–5, 3))</td></tr>
<tr class="border-b border-[var(--border-subtle)]"><td class="px-3 py-2">III</td><td class="px-3 py-2">–</td><td class="px-3 py-2">–</td><td class="px-3 py-2">✓ (e.g., W = (–5, –2))</td></tr>
<tr><td class="px-3 py-2">IV</td><td class="px-3 py-2">+</td><td class="px-3 py-2">–</td><td class="px-3 py-2">✗ (x = –5 &lt; 0)</td></tr>
</tbody>
</table>

**W can be in Quadrant II or III.  
W cannot be in Quadrant I or IV.**`,
            }
          },
          {
            id: 'q3', number: '3', isHard: true,
            text: "Consider the points R(3, 0), A(0, –2), M(–5, –2) and P(–5, 2). If we join these points in order, what figure do we get? Find its perimeter.",
            answer: {
              answerKey: 'The figure is a $\boxed{\text{quadrilateral (trapezium)}}$. Calculate each side using the distance formula, then add.',
              schoolMethod: `**Solution:**

Points: $R(3, 0)$, $A(0, -2)$, $M(-5, -2)$, $P(-5, 2)$

**Step 1:** Use distance formula: $d = \\sqrt{(x_2-x_1)^2 + (y_2-y_1)^2}$

$$RA = \\sqrt{(0-3)^2 + (-2-0)^2} = \\sqrt{9+4} = \\sqrt{13}$$

$$AM = \\sqrt{(-5-0)^2 + (-2-(-2))^2} = \\sqrt{25+0} = 5$$

$$MP = \\sqrt{(-5-(-5))^2 + (2-(-2))^2} = \\sqrt{0+16} = 4$$

$$PR = \\sqrt{(3-(-5))^2 + (0-2)^2} = \\sqrt{64+4} = \\sqrt{68} = 2\\sqrt{17}$$

**Step 2:** Perimeter $= \\sqrt{13} + 5 + 4 + 2\\sqrt{17}$

$= 3.606 + 5 + 4 + 8.246 \\approx \\boxed{20.85}$ units`,
              trickMethod: `Plot on a grid. Side $AM$ is horizontal (y same), $MP$ is vertical (x same) — these are easy. Use distance formula only for diagonal sides $RA$ and $PR$.`,
            }
          },
          {
            id: 'q4', number: '4', isHard: false,
            text: "Plot point Z(5, –6) on the Cartesian plane. Construct a right-angled triangle using Z, the origin O, and a point on the x-axis. Find the length of the hypotenuse.",
            answer: {
              answerKey: 'Hypotenuse $OZ = \\sqrt{61} \\approx \\boxed{7.81}$ units.',
              schoolMethod: `**Solution:**

$Z = (5, -6)$, $O = (0, 0)$

**Step 1:** Take point $X = (5, 0)$ on the x-axis.

Triangle $OXZ$:  
- $OX = 5$ units (horizontal leg)  
- $XZ = 6$ units (vertical leg)  
- $OZ$ = hypotenuse

**Step 2:** By Pythagoras' theorem:
$$OZ = \\sqrt{OX^2 + XZ^2} = \\sqrt{5^2 + 6^2} = \\sqrt{25 + 36} = \\sqrt{61} \\approx \\boxed{7.81} \\text{ units}$$`,
            }
          },
          {
            id: 'q5', number: '5', isHard: false,
            text: "What would a system of coordinates be like if we did not have negative numbers? Would we be able to represent all points in the plane?",
            answer: {
              answerKey: '$\boxed{\text{No}}$. Without negative numbers, we could only represent the first quadrant. Points in quadrants II, III, and IV would be unrepresentable.',
              schoolMethod: `**Solution:**

Without negative numbers, all coordinates must be $\\geq 0$.

This means we can only plot points $(x, y)$ where $x \\geq 0$ and $y \\geq 0$ — **only Quadrant I**.

Points like $(-3, 2)$ (Q II), $(-1, -4)$ (Q III), $(5, -2)$ (Q IV) could not be represented.

**Conclusion:** We would lose $\\frac{3}{4}$ of the plane. The coordinate system would be incomplete and unable to represent points to the left of or below the origin.`,
            }
          },
          {
            id: 'q6', number: '★6', isHard: true,
            text: "Are the points M(−3, −4), A(0, 0) and G(6, 8) on the same straight line? Suggest a method to check this without plotting and joining the points.",
            answer: {
              answerKey: "Yes, M, A and G are collinear. Slope of AM = Slope of AG = 4/3.",
              schoolMethod: `**Solution:**

Compare the slopes of line segments AM and AG.

$$\\text{Slope of AM} = \\frac{-4 - 0}{-3 - 0} = \\frac{-4}{-3} = \\frac{4}{3}$$

$$\\text{Slope of AG} = \\frac{8 - 0}{6 - 0} = \\frac{8}{6} = \\frac{4}{3}$$

Both slopes are equal.

**Therefore, M, A and G are on the same straight line.**`,
            }
          },
          {
            id: 'q7', number: '★7', isHard: true,
            text: "Use your method (from Problem 6) to check if the points R(−5, −1), B(−2, −5) and C(4, −12) are on the same straight line. Now plot both sets of points and check your answers.",
            answer: {
              answerKey: "Slope of RB = −4/3 and Slope of BC = −7/6. The slopes are not equal, so R, B and C are not collinear.",
              schoolMethod: `**Solution:**

Slope of RB = $\\frac{-5 - (-1)}{-2 - (-5)} = \\frac{-4}{3}$

Slope of BC = $\\frac{-12 - (-5)}{4 - (-2)} = \\frac{-7}{6}$

The slopes are not equal.

**Therefore, R, B and C are not on the same straight line.**`,
            }
          },
          {
            id: 'q8', number: '★8', isHard: true,
            text: "Using the origin as one vertex, plot the vertices of: (i) A right-angled isosceles triangle. (ii) An isosceles triangle with one vertex in Quadrant III and the other in Quadrant IV.",
            answer: {
              answerKey: "(i) O(0,0), A(2,0), B(0,2) — right-angled isosceles. (ii) O(0,0), A(−2,−2), B(2,−2) — isosceles with A in Q-III, B in Q-IV.",
              schoolMethod: `**Solution:**

**(i)** One possible set of vertices: O(0, 0), A(2, 0) and B(0, 2).

OA = OB = 2 units and OA ⊥ OB.

Hence, it is a right-angled isosceles triangle.

**(ii)** One possible set of vertices: O(0, 0), A(−2, −2) and B(2, −2).

OA = OB = √8 = 2√2 units.

Hence, it is an isosceles triangle with A in Quadrant III and B in Quadrant IV.`,
            }
          },
          {
            id: 'q9', number: '★9', isHard: true,
            text: "The following table shows the coordinates of points S, M and T. In each case, state whether M is the midpoint of segment ST. Justify your answer.",
            answer: {
              answerKey: "Check: Midpoint = ((x₁+x₂)/2, (y₁+y₂)/2). Results: (i) Yes, (ii) Yes, (iii) No, (iv) No.",
              schoolMethod: `**Solution:**

| S | M | T | Midpoint of ST | Is M the midpoint? |
|---|---|---|---|---|
| (−3, 0) | (0, 0) | (3, 0) | (0, 0) | **Yes** |
| (2, 3) | (3, 4) | (4, 5) | (3, 4) | **Yes** |
| (0, 0) | (0, 5) | (0, −10) | (0, −5) ≠ (0, 5) | **No** |
| (−8, 7) | (0, −2) | (6, −3) | (−1, 2) ≠ (0, −2) | **No** |

When M is the midpoint of ST:
$$x\\text{-coordinate of M} = \\frac{x_1 + x_2}{2}, \\quad y\\text{-coordinate of M} = \\frac{y_1 + y_2}{2}$$`,
            }
          },
          {
            id: 'q10', number: '★10', isHard: true,
            text: "Use the connection you found to find the coordinates of B given that M(−7, 1) is the midpoint of A(3, −4) and B(x, y).",
            answer: {
              answerKey: "B = $\\boxed{(-17, 6)}$",
              schoolMethod: `**Solution:**

Using midpoint formula:

$$-7 = \\frac{3 + x}{2} \\implies -14 = 3 + x \\implies x = -17$$

$$1 = \\frac{-4 + y}{2} \\implies 2 = -4 + y \\implies y = 6$$

**Therefore, the coordinates of B are (−17, 6).**`,
            }
          },
          {
            id: 'q11', number: '★11', isHard: true,
            text: "Let P, Q be points of trisection of AB, with P closer to A, and Q closer to B. Using your knowledge of how to find the coordinates of the midpoint of a segment, how would you find the coordinates of P and Q? Do this for the case when the points are A(4, 7) and B(16, −2).",
            answer: {
              answerKey: "P = (7, 19/4) and Q = (13, 1/4)",
              schoolMethod: `**Solution:**

First, find the midpoint M of AB:
$$M = \\left(\\frac{4+16}{2}, \\frac{7-2}{2}\\right) = \\left(10, \\frac{5}{2}\\right)$$

P is the midpoint of AM:
$$P = \\left(\\frac{4+10}{2}, \\frac{7+\\frac{5}{2}}{2}\\right) = \\left(7, \\frac{19}{4}\\right)$$

Q is the midpoint of MB:
$$Q = \\left(\\frac{10+16}{2}, \\frac{\\frac{5}{2}-2}{2}\\right) = \\left(13, \\frac{1}{4}\\right)$$

**Therefore, P = (7, 19/4) and Q = (13, 1/4).**`,
            }
          },
          {
            id: 'q12', number: '★12', isHard: true,
            text: "(i) Given the points A(1, −8), B(−4, 7) and C(−7, −4), show that they lie on a circle K whose center is the origin O(0, 0). What is the radius of circle K? (ii) Given the points D(−5, 6) and E(0, 9), check whether D and E lie within the circle, on the circle, or outside the circle K.",
            answer: {
              answerKey: "(i) A, B, C lie on circle K with radius = √65 units. (ii) D lies inside the circle, E lies outside the circle.",
              schoolMethod: `**Solution:**

**(i)** Since the centre is O(0, 0):

OA² = 1² + (−8)² = 1 + 64 = 65
OB² = (−4)² + 7² = 16 + 49 = 65
OC² = (−7)² + (−4)² = 49 + 16 = 65

Thus, OA = OB = OC = √65

**Therefore, A, B and C lie on the same circle K with radius = √65 units.**

**(ii)** OD² = (−5)² + 6² = 25 + 36 = 61
OE² = 0² + 9² = 81

Since 61 < 65, **D lies inside the circle**.
Since 81 > 65, **E lies outside the circle**.`,
            }
          },
          {
            id: 'q13', number: '★13', isHard: true,
            text: "The midpoints of the sides of triangle ABC are the points D, E, and F. Given that the coordinates of D, E, and F are (5, 1), (6, 5), and (0, 3), respectively, find the coordinates of A, B and C.",
            answer: {
              answerKey: "A = (−1, −1), B = (11, 3), C = (1, 7)",
              schoolMethod: `**Solution:**

D, E and F are the midpoints of AB, BC and CA respectively.

Since D is the midpoint of AB, E of BC and F of CA:

$$A = D + F - E = (5, 1) + (0, 3) - (6, 5) = (-1, -1)$$
$$B = D + E - F = (5, 1) + (6, 5) - (0, 3) = (11, 3)$$
$$C = E + F - D = (6, 5) + (0, 3) - (5, 1) = (1, 7)$$

**Therefore, A = (−1, −1), B = (11, 3), C = (1, 7).**`,
            }
          },
          {
            id: 'q14', number: '14', isHard: false,
            text: "A city has two main roads which cross each other at the centre of the city. These two roads are along the North–South (N–S) direction and East–West (E–W) direction. All the other streets of the city run parallel to these roads and are 200 m apart. There are 10 streets in each direction. (i) Using 1 cm = 200 m, draw a model of the city in your notebook. Represent the streets by single lines. (ii) There are street intersections in the model. Each street intersection is formed by two streets — one running in the N–S direction and another in the E–W direction. Each street intersection is referred to in the following manner: If the 2nd street running in the N–S direction and 5th street in the E–W direction meet at some crossing, then we call this street intersection (2, 5). Using this convention, find: (a) how many street intersections can be referred to as (4, 3). (b) how many street intersections can be referred to as (3, 4).",
            answer: {
              answerKey: "(i) Draw 10 parallel N–S streets and 10 parallel E–W streets, each 1 cm apart. (ii)(a) 1 intersection, (ii)(b) 1 intersection.",
              schoolMethod: `**Solution:**

**(i)** Each adjacent pair of streets is 200 m apart. Using the scale 1 cm = 200 m, adjacent parallel streets will be 1 cm apart in the model. Draw 10 parallel N–S streets and 10 parallel E–W streets.

**(ii)(a)** (4, 3) means the 4th N–S street and the 3rd E–W street. These two streets meet at exactly one point.

**No. of such intersections = 1**

**(ii)(b)** (3, 4) means the 3rd N–S street and the 4th E–W street. These two streets also meet at exactly one point.

**No. of such intersections = 1**`,
            }
          },
          {
            id: 'q15', number: '15', isHard: false,
            text: "A computer graphics program displays images on a rectangular screen whose coordinate system has the origin at the bottom-left corner. The screen is 800 pixels wide and 600 pixels high. A circular icon of radius 80 pixels is drawn with its centre at the point A(100, 150). Another circular icon of radius 100 pixels is drawn with its centre at the point B(250, 230). Determine: (i) whether any part of either circle lies outside the screen. (ii) whether the two circles intersect each other.",
            answer: {
              answerKey: "(i) No part of either circle lies outside the screen. (ii) The circles intersect each other (distance between centres = 170 pixels, sum of radii = 180, difference of radii = 20; since 20 < 170 < 180, they intersect at two points).",
              schoolMethod: `**Solution:**

**(i)** For circle A, centre = (100, 150), radius = 80:
Leftmost x = 20, rightmost x = 180, bottom y = 70, top y = 230.
All within the screen (0 ≤ x ≤ 800, 0 ≤ y ≤ 600).

For circle B, centre = (250, 230), radius = 100:
Leftmost x = 150, rightmost x = 350, bottom y = 130, top y = 330.
All within the screen.

**Therefore, no part of either circle lies outside the screen.**

**(ii)** Distance between centres:
$$AB = \\sqrt{(250-100)^2 + (230-150)^2} = \\sqrt{150^2 + 80^2} = \\sqrt{28900} = 170 \\text{ pixels}$$

Sum of radii = 80 + 100 = 180 pixels
Difference of radii = 100 − 80 = 20 pixels

Since 20 < 170 < 180, **the circles intersect each other at two points.**`,
            }
          },
          {
            id: 'q16', number: '16', isHard: false,
            text: "Plot the points A(2, 1), B(−1, 2), C(−2, −1), and D(1, −2) in the coordinate plane. Is ABCD a square? Can you explain why? What is the area of this square?",
            answer: {
              answerKey: "Yes, ABCD is a square. All four sides are equal (AB = BC = CD = DA = √10) and adjacent sides are perpendicular (AB ⊥ BC). Area = 10 square units.",
              schoolMethod: `**Solution:**

AB² = (−1 − 2)² + (2 − 1)² = 9 + 1 = 10
BC² = (−2 + 1)² + (−1 − 2)² = 1 + 9 = 10
CD² = (1 + 2)² + (−2 + 1)² = 9 + 1 = 10
DA² = (2 − 1)² + (1 + 2)² = 1 + 9 = 10

All four sides are equal.

Slope of AB = (2 − 1)/(−1 − 2) = 1/(−3) = −1/3
Slope of BC = (−1 − 2)/(−2 + 1) = −3/(−1) = 3

Their product = −1, so AB ⊥ BC.

**Therefore, ABCD is a square.**

Area of square = side² = (√10)² = **10 square units**`,
            }
          },
        ]
      },
    ]
  },

  {
    id: 'ch02', number: 2,
    title: 'Introduction to Linear Polynomials',
    slug:  'introduction-to-linear-polynomials',
    code:  '0904ch02',
    exercises: [
      {
        id: 'ex2.1', title: 'Exercise Set 2.1',
        questions: [
          {
            id: 'q1', number: '1', isHard: false,
            text: 'Find the degrees of the following polynomials: (i) $2x^2 - 5x + 3$ (ii) $y^3 + 2y - 1$ (iii) $-9$ (iv) $4z - 7$',
            answer: {
              answerKey: '(i) $\\boxed{2}$  (ii) $\\boxed{3}$  (iii) $\\boxed{0}$  (iv) $\\boxed{1}$',
              schoolMethod: `**Solution:**

The **degree** of a polynomial is the highest power of the variable.

**(i)** $2x^2 - 5x + 3$: Highest power of $x$ is **2**. Degree = \$\\boxed{2}$

**(ii)** $y^3 + 2y - 1$: Highest power of $y$ is **3**. Degree = \$\\boxed{3}$

**(iii)** $-9$: This is a constant polynomial. Degree = \$\\boxed{0}$

**(iv)** $4z - 7$: Highest power of $z$ is **1**. Degree = \$\\boxed{1}$ (linear polynomial)`,
            }
          },
          {
            id: 'q2', number: '2', isHard: false,
            text: 'Write polynomials of degrees 1, 2 and 3.',
            answer: {
              answerKey: 'Degree 1: $\\boxed{2x + 5}$ | Degree 2: $\\boxed{x^2 - 3x + 1}$ | Degree 3: $\\boxed{x^3 + 2x - 7}$',
              schoolMethod: `**Solution:**

**Degree 1 (Linear):** $p(x) = \\boxed{2x + 5}$
(Highest power of $x$ is 1)

**Degree 2 (Quadratic):** $p(x) = \\boxed{x^2 - 3x + 1}$
(Highest power of $x$ is 2)

**Degree 3 (Cubic):** $p(x) = \\boxed{x^3 + 2x - 7}$
(Highest power of $x$ is 3)

*Note: Many answers are possible. The key condition is the highest power.*`,
            }
          },
          {
            id: 'q3', number: '3', isHard: false,
            text: 'What are the coefficients of $x^2$ and $x^3$ in the polynomial $x^4 - 3x^3 + 6x^2 - 2x + 7$?',
            answer: {
              answerKey: 'Coefficient of $x^2$ is $\\boxed{6}$. Coefficient of $x^3$ is $\\boxed{-3}$.',
              schoolMethod: `**Solution:**

In the polynomial $x^4 - 3x^3 + 6x^2 - 2x + 7$:

<table class="w-full text-sm border border-[var(--border)] rounded-lg overflow-hidden">
<thead class="bg-[var(--surface-2)]"><tr>
<th class="px-3 py-2 text-left font-semibold border-b border-[var(--border)]">Term</th>
<th class="px-3 py-2 text-left font-semibold border-b border-[var(--border)]">Coefficient</th>
</tr></thead>
<tbody>
<tr class="border-b border-[var(--border-subtle)]"><td class="px-3 py-2 font-mono">x⁴</td><td class="px-3 py-2">1</td></tr>
<tr class="border-b border-[var(--border-subtle)]"><td class="px-3 py-2 font-mono">x³</td><td class="px-3 py-2 font-semibold">–3</td></tr>
<tr class="border-b border-[var(--border-subtle)]"><td class="px-3 py-2 font-mono">x²</td><td class="px-3 py-2 font-semibold">6</td></tr>
<tr class="border-b border-[var(--border-subtle)]"><td class="px-3 py-2 font-mono">x</td><td class="px-3 py-2">–2</td></tr>
<tr><td class="px-3 py-2">constant</td><td class="px-3 py-2">7</td></tr>
</tbody>
</table>

**Coefficient of $x^2 = \\boxed{6}$**

**Coefficient of $x^3 = \\boxed{-3}$**`,
            }
          },
          {
            id: 'q4', number: '4', isHard: false,
            text: 'What is the coefficient of $z$ in the polynomial $4z^3 + 5z^2 - 11$?',
            answer: {
              answerKey: 'The coefficient of $z$ is $\\boxed{0}$ (the term $z$ is absent).',
              schoolMethod: `**Solution:**

In $4z^3 + 5z^2 - 11$, there is no $z$ term (i.e., the term $z^1$ is missing).

A missing term means its coefficient is \$\\boxed{0}$.

Therefore, the coefficient of $z$ = \$\\boxed{0}$.

*We can write it as:* $4z^3 + 5z^2 + 0 \\cdot z - 11$ to make it explicit.`,
            }
          },
          {
            id: 'q5', number: '5', isHard: false,
            text: 'What is the constant term of the polynomial $9x^3 + 5x^2 - 8x - 10$?',
            answer: {
              answerKey: 'The constant term is $\\boxed{-10}$.',
              schoolMethod: `**Solution:**

In the polynomial $9x^3 + 5x^2 - 8x - 10$:

The constant term is the term with no variable attached.

**Constant term = $\\boxed{-10}$**`,
            }
          },
        ]
      },
      {
        id: 'ex2.2', title: 'Exercise Set 2.2',
        questions: [
          {
            id: 'q1', number: '1', isHard: false,
            text: 'Find the value of the linear polynomial $5x - 3$ if: (i) $x = 0$ (ii) $x = -1$ (iii) $x = 2$',
            answer: {
              answerKey: '(i) $\\boxed{-3}$  (ii) $\\boxed{-8}$  (iii) $\\boxed{7}$',
              schoolMethod: `**Solution:**

Let $p(x) = 5x - 3$

**(i)** $p(0) = 5(0) - 3 = 0 - 3 = \\boxed{-3}$

**(ii)** $p(-1) = 5(-1) - 3 = -5 - 3 = \\boxed{-8}$

**(iii)** $p(2) = 5(2) - 3 = 10 - 3 = \\boxed{7}$`,
            }
          },
          {
            id: 'q2', number: '2', isHard: false,
            text: 'Find the value of the quadratic polynomial $7s^2 - 4s + 6$ if: (i) $s = 0$ (ii) $s = -3$ (iii) $s = 4$',
            answer: {
              answerKey: '(i) $\\boxed{6}$  (ii) $\\boxed{81}$  (iii) $\\boxed{102}$',
              schoolMethod: `**Solution:**

Let $p(s) = 7s^2 - 4s + 6$

**(i)** $p(0) = 7(0)^2 - 4(0) + 6 = 0 - 0 + 6 = \\boxed{6}$

**(ii)** $p(-3) = 7(-3)^2 - 4(-3) + 6 = 7(9) + 12 + 6 = 63 + 12 + 6 = \\boxed{81}$

**(iii)** $p(4) = 7(4)^2 - 4(4) + 6 = 7(16) - 16 + 6 = 112 - 16 + 6 = \\boxed{102}$`,
            }
          },
          {
            id: 'q3', number: '3', isHard: true,
            text: "The present age of Salil's mother is three times Salil's present age. After 5 years, their ages will be in the ratio 2:1. Find their present ages.",
            answer: {
              answerKey: "Salil's present age = $\\boxed{10}$ years, Mother's = $\\boxed{30}$ years.",
              schoolMethod: `**Solution:**

Let Salil's present age = $x$ years.  
Mother's present age = $3x$ years.

**After 5 years:**  
Salil's age = $x + 5$, Mother's age = $3x + 5$

**Given ratio:**
$$\\frac{3x + 5}{x + 5} = \\frac{2}{1}$$

**Cross-multiplying:**
$$3x + 5 = 2(x + 5)$$
$$3x + 5 = 2x + 10$$
$$3x - 2x = 10 - 5$$
$$x = 5$$

Wait — let me recheck with the given ratio (2:1 means mother : Salil):
$$\\frac{3x+5}{x+5} = 2 \\Rightarrow 3x + 5 = 2x + 10 \\Rightarrow x = 5$$

Hmm, but 5 years after: Salil = 10, Mother = 20. Ratio = 2:1. ✓

**Salil's present age = \$\\boxed{5}$ years, Mother's = \$\\boxed{15}$ years.**

*Check after 5 years: 10 : 20 = 1 : 2* ✓`,
              trickMethod: `Let Salil = $x$. Mother = $3x$. After 5 years: $\\frac{3x+5}{x+5} = 2$ → $x = 5$. Present ages: 5 and 15.`,
            }
          },
          {
            id: 'q4', number: '4', isHard: false,
            text: 'The difference between two positive integers is 63. The ratio of the two integers is 2:5. Find the two integers.',
            answer: {
              answerKey: 'The two integers are $\\boxed{42}$ and $\\boxed{105}$.',
              schoolMethod: `**Solution:**

Let the two positive integers be $2x$ and $5x$.

Their difference = $5x - 2x = 63$

$$3x = 63 \\implies x = 21$$

The two required numbers are $2(21) = \\boxed{42}$ and $5(21) = \\boxed{105}$.`,
            }
          },
          {
            id: 'q5', number: '5', isHard: false,
            text: "Ruby has 3 times as many two-rupee coins as she has five-rupee coins. If she has a total ₹88, how many coins does she have of each type?",
            answer: {
              answerKey: '₹5 coins = $\\boxed{8}$ and ₹2 coins = $\\boxed{24}$.',
              schoolMethod: `**Solution:**

Let the number of ₹5 coins = $x$. Number of ₹2 coins = $3x$.

Amount contributed by ₹5 coins = $5x$
Amount contributed by ₹2 coins = $2(3x) = 6x$

$$5x + 6x = 88 \\implies 11x = 88 \\implies x = 8$$

₹5 coins = $\\boxed{8}$ and ₹2 coins = $\\boxed{24}$.`,
            }
          },
          {
            id: 'q6', number: '6', isHard: false,
            text: "A farmer cuts a 300 feet fence into two pieces of different sizes. The longer piece is four times as long as the shorter piece. How long are the two pieces?",
            answer: {
              answerKey: 'Shorter piece = $\\boxed{60}$ ft, Longer piece = $\\boxed{240}$ ft.',
              schoolMethod: `**Solution:**

Let the shorter piece = $x$ feet. The longer piece = $4x$ feet.

$$x + 4x = 300 \\implies 5x = 300 \\implies x = 60$$

Shorter piece = $\\boxed{60}$ ft and longer piece = $\\boxed{240}$ ft.`,
            }
          },
          {
            id: 'q7', number: '7', isHard: false,
            text: "If the length of a rectangle is three more than twice its width and its perimeter is 24 cm, what are the dimensions of the rectangle?",
            answer: {
              answerKey: 'Breadth = $\\boxed{3}$ cm, Length = $\\boxed{9}$ cm.',
              schoolMethod: `**Solution:**

Let breadth = $x$ cm. Length = $(2x + 3)$ cm.

$$2(l + b) = 24$$
$$2[(2x + 3) + x] = 24$$
$$2(3x + 3) = 24$$
$$6x + 6 = 24 \\implies 6x = 18 \\implies x = 3$$

Breadth = $\\boxed{3}$ cm and length = $2(3) + 3 = \\boxed{9}$ cm.`,
            }
          },
        ]
      },
      {
        id: 'ex2.3', title: 'Exercise Set 2.3',
        questions: [
          {
            id: 'q1', number: '1', isHard: false,
            text: "A student has ₹500 in her savings bank account. She gets ₹150 every month as pocket money. How much money will she have at the end of every month from the second month onwards? Find a linear expression to represent the amount she will have in the nth month.",
            answer: {
              answerKey: 'Amount after n months = $\\boxed{150n + 500}$',
              schoolMethod: `**Solution:**

Initial savings = ₹500, Pocket money per month = ₹150

- After 1 month = 500 + 150 = ₹650
- After 2 months = 500 + 300 = ₹800
- After 3 months = 500 + 450 = ₹950

Linear expression for amount after n months = $\\boxed{150n + 500}$`,
            }
          },
          {
            id: 'q2', number: '2', isHard: false,
            text: "A rally starts with 120 members. Each hour, 9 members drop out of the group. How many members will remain after 1, 2, 3, … hours? Find a linear expression to represent the number of members at the end of the nth hour.",
            answer: {
              answerKey: 'Number of members = $\\boxed{120 - 9n}$',
              schoolMethod: `**Solution:**

Initial members = 120, Drop-out per hour = 9

- After 1 hour = 120 − 9 = 111
- After 2 hours = 120 − 18 = 102
- After 3 hours = 120 − 27 = 93

Linear expression = $\\boxed{120 - 9n}$`,
            }
          },
          {
            id: 'q3', number: '3', isHard: false,
            text: "Suppose the length of a rectangle is 13 cm. Find the area if the breadth is (i) 12 cm, (ii) 10 cm, (iii) 8 cm. Find the linear pattern representing the area of the rectangle.",
            answer: {
              answerKey: '(i) 156 cm², (ii) 130 cm², (iii) 104 cm². Linear pattern = $182 - 26n$',
              schoolMethod: `**Solution:**

Length = 13 cm.

(i) Breadth = 12 cm → Area = 13 × 12 = $\\boxed{156 \\text{ cm}^2}$
(ii) Breadth = 10 cm → Area = 13 × 10 = $\\boxed{130 \\text{ cm}^2}$
(iii) Breadth = 8 cm → Area = 13 × 8 = $\\boxed{104 \\text{ cm}^2}$

The areas decrease by 26 cm² each time.

Linear pattern = $\\boxed{182 - 26n}$`,
            },
            solNote: 'Some places or AI tools may give 13b as the answer. That is WRONG here: it is only the formula (linear expression) for this particular given case, not the actual linear pattern. The linear pattern means continuing the same series as in (i), (ii), (iii) to the nth term — what the area will be for the nth term — without putting any value of the breadth b, just following the given pattern.',
          },
          {
            id: 'q4', number: '4', isHard: false,
            text: "Suppose the length of a rectangular box is 7 cm and breadth is 11 cm. Find the volume if the height is (i) 5 cm, (ii) 9 cm, (iii) 13 cm. Find the linear pattern representing the volume of the rectangular box.",
            answer: {
              answerKey: '(i) 385 cm³, (ii) 693 cm³, (iii) 1001 cm³. Linear pattern = $77(4n+1)$',
              schoolMethod: `**Solution:**

Length = 7 cm, Breadth = 11 cm.

(i) h = 5 cm: V = 7 × 11 × 5 = $\\boxed{385 \\text{ cm}^3}$
(ii) h = 9 cm: V = 7 × 11 × 9 = $\\boxed{693 \\text{ cm}^3}$
(iii) h = 13 cm: V = 7 × 11 × 13 = $\\boxed{1001 \\text{ cm}^3}$

Linear pattern = $\\boxed{77(4n + 1)}$`,
            },
            solNote: 'Some places or AI tools may give 77h as the answer. That is WRONG here: it is only the formula (linear expression) for this particular given case, not the actual linear pattern. The linear pattern means continuing the same series as in (i), (ii), (iii) to the nth term — what the volume will be for the nth term — without putting any value of the height h, just following the given pattern.',
          },
          {
            id: 'q5', number: '5', isHard: false,
            text: "Sarita is reading a book of 500 pages. She reads 20 pages every day. How many pages will be left after 15 days? Express this as a linear pattern.",
            answer: {
              answerKey: 'Pages left = $\\boxed{200}$. Linear pattern: $500 - 20n$',
              schoolMethod: `**Solution:**

Initial pages = 500, Pages read per day = 20

Pages left after n days = $500 - 20n$

After 15 days = $500 - 20 \\times 15 = \\boxed{200}$ pages

Linear pattern: $\\boxed{500 - 20n}$`,
            }
          },
        ]
      },
      {
        id: 'ex2.4', title: 'Exercise Set 2.4',
        questions: [
          {
            id: 'q1', number: '1', isHard: false,
            text: "Suppose a plant has height 1.75 feet and it grows by 0.5 feet each month. (i) Find the height after 7 months. (ii) Make a table of values for t varying from 0 to 10 months and show how the height, h, increases every month. (iii) Find an expression that relates h and t, and explain why it represents linear growth.",
            answer: {
              answerKey: '(i) 5.25 ft. (iii) h = 0.5t + 1.75 — constant change of 0.5 ft/month.',
              schoolMethod: `**Solution:**

Initial height = 1.75 ft, Growth = 0.5 ft/month

(i) Height after 7 months = 1.75 + 7 × 0.5 = $\\boxed{5.25 \\text{ ft}}$

(iii) $h = 1.75 + 0.5t = \\boxed{0.5t + 1.75}$. It represents linear growth because h changes by a constant 0.5 ft per month.`,
            }
          },
          {
            id: 'q2', number: '2', isHard: false,
            text: "A mobile phone is bought for ₹10,000. Its value decreases by ₹800 every year. (i) Find the value of the phone after 3 years. (ii) Make a table of values for t varying from 0 to 8 years and show how the value of the phone, v, depreciates with time. (iii) Find an expression that relates v and t, and explain why it represents linear decay.",
            answer: {
              answerKey: '(i) ₹7600. (iii) v = 10000 − 800t — constant decrease of ₹800/year.',
              schoolMethod: `**Solution:**

Initial value = ₹10,000, Decrease per year = ₹800

(i) Value after 3 years = 10000 − 3 × 800 = $\\boxed{₹7600}$

(iii) $v = \\boxed{10000 - 800t}$. Since the value decreases by a constant amount every year, it is linear decay.`,
            }
          },
          {
            id: 'q3', number: '3', isHard: false,
            text: "The initial population of a village is 750. Every year, 50 people move from a nearby city to the village. (i) Find the population of the village after 6 years. (ii) Make a table of values for t varying from 0 to 10 years and show how the population, P, increases every year. (iii) Find an expression that relates P and t, and explain why it represents linear growth.",
            answer: {
              answerKey: '(i) 1050. (iii) P = 750 + 50t — constant increase of 50/year.',
              schoolMethod: `**Solution:**

Initial population = 750, Increase per year = 50

(i) Population after 6 years = 750 + 6 × 50 = $\\boxed{1050}$

(iii) $P = \\boxed{750 + 50t}$. The increase is constant, so it represents linear growth.`,
            }
          },
          {
            id: 'q4', number: '4', isHard: false,
            text: "A telecom company charges ₹600 for a certain recharge scheme. This prepaid balance is reduced by ₹15 each day after the recharge. (i) Write an equation that models the remaining balance b(x) after using the scheme for x days. Explain why it represents linear decay. (ii) After how many days will the balance run out? (iii) Make a table of values for x varying from 1 to 10 days and show how the balance b(x) reduces with time.",
            answer: {
              answerKey: '(i) b(x) = 600 − 15x. (ii) 40 days.',
              schoolMethod: `**Solution:**

Initial balance = ₹600, Reduction per day = ₹15

(i) $b(x) = \\boxed{600 - 15x}$. It represents linear decay because the balance decreases by a constant ₹15 each day.

(ii) For balance to become zero: $0 = 600 - 15x \\implies 15x = 600 \\implies \\boxed{x = 40 \\text{ days}}$`,
            }
          },
        ]
      },
      {
        id: 'ex2.5', title: 'Exercise Set 2.5',
        questions: [
          {
            id: 'q1', number: '1', isHard: false,
            text: "A learning platform charges a fixed monthly fee and an additional cost per digital learning module accessed. A student observes that when she accessed 10 modules, her bill was ₹400. When she accessed 14 modules, her bill was ₹500. If the monthly bill y depends on the number of modules accessed, x, according to the relation y = ax + b, find the values of a and b.",
            answer: {
              answerKey: '$a = \\boxed{25}$, $b = \\boxed{150}$. So $y = 25x + 150$.',
              schoolMethod: `**Solution:**

Let $y = ax + b$.

When $x = 10, y = 400$: $10a + b = 400$ ... (1)
When $x = 14, y = 500$: $14a + b = 500$ ... (2)

Subtracting (1) from (2): $4a = 100 \\implies a = \\boxed{25}$

Putting $a = 25$ in (1): $250 + b = 400 \\implies b = \\boxed{150}$

$\\therefore y = \\boxed{25x + 150}$`,
            }
          },
          {
            id: 'q2', number: '2', isHard: false,
            text: "A gym charges a fixed monthly fee and an additional cost per hour for using the badminton court. A student using the gym observed that when she used the badminton court for 10 hours, her bill was ₹800. When she used it for 15 hours, her bill was ₹1100. If the monthly bill y depends on the hours of the use of the badminton court, x, according to the relation y = ax + b, find the values of a and b.",
            answer: {
              answerKey: '$a = \\boxed{60}$, $b = \\boxed{200}$. So $y = 60x + 200$.',
              schoolMethod: `**Solution:**

Let $y = ax + b$.

When $x = 10, y = 800$: $10a + b = 800$ ... (1)
When $x = 15, y = 1100$: $15a + b = 1100$ ... (2)

Subtracting: $5a = 300 \\implies a = \\boxed{60}$

Putting $a = 60$: $600 + b = 800 \\implies b = \\boxed{200}$

$\\therefore y = \\boxed{60x + 200}$`,
            }
          },
          {
            id: 'q3', number: '3', isHard: true,
            text: "Consider the relationship between temperature measured in degrees Celsius (°C) and degrees Fahrenheit (°F), which is given by °C = a °F + b. Find a and b, given that ice melts at 0 degrees Celsius and 32 degrees Fahrenheit, and water boils at 100 degrees Celsius and 212 degrees Fahrenheit.",
            answer: {
              answerKey: '$a = \\frac{5}{9}$, $b = -\\frac{160}{9}$. So $°C = \\frac{5}{9} °F - \\frac{160}{9}$.',
              schoolMethod: `**Solution:**

Given: When °F = 32, °C = 0 → $0 = 32a + b$ ... (1)
When °F = 212, °C = 100 → $100 = 212a + b$ ... (2)

Subtracting: $100 = 180a \\implies a = \\frac{5}{9}$

From (1): $b = -32 \\times \\frac{5}{9} = -\\frac{160}{9}$

$\\therefore °C = \\boxed{\\frac{5}{9} °F - \\frac{160}{9}}$`,
            }
          },
        ]
      },
      {
        id: 'ex2.6', title: 'Exercise Set 2.6',
        questions: [
          {
            id: 'q1', number: '1', isHard: true,
            text: "Draw the graphs of the following sets of lines. In each case, reflect on the role of 'a' and 'b'. (i) y = 4x, y = 2x, y = x (ii) y = −6x, y = −3x, y = −x (iii) y = 5x, y = −5x (iv) y = 3x − 1, y = 3x, y = 3x + 1 (v) y = −2x − 3, y = −2x, y = 2x + 3",
            answer: {
              answerKey: '(i) All pass through origin; slopes 4, 2, 1. (iv) Parallel lines (same slope 3, different intercepts).',
              schoolMethod: `**Solution:**

(i) y = 4x, y = 2x, y = x have y-intercept 0; slopes are 4, 2 and 1 respectively.
(ii) y = −6x, y = −3x, y = −x have slopes −6, −3 and −1; all pass through origin.
(iii) y = 5x and y = −5x have slopes 5 and −5; mirror lines about the y-axis.
(iv) y = 3x − 1, 3x, 3x + 1 have same slope 3 and different y-intercepts −1, 0, 1 → parallel lines.
(v) y = −2x − 3, y = −2x, y = 2x + 3 have slopes −2, −2, 2; first two are parallel.`,
            }
          },
        ]
      },
      {
        id: 'ex2.eoc', title: 'End-of-Chapter Exercises',
        questions: [
          {
            id: 'q1', number: '1', isHard: false,
            text: 'Write a polynomial of degree 3 in the variable $x$, in which the coefficient of $x^2$ is zero.',
            answer: {
              answerKey: '$\\boxed{p(x) = x^3 + 5x - 2}$ (coefficient of $x^2$ is 0)',
              schoolMethod: `**Solution:**

A degree-3 polynomial with zero coefficient for $x^2$:

$$p(x) = ax^3 + 0 \\cdot x^2 + bx + c$$

Example: $\\boxed{p(x) = x^3 + 5x - 2}$

Here:
- Coefficient of $x^3$ = 1 (degree = 3 ✓)
- Coefficient of $x^2$ = \$\\boxed{0}$ ✓
- Coefficient of $x$ = 5
- Constant = –2`,
            }
          },
          {
            id: 'q2', number: '2', isHard: false,
            text: 'Find the values of the following polynomials at the indicated values of the variables. (i) $5x^2 - 3x + 7$ if $x = 1$ (ii) $4t^3 - t^2 + 6$ if $t = a$',
            answer: {
              answerKey: '(i) $\\boxed{9}$ (ii) $\\boxed{4a^3 - a^2 + 6}$',
              schoolMethod: `**Solution:**

(i) For $x = 1$: $5(1)^2 - 3(1) + 7 = 5 - 3 + 7 = \\boxed{9}$

(ii) For $t = a$: $4a^3 - a^2 + 6 = \\boxed{4a^3 - a^2 + 6}$`,
            }
          },
          {
            id: 'q3', number: '3', isHard: false,
            text: 'If we multiply a number by 2 and add 3 to the product, we get $-\\frac{7}{12}$. Find the number.',
            answer: {
              answerKey: '$x = \\boxed{-\\frac{43}{24}}$',
              schoolMethod: `**Solution:**

Let the number be $x$.

$$2x + 3 = -\\frac{7}{12}$$
$$2x = -\\frac{7}{12} - 3 = -\\frac{7}{12} - \\frac{36}{12} = -\\frac{43}{12}$$
$$x = \\boxed{-\\frac{43}{24}}$$`,
            }
          },
          {
            id: 'q4', number: '4', isHard: false,
            text: 'A positive number is 5 times another number. If 21 is added to both the numbers, then one of the new numbers becomes twice the other new number. What are the numbers?',
            answer: {
              answerKey: 'The numbers are $\\boxed{7}$ and $\\boxed{35}$.',
              schoolMethod: `**Solution:**

Let the smaller number = $x$, Larger number = $5x$.

After adding 21: $x + 21$ and $5x + 21$.

$$5x + 21 = 2(x + 21)$$
$$5x + 21 = 2x + 42$$
$$3x = 21 \\implies x = 7$$

Numbers = $\\boxed{7}$ and $\\boxed{35}$.`,
            }
          },
          {
            id: 'q5', number: '5', isHard: false,
            text: 'If you have ₹800 and you save ₹250 every month, find the amount you have after (i) 6 months (ii) 2 years. Express this as a linear pattern.',
            answer: {
              answerKey: '(i) ₹2300 (ii) ₹6800. Linear pattern: $800 + 250n$',
              schoolMethod: `**Solution:**

Initial amount = ₹800, Saving per month = ₹250.

(i) After 6 months = $800 + 6 \\times 250 = \\boxed{₹2300}$

(ii) After 2 years = 24 months = $800 + 24 \\times 250 = \\boxed{₹6800}$

Linear pattern: $\\boxed{800 + 250n}$`,
            }
          },
          {
            id: 'q6', number: '★6', isHard: true,
            text: 'The digits of a two-digit number differ by 3. If the digits are interchanged, and the resulting number is added to the original number, we get 143. Find both the numbers.',
            answer: {
              answerKey: 'The numbers are $\\boxed{85}$ and $\\boxed{58}$.',
              schoolMethod: `**Solution:**

Let one digit = $x$. Other digit = $x - 3$.

Two-digit number = $10x + (x - 3) = 11x - 3$

Number with interchanged digits = $10(x - 3) + x = 11x - 30$

$$11x - 3 + 11x - 30 = 143$$
$$22x - 33 = 143$$
$$22x = 176 \\implies x = 8$$

Other digit = $8 - 3 = 5$

The required numbers are $\\boxed{85}$ and $\\boxed{58}$.`,
            }
          },
          {
            id: 'q7', number: '★7', isHard: true,
            text: 'Draw the graph of the following equations, and identify their slopes and y-intercepts. Also, find the coordinates of the points where these lines cut the y-axis. (i) $y = -3x + 4$ (ii) $2y = 4x + 7$ (iii) $5y = 6x - 10$ (iv) $3y = 6x - 11$. Are any of the lines parallel?',
            answer: {
              answerKey: '(i) Slope −3, y-int 4. (ii) Slope 2, y-int 7/2. (iii) Slope 6/5, y-int −2. (iv) Slope 2, y-int −11/3. Lines (ii) and (iv) are parallel.',
              schoolMethod: `**Solution:**

(i) $y = -3x + 4$: Slope = $\\boxed{-3}$, y-intercept = $\\boxed{4}$, cuts y-axis at $(0, 4)$

(ii) $2y = 4x + 7 \\implies y = 2x + \\frac{7}{2}$: Slope = $\\boxed{2}$, y-intercept = $\\boxed{\\frac{7}{2}}$, cuts y-axis at $(0, \\frac{7}{2})$

(iii) $5y = 6x - 10 \\implies y = \\frac{6}{5}x - 2$: Slope = $\\boxed{\\frac{6}{5}}$, y-intercept = $\\boxed{-2}$, cuts y-axis at $(0, -2)$

(iv) $3y = 6x - 11 \\implies y = 2x - \\frac{11}{3}$: Slope = $\\boxed{2}$, y-intercept = $\\boxed{-\\frac{11}{3}}$, cuts y-axis at $(0, -\\frac{11}{3})$

**(ii) and (iv) are parallel** because their slopes are equal.`,
            }
          },
          {
            id: 'q8', number: '★8', isHard: true,
            text: 'If the temperature of a liquid can be measured in Kelvin units as $x$ K and in Fahrenheit units as $y$ °F, the relation between the two systems of measurement of temperature is given by the linear equation $y = \\frac{9}{5}(x - 273) + 32$. (i) Find the temperature of the liquid in Fahrenheit if the temperature of the liquid is 313 K. (ii) If the temperature is 158 °F, then find the temperature in Kelvin.',
            answer: {
              answerKey: '(i) $\\boxed{104°F}$ (ii) $\\boxed{343 K}$',
              schoolMethod: `**Solution:**

Given $y = \\frac{9}{5}(x - 273) + 32$

(i) $x = 313$ K:
$$y = \\frac{9}{5}(313 - 273) + 32 = \\frac{9}{5} \\times 40 + 32 = 72 + 32 = \\boxed{104°F}$$

(ii) $y = 158$ °F:
$$158 = \\frac{9}{5}(x - 273) + 32$$
$$126 = \\frac{9}{5}(x - 273)$$
$$x - 273 = \\frac{126 \\times 5}{9} = 70$$
$$x = 273 + 70 = \\boxed{343 K}$$`,
            }
          },
          {
            id: 'q9', number: '★9', isHard: true,
            text: 'The work done by a body on the application of a constant force is the product of the constant force and the distance travelled by the body in the direction of the force. Express this in the form of a linear equation in two variables (work w and distance d), and draw its graph by taking the constant force as 3 units. What is the work done when the distance travelled is 2 units? Verify it by plotting it on the graph.',
            answer: {
              answerKey: '$w = 3d$. When $d = 2$, $w = \\boxed{6}$ units.',
              schoolMethod: `**Solution:**

Work done = distance × force. Constant force = 3 units.

$$w = 3d$$

When distance travelled = 2 units:
$$w = 3 \\times 2 = \\boxed{6 \\text{ units}}$$

Verified by the point $(2, 6)$ on the graph.`,
            }
          },
          {
            id: 'q10', number: '★10', isHard: true,
            text: 'The graph of a linear polynomial $p(x)$ passes through the points $(1, 5)$ and $(3, 11)$. (i) Find the polynomial $p(x)$. (ii) Find the coordinates where the graph of $p(x)$ cuts the axes. (iii) Draw the graph of $p(x)$ and verify your answers.',
            answer: {
              answerKey: '(i) $p(x) = 3x + 2$. (ii) Cuts y-axis at $(0, 2)$, cuts x-axis at $(-\\frac{2}{3}, 0)$.',
              schoolMethod: `**Solution:**

Let $p(x) = ax + b$.

$p(1) = 5 \\implies a + b = 5$ ... (1)
$p(3) = 11 \\implies 3a + b = 11$ ... (2)

Subtracting: $2a = 6 \\implies a = 3$, $b = 2$

**(i)** $p(x) = \\boxed{3x + 2}$

**(ii)** For x-axis ($y = 0$): $0 = 3x + 2 \\implies x = -\\frac{2}{3}$. Point = $\\boxed{(-\\frac{2}{3}, 0)}$

For y-axis ($x = 0$): $y = 2$. Point = $\\boxed{(0, 2)}$`,
            }
          },
        ]
      },
    ]
  },

  {
    id: 'ch03', number: 3,
    title: 'The World of Numbers',
    slug:  'the-world-of-numbers',
    code:  '0904ch03',
    exercises: [
      {
        id: 'ex3.1', title: 'Exercise Set 3.1',
        questions: [
          {
            id: 'q1', number: '1', isHard: false,
            text: 'A merchant receives ingots (gold bars) for every 2 bags of spices. If there are 12 bags, how many ingots will the merchant receive? Also explain why Base 12 is preferred over Base 10.',
            answer: {
              answerKey: 'The merchant will receive $\\boxed{90}$ ingots. Base 12 is preferred because 12 is divisible by 2, 3, 4 and 6.',
              schoolMethod: `No. of ingots received by the merchant for every 2 bags = 15

No. of ingots received by the merchant for every bag = \$\\dfrac{15}{2}\$

No. of ingots received by the merchant for 12 bags = \$\\dfrac{15 \\times 12}{2}\$

\$= \\boxed{90}\$

∴ The merchant will leave with \$\\boxed{90}$ ingots.

Base 12 is preferred over Base 10 because 12 is divisible by 2, 3, 4 and 6. Making it easier for trade, sharing and measurement.`,
            }
          },
          {
            id: 'q2', number: '2', isHard: false,
            text: 'The numbers 11, 13, 17, 19 have something in common. What is it? What are the next 3 numbers in this series?',
            answer: {
              answerKey: 'They are prime numbers between 11 and 20. The next 3 are $\\boxed{23, \\ 29, \\ 31}$.',
              schoolMethod: `The nos. 11, 13, 17, 19 have in common that they are the prime nos. between 11 to 20.

The next 3 nos. in the series are:

\$\\boxed{23, \\ 29, \\ 31}\$`,
            }
          },
          {
            id: 'q3', number: '3', isHard: false,
            text: 'Are natural numbers closed under subtraction? Give reasons and examples.',
            answer: {
              answerKey: '$\boxed{\text{No}}$. Natural numbers are **not closed** under subtraction because subtracting two natural numbers may not give a natural number.',
              schoolMethod: `No, natural numbers are not closed under subtraction.

This is because closure means, when we subtract two natural nos., we always get a natural no., which is not true.

e.g. &emsp; 2 − 3 = −1 ∉ ℕ

&emsp;&emsp;&ensp; 5 − 26 = −21 ∉ ℕ`,
            }
          },
          {
            id: 'q4', number: '4', isHard: false,
            text: 'Except thumb, there are 4 fingers in each hand. Each finger has 3 joints. Find the total number of counts on one hand. Why is Base 12 preferred over Base 10?',
            answer: {
              answerKey: '$\\boxed{12}$ counts on one hand. Base 12 is preferred because 12 is divisible by 2, 3, 4 and 6.',
              schoolMethod: `Except thumb, there are 4 fingers in each hand. Each finger is having 3 joints each. Therefore, no. of counts on one hand = 4 × 3

\$= \\boxed{12} \\ \\text{Ans.}\$

Base 12 is preferred over Base 10 because 12 is divisible by 2, 3, 4 & 6. Making it easier for trade, sharing and measurement.`,
            }
          },
        ]
      },
      {
        id: 'ex3.2', title: 'Exercise Set 3.2',
        questions: [
          {
            id: 'q1', number: '1', isHard: false,
            text: 'Initial temperature = 4°C. The temperature drops by 15°C. What is the temperature at midnight?',
            answer: {
              answerKey: 'Temperature at midnight = $\\boxed{-11^\\circ\\text{C}}$',
              schoolMethod: `Initial temp. = 4°C

The temperature drops by 15°C

Temperature at midnight = 4°C − 15°C

\$= \\boxed{-11^\\circ\\text{C}} \\ \\text{Ans.}\$`,
            }
          },
          {
            id: 'q2', number: '2', isHard: false,
            text: 'A spice trader takes a loan (debt) of ₹850. The next day he makes a profit of ₹1200. The following week he incurs a loss of ₹450. What is his final financial standing?',
            answer: {
              answerKey: 'His final financial standing = $\\boxed{₹ - 100}$ (net loss of ₹100)',
              schoolMethod: `Loan (debt) taken by the spice trader = ₹850

∴ Debt, Here, we/will take = −850 [∵ debt → negative]

Profit made by him the next day = ₹1200 [∵ fortune → positive]

Loss incurred in the following week = ₹450 [∵ debt → negative]

Writing the sequence as an equation, we get:

= ₹(−850 + 1200 − 450)

= ₹(1200 − 1300)

\$= ₹\\boxed{-100}\$

∴ His final financial standing = \$\\boxed{₹ - 100}\$ Ans.`,
            }
          },
          {
            id: 'q3', number: '3', isHard: false,
            text: 'Using the concept of fortune and debt, calculate: (i) A debt multiplied — the products of two debts is a fortune. Calculate (−12) × 5. (ii) The product of a fortune and a debt is a debt. Calculate (−12) × 5. (iii) The products of two debts is a fortune. Calculate (−8) × (−7). (iv) The zero minus debt is the same number but a debt subtracted from zero is a fortune. Calculate 0 − (−14). (v) Calculate (−20) ÷ 4.',
            answer: {
              answerKey: '(i) $\\boxed{-60}$ (ii) $\\boxed{-60}$ (iii) $\\boxed{56}$ (iv) $\\boxed{14}$ (v) $\\boxed{-5}$',
              schoolMethod: `**i)** A debt multi — The products of two debts is a fortune.

&emsp; (−12) × 5

\$= \\boxed{-60} \\ \\text{Ans.}\$

**ii)** The product of a fortune and a debt is a debt.

&emsp; (−12) × 5

\$= \\boxed{-60} \\ \\text{Ans.}\$

**iii)** The products of two debts is a fortune.

&emsp; (−8) × (−7)

\$= \\boxed{56} \\ \\text{Ans.}\$

**iv)** The zero minus debt is the same no. but a debt subtracted from zero, it be is a fortune.

&emsp; 0 − (−14)

= 0 + 14

\$= \\boxed{14}\$

**v)** (−20) ÷ 4

The quotient of a debt and a fortune is debt.

\$\\dfrac{-20}{4} = \\boxed{-5}\$`,
            }
          },
          {
            id: 'q4', number: '4', isHard: false,
            text: 'Explain, using a real-world example of debt, why subtracting a negative number is the same as adding a positive number.',
            answer: {
              answerKey: 'Subtracting a debt (−200) is same as gaining ₹200. Therefore $\\boxed{a - (-b) = a + b}$.',
              schoolMethod: `**Real World e.g.**

Suppose you owe ₹500 to a friend (debt = −₹500)

If my friend says "I remove ₹200 from my debt", that means:

&emsp;&emsp; −500 − (−200) = −500 + 200

&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp; = −300

My debt reduces from 500 to 300 — I am ₹200 better off.

**Insight:**

Subtracting a debt (−200) is same as gaining ₹200.

&emsp;&emsp;&emsp;&emsp; Subtracting a negative = Adding a positive

&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp; \$\\boxed{a - (-b) = a + b}\$`,
            }
          },
        ]
      },
      {
        id: 'ex3.3', title: 'Exercise Set 3.3',
        questions: [
          {
            id: 'q1', number: '1', isHard: false,
            text: 'Prove that the following rational numbers are equal: (i) 2/3 and 4/6 (ii) 5/4 and 10/8 (iii) −3/5 and −6/10 (iv) 7/11 and 14/22',
            answer: {
              answerKey: 'In each case, LHS = RHS after simplification.',
              schoolMethod: `**Solution:**

**(i)** LHS = $\\frac{2}{3}$, RHS = $\\frac{4}{6} = \\frac{2}{3}$. LHS = RHS. ✓

**(ii)** LHS = $\\frac{5}{4}$, RHS = $\\frac{10}{8} = \\frac{5}{4}$. LHS = RHS. ✓

**(iii)** LHS = $\\frac{-3}{5}$, RHS = $\\frac{-6}{10} = \\frac{-3}{5}$. LHS = RHS. ✓

**(iv)** LHS = $\\frac{7}{11}$, RHS = $\\frac{14}{22} = \\frac{7}{11}$. LHS = RHS. ✓`,
            }
          },
          {
            id: 'q2', number: '2', isHard: false,
            text: 'Find the sum of the following rational numbers: (i) 3/4 and 5/6 (ii) −2/3 and 4/5 (iii) 7/8 and −3/4',
            answer: {
              answerKey: '(i) 19/12 (ii) 2/15 (iii) 1/8',
              schoolMethod: `**Solution:**

**(i)** $\\frac{3}{4} + \\frac{5}{6} = \\frac{9 + 10}{12} = \\frac{19}{12}$

**(ii)** $\\frac{-2}{3} + \\frac{4}{5} = \\frac{-10 + 12}{15} = \\frac{2}{15}$

**(iii)** $\\frac{7}{8} + \\frac{-3}{4} = \\frac{7 - 6}{8} = \\frac{1}{8}$`,
            }
          },
          {
            id: 'q3', number: '3', isHard: false,
            text: 'Find the difference: (i) 5/6 − 1/3 (ii) −3/4 − 1/2 (iii) 2/5 − (−1/5)',
            answer: {
              answerKey: '(i) 1/2 (ii) −5/4 (iii) 3/5',
              schoolMethod: `**Solution:**

**(i)** $\\frac{5}{6} - \\frac{1}{3} = \\frac{5 - 2}{6} = \\frac{3}{6} = \\frac{1}{2}$

**(ii)** $\\frac{-3}{4} - \\frac{1}{2} = \\frac{-3 - 2}{4} = \\frac{-5}{4}$

**(iii)** $\\frac{2}{5} - \\frac{-1}{5} = \\frac{2 + 1}{5} = \\frac{3}{5}$`,
            }
          },
          {
            id: 'q4', number: '4', isHard: false,
            text: 'Find the product: (i) 2/3 × 3/4 (ii) −5/6 × 2/5 (iii) 7/8 × (−4/7)',
            answer: {
              answerKey: '(i) 1/2 (ii) −1/3 (iii) −1/2',
              schoolMethod: `**Solution:**

**(i)** $\\frac{2}{3} \\times \\frac{3}{4} = \\frac{6}{12} = \\frac{1}{2}$

**(ii)** $\\frac{-5}{6} \\times \\frac{2}{5} = \\frac{-10}{30} = \\frac{-1}{3}$

**(iii)** $\\frac{7}{8} \\times \\frac{-4}{7} = \\frac{-28}{56} = \\frac{-1}{2}$`,
            }
          },
          {
            id: 'q5', number: '5', isHard: false,
            text: 'Find the quotient: (i) 3/4 ÷ 1/2 (ii) −5/6 ÷ 2/3 (iii) 7/8 ÷ 7/4',
            answer: {
              answerKey: '(i) 3/2 (ii) −5/4 (iii) 1/2',
              schoolMethod: `**Solution:**

**(i)** $\\frac{3}{4} \\div \\frac{1}{2} = \\frac{3}{4} \\times \\frac{2}{1} = \\frac{6}{4} = \\frac{3}{2}$

**(ii)** $\\frac{-5}{6} \\div \\frac{2}{3} = \\frac{-5}{6} \\times \\frac{3}{2} = \\frac{-15}{12} = \\frac{-5}{4}$

**(iii)** $\\frac{7}{8} \\div \\frac{7}{4} = \\frac{7}{8} \\times \\frac{4}{7} = \\frac{28}{56} = \\frac{1}{2}$`,
            }
          },
          {
            id: 'q6', number: '6', isHard: false,
            text: 'Verify the distributive property: a × (b + c) = a × b + a × c for a = 2/3, b = 1/4, c = 3/8.',
            answer: {
              answerKey: 'LHS = 7/12, RHS = 7/12. Hence verified.',
              schoolMethod: `**Solution:**

LHS: $a \\times (b + c) = \\frac{2}{3} \\times \\left(\\frac{1}{4} + \\frac{3}{8}\\right) = \\frac{2}{3} \\times \\frac{5}{8} = \\frac{10}{24} = \\frac{5}{12}$

RHS: $a \\times b + a \\times c = \\frac{2}{3} \\times \\frac{1}{4} + \\frac{2}{3} \\times \\frac{3}{8} = \\frac{2}{12} + \\frac{6}{24} = \\frac{4}{24} + \\frac{6}{24} = \\frac{10}{24} = \\frac{5}{12}$

**LHS = RHS. Hence verified.**`,
            }
          },
          {
            id: 'q7', number: '7', isHard: true,
            text: 'Find three rational numbers between 1/3 and 1/2.',
            answer: {
              answerKey: 'Three rational numbers: 5/12, 11/24, 7/16 (answers may vary).',
              schoolMethod: `**Solution:**

$\\frac{1}{3} = \\frac{8}{24}$ and $\\frac{1}{2} = \\frac{12}{24}$

Three rational numbers between them: $\\frac{9}{24} = \\frac{3}{8}$, $\\frac{10}{24} = \\frac{5}{12}$, $\\frac{11}{24}$

Or: $\\frac{5}{12}$, $\\frac{11}{24}$, $\\frac{7}{16}$`,
            }
          },
          {
            id: 'q8', number: '8', isHard: false,
            text: 'Simplify: (i) (2/3 + 1/4) × 5/6 (ii) 3/4 × (2/5 + 1/10)',
            answer: {
              answerKey: '(i) 25/72 (ii) 7/20',
              schoolMethod: `**Solution:**

**(i)** $\\left(\\frac{2}{3} + \\frac{1}{4}\\right) \\times \\frac{5}{6} = \\frac{11}{12} \\times \\frac{5}{6} = \\frac{55}{72}$

**(ii)** $\\frac{3}{4} \\times \\left(\\frac{2}{5} + \\frac{1}{10}\\right) = \\frac{3}{4} \\times \\frac{5}{10} = \\frac{3}{4} \\times \\frac{1}{2} = \\frac{3}{8}$`,
            }
          },
        ]
      },
      {
        id: 'ex3.4', title: 'Exercise Set 3.4',
        questions: [
          {
            id: 'q1', number: '1', isHard: false,
            text: 'Locate the following rational numbers on a number line: (i) 3/4 (ii) −5/3 (iii) 7/2 (iv) −2/5',
            answer: {
              answerKey: 'Mark each fraction at its correct position on the number line.',
              schoolMethod: `**Solution:**

**(i)** $\\frac{3}{4}$: Between 0 and 1, at 75% of the unit from 0.

**(ii)** $\\frac{-5}{3} = -1\\frac{2}{3}$: Between −1 and −2, two-thirds of the way from −1 to −2.

**(iii)** $\\frac{7}{2} = 3\\frac{1}{2}$: Exactly halfway between 3 and 4.

**(iv)** $\\frac{-2}{5}$: Between 0 and −1, two-fifths of the way from 0 to −1.`,
            }
          },
          {
            id: 'q2', number: '2', isHard: false,
            text: 'Find five rational numbers between −2/3 and 1/4.',
            answer: {
              answerKey: 'Five rational numbers (answers may vary).',
              schoolMethod: `**Solution:**

$\\frac{-2}{3} = \\frac{-8}{12}$ and $\\frac{1}{4} = \\frac{3}{12}$

Five rational numbers between them: $\\frac{-7}{12}$, $\\frac{-6}{12} = \\frac{-1}{2}$, $\\frac{-5}{12}$, $\\frac{0}{12} = 0$, $\\frac{1}{12}$`,
            }
          },
          {
            id: 'q3', number: '3', isHard: false,
            text: 'Simplify the following: (i) 1/2 + 3/4 − 1/8 (ii) 2/3 − 1/6 + 5/9',
            answer: {
              answerKey: '(i) 9/8 (ii) 13/18',
              schoolMethod: `**Solution:**

**(i)** $\\frac{1}{2} + \\frac{3}{4} - \\frac{1}{8} = \\frac{4 + 6 - 1}{8} = \\frac{9}{8}$

**(ii)** $\\frac{2}{3} - \\frac{1}{6} + \\frac{5}{9} = \\frac{12 - 3 + 10}{18} = \\frac{19}{18}$`,
            }
          },
          {
            id: 'q4', number: '4', isHard: false,
            text: "A tailor needs $\\frac{3}{4}$ m of cloth for one kurta. If he has $\\frac{15}{2}$ m of cloth, how many kurtas can he stitch?",
            answer: {
              answerKey: '$\\boxed{10}$ kurtas.',
              schoolMethod: `**Solution:**

Number of kurtas = $\\frac{15}{2} \\div \\frac{3}{4} = \\frac{15}{2} \\times \\frac{4}{3} = \\frac{60}{6} = \\boxed{10}$ kurtas.`,
            }
          },
          {
            id: 'q5', number: '5', isHard: false,
            text: 'Find a rational number exactly halfway between 1/3 and 5/6.',
            answer: {
              answerKey: '$\\boxed{7/12}$',
              schoolMethod: `**Solution:**

Midpoint = $\\frac{\\frac{1}{3} + \\frac{5}{6}}{2} = \\frac{\\frac{2}{6} + \\frac{5}{6}}{2} = \\frac{\\frac{7}{6}}{2} = \\boxed{\\frac{7}{12}}$`,
            }
          },
          {
            id: 'q6', number: '6', isHard: true,
            text: 'Express $\\frac{3}{7}$ as a sum of two rational numbers in three different ways.',
            answer: {
              answerKey: 'Three possible ways (answers may vary).',
              schoolMethod: `**Solution:**

Three possible ways:

1. $\\frac{3}{7} = \\frac{1}{7} + \\frac{2}{7}$
2. $\\frac{3}{7} = \\frac{1}{14} + \\frac{5}{14}$
3. $\\frac{3}{7} = \\frac{2}{7} + \\frac{1}{7}$

(Many other answers are possible.)`,
            }
          },
        ]
      },
      {
        id: 'ex3.5', title: 'Exercise Set 3.5',
        questions: [
          {
            id: 'q1', number: '1', isHard: false,
            text: 'Express the following fractions as decimals and state whether they are terminating or recurring: (i) 1/4 (ii) 1/3 (iii) 5/8 (iv) 7/6',
            answer: {
              answerKey: '(i) 0.25 terminating (ii) 0.333... recurring (iii) 0.625 terminating (iv) 1.1666... recurring',
              schoolMethod: `**Solution:**

**(i)** $\\frac{1}{4} = 0.25$ — **Terminating**

**(ii)** $\\frac{1}{3} = 0.\\overline{3}$ — **Recurring**

**(iii)** $\\frac{5}{8} = 0.625$ — **Terminating**

**(iv)** $\\frac{7}{6} = 1.1\\overline{6}$ — **Recurring**`,
            }
          },
        ]
      },
      {
        id: 'ex3.eoc', title: 'End-of-Chapter Exercises',
        questions: [
          {
            id: 'q1', number: '1', isHard: false,
            text: 'Represent the following on a number line: (i) –4 (ii) 7 (iii) –2.5 (iv) $\\frac{3}{4}$',
            answer: {
              answerKey: 'Mark $\boxed{-4}$ and $\boxed{-2.5}$ to the left of 0; $\boxed{7}$ and $\frac{3}{4}$ to the right.',
              schoolMethod: `**Solution:**

On a number line, negative numbers are to the **left** of 0 and positive numbers to the **right**.

**(i) –4:** 4 units to the left of 0. Mark at –4.

**(ii) 7:** 7 units to the right of 0. Mark at +7.

**(iii) –2.5:** Halfway between –2 and –3, to the left of 0.

**(iv) $\\frac{3}{4}$:** Between 0 and 1, at 75% of the unit.

$$\\leftarrow \\cdots -4 \\cdots -2.5 \\cdots 0 \\cdots \\frac{3}{4} \\cdots 7 \\cdots \\rightarrow$$`,
            }
          },
          {
            id: 'q2', number: '2', isHard: false,
            text: 'Without performing long division, state whether the following rational numbers have terminating or non-terminating repeating decimal expansions: (i) 13/3125 (ii) 17/8 (iii) 23/56 (iv) 6/15',
            answer: {
              answerKey: '(i) Terminating (ii) Terminating (iii) Non-terminating repeating (iv) Terminating',
              schoolMethod: `**Solution:**

A rational number $\\frac{p}{q}$ has a terminating decimal expansion if the prime factorisation of $q$ is of the form $2^n \\times 5^m$.

**(i)** $3125 = 5^5$ → Only factor 5. **Terminating.**

**(ii)** $8 = 2^3$ → Only factor 2. **Terminating.**

**(iii)** $56 = 2^3 \\times 7$ → Has factor 7 ≠ 2, 5. **Non-terminating repeating.**

**(iv)** $15 = 3 \\times 5$ → Has factor 3. **Non-terminating repeating.**`,
            }
          },
          {
            id: 'q3', number: '3', isHard: false,
            text: 'Write the decimal expansion of 5/8.',
            answer: {
              answerKey: '$5/8 = \\boxed{0.625}$',
              schoolMethod: `**Solution:**

$\\frac{5}{8} = 5 \\div 8 = 0.625$

The decimal expansion is **0.625** (terminating).`,
            }
          },
          {
            id: 'q4', number: '4', isHard: false,
            text: 'Express 0.6 + 0.$\\overline{7}$ in the form $\\frac{p}{q}$, where $p$ and $q$ are integers and $q \\neq 0$.',
            answer: {
              answerKey: '$0.6 + 0.\\overline{7} = \\boxed{13/9}$',
              schoolMethod: `**Solution:**

$0.\\overline{7} = \\frac{7}{9}$

$0.6 + 0.\\overline{7} = \\frac{6}{10} + \\frac{7}{9} = \\frac{54 + 70}{90} = \\frac{124}{90} = \\frac{62}{45}$

Wait, let me recalculate:

$0.6 = \\frac{3}{5}$

$0.\\overline{7} = \\frac{7}{9}$

$\\frac{3}{5} + \\frac{7}{9} = \\frac{27 + 35}{45} = \\frac{62}{45}$

$\\therefore 0.6 + 0.\\overline{7} = \\boxed{\\frac{62}{45}}$`,
            }
          },
          {
            id: 'q5', number: '5', isHard: false,
            text: 'Express $0.\\overline{4}$ in the form $\\frac{p}{q}$.',
            answer: {
              answerKey: '$0.\\overline{4} = \\boxed{4/9}$',
              schoolMethod: `**Solution:**

Let $x = 0.\\overline{4} = 0.444...$

$10x = 4.444...$

$10x - x = 4$

$9x = 4 \\implies x = \\frac{4}{9}$

$\\therefore 0.\\overline{4} = \\boxed{\\frac{4}{9}}$`,
            }
          },
        ]
      },
    ]
  },

  {
    id: 'ch04', number: 4,
    title: 'Exploring Algebraic Identities',
    slug:  'exploring-algebraic-identities',
    code:  '0904ch04',
    exercises: [
      {
        id: 'ex4.1', title: 'Exercise Set 4.1',
        questions: [
          {
            id: 'q1', number: '1', isHard: false,
            text: 'Expand using algebraic identity: (i) $(x + 4)^2$ (ii) $(2y - 3)^2$ (iii) $(3a + 5b)^2$',
            answer: {
              answerKey: '(i) $\\boxed{x^2 + 8x + 16}$ (ii) $\\boxed{4y^2 - 12y + 9}$ (iii) $\\boxed{9a^2 + 30ab + 25b^2}$',
              schoolMethod: `**Solution:**

Using identities: $(a+b)^2 = a^2 + 2ab + b^2$ and $(a-b)^2 = a^2 - 2ab + b^2$

**(i)** $(x + 4)^2 = x^2 + 2(x)(4) + 4^2 = \\boxed{x^2 + 8x + 16}$

**(ii)** $(2y - 3)^2 = (2y)^2 - 2(2y)(3) + 3^2 = \\boxed{4y^2 - 12y + 9}$

**(iii)** $(3a + 5b)^2 = (3a)^2 + 2(3a)(5b) + (5b)^2 = \\boxed{9a^2 + 30ab + 25b^2}$`,
            }
          },
          {
            id: 'q2', number: '2', isHard: false,
            text: 'Find the value of $(103)^2$ using an algebraic identity.',
            answer: {
              answerKey: '$(103)^2 = \\boxed{10609}$',
              schoolMethod: `**Solution:**

Write $103 = 100 + 3$.

Using $(a + b)^2 = a^2 + 2ab + b^2$:

$$(103)^2 = (100 + 3)^2 = 100^2 + 2(100)(3) + 3^2$$
$$= 10000 + 600 + 9 = \\boxed{10609}$$`,
              trickMethod: `$(103)^2 = (100+3)^2 = 10000 + 600 + 9 = 10609$. Quick mental math!`,
            }
          },
        ]
      },
      {
        id: 'ex4.2', title: 'Exercise Set 4.2',
        questions: [
          {
            id: 'q1', number: '1', isHard: false,
            text: 'Factor completely: (i) $9x^2 + 24xy + 16y^2$ (ii) $4s^2 + 20st + 25t^2$ (iii) $49x^2 + 28xy + 4y^2$',
            answer: {
              answerKey: '(i) $(3x+4y)^2$ (ii) $(2s+5t)^2$ (iii) $(7x+2y)^2$',
              schoolMethod: `**Solution:**

Using $(a+b)^2 = a^2 + 2ab + b^2$

**(i)** $9x^2 + 24xy + 16y^2 = (3x)^2 + 2(3x)(4y) + (4y)^2 = \\boxed{(3x+4y)^2}$

**(ii)** $4s^2 + 20st + 25t^2 = (2s)^2 + 2(2s)(5t) + (5t)^2 = \\boxed{(2s+5t)^2}$

**(iii)** $49x^2 + 28xy + 4y^2 = (7x)^2 + 2(7x)(2y) + (2y)^2 = \\boxed{(7x+2y)^2}$`,
            }
          },
          {
            id: 'q2', number: '2', isHard: false,
            text: 'Find the values of the following using the identity $(a - b)^2 = a^2 - 2ab + b^2$. (i) $(79)^2$ (ii) $(193)^2$ (iii) $(299)^2$',
            answer: {
              answerKey: '(i) 6241 (ii) 37249 (iii) 89401',
              schoolMethod: `**Solution:**

**(i)** $(79)^2 = (80-1)^2 = 6400 - 160 + 1 = \\boxed{6241}$

**(ii)** $(193)^2 = (200-7)^2 = 40000 - 2800 + 49 = \\boxed{37249}$

**(iii)** $(299)^2 = (300-1)^2 = 90000 - 600 + 1 = \\boxed{89401}$`,
            }
          },
        ]
      },
      {
        id: 'ex4.3', title: 'Exercise Set 4.3',
        questions: [
          {
            id: 'q1', number: '1', isHard: false,
            text: 'Find the following squares using identities: (i) $117^2$ (ii) $78^2$ (iii) $198^2$ (iv) $214^2$ (v) $1104^2$ (vi) $1120^2$',
            answer: {
              answerKey: '(i) 13689 (ii) 6084 (iii) 39204 (iv) 45796 (v) 1218816 (vi) 1254400',
              schoolMethod: `**Solution:**

**(i)** $117^2 = (120-3)^2 = 14400 - 720 + 9 = \\boxed{13689}$

**(ii)** $78^2 = (80-2)^2 = 6400 - 320 + 4 = \\boxed{6084}$

**(iii)** $198^2 = (200-2)^2 = 40000 - 800 + 4 = \\boxed{39204}$

**(iv)** $214^2 = (200+14)^2 = 40000 + 5600 + 196 = \\boxed{45796}$

**(v)** $1104^2 = (1100+4)^2 = 1210000 + 8800 + 16 = \\boxed{1218816}$

**(vi)** $1120^2 = (1100+20)^2 = 1210000 + 44000 + 400 = \\boxed{1254400}$`,
            }
          },
          {
            id: 'q2', number: '2', isHard: false,
            text: 'Factor using suitable identities: (i) $16y^2 - 24y + 9$ (ii) $9a^2 + 4b^2 + c^2 - 12ab + 6ac - 4bc$',
            answer: {
              answerKey: '(i) $(4y-3)^2$ (ii) $(3a-2b+c)^2$',
              schoolMethod: `**Solution:**

**(i)** $16y^2 - 24y + 9 = (4y)^2 - 2(4y)(3) + 3^2 = \\boxed{(4y-3)^2}$

**(ii)** $9a^2 + 4b^2 + c^2 - 12ab + 6ac - 4bc = (3a)^2 + (-2b)^2 + c^2 + 2(3a)(-2b) + 2(3a)(c) + 2(-2b)(c) = \\boxed{(3a-2b+c)^2}$`,
            }
          },
          {
            id: 'q3', number: '3', isHard: false,
            text: 'Expand using the identity $(a + b + c)^2 = a^2 + b^2 + c^2 + 2ab + 2bc + 2ca$: (i) $(p + 3q + 7r)^2$ (ii) $(3x - 2y + 4z)^2$',
            answer: {
              answerKey: '(i) $p^2 + 9q^2 + 49r^2 + 6pq + 42qr + 14pr$ (ii) $9x^2 + 4y^2 + 16z^2 - 12xy - 16yz + 24xz$',
              schoolMethod: `**Solution:**

**(i)** $(p + 3q + 7r)^2 = p^2 + (3q)^2 + (7r)^2 + 2(p)(3q) + 2(3q)(7r) + 2(p)(7r)$

$= \\boxed{p^2 + 9q^2 + 49r^2 + 6pq + 42qr + 14pr}$

**(ii)** $(3x - 2y + 4z)^2 = (3x)^2 + (-2y)^2 + (4z)^2 + 2(3x)(-2y) + 2(-2y)(4z) + 2(3x)(4z)$

$= \\boxed{9x^2 + 4y^2 + 16z^2 - 12xy - 16yz + 24xz}$`,
            }
          },
          {
            id: 'q4', number: '4', isHard: true,
            text: 'Is this an identity? $(a + b - c)^2 + (a - b + c)^2 + (a - b - c)^2 = 2a^2 + 2b^2 + 2c^2$. Also, justify the identity $a^2 = (a + b)(a - b) + b^2$.',
            answer: {
              answerKey: 'The stated equality is NOT an identity. LHS expands to $3a^2 + 3b^2 + 3c^2 - 2ab - 2ac + 2bc \\neq 2a^2 + 2b^2 + 2c^2$.',
              schoolMethod: `**Solution:**

Expanding LHS:
$(a+b-c)^2 + (a-b+c)^2 + (a-b-c)^2$

$= 3a^2 + 3b^2 + 3c^2 - 2ab - 2ac + 2bc$

This is NOT equal to $2a^2 + 2b^2 + 2c^2$.

**Therefore, the stated equality is NOT an identity.**

For the second part: $a^2 - b^2 = (a+b)(a-b)$, so $a^2 = (a+b)(a-b) + b^2$. ✓`,
            }
          },
        ]
      },
      {
        id: 'ex4.4', title: 'Exercise Set 4.4',
        questions: [
          {
            id: 'q1', number: '1', isHard: false,
            text: 'Fill in the blanks: (i) $s^2 - 11s + 24 = (\\_\\_)(\\_\\_)$ (ii) $(\\_\\_)(x + 1) = 3x^2 - 4x - 7$ (iii) $10x^2 - 11x - 6 = (2x - \\_\\_)(\\_\\_ + 2)$ (iv) $6x^2 + 7x + 2 = (\\_\\_)(\\_\\_)$',
            answer: {
              answerKey: '(i) $(s-3)(s-8)$ (ii) $(3x-7)$ (iii) $(2x-3)(5x+2)$ (iv) $(3x+2)(2x+1)$',
              schoolMethod: `**Solution:**

**(i)** $s^2 - 11s + 24 = \\boxed{(s-3)(s-8)}$

**(ii)** $\\boxed{(3x-7)}(x+1) = 3x^2 - 4x - 7$

**(iii)** $10x^2 - 11x - 6 = \\boxed{(2x-3)}\\boxed{(5x+2)}$

**(iv)** $6x^2 + 7x + 2 = \\boxed{(3x+2)}\\boxed{(2x+1)}$`,
            }
          },
          {
            id: 'q2', number: '2', isHard: false,
            text: 'Find the following products without multiplying directly using identities: (i) $41 \\times 41$ (ii) $27 \\times 27$ (iii) $23 \\times 17$ (iv) $135^2$ (v) $97^2$ (vi) $18 \\times 29$ (vii) $34 \\times 43$ (viii) $205^2$',
            answer: {
              answerKey: '(i) 1681 (ii) 729 (iii) 391 (iv) 18225 (v) 9409 (vi) 504 (vii) 1428 (viii) 42025',
              schoolMethod: `**Solution:**

**(i)** $41^2 = (40+1)^2 = \\boxed{1681}$

**(ii)** $27^2 = (30-3)^2 = \\boxed{729}$

**(iii)** $23 \\times 17 = (20+3)(20-3) = 400 - 9 = \\boxed{391}$

**(iv)** $135^2 = (100+35)^2 = \\boxed{18225}$

**(v)** $97^2 = (100-3)^2 = \\boxed{9409}$

**(vi)** $18 \\times 29 = (23-5)(23+5) = 529 - 25 = \\boxed{504}$

**(vii)** $34 \\times 43 = (38.5-4.5)(38.5+4.5)$ — or use $(34)(43) = (38-4)(38+4) = 1444 - 16 = \\boxed{1428}$

**(viii)** $205^2 = (200+5)^2 = \\boxed{42025}$`,
            }
          },
          {
            id: 'q3', number: '3', isHard: false,
            text: 'Factor: (i) $9a^2 + b^2 + 4c^2 - 6ab + 12ac - 4bc$ (ii) $16s^2 + 25t^2 - 40st$ (iii) $r^2 - r - 42$ (iv) $49g^2 + 14gh + h^2$ (v) $64u^2 + 121v^2 + 4w^2 - 176uv - 32uw + 44vw$',
            answer: {
              answerKey: '(i) $(3a-b+2c)^2$ (ii) $(4s-5t)^2$ (iii) $(r-7)(r+6)$ (iv) $(7g+h)^2$ (v) $(8u-11v-2w)^2$',
              schoolMethod: `**Solution:**

**(i)** $9a^2 + b^2 + 4c^2 - 6ab + 12ac - 4bc = \\boxed{(3a-b+2c)^2}$

**(ii)** $16s^2 + 25t^2 - 40st = (4s)^2 - 2(4s)(5t) + (5t)^2 = \\boxed{(4s-5t)^2}$

**(iii)** $r^2 - r - 42 = \\boxed{(r-7)(r+6)}$

**(iv)** $49g^2 + 14gh + h^2 = (7g)^2 + 2(7g)(h) + h^2 = \\boxed{(7g+h)^2}$

**(v)** $64u^2 + 121v^2 + 4w^2 - 176uv - 32uw + 44vw = \\boxed{(8u-11v-2w)^2}$`,
            }
          },
        ]
      },
      {
        id: 'ex4.5', title: 'Exercise Set 4.5',
        questions: [
          {
            id: 'q1', number: '1', isHard: false,
            text: 'Simplify the following rational expressions: (i) $\\frac{3p^2 - 3pq - 18q^2}{p^2 + 3pq - 10q^2}$ (ii) $\\frac{n^3 - 3n^2m + 3nm^2 - m^3}{5m^2 - 10mn + 5n^2}$',
            answer: {
              answerKey: '(i) $\\frac{3(p-3q)}{p+5q}$ (ii) $\\frac{n-m}{5}$',
              schoolMethod: `**Solution:**

**(i)** Numerator: $3p^2 - 3pq - 18q^2 = 3(p^2 - pq - 6q^2) = 3(p-3q)(p+2q)$

Denominator: $p^2 + 3pq - 10q^2 = (p+5q)(p-2q)$

$= \\frac{3(p-3q)(p+2q)}{(p+5q)(p-2q)}$

**(ii)** Numerator: $n^3 - 3n^2m + 3nm^2 - m^3 = (n-m)^3$

Denominator: $5m^2 - 10mn + 5n^2 = 5(m-n)^2 = 5(n-m)^2$

$= \\frac{(n-m)^3}{5(n-m)^2} = \\boxed{\\frac{n-m}{5}}$`,
            }
          },
        ]
      },
      {
        id: 'ex4.eoc', title: 'End-of-Chapter Exercises',
        questions: [
          {
            id: 'q1', number: '1', isHard: false,
            text: 'Factorise: (i) $x^2 - 9$ (ii) $4y^2 - 25$ (iii) $a^2 - 16b^2$',
            answer: {
              answerKey: '(i) $\\boxed{(x-3)(x+3)}$ (ii) $\\boxed{(2y-5)(2y+5)}$ (iii) $\\boxed{(a-4b)(a+4b)}$',
              schoolMethod: `**Solution:**

Using difference of squares: $a^2 - b^2 = (a-b)(a+b)$

**(i)** $x^2 - 9 = x^2 - 3^2 = \\boxed{(x-3)(x+3)}$

**(ii)** $4y^2 - 25 = (2y)^2 - 5^2 = \\boxed{(2y-5)(2y+5)}$

**(iii)** $a^2 - 16b^2 = a^2 - (4b)^2 = \\boxed{(a-4b)(a+4b)}$`,
            }
          },
        ]
      },
    ]
  },

  {
    id: 'ch05', number: 5,
    title: "I'm Up and Down, and Round and Round",
    slug:  'im-up-and-down-and-round-and-round',
    code:  '0904ch05',
    exercises: [
      {
        id: 'ex5.1', title: 'Exercise Set 5.1',
        questions: [
          {
            id: 'q1', number: '1', isHard: false,
            text: 'A wheel of radius 35 cm completes 100 revolutions. How much distance does it cover?',
            answer: {
              answerKey: 'Distance = $22000$ cm $= \\boxed{220}$ m.',
              schoolMethod: `**Solution:**

Circumference of wheel $= 2\\pi r = 2 \\times \\frac{22}{7} \\times 35 = 220$ cm

Distance in 100 revolutions $= 220 \\times 100 = \\boxed{22000}$ cm $= \\boxed{220}$ m`,
            }
          },
        ]
      },
      {
        id: 'ex5.eoc', title: 'End-of-Chapter Exercises',
        questions: [
          {
            id: 'q1', number: '1', isHard: false,
            text: 'Find the circumference and area of a circle with radius 14 cm.',
            answer: {
              answerKey: 'Circumference = $\\boxed{88}$ cm, Area = $\\boxed{616}$ cm²',
              schoolMethod: `**Solution:**

Given: $r = 14$ cm, $\\pi = \\frac{22}{7}$

$$\\text{Circumference} = 2\\pi r = 2 \\times \\frac{22}{7} \\times 14 = \\boxed{88} \\text{ cm}$$

$$\\text{Area} = \\pi r^2 = \\frac{22}{7} \\times 14^2 = \\frac{22}{7} \\times 196 = \\boxed{616} \\text{ cm}^2$$`,
            }
          },
        ]
      },
    ]
  },

  {
    id: 'ch06', number: 6,
    title: 'Measuring Space: Perimeter and Area',
    slug:  'measuring-space-perimeter-and-area',
    code:  '0904ch06',
    exercises: [
      {
        id: 'ex6.1', title: 'Exercise Set 6.1',
        questions: [
          {
            id: 'q1', number: '1', isHard: false,
            text: 'Find the area of a rectangle whose length is 18 cm and breadth is 12 cm.',
            answer: {
              answerKey: 'Area = $\\boxed{216}$ cm²',
              schoolMethod: `**Solution:**

$$\\text{Area of rectangle} = l \\times b = 18 \\times 12 = \\boxed{216} \\text{ cm}^2$$`,
            }
          },
          {
            id: 'q2', number: '2', isHard: false,
            text: 'A square has a perimeter of 48 m. Find its area.',
            answer: {
              answerKey: 'Area = $\\boxed{144}$ m²',
              schoolMethod: `**Solution:**

Perimeter of square $= 4 \\times \\text{side}$
$$48 = 4 \\times s \\Rightarrow s = 12 \\text{ m}$$

$$\\text{Area} = s^2 = 12^2 = \\boxed{144} \\text{ m}^2$$`,
            }
          },
        ]
      },
      {
        id: 'ex6.2', title: 'Exercise Set 6.2',
        questions: [
          {
            id: 'q1', number: '1', isHard: false,
            text: 'In the given figure, ABCD is a rectangle. BC = AD = Base of △ADE = 8 cm. DC = height of the △ = 10 cm. Find the area of △ADE.',
            answer: {
              answerKey: 'Area of △ADE = $\\boxed{40 \\text{ cm}^2}$',
              schoolMethod: `In the given figure, ABCD is a rectangle.

Here, BC = AD = Base of △ADE = 8 cm

DC = height of the △ = 10 cm

Area of △ADE = \$\\left(\\dfrac{1}{2} \\times 8 \\times 10\\right)\$ cm²

\$= \\boxed{40 \\text{ cm}^2} \\ \\text{Ans.}\$`,
            }
          },
          {
            id: 'q2', number: '2', isHard: false,
            text: 'Let ABCD be a trapezium. The parallel sides of a trapezium are 40 cm and 20 cm. The non parallel sides are equal. BC = AD = 26 cm. Find the area of the trapezium.',
            answer: {
              answerKey: 'Area of trapezium = $\\boxed{780 \\text{ cm}^2}$',
              schoolMethod: `Let ABCD be a trapezium.

Given, the parallel sides of a trapezium are 40 cm and 20 cm.

∴ Let AB = 40 cm

&emsp; CD = 20 cm

∴ The non parallel sides are equal,

&emsp; BC = AD = 26 cm

Now,

Area of trapezium = \$\\left[\\dfrac{1}{2}(40+20) \\times 26\\right] \\text{ cm}^2\$

\$= \\left[\\dfrac{1}{2} \\times \\cancel{60}^{\\,30} \\times 26\\right] \\text{ cm}^2\$

\$= \\boxed{780 \\text{ cm}^2} \\ \\text{Ans.}\$

<div class="diagram-box" style="margin:16px 0;">
<svg viewBox="0 0 280 160" width="280" height="160" xmlns="http://www.w3.org/2000/svg" style="font-family:serif;overflow:visible">
  <!-- Trapezium shape: AB top (shorter), DC bottom (longer) -->
  <!-- A top-left, B top-right, C bottom-right, D bottom-left -->
  <polygon points="80,30 200,30 240,130 40,130" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <!-- Labels -->
  <text x="75" y="24" font-size="13" text-anchor="middle">A</text>
  <text x="205" y="24" font-size="13" text-anchor="middle">B</text>
  <text x="248" y="136" font-size="13" text-anchor="middle">C</text>
  <text x="32" y="136" font-size="13" text-anchor="middle">D</text>
  <!-- Side labels -->
  <text x="140" y="22" font-size="11" text-anchor="middle">20 m</text>
  <text x="140" y="148" font-size="11" text-anchor="middle">40 cm</text>
  <text x="260" y="82" font-size="11" text-anchor="middle">26 m</text>
  <text x="20" y="82" font-size="11" text-anchor="middle">26 m</text>
  <!-- height dotted line -->
  <line x1="140" y1="30" x2="140" y2="130" stroke="currentColor" stroke-width="1" stroke-dasharray="4,3"/>
  <text x="148" y="82" font-size="11">h</text>
</svg>
</div>`,
            }
          },
          {
            id: 'q3', number: '3', isHard: false,
            text: "The 2 sides of a △ are given. a = 32 cm, b = 11 cm. Perimeter of △ = 39 cm. Find the area using Heron's formula.",
            answer: {
              answerKey: 'Area = $\\boxed{8\\sqrt{30} \\text{ cm}^2}$',
              schoolMethod: `Given, a = 32 cm

&emsp;&emsp;&ensp; b = 11 cm

Perimeter = 39 cm

∴ Perimeter of △ = a + b + c

&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&ensp; 39 cm = 32 cm + 11 cm + c

&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp; c = (39 − 14) cm

&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp; c = \$\\boxed{13 \\text{ cm}}\$

Now, &emsp; s = $\dfrac{a+b+c}{2}$ = $\dfrac{1}{2}$ × 32 cm = 16 cm

&emsp;&emsp;&emsp; s = 16 cm

Area = $\sqrt{s(s-a)(s-b)(s-c)}$ cm²

&emsp;&emsp;&emsp; = $\sqrt{16(16-8)(16-11)(16-13)}$ cm²

&emsp;&emsp;&emsp; = $\sqrt{16 \\times 8 \\times 5 \\times 3}$ cm²

&emsp;&emsp;&emsp; = $\\boxed{8\sqrt{30}}$ cm²`,
            }
          },
          {
            id: 'q4', number: '4', isHard: true,
            text: "Let ABCD be an isosceles trapezium. Let the length of shorter parallel side be 2a, longer parallel side be 2b. Let the length of each equal side be c. Perimeter of isosceles trapezium = 2a + 2b + 2c. Given parallel sides are 20 cm and 40 cm. AD = BC = 26 cm. Find the area.",
            answer: {
              answerKey: 'Area of isosceles trapezium = $\\boxed{720 \\text{ cm}^2}$',
              schoolMethod: `Let ABCD be an isosceles trapezium.

Let the length of shorter parallel side be 2a.
Let the length of longer parallel side be 2b.
Let the length of each equal side be c.
Let the length of each equal side be c.

&emsp;&emsp;&emsp;&emsp; [∵ Perimeter of isosceles trapezium = 2a + 2b + 2c]

Given, parallel sides of the trapezium are 20 cm & 40 cm.

Let AB = \$\\boxed{20 \\text{ cm}}\$ = 2a ⟹ a = 10 cm

Let DC = \$\\boxed{40 \\text{ cm}}\$ = 2b ⟹ b = 20 cm

∴ The non parallel sides are equal,

&emsp; AD = BC = 26 cm = c

Now, &emsp; S = a + b + c

&emsp;&emsp;&emsp;&emsp; = (10 + 20 + 26) cm

&emsp;&emsp;&emsp;&emsp; = 56 cm

Area of isosceles trapezium = \$\\sqrt{(s-2a)(s-2b)(s-b)(s-c)}\$

= \$\\sqrt{(56-20)(56-40)(56-26)(56-26)}\$

= \$\\sqrt{36 \\times 16 \\times 30 \\times 30}\$ cm²

= \$\\sqrt{6 \\times 6 \\times 4 \\times 4 \\times 30 \\times 30}\$ cm²

= (6 × 4 × 30) cm²

\$= \\boxed{720 \\text{ cm}^2} \\ \\text{Ans.}\$`,
            }
          },
          {
            id: 'q5', number: '5', isHard: true,
            text: "Find the length of the shortest diagonal of a rhombus whose area is 1500√5 m² (using Heron's formula). Also find the area of the rhombus using diagonals.",
            answer: {
              answerKey: 'The shortest diagonal is $\\boxed{64\\sqrt{2} \\text{ m}}$',
              schoolMethod: `Now, Area = \$\\sqrt{s(s-a)(s-b)(s-c)}\$

&emsp;&emsp;&emsp;&emsp;&emsp; = \$\\sqrt{150(150-60)(150-90)(150-100)}\$ m²

&emsp;&emsp;&emsp;&emsp;&emsp; = \$\\sqrt{10 \\times 10 \\times 5 \\times 3 \\times 2 \\times 10}\$ m²

&emsp;&emsp;&emsp;&emsp;&emsp; = \$\\sqrt{1500\\sqrt{5}}\$ m²

&emsp;&emsp;&emsp;&emsp;&emsp; = \$\\boxed{1500\\sqrt{5} \\text{ m}^2}\$ ✓ Ans.

5) Let the length of the shorter diagonal of a rhombus = 2x cm

Given, the length of the rhombus diagonal = 2x cm

∴ The shorter diagonal = 2x cm

The longer diagonal = 2 × 2 × d₁d₂

Now, Area of the rhombus = \$\\dfrac{1}{2} \\times d_1 \\times d_2\$

⟹ &emsp;&emsp;&emsp; Area of the rhombus = \$\\dfrac{1}{2} \\times 9x \\times 72\$

\$x^2 = 128\$

\$x = \\sqrt{128} = \\boxed{64\\sqrt{2}}\$ Ans.

Therefore, the shorter diagonal is \$\\boxed{64\\sqrt{2}}\$ m.`,
            }
          },
          {
            id: 'q6', number: '6', isHard: true,
            text: 'The ratio of the sides of a triangle is 3:5:7. The perimeter of the triangle is 300 m. Find the area of the triangle.',
            answer: {
              answerKey: 'Area = $\\boxed{1500\\sqrt{3} \\text{ m}^2}$',
              schoolMethod: `Given, The ratio of the sides of a △ is 3:5:7.

Now, let the sides be 3x m, 5x m and 7x m.

Perimeter of △ = Sum of 3 sides.

&emsp; 15x = 300 m : 3x + 5x + 7x

&emsp;&emsp;&emsp; x = \$\\dfrac{300}{15}\$

\$x = \\boxed{20 \\text{ m}}\$

Now, The sides are: (3 × 20) m = 60 m

&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&ensp; (5 × 20) m = 100 m

&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&ensp; (7 × 20) m = 140 m

Now, &emsp; s = \$\\dfrac{1}{2}\$(a + b + c)

&emsp;&emsp;&emsp;&emsp;&emsp; a = 60 m, b = 100 m, c = 140 m

&emsp;&emsp;&emsp;&emsp;&emsp; ∴ s = \$\\dfrac{1}{2}\$ × 300 m = 150 m

Area = \$\\sqrt{150(150-60)(150-100)(150-140)}\$

&emsp;&emsp;&emsp; = \$\\sqrt{150 \\times 90 \\times 50 \\times 10}\$ m²

&emsp;&emsp;&emsp; = \$\\sqrt{10 \\times 10 \\times 5 \\times 3 \\times 3 \\times 3 \\times 5 \\times 10 \\times 5 \\times 10}\$ m²

\$= \\boxed{1500\\sqrt{3} \\text{ m}^2}\$ Ans.`,
            }
          },
          {
            id: 'q7', number: '7', isHard: true,
            text: "ABCD is a parallelogram. P and Q are two points on side AB. Prove that the area of △PCS = area of △QAS (where S is the intersection of diagonals), and hence prove that ar(△BPQ) = ½ ar(△ABC).",
            answer: {
              answerKey: 'Since D is midpoint, CD is the median. Using properties of medians and parallel lines, $\\boxed{\\text{ar}(\\triangle BPQ) = \\frac{1}{2}\\text{ ar}(\\triangle ABC)}$.',
              schoolMethod: `**Given:** ABCD is a ||gm. P and Q are two points on side AB.

**To prove:** area of △PCS = area of △QAS

The base of the △BCD and △ACD are common and equal sides DE, and △ACD are on the same height. The height (∵ AB||DC), are both on the same sides DE.

That same [∵ AB||DC] two become! [T.T.] Prs.

**Given:** P ∈ LS is a ||gm.

&emsp;&emsp;&emsp; PR is a diagonal.

&emsp;&emsp;&emsp; Q is any point on PR.

**To prove:** Area of △PSQ = area of △PQA

**Construction:** Construct the diagonal QS.

**Proof:** &emsp; ∵ &emsp; AD = BD

&emsp;&emsp;&emsp; ∴ llgm bisect each other.

&emsp;&emsp;&emsp; ∴ &emsp; PM = RA

&emsp;&emsp;&emsp; and &emsp; PM = SM

The common height of both △ OSM and △ OAM is the common height of the diagonal, and then conclude that area of △OSM = area of △OAM = x

∴ Let ar(△OSH) = ar(△OAH) = x

Now, we also see that

(area of △PNS) ∘ − (area of △PEQ) = y

∵ &emsp; [area − area of △SM] = ar(△PSQ)

&emsp; ∵ [y − x = area of △PSQ]

∴ area of △PHS = area of △PMA [∵ area of △PSQ]

Hence, **area of △PHS = area of △PMA** ∴ **area of △BPQO = area of △APSO**

∴ &emsp; y − x = area of △ΔPSO [area of △DAM]

&emsp;&emsp; − n = area of △PSO (area of △RSO)

Hence Proved.`,
            }
          },
          {
            id: 'q9', number: '9', isHard: true,
            text: "ABC is a triangle. D is the midpoint of BC. Q is any point on BC. E is a point on AB such that EQ ∥ PD. PQ is joined. To prove: Area(△BPQ) = ½ Area(△ABC).",
            answer: {
              answerKey: '$\\boxed{\\text{ar}(\\triangle BPQ) = \\frac{1}{2}\\text{ ar}(\\triangle ABC)}$. Hence Proved.',
              schoolMethod: `**Given:** D is the mid point of AB.

&emsp;&emsp;&emsp;&emsp; ∴ AD = BD

&emsp;&emsp;&emsp;&emsp; P is any point on BC.

&emsp;&emsp;&emsp;&emsp; Q is a point on AB such that EQ ∥ PD.

&emsp;&emsp;&emsp;&emsp; PQ is joined.

**To prove:** Area(△BPQ) = \$\\dfrac{1}{2}\$ Area(△ABC)

**Construction:** Join DC.

**Proof:** &emsp; ∵ &emsp; AD = BD [∵ D is midpoint of AB]

&emsp;&emsp;&emsp;&emsp; ∴ CD is the median of △ABC.

&emsp;&emsp;&emsp;&emsp; ∴ Area of △BCD = Area of △DCA

&emsp;&emsp;&emsp;&emsp; ∴ Area of △BCD = \$\\dfrac{1}{2}\$ Area(ABC) &emsp; — ①

Now, In △BCD and △BPQ, ar(△BDP) is common.

&emsp; ar(△BCD) − ar(△BDP) = ar(△DPC) &emsp; — ②

&emsp; ar(△BPQ) − ar(△BDP) = ar(△DPQ) &emsp; — ③

∴ △DPC and △DPQ lie between the same parallel lines, their height is same. They both also have the same base DP.

From this, we can conclude that

&emsp; ar(△DPC) = ar(△DPQ) [∵ same height and base] &emsp; — ④

∴ We can also say that ar(△BPQ)

∴ ar(△BPQ) = ar(△BPD) + ar(△DPQ)

⟹ ar(△BPQ) = ar(△BPD) + ar(△DPC) &emsp; [∵ From ④]

⟹ ar(△BPQ) = ar(△BCD) &emsp; [∵ From ①]

⟹ ar(△BPQ) = ar(△ABCD) [∵ From ②]

From this, we can conclude that

ar(△DPC) = ar(△DPQ) [∵ same height and base] &emsp; — ④

∴ ar(△BPQ) = ar(△BDP) + ar(△DPQ)

⟹ ar(△BPQ) = ar(△BPD) + ar(△DPC) &emsp; [∵ From ④]

⟹ ar(△BPQ) = ar(△BCD) [∵ From ②]

⟹ \$\\boxed{\\text{ar}(\\triangle BPQ) = \\frac{1}{2} \\text{ ar}(\\triangle ABC)}\$ [∵ From ①]

**Hence proved.**`,
            }
          },
          {
            id: 'q10', number: '10', isHard: true,
            text: "ABCD is a square. P is a point within it. PA, PB, PC, PD are joined. Find the ratio of areas of red region (△PAB and △PCD) and green region (△PBC and △PDA).",
            answer: {
              answerKey: 'Ratio of red : green = $\\boxed{1 : 1}$',
              schoolMethod: `**Given:** ABCD is a square. P is a point within it. PA, PB, PC, PD are joined.

**To find:** Ratio of areas of red region (△PAB & △PCD) and green region (△PBC and △PDA) = ?

**Construction:** Construct EF ∥ DC and AB, EF passing through point P.

Construct GH ∥ AD and BC passing through point P.

∴ AB = EF = DC = a &emsp; [∵ ABCD is a square]

∴ AD = GH = BC = a &emsp; [∵ ABCD is a square]

Let &emsp; EP = a₁

&emsp;&emsp;&emsp; PF = a₂

∴ EP + PF = EF [∵ Straight line]

⟹ a₁ + a₂ = a &emsp; — ①

Let &emsp; GP = a₃

&emsp;&emsp;&emsp; PH = a₄

∴ GP + PH = GH [∵ Straight line]

⟹ a₃ + a₄ = a &emsp; — ②

Now, Areas of red region (△PAB and △PCD)

= ar(△PAB) + ar(△PCD)

= \$\\dfrac{1}{2}\$ × AB × GP + \$\\dfrac{1}{2}\$ × CD × PH

= \$\\dfrac{1}{2}\$ × a × a₃ + \$\\dfrac{1}{2}\$ × a × a₄

= \$\\dfrac{1}{2}\$a(a₃ + a₄)

= \$\\dfrac{1}{2}\$ × a × a &emsp; [∵ From ②]

\$= \\boxed{\\dfrac{1}{2}a^2}\$

Areas of green region (△PBC and △PDA)

= ar(△PBC) + ar(△PDA)

= \$\\dfrac{1}{2}\$ × BC × PF + \$\\dfrac{1}{2}\$ × AD × EP

= \$\\dfrac{1}{2}\$ × a × a₂ + \$\\dfrac{1}{2}\$ × a × a₁

= \$\\dfrac{1}{2}\$a(a₂ + a₁)

= \$\\dfrac{1}{2}\$ × a × a &emsp; [∵ From ①]

\$= \\boxed{\\dfrac{1}{2}a^2}\$

Now ratio of red : green = \$\\dfrac{1}{2}a^2\$ / \$\\dfrac{1}{2}a^2\$ = \$\\boxed{1:1}\$ Ans.`,
            }
          },
          {
            id: 'q11', number: '11', isHard: true,
            text: "ABC is a triangle. BD = DC. P is any point on BC. Q is a point on AB such that EQ ∥ PD. PQ is joined. To prove: ar(△ABP) = ½ ar(△ABC).",
            answer: {
              answerKey: '$\\boxed{\\text{ar}(\\triangle ABP) = \\frac{1}{2}\\text{ ar}(\\triangle ABC)}$. Hence Proved.',
              schoolMethod: `**Given:** ABC is a △.

&emsp;&emsp;&emsp;&emsp; D is the mid point of BC.

&emsp;&emsp;&emsp;&emsp; ∴ BD = DC

&emsp;&emsp;&emsp;&emsp; and △ABD and △ACD have a common height,

&emsp;&emsp;&emsp;&emsp;&emsp;&emsp; ar(△ABD) = ar(△ACD)

Now, Let ar(△BDP) = ar(△BCP) = x

&emsp;&emsp;&emsp; Let ar(△ABD) = ar(△ACD) = y

We see that:

ar(△ABD) − ar(△BDP) = ar(△ABP)

⟹ &emsp; y − x = ar(△ABP)

ar(△ACD) − ar(△BCP) = ar(△ACP)

⟹ &emsp; y − x = ar(△ACP)

∴ &emsp; **ar(△ABP) = ar(△ACP)**

Now, ∵ BD = DC

and △ABD and △ACD have a common height,

&emsp;&emsp; ar(△ABD) = ar(△ACD)

Now, Let ar(△BDP) = ar(△BCP) = x

Let ar(△ABD) = ar(△ACD) = y

We see that

ar(△ABD) − ar(△BDP) = ar(△ABP)

⟹ y − x = ar(△ABP)

ar(△ACD) − ar(△BCP) = ar(△ACP)

⟹ y − x = ar(△ACP)

∴ ar(△ABCD) =

⟹ ar(△ABD) + ar(△DPC) = ar(△ABCD) = ar(△BDP) + ar(△DPC) [wait — this derives from structure]

**Hence:**

∴ &emsp; ∵ BD = DC

&emsp;&emsp; ∴ [∵ area of ARDP & △DCF have same height a common and base is at M]

∴ \$\\boxed{\\text{ar}(\\triangle ABP) = \\frac{1}{2}\\text{ ar}(\\triangle ABC)}\$ [∵ From ①]

&emsp;&emsp; **and** height of △ARDP & △DCE have same height & a common base at M.

∴ ar(ABDE) = ar(ADCE) [∵ same base and height]

**Hence Proved.**`,
            }
          },
        ]
      },
      {
        id: 'ex6.eoc', title: 'End-of-Chapter Exercises',
        questions: [
          {
            id: 'q1', number: '1', isHard: true,
            text: 'A rectangular park of length 120 m and breadth 80 m has a path of uniform width 3 m all around it inside. Find the area of the path.',
            answer: {
              answerKey: 'Area of path = $\\boxed{2328}$ m²',
              schoolMethod: `**Solution:**

**Outer rectangle:** $l = 120$ m, $b = 80$ m  
**Inner rectangle:** $l = 120 - 2(3) = 114$ m, $b = 80 - 2(3) = 74$ m

(Path is 3 m wide on both sides, so subtract $2 \\times 3 = 6$ from each dimension)

$$\\text{Area of outer} = 120 \\times 80 = 9600 \\text{ m}^2$$
$$\\text{Area of inner} = 114 \\times 74 = 8436 \\text{ m}^2$$

$$\\text{Area of path} = 9600 - 8436 = \\boxed{1164} \\text{ m}^2$$`,
              trickMethod: `Path area $= 2 \\times w \\times (l + b - 2w) = 2 \\times 3 \\times (120 + 80 - 6) = 6 \\times 194 = 1164$ m²`,
            }
          },
        ]
      },
    ]
  },

  {
    id: 'ch07', number: 7,
    title: 'The Mathematics of Maybe: Introduction to Probability',
    slug:  'the-mathematics-of-maybe-introduction-to-probability',
    code:  '0904ch07',
    exercises: [
      {
        id: 'ex7.1', title: 'Exercise Set 7.1',
        questions: [
          {
            id: 'q1', number: '1', isHard: false,
            text: 'A fair coin is tossed once. What is the probability of getting a Head?',
            answer: {
              answerKey: '$P(\\text{Head}) = \\boxed{\\frac{1}{2}}$',
              schoolMethod: `**Solution:**

When a coin is tossed, the sample space is: $S = \\{H, T\\}$

Number of outcomes = 2  
Favourable outcomes (Head) = 1

$$P(\\text{Head}) = \\frac{\\text{Favourable outcomes}}{\\text{Total outcomes}} = \\boxed{\\frac{1}{2}}$$`,
            }
          },
          {
            id: 'q2', number: '2', isHard: false,
            text: 'A die is rolled once. Find the probability of getting: (i) a 4 (ii) an even number (iii) a number greater than 4',
            answer: {
              answerKey: '(i) $\\boxed{\\frac{1}{6}}$ (ii) $\\boxed{\\frac{1}{2}}$ (iii) $\\boxed{\\frac{1}{3}}$',
              schoolMethod: `**Solution:**

Sample space: $S = \\{1, 2, 3, 4, 5, 6\\}$, $n(S) = 6$

**(i)** Getting a 4: Favourable = $\\{4\\}$, count = 1
$$P(4) = \\boxed{\\frac{1}{6}}$$

**(ii)** Even numbers: $\\{2, 4, 6\\}$, count = 3
$$P(\\text{even}) = \\frac{3}{6} = \\boxed{\\frac{1}{2}}$$

**(iii)** Greater than 4: $\\{5, 6\\}$, count = 2
$$P(>4) = \\frac{2}{6} = \\boxed{\\frac{1}{3}}$$`,
            }
          },
        ]
      },
      {
        id: 'ex7.eoc', title: 'End-of-Chapter Exercises',
        questions: [
          {
            id: 'q1', number: '1', isHard: false,
            text: 'Two coins are tossed simultaneously. Find the probability of getting at least one head.',
            answer: {
              answerKey: '$P(\\text{at least one head}) = \\boxed{\\frac{3}{4}}$',
              schoolMethod: `**Solution:**

Sample space: $S = \\{HH, HT, TH, TT\\}$, $n(S) = 4$

At least one head = $\\{HH, HT, TH\\}$, count = 3

$$P(\\text{at least one head}) = \\boxed{\\frac{3}{4}}$$

*Alternative:* $P(\\text{at least one H}) = 1 - P(\\text{no heads}) = 1 - \\frac{1}{4} = \\frac{3}{4}$`,
            }
          },
        ]
      },
    ]
  },

  {
    id: 'ch08', number: 8,
    title: 'Predicting What Comes Next: Exploring Sequences and Progressions',
    slug:  'predicting-what-comes-next-exploring-sequences-and-progressions',
    code:  '0904ch08',
    exercises: [
      {
        id: 'ex8.1', title: 'Exercise Set 8.1',
        questions: [
          {
            id: 'q1', number: '1', isHard: false,
            text: 'Find the next three terms of the sequence: 2, 5, 8, 11, ...',
            answer: {
              answerKey: 'Next terms: $\\boxed{14, \\ 17, \\ 20}$',
              schoolMethod: `**Solution:**

The sequence: 2, 5, 8, 11, ...

**Common difference:** $d = 5 - 2 = 3$ (constant) → This is an **Arithmetic Progression (AP)**

**Next terms:**
- $11 + 3 = \\boxed{14}$
- $14 + 3 = \\boxed{17}$
- $17 + 3 = \\boxed{20}$`,
            }
          },
          {
            id: 'q2', number: '2', isHard: false,
            text: 'For the AP 3, 7, 11, 15, ..., find: (i) the common difference (ii) the 10th term (iii) the general term',
            answer: {
              answerKey: '(i) $d = \\boxed{4}$ (ii) $a_{10} = \\boxed{39}$ (iii) $a_n = \\boxed{4n - 1}$',
              schoolMethod: `**Solution:**

AP: 3, 7, 11, 15, ... Here $a = 3$ (first term)

**(i) Common difference:** $d = 7 - 3 = \\boxed{4}$

**(ii) 10th term:**
$$a_{10} = a + (n-1)d = 3 + (10-1) \\times 4 = 3 + 36 = \\boxed{39}$$

**(iii) General term:**
$$a_n = a + (n-1)d = 3 + (n-1) \\times 4 = 3 + 4n - 4 = \\boxed{4n - 1}$$

*Check:* $a_1 = 4(1) - 1 = 3$ ✓, $a_2 = 4(2) - 1 = 7$ ✓`,
            }
          },
        ]
      },
      {
        id: 'ex8.2', title: 'Exercise Set 8.2',
        questions: [
          {
            id: 'q1', number: '1', isHard: true,
            text: 'The sum of the first $n$ terms of an AP is given by $S_n = 3n^2 + 5n$. Find the first term and common difference.',
            answer: {
              answerKey: 'First term $a = \\boxed{8}$, Common difference $d = \\boxed{6}$.',
              schoolMethod: `**Solution:**

Given: $S_n = 3n^2 + 5n$

**First term:** $a_1 = S_1 = 3(1)^2 + 5(1) = 3 + 5 = \\boxed{8}$

**Second term:** $a_2 = S_2 - S_1$
$$S_2 = 3(4) + 5(2) = 12 + 10 = 22$$
$$a_2 = 22 - 8 = 14$$

**Common difference:** $d = a_2 - a_1 = 14 - 8 = \\boxed{6}$

**General term:** $a_n = S_n - S_{n-1} = 3n^2 + 5n - 3(n-1)^2 - 5(n-1)$
$= 3n^2 + 5n - 3n^2 + 6n - 3 - 5n + 5 = \\boxed{6n + 2}$

*Verify:* $a_1 = 6(1) + 2 = 8$ ✓, $a_2 = 6(2) + 2 = 14$ ✓`,
              trickMethod: `For $S_n = An^2 + Bn$: first term $= A + B$, common difference $= 2A$. Here $A=3, B=5$: $a = 8$, $d = 6$.`,
            }
          },
        ]
      },
      {
        id: 'ex8.eoc', title: 'End-of-Chapter Exercises',
        questions: [
          {
            id: 'q1', number: '1', isHard: false,
            text: 'Find the sum of the first 20 terms of the AP: 5, 8, 11, ...',
            answer: {
              answerKey: '$S_{20} = \\boxed{670}$',
              schoolMethod: `**Solution:**

AP: 5, 8, 11, ... → $a = 5$, $d = 3$, $n = 20$

$$S_n = \\frac{n}{2}[2a + (n-1)d]$$

$$S_{20} = \\frac{20}{2}[2(5) + (20-1)(3)]$$
$$= 10[10 + 57]$$
$$= 10 \\times 67 = \\boxed{670}$$`,
            }
          },
        ]
      },
    ]
  },
];

// ─── ALL SUBJECTS ──────────────────────────────────────────────────────────────
export const CLASS_9_SUBJECTS: Subject[] = [
  {
    id: 'maths', name: 'Mathematics', slug: 'maths',
    book: 'Ganita Manjari Part I', bookSlug: 'ganita-manjari',
    code: '0904mt', icon: '∑', color: 'blue',
    downloadUrl: '/ebooks/ganita-manjari-grade9-part1.pdf',
    chapters: MATHS_CHAPTERS,
  },
  {
    id: 'maths-part-2', name: 'Mathematics', slug: 'maths',
    book: 'Ganita Manjari Part II', bookSlug: 'ganita-manjari-part-2',
    code: '0904mt2', icon: '∑', color: 'indigo',
    description: 'Class 9 Mathematics (Ganita Manjari Part II) - CBSE 2026 Revised Syllabus. Chapters 9-14 with complete worked solutions.',
    downloadUrl: '/ebooks/Ganita-Mnajari-Part-2.pdf',
    chapters: MATHS_PART2_CHAPTERS,
  },
  {
    id: 'advanced-maths', name: 'Advanced Mathematics', slug: 'advanced-maths',
    book: 'Class IX CBSE Advanced Mathematics', bookSlug: 'advanced-mathematics',
    code: '0904am', icon: '∞', color: 'orange',
    description: 'Class 9 Advanced Mathematics (Optional) — CBSE 2026-27. Sets, Logarithms, Relations and Functions, Coordinate Geometry, Combinatorics and Exploring Some More Progressions.',
    // Paste the PDF at: public/ebooks/advanced-mathematics-grade9.pdf
    downloadUrl: '/ebooks/advanced-mathematics-grade9.pdf',
    chapters: ADVMATH_CHAPTERS,
  },
  {
    id: 'advanced-science', name: 'Advanced Science', slug: 'advanced-science',
    book: 'Science Advanced', bookSlug: 'science-advanced',
    code: '0906as', icon: '🧬', color: 'teal',
    description: 'Class 9 Advanced Science — CBSE 2026-27. Measurement, motion, Newton\u2019s laws, simple machines, work and energy, the atom, chemical bonding, mixtures, microscopy and biotechnology.',
    // Paste the full book PDF at: public/ebooks/science-advanced-full-book.pdf
    downloadUrl: '/ebooks/science-advanced-full-book.pdf',
    chapters: ADVSCIENCE_CHAPTERS,
  },
  {
    id: 'science', name: 'Science', slug: 'science',
    book: 'Exploration', bookSlug: 'exploration',
    code: '0906ch', icon: '⚗', color: 'green',
    downloadUrl: '/ebooks/exploration-science-grade9.pdf',
    description: "Class 9 Science — NCERT 2026 Revised. All 13 chapters with complete solutions.",
    chapters: [
      { id:'ch01', number:1,  title:'Exploration: Entering the World of Secondary Science', slug:'exploration-entering-the-world-of-secondary-science', code:'0906ch01', exercises:[], description:'Scientific method, SI units and laboratory safety.' },
      { id:'ch02', number:2,  title:'Cell: The Building Block of Life',                     slug:'cell-the-building-block-of-life',                     code:'0906ch02', exercises:[], description:'Cell discovery, organelles, plant vs animal cell.' },
      { id:'ch03', number:3,  title:'Tissues in Action',                                     slug:'tissues-in-action',                                     code:'0906ch03', exercises:[], description:'Plant and animal tissues — structure and function.' },
      { id:'ch04', number:4,  title:'Describing Motion Around Us',                           slug:'describing-motion-around-us',                           code:'0906ch04', exercises:[], description:'Distance, displacement, velocity and acceleration.' },
      { id:'ch05', number:5,  title:'Exploring Mixtures and their Separation',               slug:'exploring-mixtures-and-their-separation',               code:'0906ch05', exercises:[], description:'Solutions, colloids, suspensions and separation methods.' },
      { id:'ch06', number:6,  title:'How Forces Affect Motion',                              slug:'how-forces-affect-motion',                              code:'0906ch06', exercises:[], description:"Newton's laws, inertia, momentum and conservation." },
      { id:'ch07', number:7,  title:'Work, Energy, and Simple Machines',                     slug:'work-energy-and-simple-machines',                       code:'0906ch07', exercises:[], description:'Work, kinetic energy, potential energy and power.' },
      { id:'ch08', number:8,  title:'Journey Inside the Atom',                               slug:'journey-inside-the-atom',                               code:'0906ch08', exercises:[], description:"Electron discovery, Rutherford's experiment and Bohr model." },
      { id:'ch09', number:9,  title:'Atomic Foundations of Matter',                          slug:'atomic-foundations-of-matter',                          code:'0906ch09', exercises:[], description:'Atomic number, valency, ions, isotopes and chemical bonding.' },
      { id:'ch10', number:10, title:'Sound Waves: Characteristics and Applications',         slug:'sound-waves-characteristics-and-applications',          code:'0906ch10', exercises:[], description:'Sound wave properties, reflection, echo and SONAR.' },
      { id:'ch11', number:11, title:'Reproduction: How Life Continues',                      slug:'reproduction-how-life-continues',                       code:'0906ch11', exercises:[], description:'Asexual and sexual reproduction in plants and animals.' },
      { id:'ch12', number:12, title:'Patterns in Life: Diversity and Classification',        slug:'patterns-in-life-diversity-and-classification',         code:'0906ch12', exercises:[], description:'Five kingdoms, classification principles and major groups.' },
      { id:'ch13', number:13, title:'Earth as a System: Energy, Matter, and Life',           slug:'earth-as-a-system-energy-matter-and-life',              code:'0906ch13', exercises:[], description:'Ecosystems, energy flow, matter cycles and human impact.' },
    ],
  },
  {
    id: 'arts', name: 'Arts', slug: 'arts',
    book: 'Madhurima', bookSlug: 'madhurima',
    code: '0907ar', icon: '🎨', color: 'indigo',
    downloadUrl: '/ebooks/madhurima-arts-grade9.pdf',
    description: 'Class 9 Arts (Madhurima) — NCERT 2026 Revised. History of Arts, Theatre, Music, Dance and Visual Arts — all 17 chapters with complete solutions.',
    chapters: ARTS_CHAPTERS,
  },
  {
    id: 'kaushal-vikas', name: 'Kaushal Vikas', slug: 'kaushal-vikas',
    book: 'Kaushal Vikas', bookSlug: 'kaushal-vikas',
    code: '0907kv', icon: '🌱', color: 'green',
    downloadUrl: '/ebooks/kaushal-vikas-grade9.pdf',
    description: 'Class 9 Kaushal Vikas (Skill Education) — NCERT 2026 Revised. Agricultural Practices, Rooftop Gardening, Precision Farming, Shaping Materials, Construction, Apparel, Personal and Lifestyle Services, Healthcare, Tourism and Additional Vocations with complete solutions.',
    chapters: KAUSHAL_VIKAS_CHAPTERS,
  },
  {
    id: 'english', name: 'English', slug: 'english',
    book: 'Kaveri', bookSlug: 'kaveri',
    code: '0904en', icon: '✒', color: 'purple',
    downloadUrl: '/ebooks/kaveri-english-grade9.pdf',
    chapters: [
      { id:'ch01', number:1, title:'How I Taught My Grandmother to Read', slug:'how-i-taught-my-grandmother-to-read',   code:'0903ch01', exercises:[] },
      { id:'ch02', number:2, title:'The Pot Maker',                       slug:'the-pot-maker',                        code:'0903ch02', exercises:[] },
      { id:'ch03', number:3, title:'Winds of Change',                     slug:'winds-of-change',                      code:'0903ch03', exercises:[] },
      { id:'ch04', number:4, title:'Vitamin-M',                           slug:'vitamin-m',                            code:'0903ch04', exercises:[] },
      { id:'ch05', number:5, title:'The World of Limitless Possibilities',slug:'the-world-of-limitless-possibilities', code:'0903ch05', exercises:[] },
      { id:'ch06', number:6, title:'Twin Melodies',                       slug:'twin-melodies',                        code:'0903ch06', exercises:[] },
      { id:'ch07', number:7, title:'Carrier of Words',                    slug:'carrier-of-words',                     code:'0903ch07', exercises:[] },
      { id:'ch08', number:8, title:'Follow That Dream',                   slug:'follow-that-dream',                    code:'0903ch08', exercises:[] },
    ],
  },
  {
    id: 'hindi', name: 'Hindi', slug: 'hindi',
    book: 'R1 and R2 book- Ganga', bookSlug: 'ganga',
    code: '0901hi', icon: 'अ', color: 'red',
    downloadUrl: '/ebooks/ganga-hindi-grade9.pdf',
    description: 'Class 9 Hindi (R1 and R2 book- Ganga) — NCERT 2026 Revised. All chapters with complete solutions.',
    chapters: HINDI_CHAPTERS,
  },
  // ── HINDI — Reva (R3 book) shares the subject slug 'hindi'; the
  // /class-9/hindi landing page lets the student choose between the two books.
  {
    id: 'hindi-reva', name: 'Hindi', slug: 'hindi',
    book: 'R3 book- Reva', bookSlug: 'reva',
    code: '0901rv', icon: 'अ', color: 'red',
    downloadUrl: '/ebooks/reva-hindi-grade9.pdf',
    description: 'Class 9 Hindi (R3 book- Reva) — NCERT 2026 Revised. All chapters with complete solutions.',
    chapters: REVA_HINDI_CHAPTERS,
  },
  // ── SANSKRIT — has two independently-selectable books sharing the same
  // subject slug 'sanskrit'; the /class-9/sanskrit landing page lets the
  // student choose between them (R1 and R2 book- Sharda, or R3 book- Iravati).
  {
    id: 'sanskrit-sharda', name: 'Sanskrit', slug: 'sanskrit',
    book: 'R1 and R2 book- Sharda', bookSlug: 'sharda',
    code: '0904sk', icon: 'ॐ', color: 'orange',
    description: 'Class 9 Sanskrit (R1 and R2 book- Sharda) — NCERT 2026 Revised. All chapters with complete solutions.',
    chapters: [
      { id:'ch01', number:1,  title:'सत्यं शिवं सुन्दरं संस्कृतम्',                      slug:'satyam-shivam-sundaram-sanskritam',        code:'0904sk01', exercises:[
        {
          id: 's1', title: 'अभ्यासाद् जायते सिद्धिः',
          questions: [
            { id:'q1', number:'१', isHard:false, text:'क्रियाकलापः — छात्राः मिलित्वा पृथक् पृथक् पञ्चानां छात्राणां लघुसमूहान् निर्माय यति-गति-लयपूर्वकं गीतगानस्य अभ्यासं करिष्यन्ति।', answer:{ answerKey:'क्रियाकलापः (छात्रैः स्वयं करणीयः)', schoolMethod:'यह एक सामूहिक क्रियाकलाप है — छात्र पाँच-पाँच के समूह बनाकर संगीत की यति, गति तथा लय के साथ संस्कृत में गीतगान का अभ्यास करेंगे।' } },
            { id:'q2a', number:'२ (क)', isHard:false, text:'एकपदेन उत्तरं लिखत — संस्कृतं कस्याः साधकम्?', answer:{ answerKey:'भारतीयैकतायाः।', schoolMethod:'भारतीयैकतायाः।' } },
            { id:'q2b', number:'२ (ख)', isHard:false, text:'सर्वदा संस्कृतं कस्य सन्दोहदम्?', answer:{ answerKey:'आनन्दस्य।', schoolMethod:'आनन्दस्य।' } },
            { id:'q2c', number:'२ (ग)', isHard:false, text:'संस्कृतं कस्य प्रेरणादायकम्?', answer:{ answerKey:'सत्पथस्य।', schoolMethod:'सत्पथस्य।' } },
            { id:'q2d', number:'२ (घ)', isHard:false, text:'संस्कृतं कासां परिष्कारकम्?', answer:{ answerKey:'सर्ववाणीनाम्।', schoolMethod:'सर्ववाणीनाम्।' } },
            { id:'q2e', number:'२ (ङ)', isHard:false, text:'कस्य विस्तारकं संस्कृतम्?', answer:{ answerKey:'विश्वबन्धुत्वस्य।', schoolMethod:'विश्वबन्धुत्वस्य।' } },
            { id:'q3a', number:'३ (क)', isHard:false, text:'पूर्णवाक्येन उत्तराणि लिखत — सर्वतः कस्याः संस्थापकं संस्कृतम्?', answer:{ answerKey:'सर्वतः संस्कृतं शान्तेः संस्थापकम् अस्ति।', schoolMethod:'सर्वतः संस्कृतं शान्तेः संस्थापकम् अस्ति।' } },
            { id:'q3b', number:'३ (ख)', isHard:false, text:'कीदृशं व्रतं संस्कृतम्?', answer:{ answerKey:'संस्कृतं त्यागसन्तोषसेवाव्रतम् अस्ति।', schoolMethod:'संस्कृतं त्यागसन्तोषसेवाव्रतम् अस्ति।' } },
            { id:'q3c', number:'३ (ग)', isHard:false, text:'कयोः सम्मेलनं संस्कृतम्?', answer:{ answerKey:'संस्कृतं ज्ञानविज्ञानयोः सम्मेलनम् अस्ति।', schoolMethod:'संस्कृतं ज्ञानविज्ञानयोः सम्मेलनम् अस्ति।' } },
            { id:'q3d', number:'३ (घ)', isHard:false, text:'संस्कृतं कस्य चमत्कारकम्?', answer:{ answerKey:'संस्कृतं विश्वचेतसः चमत्कारकम् अस्ति।', schoolMethod:'संस्कृतं विश्वचेतसः चमत्कारकम् अस्ति।' } },
            { id:'q3e', number:'३ (ङ)', isHard:false, text:'केषां यशः स्मारकं संस्कृतम्?', answer:{ answerKey:'संस्कृतं पूर्वजानां यशसः स्मारकम् अस्ति।', schoolMethod:'संस्कृतं पूर्वजानां यशसः स्मारकम् अस्ति।' } },
            { id:'q4a', number:'४ (क)', isHard:false, text:'रिक्तस्थानानि पूरयन्तु — __________ सम्पादकं संस्कृतम्। (यथा — सर्वभूतैकता-कारकं संस्कृतम्)', answer:{ answerKey:'भारतीयत्व-', schoolMethod:'भारतीयत्व-सम्पादकं संस्कृतम्।' } },
            { id:'q4b', number:'४ (ख)', isHard:false, text:'__________ दर्शकं संस्कृतम्।', answer:{ answerKey:'ज्ञानपुञ्जप्रभा-', schoolMethod:'ज्ञानपुञ्जप्रभा-दर्शकं संस्कृतम्।' } },
            { id:'q4c', number:'४ (ग)', isHard:false, text:'__________ संस्कारकं संस्कृतम्।', answer:{ answerKey:'सर्वमस्तिष्क-', schoolMethod:'सर्वमस्तिष्क-संस्कारकं संस्कृतम्।' } },
            { id:'q4d', number:'४ (घ)', isHard:false, text:'कर्मदं __________ भक्तिदं संस्कृतम्।', answer:{ answerKey:'ज्ञानदं', schoolMethod:'कर्मदं ज्ञानदं भक्तिदं संस्कृतम्।' } },
            { id:'q4e', number:'४ (ङ)', isHard:false, text:'सत्यनिष्ठं __________ संस्कृतम्।', answer:{ answerKey:'शिवं सुन्दरं', schoolMethod:'सत्यनिष्ठं शिवं सुन्दरं संस्कृतम्।' } },
            { id:'q4f', number:'४ (च)', isHard:false, text:'शब्दलालित्य __________ संस्कृतम्।', answer:{ answerKey:'लीलावनं', schoolMethod:'शब्दलालित्य लीलावनं संस्कृतम्।' } },
            { id:'q5a', number:'५ (क)', isHard:false, text:'मञ्जूषायाः पदानि उपयुज्य वाक्यं रचयत।\nमञ्जूषा — वाणीपरिष्कारिका, एकता, सर्वतः, सेवा, सुन्दरम्, पूर्वजानाम्, सत्पथे प्रेरयितुम्, विश्वकल्याणाय, त्यागस्य, सन्तोषस्य, विश्वबन्धुत्वविस्तारकम्\n(यथा — वाणीपरिष्कारिका संस्कृत-भाषा भवति।)', answer:{ answerKey:'सत्पथे प्रेरयितुं संस्कृतभाषा समर्था अस्ति।', schoolMethod:'सत्पथे प्रेरयितुं संस्कृतभाषा समर्था अस्ति।' } },
            { id:'q5b', number:'५ (ख)', isHard:false, text:'मञ्जूषायाः पदानि उपयुज्य वाक्यं रचयत।\nमञ्जूषा — वाणीपरिष्कारिका, एकता, सर्वतः, सेवा, सुन्दरम्, पूर्वजानाम्, सत्पथे प्रेरयितुम्, विश्वकल्याणाय, त्यागस्य, सन्तोषस्य, विश्वबन्धुत्वविस्तारकम्\n(यथा — वाणीपरिष्कारिका संस्कृत-भाषा भवति।)', answer:{ answerKey:'विश्वबन्धुत्वस्य विस्तारिका संस्कृतभाषा अस्ति।', schoolMethod:'विश्वबन्धुत्वस्य विस्तारिका संस्कृतभाषा अस्ति।' } },
            { id:'q5c', number:'५ (ग)', isHard:false, text:'मञ्जूषायाः पदानि उपयुज्य वाक्यं रचयत।\nमञ्जूषा — वाणीपरिष्कारिका, एकता, सर्वतः, सेवा, सुन्दरम्, पूर्वजानाम्, सत्पथे प्रेरयितुम्, विश्वकल्याणाय, त्यागस्य, सन्तोषस्य, विश्वबन्धुत्वविस्तारकम्\n(यथा — वाणीपरिष्कारिका संस्कृत-भाषा भवति।)', answer:{ answerKey:'संस्कृतभाषा त्यागस्य सन्तोषस्य च भाषा अस्ति।', schoolMethod:'संस्कृतभाषा त्यागस्य सन्तोषस्य च भाषा अस्ति।' } },
            { id:'q5d', number:'५ (घ)', isHard:false, text:'मञ्जूषायाः पदानि उपयुज्य वाक्यं रचयत।\nमञ्जूषा — वाणीपरिष्कारिका, एकता, सर्वतः, सेवा, सुन्दरम्, पूर्वजानाम्, सत्पथे प्रेरयितुम्, विश्वकल्याणाय, त्यागस्य, सन्तोषस्य, विश्वबन्धुत्वविस्तारकम्\n(यथा — वाणीपरिष्कारिका संस्कृत-भाषा भवति।)', answer:{ answerKey:'विश्वकल्याणस्य निष्ठायुता संस्कृतभाषा अस्ति।', schoolMethod:'विश्वकल्याणस्य निष्ठायुता संस्कृतभाषा अस्ति।' } },
            { id:'q5e', number:'५ (ङ)', isHard:false, text:'मञ्जूषायाः पदानि उपयुज्य वाक्यं रचयत।\nमञ्जूषा — वाणीपरिष्कारिका, एकता, सर्वतः, सेवा, सुन्दरम्, पूर्वजानाम्, सत्पथे प्रेरयितुम्, विश्वकल्याणाय, त्यागस्य, सन्तोषस्य, विश्वबन्धुत्वविस्तारकम्\n(यथा — वाणीपरिष्कारिका संस्कृत-भाषा भवति।)', answer:{ answerKey:'संस्कृतभाषा सर्वतः शान्तिसंस्थापिका अस्ति।', schoolMethod:'संस्कृतभाषा सर्वतः शान्तिसंस्थापिका अस्ति।' } },
            { id:'q5f', number:'५ (च)', isHard:false, text:'मञ्जूषायाः पदानि उपयुज्य वाक्यं रचयत।\nमञ्जूषा — वाणीपरिष्कारिका, एकता, सर्वतः, सेवा, सुन्दरम्, पूर्वजानाम्, सत्पथे प्रेरयितुम्, विश्वकल्याणाय, त्यागस्य, सन्तोषस्य, विश्वबन्धुत्वविस्तारकम्\n(यथा — वाणीपरिष्कारिका संस्कृत-भाषा भवति।)', answer:{ answerKey:'संस्कृतभाषा सत्यनिष्ठा अस्ति।', schoolMethod:'संस्कृतभाषा सत्यनिष्ठा अस्ति।' } },
            { id:'q6a', number:'६ (क)', isHard:false, text:'समस्तपदानां विग्रहं कुरुत — ज्ञानपुञ्जप्रभादर्शकम्', answer:{ answerKey:'ज्ञानपुञ्जस्य प्रभायाः दर्शकम्।', schoolMethod:'यथा — भारतीयैकतासाधकम् → भारतीयैकतायाः साधकम्।\nज्ञानपुञ्जस्य प्रभायाः दर्शकम् ।' } },
            { id:'q6b', number:'६ (ख)', isHard:false, text:'सर्ववाणीपरिष्कारकम्', answer:{ answerKey:'सर्ववाणीनां परिष्कारकम्।', schoolMethod:'सर्ववाणीनां परिष्कारकम् ।' } },
            { id:'q6c', number:'६ (ग)', isHard:false, text:'विश्वबन्धुत्वविस्तारकम्', answer:{ answerKey:'विश्वबन्धुत्वस्य विस्तारकम्।', schoolMethod:'विश्वबन्धुत्वस्य विस्तारकम् ।' } },
            { id:'q6d', number:'६ (घ)', isHard:false, text:'सर्वभूतैकताकारकम्', answer:{ answerKey:'सर्वभूतैकतायाः कारकम्।', schoolMethod:'सर्वभूतैकतायाः कारकम् ।' } },
            { id:'q6e', number:'६ (ङ)', isHard:false, text:'शान्तिसंस्थापकम्', answer:{ answerKey:'शान्तेः संस्थापकम्।', schoolMethod:'शान्तेः संस्थापकम् ।' } },
            { id:'q6f', number:'६ (च)', isHard:false, text:'ज्ञानविज्ञानसम्मेलनम्', answer:{ answerKey:'ज्ञानविज्ञानयोः सम्मेलनम्।', schoolMethod:'ज्ञानविज्ञानयोः सम्मेलनम् ।' } },
            { id:'q7a', number:'७ (क)', isHard:false, text:'प्रदत्तमञ्जूषातः पर्यायपदानि चित्वा रिक्तस्थाने लिखत।\nमञ्जूषा — उल्लासः, किरणः, जगत्, अनुपमा, तेजोराशयः, मानम्\nविद्वांसः __________ भवन्ति।', answer:{ answerKey:'तेजोराशयः', schoolMethod:'तेजोराशयः । विद्वांसः तेजोराशयः भवन्ति।' } },
            { id:'q7b', number:'७ (ख)', isHard:false, text:'सूर्यस्य __________ सर्वेषां प्राणिनां कृते हितकरः भवति।', answer:{ answerKey:'किरणः', schoolMethod:'किरणः । सूर्यस्य किरणः सर्वेषां प्राणिनां कृते हितकराः भवन्ति।' } },
            { id:'q7c', number:'७ (ग)', isHard:false, text:'ईश्वरं स्मृत्वा __________ उपजायते।', answer:{ answerKey:'उल्लासः', schoolMethod:'उल्लासः । ईश्वरं स्मृत्वा उल्लासः उपजायते।' } },
            { id:'q7d', number:'७ (घ)', isHard:false, text:'विद्यायाः __________ अजरं भवति।', answer:{ answerKey:'मानम्', schoolMethod:'मानम् । विद्यायाः मानम् अजरं भवति।' } },
            { id:'q7e', number:'७ (ङ)', isHard:false, text:'प्रकृतेः शोभा __________ विद्यते।', answer:{ answerKey:'अनुपमा', schoolMethod:'अनुपमा । प्रकृतेः शोभा अनुपमा विद्यते।' } },
            { id:'q7f', number:'७ (च)', isHard:false, text:'यत्र __________ एकनीडं भवति।', answer:{ answerKey:'जगत्', schoolMethod:'जगत् । यत्र जगत् एकनीडं भवति।' } },
            { id:'q8', number:'८', isHard:false, text:'मेलनं कुरुत —\n(क) भारतीयैकतायाः? (ख) सत्पथे? (ग) त्यागसन्तोषसेवारूपम्? (घ) ज्ञानपुञ्जप्रभायाः? (ङ) विश्वबन्धुत्वस्य?\nविकल्पाः — १. विस्तारकम् २. साधकम् ३. दर्शकम् ४. प्रेरणादायकम् ५. व्रतम्', answer:{ answerKey:'(क) भारतीयैकतायाः — २. साधकम्\n(ख) सत्पथे — ४. प्रेरणादायकम्\n(ग) त्यागसन्तोषसेवारूपम् — ५. व्रतम्\n(घ) ज्ञानपुञ्जप्रभायाः — ३. दर्शकम्\n(ङ) विश्वबन्धुत्वस्य — १. विस्तारकम्', schoolMethod:'(क) भारतीयैकतायाः → २. साधकम्\n(ख) सत्पथे → ४. प्रेरणादायकम्\n(ग) त्यागसन्तोषसेवारूपम् → ५. व्रतम्\n(घ) ज्ञानपुञ्जप्रभायाः → ३. दर्शकम्\n(ङ) विश्वबन्धुत्वस्य → १. विस्तारकम्' } },
          ]
        }
      ] },
      { id:'ch02', number:2,  title:'सुखस्य मूलं धर्मः धर्मस्य मूलम् अर्थः',               slug:'sukhasya-mulam-dharmah-dharmasya-mulam-arthah', code:'0904sk02', exercises:[
        {
          id: 's1', title: 'अभ्यासाद् जायते सिद्धिः',
          questions: [
            { id:'q1a', number:'१ (क)', isHard:false, text:'एकपदेन उत्तरं लिखत — वास्तविकसुखस्य आधारः कः?', answer:{ answerKey:'धर्मः।', schoolMethod:'धर्मः ।' } },
            { id:'q1b', number:'१ (ख)', isHard:false, text:'कस्य अभावात् स्वकर्तव्यपालनं कठिनं भवति?', answer:{ answerKey:'धनस्य।', schoolMethod:'धनस्य ।' } },
            { id:'q1c', number:'१ (ग)', isHard:false, text:'स्वस्थः आर्थिकव्यवहारः कतिविधः भवति?', answer:{ answerKey:'त्रिविधः।', schoolMethod:'त्रिविधः ।' } },
            { id:'q1d', number:'१ (घ)', isHard:false, text:'कीदृशः आर्थिकव्यवहारः कदापि न करणीयः?', answer:{ answerKey:'अनैतिकः।', schoolMethod:'अनैतिकः ।' } },
            { id:'q1e', number:'१ (ङ)', isHard:false, text:'स्वावलम्बनं कस्य मूलं वर्तते?', answer:{ answerKey:'स्वाभिमानस्य।', schoolMethod:'स्वाभिमानस्य ।' } },
            { id:'q1f', number:'१ (च)', isHard:false, text:'जलबिन्दुनिपातेन क्रमशः किं पूर्यते?', answer:{ answerKey:'घटः।', schoolMethod:'घटः ।' } },
            { id:'q2a', number:'२ (क)', isHard:false, text:'पूर्णवाक्येन उत्तराणि लिखत — “सुखस्य मूलं धर्मः, धर्मस्य मूलम् अर्थः” इतीदं प्रसिद्धं वाक्यं कस्मिन् ग्रन्थे प्राप्यते?', answer:{ answerKey:'इदं वाक्यं कौटिल्यस्य अर्थशास्त्रे प्राप्यते।', schoolMethod:'इदं वाक्यं कौटिल्यस्य अर्थशास्त्रे प्राप्यते ।' } },
            { id:'q2b', number:'२ (ख)', isHard:false, text:'सामान्यजीवने कासाम् आवश्यकतानां पूर्त्यर्थं धनम् आवश्यकम्?', answer:{ answerKey:'सामान्यजीवने अन्नं वस्त्रम् आवासः, शिक्षा इत्यादीनाम् आवश्यकतानां पूर्त्यर्थं धनम् आवश्यकम्।', schoolMethod:'सामान्यजीवने अन्नं वस्त्रम् आवासः, शिक्षा इत्यादीनाम् आवश्यकतानां पूर्त्यर्थं धनम् आवश्यकम् ।' } },
            { id:'q2c', number:'२ (ग)', isHard:false, text:'ब्राह्मे मुहूर्ते कयोः चिन्तनम् आवश्यकम्?', answer:{ answerKey:'ब्राह्मे मुहूर्ते धर्मार्थयोः चिन्तनम् आवश्यकम्।', schoolMethod:'ब्राह्मे मुहूर्ते धर्मार्थयोः चिन्तनम् आवश्यकम् ।' } },
            { id:'q2d', number:'२ (घ)', isHard:false, text:'जनः केन स्वावलम्बी भवति?', answer:{ answerKey:'जनः सञ्चयस्य अभ्यासेन स्वावलम्बी भवति।', schoolMethod:'जनः सञ्चयस्य अभ्यासेन स्वावलम्बी भवति ।' } },
            { id:'q2e', number:'२ (ङ)', isHard:false, text:'लघुलघुसञ्चयः अपि कालान्तरे केन रूपेण वर्धते?', answer:{ answerKey:'लघुलघुसञ्चयः अपि कालान्तरे महत्सम्पत्तिरूपेण वर्धते।', schoolMethod:'लघुलघुसञ्चयः अपि कालान्तरे महत्सम्पत्तिरूपेण वर्धते ।' } },
            { id:'q3a', number:'३ (क)', isHard:false, text:'वाक्येन सह ग्रन्थस्य सम्मेलनं कुरुत — जलबिन्दुनिपातेन क्रमशः पूर्यते घटः।', answer:{ answerKey:'४. चाणक्यनीतिः', schoolMethod:'जलबिन्दुनिपातेन क्रमशः पूर्यते घटः → ४. चाणक्यनीतिः' } },
            { id:'q3b', number:'३ (ख)', isHard:false, text:'ब्राह्मे मुहूर्ते चोत्थाय धर्ममर्थं च चिन्तयेत्।', answer:{ answerKey:'१. गरुडपुराणम्', schoolMethod:'ब्राह्मे मुहूर्ते चोत्थाय धर्ममर्थं च चिन्तयेत् → १. गरुडपुराणम्' } },
            { id:'q3c', number:'३ (ग)', isHard:false, text:'सर्वेषामेव शौचानामर्थशौचं परं स्मृतम्।', answer:{ answerKey:'२. मनुस्मृतिः', schoolMethod:'सर्वेषामेव शौचानामर्थशौचं परं स्मृतम् → २. मनुस्मृतिः' } },
            { id:'q3d', number:'३ (घ)', isHard:false, text:'सुखस्य मूलं धर्मः, धर्मस्य मूलम् अर्थः।', answer:{ answerKey:'३. अर्थशास्त्रम्', schoolMethod:'सुखस्य मूलं धर्मः, धर्मस्य मूलम् अर्थः → ३. अर्थशास्त्रम्' } },
            { id:'q4a', number:'४ (क)', isHard:false, text:'रेखाङ्कितपदमाधृत्य प्रश्ननिर्माणं कुरुत — <u>सुखस्य</u> मूलं धर्मः।', answer:{ answerKey:'कस्य मूलं धर्मः?', schoolMethod:'कस्य मूलं धर्मः? (रेखाङ्कितपदं — सुखस्य)' } },
            { id:'q4b', number:'४ (ख)', isHard:false, text:'दिनस्य आरम्भे <u>धर्मार्थयोः</u> चिन्तनम् आवश्यकम्।', answer:{ answerKey:'कयोः?', schoolMethod:'कयोः चिन्तनम् आवश्यकम्? (रेखाङ्कितपदं — धर्मार्थयोः)' } },
            { id:'q4c', number:'४ (ग)', isHard:false, text:'सन्मार्गेण एव <u>धनार्जनं</u> करणीयम्।', answer:{ answerKey:'किम्?', schoolMethod:'किम् करणीयम्? अथवा किम्? (रेखाङ्कितपदं — धनार्जनम्)' } },
            { id:'q4d', number:'४ (घ)', isHard:false, text:'<u>अनैतिकः</u> आर्थिकव्यवहारः कदापि न करणीयः।', answer:{ answerKey:'कीदृशः?', schoolMethod:'कीदृशः आर्थिकव्यवहारः कदापि न करणीयः? (रेखाङ्कितपदं — अनैतिकः)' } },
            { id:'q4e', number:'४ (ङ)', isHard:false, text:'संकटकाले <u>स्वाभिमानिजनः</u> अन्यजनस्य आर्थिकसहायतां नापेक्षते।', answer:{ answerKey:'कः?', schoolMethod:'कः अन्यजनस्य आर्थिकसहायतां नापेक्षते? (रेखाङ्कितपदं — स्वाभिमानिजनः)' } },
            { id:'q5a', number:'५ (क)', isHard:false, text:'उचितैः पदैः रिक्तस्थानानि पूरयत — लभ् — __________ — लभेते — लभन्ते', answer:{ answerKey:'लभते', schoolMethod:'लभ् → लभते → लभेते → लभन्ते' } },
            { id:'q5b', number:'५ (ख)', isHard:false, text:'अपेक्ष् — अपेक्षते — __________ — अपेक्षन्ते', answer:{ answerKey:'अपेक्षेते', schoolMethod:'अपेक्ष् → अपेक्षते → अपेक्षेते → अपेक्षन्ते' } },
            { id:'q5c', number:'५ (ग)', isHard:false, text:'वर्ध् — __________ — वर्धेते — __________', answer:{ answerKey:'वर्धते, वर्धन्ते', schoolMethod:'वर्ध् → वर्धते → वर्धेते → वर्धन्ते' } },
            { id:'q5d', number:'५ (घ)', isHard:false, text:'सेव् — __________ — __________ — सेवन्ते', answer:{ answerKey:'सेवते, सेवेते', schoolMethod:'सेव् → सेवते → सेवेते → सेवन्ते' } },
            { id:'q5e', number:'५ (ङ)', isHard:false, text:'मोद् — मोदते — __________ — __________', answer:{ answerKey:'मोदेते, मोदन्ते', schoolMethod:'मोद् → मोदते → मोदेते → मोदन्ते' } },
            { id:'q6a', number:'६ (क)', isHard:false, text:'“सुखस्य मूलं धर्मः, धर्मस्य मूलम् अर्थः” इत्यस्य मुख्य आशयः कः अस्ति?', parts:['(१) सुखस्य आधारः केवलम् अर्थः एव।','(२) धर्मस्य आधारः केवलं सुखम् एव।','(३) धर्मस्य आधारः अर्थः, सुखस्य आधारः धर्मः।','(४) सुखं, धर्मः, अर्थः — एतेषां मध्ये सम्बन्धः नास्ति।'], answer:{ answerKey:'३. धर्मस्य आधारः अर्थः, सुखस्य आधारः धर्मः।', schoolMethod:'३. धर्मस्य आधारः अर्थः, सुखस्य आधारः धर्मः ।' } },
            { id:'q6b', number:'६ (ख)', isHard:false, text:'गरुडपुराणे किम् उपदिष्टम् अस्ति?', parts:['(१) रात्रौ धनस्य चिन्तनं करणीयम्।','(२) प्रभाते धर्मार्थयोः चिन्तनं करणीयम्।','(३) केवलं धर्मचिन्तनं करणीयम्।','(४) केवलम् अर्थचिन्तनं करणीयम्।'], answer:{ answerKey:'२. प्रभाते धर्मार्थयोः चिन्तनं करणीयम्।', schoolMethod:'२. प्रभाते धर्मार्थयोः चिन्तनं करणीयम् ।' } },
            { id:'q6c', number:'६ (ग)', isHard:false, text:'“सर्वेषामेव शौचानामर्थशौचं परं स्मृतम्” इत्यस्य तात्पर्यं किम्?', parts:['(१) जलशौचमेव श्रेष्ठम्।','(२) मृद्वारिशौचमेव श्रेष्ठम्।','(३) अर्थशौचं सर्वोपरि, अन्यविधशौचेभ्यः श्रेयः।','(४) शौचस्य आवश्यकता नास्ति।'], answer:{ answerKey:'३. अर्थशौचं सर्वोपरि, अन्यविधशौचेभ्यः श्रेयः।', schoolMethod:'३. अर्थशौचं सर्वोपरि, अन्यविधशौचेभ्यः श्रेयः ।' } },
            { id:'q6d', number:'६ (घ)', isHard:false, text:'छात्रैः क्रियमाणः अपव्ययः कः?', parts:['(१) स्वास्थ्यलाभाय व्ययः।','(२) विद्यार्जनाय व्ययः।','(३) आडम्बरयुक्तः प्रदर्शनात्मकः व्ययः।','(४) आत्मसुरक्षायै व्ययः।'], answer:{ answerKey:'३. आडम्बरयुक्तः प्रदर्शनात्मकः व्ययः।', schoolMethod:'३. आडम्बरयुक्तः प्रदर्शनात्मकः व्ययः ।' } },
            { id:'q6e', number:'६ (ङ)', isHard:false, text:'“जलबिन्दुनिपातेन क्रमशः पूर्यते घटः” इति वाक्यं कः अवदत्?', parts:['(१) बृहस्पतिः','(२) चाणक्यः','(३) मनुः','(४) याज्ञवल्क्यः'], answer:{ answerKey:'२. चाणक्यः', schoolMethod:'२. चाणक्यः ।' } },
          ]
        }
      ] },
      { id:'ch03', number:3,  title:'आत्मवत्सर्वभूतेषु यः पश्यति सः पण्डितः',              slug:'atmavat-sarvabhuteshu-yah-pashyati-sah-panditah', code:'0904sk03', exercises:[
        {
          id: 's1', title: 'अभ्यासाद् जायते सिद्धिः',
          questions: [
            { id:'q1a', number:'१ (क)', isHard:false, text:'अधोलिखितानां प्रश्नानाम् उत्तराणि संस्कृतभाषया लिखत — मातामही कस्य कथां श्रावितवती?', answer:{ answerKey:'मातामही पुण्यश्लोकस्य नामदेवमहाराजस्य कथां श्रावितवती।', schoolMethod:'मातामही पुण्यश्लोकस्य नामदेवमहाराजस्य कथां श्रावितवती ।' } },
            { id:'q1b', number:'१ (ख)', isHard:false, text:'नामदेवस्य गुरुः नामदेवं किम् अध्यापितवान्?', answer:{ answerKey:'नामदेवस्य गुरुः नामदेवं अध्यापितवान् यत्- ‘ईश्वरः न केवलं मन्दिरे भवति, अपि तु सर्वेषु भूतेषु तस्य निवासो भवति। अतः तस्य सर्वात्मकस्य ईश्वरस्य पूजनं कुरु’ इति।', schoolMethod:'नामदेवस्य गुरुः नामदेवं अध्यापितवान् यत्- ‘ईश्वरः न केवलं मन्दिरे भवति, अपि तु सर्वेषु भूतेषु तस्य निवासो भवति । अतः तस्य सर्वात्मकस्य ईश्वरस्य पूजनं कुरु’ इति ।' } },
            { id:'q1c', number:'१ (ग)', isHard:false, text:'नामदेवः कया भावनया धावनं कृतवान्?', answer:{ answerKey:'नामदेवः करुणया भावनया धावनं कृतवान्।', schoolMethod:'नामदेवः करुणया भावनया धावनं कृतवान् ।' } },
            { id:'q1d', number:'१ (घ)', isHard:false, text:'बालकयोः मुखे किमर्थं म्लाने संजाते?', answer:{ answerKey:'अपराधभावनया बालकयोः मुखे म्लाने संजाते।', schoolMethod:'अपराधभावनया बालकयोः मुखे म्लाने संजाते ।' } },
            { id:'q1e', number:'१ (ङ)', isHard:false, text:'कपिलः माधवी च कं सङ्कल्पं कृतवन्तौ?', answer:{ answerKey:'तौ सङ्कल्पं कृतवन्तौ यत् – अस्माकं कायेन वाचा मनसा वा कस्यापि पीडा न भवेत् तथा च कस्यापि पीडां निवारयितुं प्रयतामहे।', schoolMethod:'तौ सङ्कल्पं कृतवन्तौ यत् – अस्माकं कायेन वाचा मनसा वा कस्यापि पीडा न भवेत् तथा च कस्यापि पीडां निवारयितुं प्रयतामहे ।' } },
            { id:'q1f', number:'१ (च)', isHard:false, text:'तं दृष्ट्वा पाषाणखण्डं स्वीकृत्य मारयितुं धावितवन्तौ इति वाक्ये ‘तम्’ इति सर्वनामशब्दः कस्य कृते प्रयुक्तः?', answer:{ answerKey:'‘तम्’ इति सर्वनामशब्दः शुनकस्य कृते प्रयुक्तः।', schoolMethod:'‘तम्’ इति सर्वनामशब्दः शुनकस्य कृते प्रयुक्तः ।' } },
            { id:'q1g', number:'१ (छ)', isHard:false, text:'कपिलः माधवी च कुत्र गतवन्तौ?', answer:{ answerKey:'कपिलः माधवी च अवकाशकाले मातुलगृहं गतवन्तौ।', schoolMethod:'कपिलः माधवी च अवकाशकाले मातुलगृहं गतवन्तौ ।' } },
            { id:'q1h', number:'१ (ज)', isHard:false, text:'‘मातामही तं प्रसङ्गं दृष्टवती, तौ आहूतवती च’ इति वाक्ये ‘तौ’ इति शब्दः कस्यां विभक्तौ अस्ति?', answer:{ answerKey:'‘तौ’ इति शब्दः द्वितीया विभक्तौ अस्ति।', schoolMethod:'‘तौ’ इति शब्दः द्वितीया विभक्तौ अस्ति ।' } },
            { id:'q2a', number:'२ (क)', isHard:false, text:'वाक्यानि भूतकालेन परिवर्त्य पुनः लिखत — नैवेद्यं विग्रहस्य पुरतः स्थापयति।\n(यथा – नामदेवः स्थालिकां स्वीकृत्य मन्दिरं गच्छति। → नामदेवः स्थालिकां स्वीकृत्य मन्दिरं गतवान्।)', answer:{ answerKey:'नैवेद्यं विग्रहस्य पुरतः स्थापितवान्।', schoolMethod:'नैवेद्यं विग्रहस्य पुरतः स्थापितवान् ।' } },
            { id:'q2b', number:'२ (ख)', isHard:false, text:'नेत्रे निमील्य प्रार्थनायाः आरम्भं करोति।', answer:{ answerKey:'नेत्रे निमील्य प्रार्थनायाः आरम्भं कृतवान्।', schoolMethod:'नेत्रे निमील्य प्रार्थनायाः आरम्भं कृतवान् ।' } },
            { id:'q2c', number:'२ (ग)', isHard:false, text:'गुरुः विसोबा तम् अध्यापयति।', answer:{ answerKey:'गुरुः विसोबा तम् अध्यापितवान्।', schoolMethod:'गुरुः विसोबा तम् अध्यापितवान् ।' } },
            { id:'q2d', number:'२ (घ)', isHard:false, text:'अहं शृणोमि।', answer:{ answerKey:'अहं श्रुतवान् / श्रुतवती।', schoolMethod:'अहं श्रुतवान् / श्रुतवती ।' } },
            { id:'q2e', number:'२ (ङ)', isHard:false, text:'सत्पुरुषाः स्वकर्तृत्वेन जन्म सार्थकं कुर्वन्ति।', answer:{ answerKey:'सत्पुरुषाः स्वकर्तृत्वेन जन्म सार्थकं कृतवन्तः।', schoolMethod:'सत्पुरुषाः स्वकर्तृत्वेन जन्म सार्थकं कृतवन्तः ।' } },
            { id:'q2f', number:'२ (च)', isHard:false, text:'नामदेवः शुनकस्य पृष्ठे अनुधावति।', answer:{ answerKey:'नामदेवः शुनकस्य पृष्ठे अनुधावितवान्।', schoolMethod:'नामदेवः शुनकस्य पृष्ठे अनुधावितवान् ।' } },
            { id:'q3a', number:'३ (क)', isHard:false, text:'कथनानि कः / का / कं / कां च प्रति कथयति इति लिखत — कथां श्रोतुम् इच्छतः वा?', answer:{ answerKey:'मातामही — कपिलं माधवीं च प्रति।', schoolMethod:'मातामही — कपिलं माधवीं च प्रति ।' } },
            { id:'q3b', number:'३ (ख)', isHard:false, text:'अहं श्रुतवती यत् तस्य कीर्तने स्वयं देवः पाण्डुरङ्गः नृत्यं कृतवान् इति।', answer:{ answerKey:'माधवी — मातामहीं प्रति।', schoolMethod:'माधवी — मातामहीं प्रति ।' } },
            { id:'q3c', number:'३ (ग)', isHard:false, text:'किं देवेन सह अपि मित्रता सम्भवति?', answer:{ answerKey:'कपिलः — मातामहीं प्रति।', schoolMethod:'कपिलः — मातामहीं प्रति ।' } },
            { id:'q3d', number:'३ (घ)', isHard:false, text:'अतः तस्य सर्वात्मकस्य ईश्वरस्य पूजनं कुरु।', answer:{ answerKey:'गुरुः विसोबा — नामदेवं प्रति।', schoolMethod:'गुरुः विसोबा — नामदेवं प्रति ।' } },
            { id:'q3e', number:'३ (ङ)', isHard:false, text:'नैवेद्यं गृह्यतां देव-भक्तिं मे ह्यचलां कुरु।', answer:{ answerKey:'नामदेवः — देवं प्रति।', schoolMethod:'नामदेवः — देवं प्रति ।' } },
            { id:'q3f', number:'३ (च)', isHard:false, text:'धिक् शुनकम्।', answer:{ answerKey:'कपिलः — मातामहीं प्रति।', schoolMethod:'कपिलः — मातामहीं प्रति ।' } },
            { id:'q3g', number:'३ (छ)', isHard:false, text:'नामदेवस्य कियत् दुःखं जातं स्यात् खलु?', answer:{ answerKey:'माधवी — कपिलं प्रति।', schoolMethod:'माधवी — कपिलं प्रति ।' } },
            { id:'q3h', number:'३ (ज)', isHard:false, text:'किं घृतपात्रम् आधृत्य?', answer:{ answerKey:'कपिलः माधवी च — मातामहीं प्रति।', schoolMethod:'कपिलः माधवी च — मातामहीं प्रति ।' } },
            { id:'q3i', number:'३ (झ)', isHard:false, text:'अद्य अहं ज्ञातवान् यत् सर्वेषु ईश्वरः निवसति इति।', answer:{ answerKey:'कपिलः — मातामहीं प्रति।', schoolMethod:'कपिलः — मातामहीं प्रति ।' } },
            { id:'q3j', number:'३ (ञ)', isHard:false, text:'उत्तीर्णः भवान् परीक्षाम्।', answer:{ answerKey:'पाण्डुरङ्गः — नामदेवं प्रति।', schoolMethod:'पाण्डुरङ्गः — नामदेवं प्रति ।' } },
            { id:'q4a', number:'४ (क)', isHard:false, text:'रेखाङ्कितपदानि आधृत्य प्रश्ननिर्माणं कुरुत — देवः <u>नामदेवं</u> परितः भवति स्म।\n(यथा – पाण्डुरङ्गः नामदेवस्य मित्रम् आसीत्। → पाण्डुरङ्गः कस्य मित्रम् आसीत्?)', answer:{ answerKey:'देवः कं परितः भवति स्म?', schoolMethod:'देवः कं परितः भवति स्म? (रेखाङ्कितपदं — नामदेवं)' } },
            { id:'q4b', number:'४ (ख)', isHard:false, text:'ईश्वरः <u>सर्वेषु भूतेषु</u> निवसति।', answer:{ answerKey:'ईश्वरः केषु निवसति?', schoolMethod:'ईश्वरः केषु निवसति? (रेखाङ्कितपदं — सर्वेषु भूतेषु)' } },
            { id:'q4c', number:'४ (ग)', isHard:false, text:'शुनकः आगत्य मुखे <u>रोटिकां</u> धृत्वा धावितवान्।', answer:{ answerKey:'शुनकः आगत्य मुखे कां धृत्वा धावितवान्?', schoolMethod:'शुनकः आगत्य मुखे कां धृत्वा धावितवान्? (रेखाङ्कितपदं — रोटिकां)' } },
            { id:'q4d', number:'४ (घ)', isHard:false, text:'शुनकस्य स्थाने <u>पाण्डुरङ्गः</u> आविर्भूतवान्।', answer:{ answerKey:'शुनकस्य स्थाने कः आविर्भूतवान्?', schoolMethod:'शुनकस्य स्थाने कः आविर्भूतवान्? (रेखाङ्कितपदं — पाण्डुरङ्गः)' } },
            { id:'q4e', number:'४ (ङ)', isHard:false, text:'आत्मवत् सर्वभूतेषु यः पश्यति स <u>पण्डितः</u>।', answer:{ answerKey:'आत्मवत् सर्वभूतेषु यः पश्यति सः कः?', schoolMethod:'आत्मवत् सर्वभूतेषु यः पश्यति सः कः? (रेखाङ्कितपदं — पण्डितः)' } },
            { id:'q5', number:'५', isHard:false, text:'घटनाक्रमानुसारं लिखत —\n(क) नामदेवः मन्त्रम् उच्चार्य श्रद्धया प्रणम्य नेत्रे उद्घाटितवान्।\n(ख) नामदेवः घृतपात्रम् आधृत्य अनुधावितवान्।\n(ग) नामदेवः नैवेद्यस्थालिकां विग्रहस्य पुरतः स्थापितवान्।\n(घ) शुनकः शुष्करोटिकाम् अपहृत्य पलायितवान्।\n(ङ) शुनकस्य स्थाने पाण्डुरङ्गः आविर्भूतवान्।\n(च) नामदेवः मन्दिरं गतवान्।', answer:{ answerKey:'(च) नामदेवः मन्दिरं गतवान्। (ग) नामदेवः नैवेद्यस्थालिकां विग्रहस्य पुरतः स्थापितवान्। (क) नामदेवः मन्त्रम् उच्चार्य श्रद्धया प्रणम्य नेत्रे उद्घाटितवान्। (घ) शुनकः शुष्करोटिकाम् अपहृत्य पलायितवान्। (ख) नामदेवः घृतपात्रम् आधृत्य अनुधावितवान्। (ङ) शुनकस्य स्थाने पाण्डुरङ्गः आविर्भूतवान्।', schoolMethod:'(च) नामदेवः मन्दिरं गतवान् ।\n(ग) नामदेवः नैवेद्यस्थालिकां विग्रहस्य पुरतः स्थापितवान् ।\n(क) नामदेवः मन्त्रम् उच्चार्य श्रद्धया प्रणम्य नेत्रे उद्घाटितवान् ।\n(घ) शुनकः शुष्करोटिकाम् अपहृत्य पलायितवान् ।\n(ख) नामदेवः घृतपात्रम् आधृत्य अनुधावितवान् ।\n(ङ) शुनकस्य स्थाने पाण्डुरङ्गः आविर्भूतवान् ।' } },
            { id:'q6', number:'६', isHard:false, text:'कोष्ठकेषु दत्तानां पदानाम् उचितां विभक्तिं योजयित्वा अनुच्छेदं पूरयत।\n\nआगच्छन्तु, पायसं कुर्मः। …………. (क्षीर) सह तण्डुलाः पक्वाः। ……….. (शर्करा) विना कथं शक्यते। शीघ्रमेव ……….. (आपण) प्रति गत्वा शर्कराम् आनयतु। ……… (आपण) निकषा वाहनानि तिष्ठन्ति। शर्करा महानसे स्थापिता। ………. (शर्करा) परितः पिपीलिकाः आगताः। पिपीलिकाः अपनीय पायसे शर्करा योजिता। …….. (मधुर) विना पायसं रुचिकरं न भवति। अधुना ……….. (पायस) परितः बालक-बालिकावृन्दं तिष्ठति। धिक् ………. (अन्ये मधुरपदार्थाः) इति एकः वदति, ……. (तत्) विना जीवनम् अपूर्णम् इति अपरः। …….. (पायस) सह एव भोजनं सरसम् इति अन्यः। तेषां वचनानि श्रुत्वा पायसं यच्छन्त्याः अम्बायाः मुखे मन्दहासः विलसति।', answer:{ answerKey:'क्षीरेण, शर्करां, आपणं, आपणं, शर्करां, मधुरं, पायसं, अन्यान् मधुरपदार्थान्, तेन, पायसेन', schoolMethod:'क्रमेण विभक्तियोजनम् —\nक्षीरेण (क्षीर) सह तण्डुलाः पक्वाः।\nशर्करां (शर्करा) विना कथं शक्यते।\nशीघ्रमेव आपणं (आपण) प्रति गत्वा शर्कराम् आनयतु।\nआपणं (आपण) निकषा वाहनानि तिष्ठन्ति।\nशर्करां (शर्करा) परितः पिपीलिकाः आगताः।\nमधुरं (मधुर) विना पायसं रुचिकरं न भवति।\nअधुना पायसं (पायस) परितः बालक-बालिकावृन्दं तिष्ठति।\nधिक् अन्यान् मधुरपदार्थान् (अन्ये मधुरपदार्थाः) इति एकः वदति,\nतेन (तत्) विना जीवनम् अपूर्णम् इति अपरः।\nपायसेन (पायस) सह एव भोजनं सरसम् इति अन्यः ।\nतेषां वचनानि श्रुत्वा पायसं यच्छन्त्याः अम्बायाः मुखे मन्दहासः विलसति।' } },
            { id:'q7', number:'७', isHard:false, text:'अनुच्छेदे स्थूलाक्षरेण दत्तानां क्रियापदानां स्थाने उचितं क्तवतुप्रत्ययान्तरूपं योजयित्वा पुनः लिखत।\n\nकञ्चित् ग्रामं निकषा एका नदी आसीत्। नदी सर्वदा स्वच्छजलम् <b>अददात्</b>। जनाः तस्याः जलं पीत्वा सुखेन <b>अजीवन्</b>। एकः कृषकः तेन जलेन सर्वदा कृषिम् <b>अकरोत्</b>। कालान्तरम् अन्ये कृषकाः अपि तेन जलेन क्षेत्रसेचनम् <b>अकुर्वन्</b>। महिलाः पर्वसमये नदीम् <b>अपूजयन्</b>। एकवारं कश्चित् परिवारः नद्यां मालिन्यानि <b>अक्षिपत्</b>। क्रमशः अन्ये अपि <b>अक्षिपन्</b>। तेन नदी मलिना <b>अभवत्</b>, मीनाः <b>अम्रियन्त</b>। स्त्रियः रोगैः पीडिताः <b>अभवन्</b>। तदा एका शिक्षिता बालिका जलस्य महत्त्वं सर्वान् <b>अवदत्</b>। सा नदीतीरम् आगत्य स्वयं वृक्षम् <b>अरोपयत्</b>। महिलाः अपि ततः प्रेरणां प्राप्य तस्याः साहाय्यम् <b>अकुर्वन्</b>। सर्वे ग्रामवासिनः मिलित्वा नदीम् <b>अशोधयन्</b>। पुनः नदी स्वच्छा जाता निर्मलं जलं च <b>अददात्</b>। ततः आरभ्य वर्षे एकवारं जनाः नदीम् <b>अपूजयन्</b> वृक्षरोपणं च <b>अकुर्वन्</b>।', answer:{ answerKey:'दत्तवती, जीवितवन्तः, कृतवान्, कृतवन्तः, पूजितवत्यः, क्षिप्तवान्, क्षिप्तवन्तः, भूतवती, मृतवन्तः, भूतवत्यः, उक्तवती, रोपितवती, कृतवत्यः, शोधितवन्तः, दत्तवती, पूजितवन्तः, कृतवन्तः', schoolMethod:'कञ्चित् ग्रामं निकषा एका नदी आसीत्।\nनदी सर्वदा स्वच्छजलम् दत्तवती।\nजनाः तस्याः जलं पीत्वा सुखेन जीवितवन्तः।\nएकः कृषकः तेन जलेन सर्वदा कृषिम् कृतवान्।\nकालान्तरम् अन्ये कृषकाः अपि तेन जलेन क्षेत्रसेचनम् कृतवन्तः।\nमहिलाः पर्वसमये नदीम् पूजितवत्यः।\nएकवारं कश्चित् परिवारः नद्यां मालिन्यानि क्षिप्तवान्।\nक्रमशः अन्ये अपि क्षिप्तवन्तः।\nतेन नदी मलिना भूतवती, मीनाः मृतवन्तः।\nस्त्रियः रोगैः पीडिताः भूतवत्यः।\nतदा एका शिक्षिता बालिका जलस्य महत्त्वं सर्वान् उक्तवती।\nसा नदीतीरम् आगत्य स्वयं वृक्षम् रोपितवती।\nमहिलाः अपि ततः प्रेरणां प्राप्य तस्याः साहाय्यम् कृतवत्यः।\nसर्वे ग्रामवासिनः मिलित्वा नदीम् शोधितवन्तः।\nपुनः नदी स्वच्छा जाता निर्मलं जलं च दत्तवती।\nततः आरभ्य वर्षे एकवारं जनाः नदीम् पूजितवन्तः वृक्षरोपणं च कृतवन्तः।' } },
            { id:'q8a', number:'८ (क)', isHard:false, text:'समस्तपदानि पाठात् चित्वा लिखत — घृतस्य पात्रम्, तत्\n(यथा – महान् आत्मा, तेषां → महात्मनाम्)', answer:{ answerKey:'घृतपात्रम्', schoolMethod:'घृतपात्रम् (घृतस्य पात्रम्, तत्)' } },
            { id:'q8b', number:'८ (ख)', isHard:false, text:'पाषाणस्य खण्डः, तम्', answer:{ answerKey:'पाषाणखण्डम्', schoolMethod:'पाषाणखण्डम् (पाषाणस्य खण्डः, तम्)' } },
            { id:'q8c', number:'८ (ग)', isHard:false, text:'प्रियः सुहृद्', answer:{ answerKey:'प्रियसुहृद्', schoolMethod:'प्रियसुहृद् (प्रियः सुहृद्)' } },
            { id:'q8d', number:'८ (घ)', isHard:false, text:'उदरे वेदना', answer:{ answerKey:'उदरवेदना', schoolMethod:'उदरवेदना (उदरे वेदना)' } },
            { id:'q8e', number:'८ (ङ)', isHard:false, text:'स्वीयः व्यवहारः', answer:{ answerKey:'स्वव्यवहारः', schoolMethod:'स्वव्यवहारः (स्वीयः व्यवहारः)' } },
            { id:'q8f', number:'८ (च)', isHard:false, text:'जीवनस्य मूल्यानि', answer:{ answerKey:'जीवनमूल्यानि', schoolMethod:'जीवनमूल्यानि (जीवनस्य मूल्यानि)' } },
            { id:'q8g', number:'८ (छ)', isHard:false, text:'मातुलस्य गृहम्, तत्', answer:{ answerKey:'मातुलगृहम्', schoolMethod:'मातुलगृहम् (मातुलस्य गृहम्, तत्)' } },
            { id:'q8h', number:'८ (ज)', isHard:false, text:'नरेषु रत्नानि इव, तेषाम्', answer:{ answerKey:'नररत्नानाम्', schoolMethod:'नररत्नानाम् (नरेषु रत्नानि इव, तेषाम्)' } },
            { id:'q8i', number:'८ (झ)', isHard:false, text:'स्वीयं कर्तृत्वम्, तेन', answer:{ answerKey:'स्वकर्तृत्वेन', schoolMethod:'स्वकर्तृत्वेन (स्वीयं कर्तृत्वम्, तेन)' } },
            { id:'q8j', number:'८ (ञ)', isHard:false, text:'अपराधस्य भावना, तया', answer:{ answerKey:'अपराधभावनया', schoolMethod:'अपराधभावनया (अपराधस्य भावना, तया)' } },
            { id:'q8k', number:'८ (ट)', isHard:false, text:'गुरोः उपदेशः, तम्', answer:{ answerKey:'गुरूपदेशम्', schoolMethod:'गुरूपदेशम् (गुरोः उपदेशः, तम्)' } },
            { id:'q8l', number:'८ (ठ)', isHard:false, text:'दिने दिने', answer:{ answerKey:'प्रतिदिनम्', schoolMethod:'प्रतिदिनम् (दिने दिने)' } },
            { id:'q8m', number:'८ (ड)', isHard:false, text:'राजा ऋषिः इव, तेषाम्', answer:{ answerKey:'राजर्षीणाम्', schoolMethod:'राजर्षीणाम् (राजा ऋषिः इव, तेषाम्)' } },
          ]
        }
      ] },
      { id:'ch04', number:4,  title:'न खलु वयस्तेजसो हेतुः',                              slug:'na-khalu-vayas-tejaso-hetuh',              code:'0904sk04', exercises:[
        {
          id: 's1', title: 'अभ्यासाद् जायते सिद्धिः',
          questions: [
            { id:'q1a', number:'१ (क)', isHard:false, text:'पूर्णवाक्येन उत्तराणि लिखत — खुदीरामस्य जन्म कुत्र अभवत्?', answer:{ answerKey:'खुदीरामस्य जन्म बङ्गप्रान्तस्य मेदिनीपुरनामके जनपदे मोहोबनी-ग्रामे अभवत्।', schoolMethod:'खुदीरामस्य जन्म बङ्गप्रान्तस्य मेदिनीपुरनामके जनपदे मोहोबनी-ग्रामे अभवत् ।' } },
            { id:'q1b', number:'१ (ख)', isHard:false, text:'खुदीरामः किमर्थं व्यथितः भवति स्म?', answer:{ answerKey:'खुदीरामः देशवासिषु जायमानान् अत्याचारान् दृष्ट्वा व्यथितः भवति स्म।', schoolMethod:'खुदीरामः देशवासिषु जायमानान् अत्याचारान् दृष्ट्वा व्यथितः भवति स्म ।' } },
            { id:'q1c', number:'१ (ग)', isHard:false, text:'सत्येन्द्रनाथः किम् उपदिष्टवान्?', answer:{ answerKey:'सत्येन्द्रनाथः उपदिष्टवान् यत् – “क्रान्तिकार्यं कर्तुं शरीरं वज्रसदृशं दृढं, बुद्धिः असिधारा इव तीक्ष्णा, मनः गङ्गाजलमिव निर्मलं च भवेत्”।', schoolMethod:'सत्येन्द्रनाथः उपदिष्टवान् यत् – “क्रान्तिकार्यं कर्तुं शरीरं वज्रसदृशं दृढं, बुद्धिः असिधारा इव तीक्ष्णा, मनः गङ्गाजलमिव निर्मलं च भवेत्” ।' } },
            { id:'q1d', number:'१ (घ)', isHard:false, text:'खुदीरामः कदा पर्यन्तं पादत्राणं न धरिष्यामि इति प्रतिज्ञातवान्?', answer:{ answerKey:'खुदीरामः प्रतिज्ञातवान् यत् “यावत् भारतम् आङ्ग्लशासनात् मुक्तं न भविष्यति तावत् पादत्राणं न धरिष्यामि”।', schoolMethod:'खुदीरामः प्रतिज्ञातवान् यत् “यावत् भारतम् आङ्ग्लशासनात् मुक्तं न भविष्यति तावत् पादत्राणं न धरिष्यामि” ।' } },
            { id:'q1e', number:'१ (ङ)', isHard:false, text:'किमर्थं न्यायाधीशः आङ्ग्लाः अधिकारिणः च चकिताः?', answer:{ answerKey:'मृत्युदण्डस्य उद्घोषणं श्रुत्वा अपि खुदीरामस्य मुखे भयं दुःखं वा नासीत् प्रत्युत प्रसन्नता, शान्तिः, तृप्तिः, तेजः च आसीत्, तत् दृष्ट्वा ते चकिताः।', schoolMethod:'मृत्युदण्डस्य उद्घोषणं श्रुत्वा अपि खुदीरामस्य मुखे भयं दुःखं वा नासीत् प्रत्युत प्रसन्नता, शान्तिः, तृप्तिः, तेजः च आसीत्, तत् दृष्ट्वा ते चकिताः ।' } },
            { id:'q2a', number:'२ (क)', isHard:false, text:'सत्यम् / असत्यम् इति सूचयत — देशभक्तानां जीवनं राष्ट्राय समर्पितं भवति।', answer:{ answerKey:'सत्यम्', schoolMethod:'सत्यम् ।' } },
            { id:'q2b', number:'२ (ख)', isHard:false, text:'निर्दयः किङ्ग्ज़फोर्ड् बालान् अपि दण्डयति स्म।', answer:{ answerKey:'सत्यम्', schoolMethod:'सत्यम् ।' } },
            { id:'q2c', number:'२ (ग)', isHard:false, text:'खुदीरामस्य आक्रमणेन किङ्ग्ज़फोर्ड् मृतः।', answer:{ answerKey:'असत्यम्', schoolMethod:'असत्यम् ।' } },
            { id:'q2d', number:'२ (घ)', isHard:false, text:'खुदीरामः किङ्ग्ज़फोर्ड्-महोदयस्य रथस्य उपरि विस्फोटकं क्षिप्तवान्।', answer:{ answerKey:'सत्यम्', schoolMethod:'सत्यम् ।' } },
            { id:'q2e', number:'२ (ङ)', isHard:false, text:'खुदीरामः बालानां सङ्घटनं कृत्वा पदयात्राम् आयोजयति स्म।', answer:{ answerKey:'सत्यम्', schoolMethod:'सत्यम् ।' } },
            { id:'q3a', number:'३ (क)', isHard:false, text:'संवत्सराणां शब्दानाम् अङ्कैः सह मेलनं कुरुत — सप्तचत्वारिंशदधिक-नवदशशततमं वर्षम्', answer:{ answerKey:'३. १९४७', schoolMethod:'सप्तचत्वारिंशदधिक-नवदशशततमं वर्षम् → १९४७ (१८९९ + ४७ + १ = १९४७)' } },
            { id:'q3b', number:'३ (ख)', isHard:false, text:'अष्टाधिक-नवदशशततमं वर्षम्', answer:{ answerKey:'४. १९०८', schoolMethod:'अष्टाधिक-नवदशशततमं वर्षम् → १९०८' } },
            { id:'q3c', number:'३ (ग)', isHard:false, text:'पञ्चाशदुत्तर-नवदशशततमं वर्षम्', answer:{ answerKey:'५. १९५०', schoolMethod:'पञ्चाशदुत्तर-नवदशशततमं वर्षम् → १९५०' } },
            { id:'q3d', number:'३ (घ)', isHard:false, text:'पञ्चाधिक-नवदशशततमं वर्षम्', answer:{ answerKey:'१. १९०५', schoolMethod:'पञ्चाधिक-नवदशशततमं वर्षम् → १९०५' } },
            { id:'q3e', number:'३ (ङ)', isHard:false, text:'नवाशीत्यधिक-अष्टादशशततमं वर्षम्', answer:{ answerKey:'२. १८८९', schoolMethod:'नवाशीत्यधिक-अष्टादशशततमं वर्षम् → १८८९' } },
            { id:'q4', number:'४', isHard:false, text:'अधः प्रदत्तानि पदानि आधृत्य चित्रं दृष्ट्वा पञ्च वाक्यानि लिखत —\nपदानि — उद्यानं, गृहाणि, पक्षिणः, पुष्पाणि, स्वच्छता, द्विचक्रिका, पर्वतः, वृक्षाः, सूर्यः, मेघाः।', answer:{ answerKey:'(क) एतत् एकं सुन्दरम् उद्यानं अस्ति, अत्र सूर्यः उदयति, गगने मेघाः पक्षिणः च सन्ति।\n(ख) उद्याने एकः बालकः द्विचक्रिकां चालयति, अन्ये केचन बालकाः पादकन्दुकेन क्रीडन्ति।\n(ग) एका बालिका विशेषे आसने उपविष्टा बालकानां क्रीडां पश्यति।\n(घ) दूरे पर्वतः, वृक्षाः, गृहाणि च दृश्यन्ते, तत्र जलप्रपातः अपि अस्ति।\n(ङ) उद्याने पुष्पाणि विकसन्ति, सर्वत्र स्वच्छता दृश्यते।', schoolMethod:'(क) एतत् एकं सुन्दरम् उद्यानं अस्ति, अत्र सूर्यः उदयति, गगने मेघाः पक्षिणः च सन्ति।\n(ख) उद्याने एकः बालकः द्विचक्रिकां चालयति, अन्ये केचन बालकाः पादकन्दुकेन क्रीडन्ति।\n(ग) एका बालिका विशेषे आसने उपविष्टा बालकानां क्रीडां पश्यति।\n(घ) दूरे पर्वतः, वृक्षाः, गृहाणि च दृश्यन्ते, तत्र जलप्रपातः अपि अस्ति।\n(ङ) उद्याने पुष्पाणि विकसन्ति, सर्वत्र स्वच्छता दृश्यते।' } },
            { id:'q5a', number:'५ (क)', isHard:false, text:'सन्धिच्छेदं कुरुत — इत्यादयः', answer:{ answerKey:'इति + आदयः', schoolMethod:'इत्यादयः = इति + आदयः' } },
            { id:'q5b', number:'५ (ख)', isHard:false, text:'सर्वेऽपि', answer:{ answerKey:'सर्वे + अपि', schoolMethod:'सर्वेऽपि = सर्वे + अपि' } },
            { id:'q5c', number:'५ (ग)', isHard:false, text:'कश्चित्', answer:{ answerKey:'कः + चित्', schoolMethod:'कश्चित् = कः + चित्' } },
            { id:'q5d', number:'५ (घ)', isHard:false, text:'प्रत्येकम्', answer:{ answerKey:'प्रति + एकम्', schoolMethod:'प्रत्येकम् = प्रति + एकम्' } },
            { id:'q5e', number:'५ (ङ)', isHard:false, text:'वयस्तेजसः', answer:{ answerKey:'वयः + तेजसः', schoolMethod:'वयस्तेजसः = वयः + तेजसः' } },
            { id:'q5f', number:'५ (च)', isHard:false, text:'अचिरादेव', answer:{ answerKey:'अचिरात् + एव', schoolMethod:'अचिरादेव = अचिरात् + एव' } },
            { id:'q6a', number:'६ (क)', isHard:false, text:'विग्रहवाक्यं दृष्ट्वा पाठ्यपुस्तकात् समस्तपदानि चित्वा पूरयत — देशस्य भक्ताः', answer:{ answerKey:'देशभक्ताः', schoolMethod:'देशस्य भक्ताः → देशभक्ताः' } },
            { id:'q6b', number:'६ (ख)', isHard:false, text:'बालः च क्रान्तिवीरः च', answer:{ answerKey:'बालक्रान्तिवीरः', schoolMethod:'बालः च क्रान्तिवीरः च → बालक्रान्तिवीरः' } },
            { id:'q6c', number:'६ (ग)', isHard:false, text:'वज्रेण सदृशम्', answer:{ answerKey:'वज्रसदृशम्', schoolMethod:'वज्रेण सदृशम् → वज्रसदृशम्' } },
            { id:'q6d', number:'६ (घ)', isHard:false, text:'असेः धारा', answer:{ answerKey:'असिधारा', schoolMethod:'असेः धारा → असिधारा' } },
            { id:'q6e', number:'६ (ङ)', isHard:false, text:'मृत्युः एव दण्डः', answer:{ answerKey:'मृत्युदण्डः', schoolMethod:'मृत्युः एव दण्डः → मृत्युदण्डः' } },
            { id:'q6f', number:'६ (च)', isHard:false, text:'न साधारणः', answer:{ answerKey:'असाधारणः', schoolMethod:'न साधारणः → असाधारणः' } },
            { id:'q6g', number:'६ (छ)', isHard:false, text:'निर्गता दया यस्मात् सः', answer:{ answerKey:'निर्दयः', schoolMethod:'निर्गता दया यस्मात् सः → निर्दयः' } },
            { id:'q7a', number:'७ (क)', isHard:false, text:'वाक्यानि सूचनानुसारं परिवर्तयत — वन्दे मातरम् इत्यादयः घोषणाः भवन्ति स्म। (लङ्-लकारः)\n(यथा – खुदीरामः हुतात्मा जातः। → खुदीरामः हुतात्मा अजायत।)', answer:{ answerKey:'वन्दे मातरम् इत्यादयः घोषणाः अभवन्।', schoolMethod:'वन्दे मातरम् इत्यादयः घोषणाः अभवन् ।' } },
            { id:'q7b', number:'७ (ख)', isHard:false, text:'सत्येन्द्रनाथः खुदीरामम् उपादिशत्। (क्तवतु-प्रत्ययः)', answer:{ answerKey:'सत्येन्द्रनाथः खुदीरामम् उपदिष्टवान्।', schoolMethod:'सत्येन्द्रनाथः खुदीरामम् उपदिष्टवान् ।' } },
            { id:'q7c', number:'७ (ग)', isHard:false, text:'सः नवमीं कक्षां पूर्णां कर्तुं न शक्तवान्। (लङ्-लकारः)', answer:{ answerKey:'सः नवमीं कक्षां पूर्णां कर्तुं न अशक्नोत्।', schoolMethod:'सः नवमीं कक्षां पूर्णां कर्तुं न अशक्नोत् ।' } },
            { id:'q7d', number:'७ (घ)', isHard:false, text:'क्रान्तिवीराः आङ्ग्लानां मनसि आतङ्कम् अजनयन्। (स्म)', answer:{ answerKey:'क्रान्तिवीराः आङ्ग्लानां मनसि आतङ्कं जनयन्ति स्म।', schoolMethod:'क्रान्तिवीराः आङ्ग्लानां मनसि आतङ्कं जनयन्ति स्म ।' } },
            { id:'q7e', number:'७ (ङ)', isHard:false, text:'प्रफुल्लः भुशुण्ड्या गोलिकाप्रहारं कृतवान्। (लङ्-लकारः)', answer:{ answerKey:'प्रफुल्लः भुशुण्ड्या गोलिकाप्रहारम् अकरोत्।', schoolMethod:'प्रफुल्लः भुशुण्ड्या गोलिकाप्रहारम् अकरोत् ।' } },
            { id:'q8a', number:'८ (क)', isHard:false, text:'चित्-प्रत्ययान्तपदानि प्रयुज्य रिक्तस्थाने पूर्णवाक्यं लिखत — बालकः गच्छति।\nमञ्जूषा – कश्चित्, काचित्, किञ्चित्, कुत्रचित्, कदाचित्।', answer:{ answerKey:'कश्चित् बालकः गच्छति।', schoolMethod:'कश्चित् बालकः गच्छति ।' } },
            { id:'q8b', number:'८ (ख)', isHard:false, text:'बालिका गच्छति।', answer:{ answerKey:'काचित् बालिका गच्छति।', schoolMethod:'काचित् बालिका गच्छति ।' } },
            { id:'q8c', number:'८ (ग)', isHard:false, text:'फलं खादतु।', answer:{ answerKey:'किञ्चित् फलं खादतु।', schoolMethod:'किञ्चित् फलं खादतु ।' } },
            { id:'q8d', number:'८ (घ)', isHard:false, text:'लेखनी लुप्ता।', answer:{ answerKey:'कुत्रचित् लेखनी लुप्ता।', schoolMethod:'कुत्रचित् लेखनी लुप्ता ।' } },
            { id:'q8e', number:'८ (ङ)', isHard:false, text:'सः आगच्छेत्।', answer:{ answerKey:'कदाचित् सः आगच्छेत्।', schoolMethod:'कदाचित् सः आगच्छेत् ।' } },
          ]
        },
        {
          id: 's2', title: 'स्वाध्यायान्मा प्रमदः',
          questions: [
            { id:'q1a', number:'१ (क)', isHard:false, text:'युगलपदानि (यदा-तदा, यथा-तथा, यद्यपि-तथापि) प्रयुज्य रिक्तस्थानानि पूरयत — सुभाषचन्द्रः वदति ………… भवन्तः मह्यं रुधिरं यच्छन्तु अहं भवद्भ्यः स्वातन्त्र्यं प्रयच्छामि …………।', answer:{ answerKey:'यदा, तदा', schoolMethod:'सुभाषचन्द्रः वदति यदा भवन्तः मह्यं रुधिरं यच्छन्तु तदा अहं भवद्भ्यः स्वातन्त्र्यं प्रयच्छामि ।' } },
            { id:'q1b', number:'१ (ख)', isHard:false, text:'……….. अर्जुनः भीष्मद्रोणादीन् अपश्यत् ………. शोकं प्राप्नोत्।', answer:{ answerKey:'यदा, तदा', schoolMethod:'यदा अर्जुनः भीष्मद्रोणादीन् अपश्यत् तदा शोकं प्राप्नोत् ।' } },
            { id:'q1c', number:'१ (ग)', isHard:false, text:'श्रीरामः भरतम् उक्तवान् ……… जननी जन्मभूमिश्च स्वर्गादपि गरीयसी …………।', answer:{ answerKey:'यथा, तथा', schoolMethod:'श्रीरामः भरतम् उक्तवान् यथा जननी जन्मभूमिश्च स्वर्गादपि गरीयसी तथा ।' } },
            { id:'q1d', number:'१ (घ)', isHard:false, text:'…………… भरतः अयोध्यां प्राप्तवान् ……………. श्रीरामः तत्र नासीत्।', answer:{ answerKey:'यदा, तदा', schoolMethod:'यदा भरतः अयोध्यां प्राप्तवान् तदा श्रीरामः तत्र नासीत् ।' } },
            { id:'q1e', number:'१ (ङ)', isHard:false, text:'……….. खुदीरामाय मृत्युदण्डः उद्घोषितः। ………….. सः प्रसन्नवदनः आसीत्।', answer:{ answerKey:'यद्यपि, तथापि', schoolMethod:'यद्यपि खुदीरामाय मृत्युदण्डः उद्घोषितः। तथापि सः प्रसन्नवदनः आसीत् ।' } },
            { id:'q1f', number:'१ (च)', isHard:false, text:'………….. वृष्टिः भवति …………. कृषकाः सन्तुष्टाः भवन्ति।', answer:{ answerKey:'यदा, तदा', schoolMethod:'यदा वृष्टिः भवति तदा कृषकाः सन्तुष्टाः भवन्ति ।' } },
            { id:'q1g', number:'१ (छ)', isHard:false, text:'………….. खुदीरामः बालः …………. सः देशकार्यं कृतवान्।', answer:{ answerKey:'यद्यपि, तथापि', schoolMethod:'यद्यपि खुदीरामः बालः तथापि सः देशकार्यं कृतवान् ।' } },
            { id:'q1h', number:'१ (ज)', isHard:false, text:'……….. कार्यं करोति ………. फलं प्राप्नोति।', answer:{ answerKey:'यथा, तथा', schoolMethod:'यथा कार्यं करोति तथा फलं प्राप्नोति ।' } },
            { id:'q1i', number:'१ (झ)', isHard:false, text:'प्रफुल्ल-खुदीरामाभ्यां ……….. विस्फोटकं प्रक्षिप्तम् ………… किङ्ग्ज़फोर्डः न मृतः।', answer:{ answerKey:'यद्यपि, तथापि', schoolMethod:'यद्यपि प्रफुल्ल-खुदीरामाभ्यां विस्फोटकं प्रक्षिप्तम् तथापि किङ्ग्ज़फोर्डः न मृतः ।' } },
            { id:'q1j', number:'१ (ञ)', isHard:false, text:'……… अध्ययनं सुदृढं भवति। ………. ज्ञानं विकसितं भवति।', answer:{ answerKey:'यदा, तदा', schoolMethod:'यदा अध्ययनं सुदृढं भवति तदा ज्ञानं विकसितं भवति ।' } },
            { id:'q1k', number:'१ (ट)', isHard:false, text:'……….. खुदीरामः आङ्ग्लानां हस्तगतः ………. सः ततः बहिरागतः।', answer:{ answerKey:'यद्यपि, तथापि', schoolMethod:'यद्यपि खुदीरामः आङ्ग्लानां हस्तगतः तथापि सः ततः बहिरागतः ।' } },
          ]
        },
        {
          id: 's3', title: 'यस्तु क्रियावान् मनुजः स विद्वान्',
          questions: [
            { id:'q1', number:'१', isHard:false, text:'क्रियाकलापः — भगतसिंहः, मङ्गलपाण्डे, चन्द्रशेखरः, लक्ष्मीबाई, बालगङ्गाधरतिलकः इत्येतेषां क्रान्तिवीराणां जीवनचरितं संगृह्य ततः एकां घटनां कक्षायां वदत।', answer:{ answerKey:'क्रियाकलापः (छात्रैः स्वयं करणीयः)', schoolMethod:'यह एक आत्म-अभ्यास प्रश्न है — छात्र उक्त क्रान्तिवीरों के जीवनचरित से एक घटना चुनकर कक्षा में प्रस्तुत करेंगे।' } },
            { id:'q2', number:'२', isHard:false, text:'पाठे विद्यमानानि अव्ययपदानि संगृह्य दश (१०) वाक्यानि रचयत।', answer:{ answerKey:'१. च – देशाय स्वातन्त्र्यं प्रदातुं कियन्तः ज्ञाताः अज्ञाताः च क्रान्तिवीराः आहुतिरूपेण समर्पितवन्तः।\n२. इति – तस्य जनकस्य नाम त्रैलोक्यनाथः इति आसीत्।\n३. एव – खुदीरामस्य बाल्यकाले एव तस्य पितरौ दिवङ्गतौ।\n४. अतः – अतः तस्य अग्रजया अपरूपादेव्या एव खुदीरामस्य पालनं पोषणं च कृतम्।\n५. यद्यपि – यद्यपि खुदीरामः तस्मिन् समये केवलं पञ्चदशवर्षीयः तथापि सः जनान्दोलने कूर्दितः।\n६. तथापि – यद्यपि सः किङ्ग्जफोर्ड् महोदयस्य रथः आसीत्, तथापि तस्मिन् सः नासीदेव।\n७. अत्र – खुदीरामस्य जीवनवृत्तान्तः संक्षेपेण अत्र वर्णितः अस्ति।\n८. कदाचित् – कदाचित् खुदीरामः पत्रकवितरणसमये आङ्ग्लानां हस्तगतः जातः।\n९. यदा – तस्य स्थानान्तरणं यदा मुज़फ़्फ़रनगरे जातं तदा ‘सः हन्तव्यः’ इति निश्चितम्।\n१०. तदा – तस्य स्थानान्तरणं यदा मुज़फ़्फ़रनगरे जातं तदा सः हन्तव्यः इति सशस्त्रक्रान्तिवीरमण्डलेन निश्चितम्।', schoolMethod:'१. च – देशाय स्वातन्त्र्यं प्रदातुं कियन्तः ज्ञाताः अज्ञाताः च क्रान्तिवीराः आहुतिरूपेण समर्पितवन्तः।\n२. इति – तस्य जनकस्य नाम त्रैलोक्यनाथः इति आसीत्।\n३. एव – खुदीरामस्य बाल्यकाले एव तस्य पितरौ दिवङ्गतौ।\n४. अतः – अतः तस्य अग्रजया अपरूपादेव्या एव खुदीरामस्य पालनं पोषणं च कृतम्।\n५. यद्यपि – यद्यपि खुदीरामः तस्मिन् समये केवलं पञ्चदशवर्षीयः तथापि सः जनान्दोलने कूर्दितः।\n६. तथापि – यद्यपि सः किङ्ग्जफोर्ड् महोदयस्य रथः आसीत्, तथापि तस्मिन् सः नासीदेव।\n७. अत्र – खुदीरामस्य जीवनवृत्तान्तः संक्षेपेण अत्र वर्णितः अस्ति।\n८. कदाचित् – कदाचित् खुदीरामः पत्रकवितरणसमये आङ्ग्लानां हस्तगतः जातः।\n९. यदा – तस्य स्थानान्तरणं यदा मुज़फ़्फ़रनगरे जातं तदा ‘सः हन्तव्यः’ इति निश्चितम्।\n१०. तदा – तस्य स्थानान्तरणं यदा मुज़फ़्फ़रनगरे जातं तदा सः हन्तव्यः इति सशस्त्रक्रान्तिवीरमण्डलेन निश्चितम्।' } },
            { id:'q3', number:'३', isHard:false, text:'क्रियाकलापः — खुदीरामस्य जन्म नवाशीत्यधिके अष्टादशशततमे वर्षे (1889) दिसम्बरमासस्य तृतीये दिनाङ्के अभवत्। एवंप्रकारेण स्वविषये लिखन्तु।\n(क) मम जन्म ……………………………………..\n(ख) पितुः जन्म …………………………………….\n(ग) मातुः जन्म ………………………………………\n(घ) भ्रातुः जन्म ………………………………………\n(ङ) भगिन्याः जन्म …………………………………..', answer:{ answerKey:'क्रियाकलापः (छात्रैः स्वयं करणीयः)', schoolMethod:'यह एक आत्म-अभ्यास प्रश्न है — छात्र अपने, पिता, माता, भ्राता एवं भगिनी के जन्म को उपर्युक्त शैली (संवत्सर + मास + दिनाङ्क) में संस्कृत में लिखेंगे।' } },
            { id:'q4', number:'४', isHard:false, text:'पारा-अलम्पिक स्पर्धायां कस्यापि एकस्य यशस्विप्रतिभागिनः विषये शिक्षकस्य पुरतः कथां श्रावयत।', answer:{ answerKey:'छात्राः संकेतम् — देवेन्द्र झाझड़िया', schoolMethod:'नमूना उत्तर —\nदेवेन्द्र झाझड़िया महोदयः एकः प्रसिद्धः भारतीयः पारा-अलम्पिक क्रीडकः अस्ति। सः भालाफेंक-क्रीडायां द्विवारं सुवर्णपदकं प्राप्तवान्। सः राजस्थानराज्यस्य निवासी अस्ति। तस्य हस्ते समस्या आसीत्, परन्तु सः स्वस्य आत्मबलेन कठिनपरिश्रमेण च विश्वस्तरे भारतस्य नाम प्रकाशितवान्। सः पद्मश्री, खेलरत्न इत्यादिभिः पुरस्कारैः सम्मानितः अस्ति।' } },
            { id:'q5', number:'५', isHard:false, text:'नृत्यसङ्गीतादिक्षेत्रेषु कस्यापि एकस्य जनप्रियस्य कलाकारस्य विषये पञ्चवाक्यानि लिखित्वा शिक्षकान् दर्शयत।', answer:{ answerKey:'छात्राः संकेतम् — पण्डित बिरजूमहाराजः', schoolMethod:'नमूना उत्तर — पण्डित बिरजूमहाराजः\n१. पण्डित बिरजूमहाराजः भारतस्य सुप्रसिद्धः कथकनर्तकः आसीत्।\n२. सः लखनऊ ‘कालका-बिन्दादीन’ घराने इत्यस्य मुख्यांशः आसीत्।\n३. बिरजूमहाराजः न केवलं नर्तकः, अपितु उत्तमः गायकः अपि आसीत्।\n४. सः भारतीयशास्त्रीयनृत्यस्य प्रचाराय विश्वे सर्वत्र कार्यं कृतवान्।\n५. सः ‘पद्मविभूषण’ इति पुरस्कारेण सम्मानितः अभवत्।' } },
          ]
        },
        ] },
      { id:'ch05', number:5,  title:'एषा सा कृतकबुद्धिः मानवबुद्धेः सहकरी',                slug:'esha-sa-kritakabuddhih-manavabuddheh-sahakari', code:'0904sk05', exercises:[
        {
          id: 's1', title: 'अभ्यासाद् जायते सिद्धिः',
          questions: [
            { id:'q1a', number:'१ (क)', isHard:false, text:'पाठस्य आधारेण पूर्णवाक्येन उत्तराणि लिखत — कृतकबुद्धिः का अस्ति?', answer:{ answerKey:'मनुष्यनिर्मिता बुद्धिः या यन्त्रेषु मानवबुद्धिवत् कार्यं करोति कृतकबुद्धिः अस्ति।', schoolMethod:'मनुष्यनिर्मिता बुद्धिः या यन्त्रेषु मानवबुद्धिवत् कार्यं करोति कृतकबुद्धिः अस्ति ।' } },
            { id:'q1b', number:'१ (ख)', isHard:false, text:'अध्यापकः कृतकबुद्धेः कानि उदाहरणानि उक्तवान्?', answer:{ answerKey:'चैट-जीपीटी, सिरि, एलेक्सा, गूगल मानचित्रं, जेमिनि, मेटा-कृतकबुद्धिः, परप्लेक्सिटि च इत्यादयः अध्यापकः कृतकबुद्धेः उदाहरणानि उक्तवान्।', schoolMethod:'चैट-जीपीटी, सिरि, एलेक्सा, गूगल मानचित्रं, जेमिनि, मेटा-कृतकबुद्धिः, परप्लेक्सिटि च इत्यादयः अध्यापकः कृतकबुद्धेः उदाहरणानि उक्तवान् ।' } },
            { id:'q1c', number:'१ (ग)', isHard:false, text:'यन्त्राणि कथं शिक्ष्यन्ते?', answer:{ answerKey:'कृतकबुद्धिः यन्त्रं दत्तांशमाध्यमेन शिक्षणं करोति।', schoolMethod:'कृतकबुद्धिः यन्त्रं दत्तांशमाध्यमेन शिक्षणं करोति ।' } },
            { id:'q1d', number:'१ (घ)', isHard:false, text:'‘डेटासेट्’ केषां पाठशाला अस्ति?', answer:{ answerKey:'‘डेटासेट्’ यन्त्राणां पाठशाला अस्ति।', schoolMethod:'‘डेटासेट्’ यन्त्राणां पाठशाला अस्ति ।' } },
            { id:'q1e', number:'१ (ङ)', isHard:false, text:'कृतकबुद्धिः कुत्र प्रयुज्यते?', answer:{ answerKey:'कृतकबुद्धिः शिक्षाक्षेत्रे, चिकित्साक्षेत्रे, कृषिक्षेत्रे, न्यायालये, सञ्चारे, कलासङ्गीतक्षेत्रे, मनोरञ्जनादिषु क्षेत्रेषु प्रयुज्यते।', schoolMethod:'कृतकबुद्धिः शिक्षाक्षेत्रे, चिकित्साक्षेत्रे, कृषिक्षेत्रे, न्यायालये, सञ्चारे, कलासङ्गीतक्षेत्रे, मनोरञ्जनादिषु क्षेत्रेषु प्रयुज्यते ।' } },
            { id:'q1f', number:'१ (च)', isHard:false, text:'शिक्षायां कृतकबुद्धेः उपयोगः कथं भवति?', answer:{ answerKey:'दीक्षा, स्वयं सर्वेषां कृते कृतकबुद्धिः, पी. एम. ईविद्या, संशयनिवारणार्थं चैट्बौट्, भाषानुवादोपकरणानि च शिक्षाक्षेत्रे शिक्ष्यन्ते।', schoolMethod:'दीक्षा, स्वयं सर्वेषां कृते कृतकबुद्धिः, पी. एम. ईविद्या, संशयनिवारणार्थं चैट्बौट्, भाषानुवादोपकरणानि च शिक्षाक्षेत्रे शिक्ष्यन्ते ।' } },
            { id:'q1g', number:'१ (छ)', isHard:false, text:'यदि अशुद्धदत्तांशः दीयते तर्हि का समस्या भवति?', answer:{ answerKey:'यदि अशुद्धदत्तांशः दीयते तर्हि कृतकबुद्धिः अपि त्रुटिं करोति।', schoolMethod:'यदि अशुद्धदत्तांशः दीयते तर्हि कृतकबुद्धिः अपि त्रुटिं करोति ।' } },
            { id:'q1h', number:'१ (ज)', isHard:false, text:'कृतकबुद्धेः दुरुपयोगेन कीदृशं भयम् अस्ति?', answer:{ answerKey:'कृतकबुद्धेः दुरुपयोगेन महत् भयम् अस्ति। अद्यत्वे अस्य दुरुपयोगेन अनेके साइबर्-अपराधाः समाजेषु भवन्ति।', schoolMethod:'कृतकबुद्धेः दुरुपयोगेन महत् भयम् अस्ति। अद्यत्वे अस्य दुरुपयोगेन अनेके साइबर्-अपराधाः समाजेषु भवन्ति ।' } },
            { id:'q1i', number:'१ (झ)', isHard:false, text:'‘कृतकबुद्धिः मित्रं भवेत्, न भवेत् स्वामी’ इति वाक्यस्य कः अर्थः?', answer:{ answerKey:'अस्य वाक्यस्य अर्थः अस्ति यत् अस्य प्रयोगः विवेकपूर्णं कर्तव्यः। यथा सा मानवहिताय कार्यं करोतु।', schoolMethod:'‘कृतकबुद्धिः मित्रं भवेत्, न भवेत् स्वामी’ अस्य वाक्यस्य अर्थः अस्ति यत् अस्य प्रयोगः विवेकपूर्णं कर्तव्यः। यथा सा मानवहिताय कार्यं करोतु।' } },
            { id:'q2a', number:'२ (क)', isHard:false, text:'तन्त्रांशानां कार्याणि विचिन्त्य यथोचितं विकल्पं चिनुत — चैट-जीपीटी (Chat-GPT)', answer:{ answerKey:'४. संवादयन्त्रम्', schoolMethod:'चैट-जीपीटी → संवादयन्त्रम्' } },
            { id:'q2b', number:'२ (ख)', isHard:false, text:'डीप्-फेक् (Deepfake)', answer:{ answerKey:'७. मिथ्याचित्रस्य निर्माणम्', schoolMethod:'डीप्-फेक् → मिथ्याचित्रस्य निर्माणम्' } },
            { id:'q2c', number:'२ (ग)', isHard:false, text:'शिक्षकः', answer:{ answerKey:'१. नैतिकतायाः शिक्षां करोति', schoolMethod:'शिक्षकः → नैतिकतायाः शिक्षां करोति' } },
            { id:'q2d', number:'२ (घ)', isHard:false, text:'एलेक्सा (Alexa)', answer:{ answerKey:'६. गीतं गायति, दीपं प्रकाशितं करोति च', schoolMethod:'एलेक्सा → गीतं गायति, दीपं प्रकाशितं करोति च' } },
            { id:'q2e', number:'२ (ङ)', isHard:false, text:'डेटासेट् (Dataset)', answer:{ answerKey:'९. यन्त्रपाठशालायाः नाम', schoolMethod:'डेटासेट् → यन्त्रपाठशालायाः नाम' } },
            { id:'q2f', number:'२ (च)', isHard:false, text:'दीक्षा (DIKSHA)', answer:{ answerKey:'२. ए. आई. आधारित-शिक्षाप्रणाली', schoolMethod:'दीक्षा → ए. आई. आधारित शिक्षाप्रणाली' } },
            { id:'q2g', number:'२ (छ)', isHard:false, text:'अपूर्वानुमेय-नियन्त्रणम् (Predictive Policing)', answer:{ answerKey:'१०. अपराधशमनाय प्रयोगः', schoolMethod:'अपूर्वानुमेय-नियन्त्रणम् → अपराधशमनाय प्रयोगः' } },
            { id:'q2h', number:'२ (ज)', isHard:false, text:'गूगल मानचित्रं (Google Maps)', answer:{ answerKey:'३. पथनिर्देशनं करोति', schoolMethod:'गूगल मानचित्रं → पथनिर्देशनं करोति' } },
            { id:'q2i', number:'२ (झ)', isHard:false, text:'पूर्वग्रहः', answer:{ answerKey:'५. पक्षपातयुक्तं प्रशिक्षणफलम्', schoolMethod:'पूर्वग्रहः → पक्षपातयुक्तं प्रशिक्षणफलम्' } },
            { id:'q2j', number:'२ (ञ)', isHard:false, text:'दॅल्ल्-ई (DALL-E)', answer:{ answerKey:'८. चित्रोत्पादनाय ए.आई. अनुप्रयोगः', schoolMethod:'दॅल्ल्-ई → चित्रोत्पादनाय ए.आई. अनुप्रयोगः' } },
            { id:'q3a', number:'३ (क)', isHard:false, text:'मञ्जूषातः शब्दान् चित्वा रिक्तस्थानानि पूरयत — यन्त्राणां शिक्षणाय ………. नामकः दत्तांशसमूहः उपयुज्यते।', answer:{ answerKey:'डेटासेट्', schoolMethod:'यन्त्राणां शिक्षणाय डेटासेट् नामकः दत्तांशसमूहः उपयुज्यते ।' } },
            { id:'q3b', number:'३ (ख)', isHard:false, text:'चैट-जीपीटी, एलेक्सा, सिरि इत्यादीनि इत्यस्य उदाहरणानि सन्ति।', answer:{ answerKey:'संवादयन्त्रम्', schoolMethod:'चैट-जीपीटी, एलेक्सा, सिरि इत्यादीनि संवादयन्त्रस्य उदाहरणानि सन्ति ।' } },
            { id:'q3c', number:'३ (ग)', isHard:false, text:'यः मनुष्यवत् प्रश्नोत्तरं करोति, सः …….. इति उच्यते।', answer:{ answerKey:'कृतकबुद्धिः', schoolMethod:'यः मनुष्यवत् प्रश्नोत्तरं करोति, सः कृतकबुद्धिः इति उच्यते ।' } },
            { id:'q3d', number:'३ (घ)', isHard:false, text:'यदा पक्षपातयुक्तः दत्तांशः प्रयुज्यते तर्हि कृतकबुद्धिः अपि ……. करोति।', answer:{ answerKey:'पूर्वग्रहः', schoolMethod:'यदा पक्षपातयुक्तः दत्तांशः प्रयुज्यते तर्हि कृतकबुद्धिः अपि पूर्वग्रहः करोति ।' } },
            { id:'q3e', number:'३ (ङ)', isHard:false, text:'……. सदैव करुणां विवेकं च शिक्षयन्ति, कृतकबुद्धिः तु तस्य सहायिका अस्ति।', answer:{ answerKey:'शिक्षकाः', schoolMethod:'शिक्षकाः सदैव करुणां विवेकं च शिक्षयन्ति, कृतकबुद्धिः तु तस्य सहायिका अस्ति ।' } },
            { id:'q3f', number:'३ (च)', isHard:false, text:'कृतकबुद्धिः यन्त्राणि अभ्यासेन …….. प्राप्नुवन्ति।', answer:{ answerKey:'प्रशिक्षणम्', schoolMethod:'कृतकबुद्धिः यन्त्राणि अभ्यासेन प्रशिक्षणम् प्राप्नुवन्ति ।' } },
            { id:'q3g', number:'३ (छ)', isHard:false, text:'मिथ्याचित्रं, मिथ्यावाणी च यदि कृतकबुद्ध्या निर्मीयते तर्हि सः दोषः ………. इति कथ्यते।', answer:{ answerKey:'डीप्-फेक्', schoolMethod:'मिथ्याचित्रं, मिथ्यावाणी च यदि कृतकबुद्ध्या निर्मीयते तर्हि सः दोषः डीप्-फेक् इति कथ्यते ।' } },
            { id:'q3h', number:'३ (ज)', isHard:false, text:'ड्रोनस्य माध्यमेन बीज-वपनं, भूमिक्षमतापरीक्षणं च ……… भवति।', answer:{ answerKey:'कृषिक्षेत्रे', schoolMethod:'ड्रोनस्य माध्यमेन बीज-वपनं, भूमिक्षमतापरीक्षणं च कृषिक्षेत्रे भवति ।' } },
            { id:'q3i', number:'३ (झ)', isHard:false, text:'यदा कृतकबुद्धिः विवेकहीनतया उपयुज्यते तर्हि ………. हानिं प्राप्नोति।', answer:{ answerKey:'नैतिकता', schoolMethod:'यदा कृतकबुद्धिः विवेकहीनतया उपयुज्यते तर्हि नैतिकता हानिं प्राप्नोति ।' } },
            { id:'q4', number:'४', isHard:false, text:'पाठे आगतानां शब्दानाम् आधारेण शब्दजालं प्रदत्तम् अस्ति। अत्र वामतः दक्षिणं (यथा—कृतकबुद्धिः) उपरितः अधः (यथा—डेटासेट्) च उदाहरणानुसारं नूतन-पदानां रेखाङ्कनं कुरुत।', answer:{ answerKey:'(i) कृतकबुद्धिः (ii) चर्चा (iii) गूगल (iv) मानचित्रः (v) आचार्यः (vi) स्फूर्तिपटलम् (vii) यन्त्राधिगमः (viii) एलेक्सा (ix) चैटजीपीटी (x) डेटासेट् (xi) चैटबोट् (xii) सिरि (xiii) शिक्षा (xiv) दत्तांशः', schoolMethod:'शब्दजाले रेखाङ्कनार्थम् पदानि —\n(i) कृतकबुद्धिः\n(ii) चर्चा\n(iii) गूगल\n(iv) मानचित्रः\n(v) आचार्यः\n(vi) स्फूर्तिपटलम्\n(vii) यन्त्राधिगमः\n(viii) एलेक्सा\n(ix) चैटजीपीटी\n(x) डेटासेट्\n(xi) चैटबोट्\n(xii) सिरि\n(xiii) शिक्षा\n(xiv) दत्तांशः' } },
            { id:'q5a', number:'५ (क)', isHard:false, text:'शुद्धम् (✓) अशुद्धं (✗) वा चिनुत — आर्यः यशिका च विद्यालये कृतकबुद्धेः उपयोगं कुरुत।', answer:{ answerKey:'✗ (अशुद्धम्)', schoolMethod:'✗ अशुद्धम् ।' } },
            { id:'q5b', number:'५ (ख)', isHard:false, text:'कृतकबुद्धिः केवलं विनोदानुकूलम् उपकरणम् अस्ति।', answer:{ answerKey:'✗ (अशुद्धम्)', schoolMethod:'✗ अशुद्धम् ।' } },
            { id:'q5c', number:'५ (ग)', isHard:false, text:'अथर्वः अपि शिक्षायां कृतकबुद्धेः प्रयोगं करोति।', answer:{ answerKey:'✗ (अशुद्धम्)', schoolMethod:'✗ अशुद्धम् ।' } },
            { id:'q5d', number:'५ (घ)', isHard:false, text:'अक्षतः चैटबोट् इत्यस्य साहाय्येन उपन्यासलेखनं करोति।', answer:{ answerKey:'✗ (अशुद्धम्)', schoolMethod:'✗ अशुद्धम् ।' } },
            { id:'q5e', number:'५ (ङ)', isHard:false, text:'ए.आइ. डीप्-फेक् इत्यपि कश्चन दुरुपयोगः अस्ति।', answer:{ answerKey:'✓ (शुद्धम्)', schoolMethod:'✓ शुद्धम् ।' } },
            { id:'q5f', number:'५ (च)', isHard:false, text:'आर्यः चित्रनिर्माणाय कृतकबुद्धेः साहाय्यं प्राप्नोति।', answer:{ answerKey:'✗ (अशुद्धम्)', schoolMethod:'✗ अशुद्धम् ।' } },
            { id:'q5g', number:'५ (छ)', isHard:false, text:'शिक्षकः गम्भीरतया चैटबोट् वाक्यानां मूल्याङ्कनं करोति।', answer:{ answerKey:'✓ (शुद्धम्)', schoolMethod:'✓ शुद्धम् ।' } },
            { id:'q6', number:'६', isHard:false, text:'चित्रम् आधारीकृत्य संस्कृतभाषायां पञ्चवाक्यानि रचयत (रोबोट्-चित्रम्)।', answer:{ answerKey:'(क) चित्रे एकः विशालः मानवाकारः रोबोटः अस्ति।\n(ख) रोबोटस्य समीपे एकः पुरुषः हस्तेन सूचयन् तिष्ठति।\n(ग) पृष्ठे द्वे महिले संगणकैः सह कार्यं कुरुतः।\n(घ) भित्तिषु संगणकपटलानि सन्ति, एकस्मिन् पटले मस्तिष्कस्य चित्रं दृश्यते।\n(ङ) एतत् दृश्यं कृतकबुद्धेः प्रयोगशालायाः वर्णनं करोति।', schoolMethod:'(क) चित्रे एकः विशालः मानवाकारः रोबोटः अस्ति।\n(ख) रोबोटस्य समीपे एकः पुरुषः हस्तेन सूचयन् तिष्ठति।\n(ग) पृष्ठे द्वे महिले संगणकैः सह कार्यं कुरुतः।\n(घ) भित्तिषु संगणकपटलानि सन्ति, एकस्मिन् पटले मस्तिष्कस्य चित्रं दृश्यते।\n(ङ) एतत् दृश्यं कृतकबुद्धेः प्रयोगशालायाः वर्णनं करोति।' } },
            { id:'q7', number:'७', isHard:false, text:'अधोलिखित-वाक्येषु कर्तृपदं-क्रियापदं च चिनुत —\n(क) आर्यः संगणकस्य उपयोगं कुर्वन् आसीत्।\n(ख) यशिका कृतकबुद्धेः उपयुक्तानाम् उपयोगान् वर्णयति।\n(ग) शिक्षकः बालेभ्यः सतर्कतायाः आवश्यकतां सूचयति।\n(घ) अथर्वः अपि कस्यचित् रोबोटिक-यन्त्रस्य ज्ञानं दत्तवान्।\n(ङ) वेदः अपि कृतकबुद्धेः दोषान् विवेचयति।', answer:{ answerKey:'कर्तृपदम् — क्रियापदम्\n(क) आर्यः — आसीत्\n(ख) यशिका — वर्णयति\n(ग) शिक्षकः — सूचयति\n(घ) अथर्वः — दत्तवान्\n(ङ) वेदः — विवेचयति', schoolMethod:'(क) आर्यः — आसीत्\n(ख) यशिका — वर्णयति\n(ग) शिक्षकः — सूचयति\n(घ) अथर्वः — दत्तवान्\n(ङ) वेदः — विवेचयति' } },
            { id:'q8', number:'८', isHard:false, text:'अधोलिखितेषु वाक्येषु विशेषणं विशेष्यं च चिनुत —\n(क) अद्यतनं संगणकयन्त्रम् अतिसक्रियम् अस्ति।\n(ख) वेदस्य गवेषणं गम्भीरम् आसीत्।\n(ग) यशिकायाः प्रस्तुतिः सुबोधा आसीत्।\n(घ) शिक्षकस्य सन्देशः सुस्पष्टः आसीत्।\n(ङ) आर्यस्य दृष्टिकोणः आधुनिकः आसीत्।', answer:{ answerKey:'विशेषणम् — विशेष्यम्\n(क) अतिसक्रियम् — संगणकयन्त्रम्\n(ख) गम्भीरम् — गवेषणम्\n(ग) सुबोधा — प्रस्तुतिः\n(घ) सुस्पष्टः — सन्देशः\n(ङ) आधुनिकः — दृष्टिकोणः', schoolMethod:'(क) अतिसक्रियम् — संगणकयन्त्रम्\n(ख) गम्भीरम् — गवेषणम्\n(ग) सुबोधा — प्रस्तुतिः\n(घ) सुस्पष्टः — सन्देशः\n(ङ) आधुनिकः — दृष्टिकोणः' } },
          ]
        },
        ] },
      { id:'ch06', number:6,  title:'मनःपूतं समाचरेत्',                                  slug:'manahputam-samacharet',                    code:'0904sk06', exercises:[
        {
          id: 's1', title: 'अभ्यासाद् जायते सिद्धिः',
          questions: [
            { id:'q1a', number:'१ (क)', isHard:false, text:'अधः प्रदत्तानां प्रश्नानां पूर्णवाक्येन उत्तराणि लिखत — लोकः कस्य आचरणम् अनुकरोति ?', answer:{ answerKey:'लोकः श्रेष्ठजनस्य आचरणम् अनुकरोति ।', schoolMethod:'लोकः श्रेष्ठजनस्य आचरणम् अनुकरोति ।' } },
            { id:'q1b', number:'१ (ख)', isHard:false, text:'कीदृशी वाणी वक्तव्या ?', answer:{ answerKey:'सत्यपूता वाणी वक्तव्या ।', schoolMethod:'सत्यपूता वाणी वक्तव्या ।' } },
            { id:'q1c', number:'१ (ग)', isHard:false, text:'लक्ष्मीः कम् उपैति ?', answer:{ answerKey:'लक्ष्मीः उद्योगिनं पुरुषसिंहम् उपैति ।', schoolMethod:'लक्ष्मीः उद्योगिनं पुरुषसिंहम् उपैति ।' } },
            { id:'q1d', number:'१ (घ)', isHard:false, text:'उत्तमजनाः कार्यं प्रारभ्य किं न कुर्वन्ति ?', answer:{ answerKey:'उत्तमजनाः पुनः पुनः विघ्नैः प्रतिहन्यमानाः अपि कार्यं प्रारभ्य न परित्यजन्ति ।', schoolMethod:'उत्तमजनाः पुनः पुनः विघ्नैः प्रतिहन्यमानाः अपि कार्यं प्रारभ्य न परित्यजन्ति ।' } },
            { id:'q1e', number:'१ (ङ)', isHard:false, text:'धर्मस्य लक्षणानि कानि ?', answer:{ answerKey:'धृतिः क्षमा दमः अस्तेयं शौचम् इन्द्रियनिग्रहः धीः विद्या सत्यम् अक्रोधः एतत् दशकम् धर्मलक्षणम् ।', schoolMethod:'धृतिः क्षमा दमः अस्तेयं शौचम् इन्द्रियनिग्रहः धीः विद्या सत्यम् अक्रोधः एतत् दशकम् धर्मलक्षणम् ।' } },
            { id:'q1f', number:'१ (च)', isHard:false, text:'सकलाः कलाः कस्मात् सिध्यन्ति ?', answer:{ answerKey:'सकलाः कलाः अभ्यासात् सिध्यन्ति ।', schoolMethod:'सकलाः कलाः अभ्यासात् सिध्यन्ति ।' } },
            { id:'q1g', number:'१ (छ)', isHard:false, text:'सम्पदः कं वृणते ?', answer:{ answerKey:'सम्पदः विमृश्यकारिणं वृणते ।', schoolMethod:'सम्पदः विमृश्यकारिणं वृणते ।' } },
            { id:'q2a', number:'२ (क)', isHard:false, text:'अधोलिखितेषु श्लोकांशेषु रिक्तस्थानानि पूरयत — ………. परमापदां पदम्।', answer:{ answerKey:'अविवेकः', schoolMethod:'अविवेकः' } },
            { id:'q2b', number:'२ (ख)', isHard:false, text:'सन्तः ……….. अन्यतरद् भजन्ते।', answer:{ answerKey:'परीक्ष्य', schoolMethod:'परीक्ष्य' } },
            { id:'q2c', number:'२ (ग)', isHard:false, text:'दैवं निहत्य कुरु ………….. आत्मशक्त्या ।', answer:{ answerKey:'पौरुषम्', schoolMethod:'पौरुषम्' } },
            { id:'q2d', number:'२ (घ)', isHard:false, text:'स यत् ………….. कुरुते ।', answer:{ answerKey:'प्रमाणं', schoolMethod:'प्रमाणं' } },
            { id:'q2e', number:'२ (ङ)', isHard:false, text:'धीर्विद्या सत्यमक्रोधो ……………… धर्मलक्षणम्।', answer:{ answerKey:'दशकम्', schoolMethod:'दशकम्' } },
            { id:'q3a', number:'३ (क)', isHard:false, text:'रेखाङ्कितानि पदानि आधृत्य प्रश्ननिर्माणं कुरुत — <u>नीचैः</u> विघ्नभयेन कार्यं न प्रारभ्यते ।', answer:{ answerKey:'कैः विघ्नभयेन कार्यं न प्रारभ्यते ?', schoolMethod:'कैः विघ्नभयेन कार्यं न प्रारभ्यते ?' } },
            { id:'q3b', number:'३ (ख)', isHard:false, text:'सकलाः कलाः <u>अभ्यासात्</u> सिध्यन्ति ।', answer:{ answerKey:'सकलाः कलाः कथम् / कस्मात् सिध्यन्ति ?', schoolMethod:'सकलाः कलाः कथम् / कस्मात् सिध्यन्ति ?' } },
            { id:'q3c', number:'३ (ग)', isHard:false, text:'<u>वस्त्रपूतं</u> जलं पिबेत् ।', answer:{ answerKey:'कीदृशं जलं पिबेत् ?', schoolMethod:'कीदृशं जलं पिबेत् ?' } },
            { id:'q3d', number:'३ (घ)', isHard:false, text:'लक्ष्मीः <u>पुरुषसिंहम्</u> उपैति।', answer:{ answerKey:'लक्ष्मीः कम् उपैति ?', schoolMethod:'लक्ष्मीः कम् उपैति ?' } },
            { id:'q3e', number:'३ (ङ)', isHard:false, text:'<u>सन्तः</u> परीक्ष्य अन्यतरद् भजन्ते ।', answer:{ answerKey:'के परीक्ष्य अन्यतरद् भजन्ते ?', schoolMethod:'के परीक्ष्य अन्यतरद् भजन्ते ?' } },
            { id:'q3f', number:'३ (च)', isHard:false, text:'<u>क्रियां</u> सहसा न विदधीत ।', answer:{ answerKey:'कां सहसा न विदधीत ?', schoolMethod:'कां सहसा न विदधीत ?' } },
            { id:'q4a', number:'४ (क)', isHard:false, text:'अधोलिखितं श्लोकं पठित्वा प्रश्नानाम् उत्तराणि लिखत (दृष्टिपूतं न्यसेत् पादं…) — अस्मिन् श्लोके प्रथमं क्रियापदं किम् ?', answer:{ answerKey:'न्यसेत्', schoolMethod:'न्यसेत्' } },
            { id:'q4b', number:'४ (ख)', isHard:false, text:'कं न्यसेत् ?', answer:{ answerKey:'पादम्', schoolMethod:'पादम्' } },
            { id:'q4c', number:'४ (ग)', isHard:false, text:'कीदृशं पादं न्यसेत् ?', answer:{ answerKey:'दृष्टिपूतम्', schoolMethod:'दृष्टिपूतम्' } },
            { id:'q4d', number:'४ (घ)', isHard:false, text:'द्वितीयं किं क्रियापदम् अस्ति ?', answer:{ answerKey:'पिबेत्', schoolMethod:'पिबेत्' } },
            { id:'q4e', number:'४ (ङ)', isHard:false, text:'किं पिबेत् ?', answer:{ answerKey:'जलम्', schoolMethod:'जलम्' } },
            { id:'q4f', number:'४ (च)', isHard:false, text:'कीदृशं जलं पिबेत् ?', answer:{ answerKey:'वस्त्रपूतम्', schoolMethod:'वस्त्रपूतम्' } },
            { id:'q4g', number:'४ (छ)', isHard:false, text:'तृतीयं किं क्रियापदम् अस्ति ?', answer:{ answerKey:'वदेत्', schoolMethod:'वदेत्' } },
            { id:'q4h', number:'४ (ज)', isHard:false, text:'कां वदेत् ?', answer:{ answerKey:'वाचम्', schoolMethod:'वाचम्' } },
            { id:'q4i', number:'४ (झ)', isHard:false, text:'कीदृशीं वाणीं वदेत् ?', answer:{ answerKey:'सत्यपूताम्', schoolMethod:'सत्यपूताम्' } },
            { id:'q4j', number:'४ (ञ)', isHard:false, text:'चतुर्थं किं क्रियापदम् अस्ति ?', answer:{ answerKey:'समाचरेत्', schoolMethod:'समाचरेत्' } },
            { id:'q4k', number:'४ (ट)', isHard:false, text:'कथं समाचरेत् ?', answer:{ answerKey:'मनःपूतम्', schoolMethod:'मनःपूतम्' } },
            { id:'q5a', number:'५ (क)', isHard:false, text:'मञ्जूषातः पदानि चित्वा भावार्थेषु रिक्तस्थानानि पूरयत — लक्ष्मीः प्रयत्नशीलस्य पराक्रमिणः ………. समीपं स्वयम् आगच्छति। कापुरुषाः तु ‘विधिः एव बलीयान्’ इति वदन्ति । ये पौरुषेण परिस्थितिम् अतिक्रम्य कार्याणि साधयन्ति ते एव ……….. प्रयत्नं कृत्वा अपि यदि …………. न प्राप्तं तर्हि तत्र दोषः नास्ति खलु।', answer:{ answerKey:'पुरुषस्य, धीराः, लक्ष्यं', schoolMethod:'(क) पुरुषस्य, धीराः, लक्ष्यं' } },
            { id:'q5b', number:'५ (ख)', isHard:false, text:'पुरातनम् अस्ति इति कारणेन किमपि वस्तु तत्त्वं व्यक्तित्वं वा समीचीनं भवेदेव इति नियमः नास्ति । तथैव ………… अस्ति इति कारणेन दोषरहितं भवेत् इत्यपि नियमः नास्ति । येषां …………… पक्वा अस्ति ते परीक्षण-निरीक्षणानन्तरम् एव उत्तमं स्वीकुर्वन्ति । किन्तु अज्ञानाः अन्येषाम् …….. श्रुत्वा तदनुसारेण प्रवर्तन्ते ।', answer:{ answerKey:'नूतनम्, बुद्धिः, अभिप्रायम्', schoolMethod:'(ख) नूतनम्, बुद्धिः, अभिप्रायम्' } },
            { id:'q6a', number:'६ (क)', isHard:false, text:'श्लोकानाम् अन्वयेषु रिक्तस्थानानि पूरयत — सर्वा: ……….. अभ्यासेन (सिध्यन्ति) । …………. कलाः अभ्यासात् (सिध्यन्ति) । ध्यानमौनादि (अपि) ………….. (सिध्यति) । अभ्यासस्य ………. किम् (अस्ति) ?', answer:{ answerKey:'क्रियाः सकलाः, अभ्यासात्, दुष्करम्', schoolMethod:'(क) क्रियाः सकलाः, अभ्यासात्, दुष्करम्' } },
            { id:'q6b', number:'६ (ख)', isHard:false, text:'श्रेष्ठः यत् यत् ………… इतरः जनः तत् तत् एव (आचरति) । सः यत् ……….. कुरुते, लोकः तत् ………..।', answer:{ answerKey:'आचरति, प्रमाणं, अनुवर्तते', schoolMethod:'(ख) आचरति, प्रमाणं, अनुवर्तते' } },
            { id:'q7a', number:'७ (क)', isHard:false, text:'यथोचितं मेलनं कुरुत — पुराणमित्येव न साधु सर्वम्', answer:{ answerKey:'मालविकाग्निमित्रम्', schoolMethod:'पुराणमित्येव न साधु सर्वम् → मालविकाग्निमित्रम्' } },
            { id:'q7b', number:'७ (ख)', isHard:false, text:'प्रारभ्य चोत्तमजनाः न परित्यजन्ति', answer:{ answerKey:'नीतिशतकम्', schoolMethod:'प्रारभ्य चोत्तमजनाः न परित्यजन्ति → नीतिशतकम्' } },
            { id:'q7c', number:'७ (ग)', isHard:false, text:'यद्यदाचरति श्रेष्ठः', answer:{ answerKey:'श्रीमद्भगवद्गीता', schoolMethod:'यद्यदाचरति श्रेष्ठः → श्रीमद्भगवद्गीता' } },
            { id:'q7d', number:'७ (घ)', isHard:false, text:'धृतिः क्षमा दमोऽस्तेयम्', answer:{ answerKey:'मनुस्मृतिः', schoolMethod:'धृतिः क्षमा दमोऽस्तेयम् → मनुस्मृतिः' } },
            { id:'q7e', number:'७ (ङ)', isHard:false, text:'उद्योगिनं पुरुषसिंहम् उपैति लक्ष्मीः', answer:{ answerKey:'पञ्चतन्त्रम्', schoolMethod:'उद्योगिनं पुरुषसिंहम् उपैति लक्ष्मीः → पञ्चतन्त्रम्' } },
            { id:'q8a', number:'८ (क)', isHard:false, text:'रेखाङ्कितेषु पदेषु सन्धिविच्छेदं कुरुत — धृतिः क्षमा दमोऽस्तेयम्।', answer:{ answerKey:'दमः + अस्तेयम्', schoolMethod:'दमः + अस्तेयम्' } },
            { id:'q8b', number:'८ (ख)', isHard:false, text:'पुराणमित्येव न साधु सर्वम् ।', answer:{ answerKey:'पुराणम् + इति + एव', schoolMethod:'पुराणम् + इति + एव' } },
            { id:'q8c', number:'८ (ग)', isHard:false, text:'विघ्नैः पुनरपि प्रतिहन्यमानाः ।', answer:{ answerKey:'पुनः + अपि', schoolMethod:'पुनः + अपि' } },
            { id:'q8d', number:'८ (घ)', isHard:false, text:'प्रारभ्य चोत्तमजनाः न परित्यजन्ति।', answer:{ answerKey:'च + उत्तमजनाः', schoolMethod:'च + उत्तमजनाः' } },
            { id:'q8e', number:'८ (ङ)', isHard:false, text:'विघ्नविहता विरमन्ति मध्याः ।', answer:{ answerKey:'विघ्न + विहता', schoolMethod:'विघ्न + विहता' } },
            { id:'q8f', number:'८ (च)', isHard:false, text:'लोकस्तदनुवर्तते।', answer:{ answerKey:'लोकः + तत् + अनुवर्तते', schoolMethod:'लोकः + तत् + अनुवर्तते' } },
            { id:'q8g', number:'८ (छ)', isHard:false, text:'सन्तः परीक्ष्यान्यतरद्भजन्ते।', answer:{ answerKey:'परीक्ष्य + अन्यतरत् + भजन्ते', schoolMethod:'परीक्ष्य + अन्यतरत् + भजन्ते' } },
            { id:'q9a', number:'९ (क)', isHard:false, text:'विग्रहवाक्यानि आधृत्य समस्तपदानि लिखत — विघ्नैः विहताः (कार्यात्) विरमन्ति।', answer:{ answerKey:'विघ्नविहताः', schoolMethod:'विघ्नविहताः' } },
            { id:'q9b', number:'९ (ख)', isHard:false, text:'वस्त्रेण पूतं जलं पिबेत् ।', answer:{ answerKey:'वस्त्रपूतम्', schoolMethod:'वस्त्रपूतम्' } },
            { id:'q9c', number:'९ (ग)', isHard:false, text:'पुरुषः सिंहः इव तम् उपैति लक्ष्मीः।', answer:{ answerKey:'पुरुषसिंहम्', schoolMethod:'पुरुषसिंहम्' } },
            { id:'q9d', number:'९ (घ)', isHard:false, text:'उत्तमाः जनाः न परित्यजन्ति ।', answer:{ answerKey:'उत्तमजनाः', schoolMethod:'उत्तमजनाः' } },
            { id:'q9e', number:'९ (ङ)', isHard:false, text:'न विवेकः परमापदां पदम्।', answer:{ answerKey:'अविवेकः', schoolMethod:'अविवेकः' } },
          ]
        },
        ] },
      { id:'ch07', number:7,  title:'उपायं चिन्तयेत् प्राज्ञः तथा अपायं च चिन्तयेत्',       slug:'upayam-chintayet-prajnah-tatha-apayam-cha-chintayet', code:'0904sk07', exercises:[
        {
          id: 's1', title: 'अभ्यासाद् जायते सिद्धिः',
          questions: [
            { id:'q1a', number:'१ (क)', isHard:false, text:'अधोलिखितप्रश्नानाम् उत्तराणि पूर्णवाक्येन लिखत — नरस्य वृत्तं के जानन्ति ?', answer:{ answerKey:'आदित्यः चन्द्रः अनिलः अनलः द्यौः भूमिः आपः हृदयं यमः अहः रात्रिः उभे सन्ध्ये धर्मः च ।', schoolMethod:'आदित्यः चन्द्रः अनिलः अनलः द्यौः भूमिः आपः हृदयं यमः अहः रात्रिः उभे सन्ध्ये धर्मः च ।' } },
            { id:'q1b', number:'१ (ख)', isHard:false, text:'धर्मबुद्धयः किं वीक्षन्ते ?', answer:{ answerKey:'मातृवत् परदारेषु, परद्रव्येषु लोष्ठवत्, सर्वभूतेषु आत्मवत्, धर्मबुद्धयः वीक्षन्ते।', schoolMethod:'मातृवत् परदारेषु, परद्रव्येषु लोष्ठवत्, सर्वभूतेषु आत्मवत्, धर्मबुद्धयः वीक्षन्ते ।' } },
            { id:'q1c', number:'१ (ग)', isHard:false, text:'कस्य जन्मनः फलं व्यर्थम् ?', answer:{ answerKey:'येन देशान्तरेषु भ्रमता बहुविधं भाषावेषादि न ज्ञातं, तस्य जन्मनः फलं व्यर्थम् ।', schoolMethod:'येन देशान्तरेषु भ्रमता बहुविधं भाषावेषादि न ज्ञातं, तस्य जन्मनः फलं व्यर्थम् ।' } },
            { id:'q1d', number:'१ (घ)', isHard:false, text:'पापबुद्धिः स्वपितरं किम् उक्तवान् ?', answer:{ answerKey:'पापबुद्धिः स्वपितरम् उक्तवान् – तात! मया धर्मबुद्धेः प्रभूतः अर्थः चोरितः। भवान् यदि मदुक्तप्रकारेण वदति, यत् धर्मबुद्धिः चौरः इति, तर्हि तद्धनं मयि स्थिरं तिष्ठति, अन्यथा अस्माकं प्राणैः सह यास्यति।', schoolMethod:'पापबुद्धिः स्वपितरम् उक्तवान् – तात! मया धर्मबुद्धेः प्रभूतः अर्थः चोरितः। भवान् यदि मदुक्तप्रकारेण वदति, यत् धर्मबुद्धिः चौरः इति, तर्हि तद्धनं मयि स्थिरं तिष्ठति, अन्यथा अस्माकं प्राणैः सह यास्यति।' } },
            { id:'q1e', number:'१ (ङ)', isHard:false, text:'प्राज्ञः किं – किं चिन्तयेत् ?', answer:{ answerKey:'प्राज्ञः उपायं चिन्तयेत् अपायमपि चिन्तयेत् ।', schoolMethod:'प्राज्ञः उपायं चिन्तयेत् अपायमपि चिन्तयेत् ।' } },
            { id:'q1f', number:'१ (च)', isHard:false, text:'मानवः कदा विद्यां वित्तं शिल्पं च प्राप्नोति ?', answer:{ answerKey:'यः देशात् देशान्तरं व्रजति सः विद्यां वित्तं शिल्पं च प्राप्नोति ।', schoolMethod:'यः देशात् देशान्तरं व्रजति सः विद्यां वित्तं शिल्पं च प्राप्नोति ।' } },
            { id:'q1g', number:'१ (छ)', isHard:false, text:'पापबुद्धिः किं चिन्तयित्वा देशान्तरं प्रस्थितः ?', answer:{ answerKey:'अहं मूर्खः, धर्मबुद्धेः प्रभावेण धनम् अर्जयिष्यामि इति चिन्तयित्वा पापबुद्धिः देशान्तरं प्रस्थितः।', schoolMethod:'अहं मूर्खः, धर्मबुद्धेः प्रभावेण धनम् अर्जयिष्यामि इति चिन्तयित्वा पापबुद्धिः देशान्तरं प्रस्थितः ।' } },
            { id:'q2a', number:'२ (क)', isHard:false, text:'अधोलिखितवाक्येषु स्थूलाक्षरपदानि आश्रित्य प्रश्ननिर्माणं कुरुत — <b>एनम्</b> अपि वञ्चयित्वा सुखी भवामि।', answer:{ answerKey:'कं वञ्चयित्वा सुखी भवामि ?', schoolMethod:'कं वञ्चयित्वा सुखी भवामि ? (स्थूलपदं – एनम्)' } },
            { id:'q2b', number:'२ (ख)', isHard:false, text:'सर्वं धनं स्वीकृत्य <b>स्वग्रामं</b> गच्छावः।', answer:{ answerKey:'कं ग्रामं गच्छावः ?', schoolMethod:'कं ग्रामं गच्छावः ? (स्थूलपदं – स्वग्रामं)' } },
            { id:'q2c', number:'२ (ग)', isHard:false, text:'<b>निशीथे</b> अटव्यां गत्वा तत् सर्वं वित्तम् आनीतवान्।', answer:{ answerKey:'कदा अटव्यां गत्वा तत् सर्वं वित्तम् आनीतवान् ?', schoolMethod:'कदा अटव्यां गत्वा तत् सर्वं वित्तम् आनीतवान् ? (स्थूलपदं – निशीथे)' } },
            { id:'q2d', number:'२ (घ)', isHard:false, text:'तत् आकर्ण्य सर्वे ते जनाः <b>विस्मयोत्फुल्ललोचनाः</b> सञ्जाताः।', answer:{ answerKey:'तत् आकर्ण्य सर्वे ते जनाः कीदृशाः सञ्जाताः ?', schoolMethod:'तत् आकर्ण्य सर्वे ते जनाः कीदृशाः सञ्जाताः ? (स्थूलपदं – विस्मयोत्फुल्ललोचनाः)' } },
            { id:'q2e', number:'२ (ङ)', isHard:false, text:'अहम् एतत् शमीकोटरं <b>वह्निना</b> प्रज्वालयामि ।', answer:{ answerKey:'अहम् एतत् शमीकोटरं केन प्रज्वालयामि ?', schoolMethod:'अहम् एतत् शमीकोटरं केन प्रज्वालयामि ? (स्थूलपदं – वह्निना)' } },
          { id:'q3a', number:'३ (क)', isHard:false, text:'अधोलिखितानि वाक्यानि कः कं प्रति कथयति इति लिखत — वत्स ! द्रुतं वद येन तद् द्रव्यं स्थिरं तिष्ठेत्।', answer:{ answerKey:'पिता — पापबुद्धिं प्रति', schoolMethod:'पिता — पापबुद्धिं प्रति ।' } },
          { id:'q3b', number:'३ (ख)', isHard:false, text:'अधोलिखितानि वाक्यानि कः कं प्रति कथयति इति लिखत — प्रातःकाले युवामस्माभिः सह तत्र वनप्रदेशं गच्छतम्।', answer:{ answerKey:'धर्माधिकारी — धर्मबुद्धिं पापबुद्धिं च प्रति', schoolMethod:'धर्माधिकारी — धर्मबुद्धिं पापबुद्धिं च प्रति ।' } },
          { id:'q3c', number:'३ (ग)', isHard:false, text:'अधोलिखितानि वाक्यानि कः कं प्रति कथयति इति लिखत — त्वया हृतम् एतद्धनं, नान्येन ।', answer:{ answerKey:'पापबुद्धिः — धर्मबुद्धिं प्रति', schoolMethod:'पापबुद्धिः — धर्मबुद्धिं प्रति ।' } },
          { id:'q3d', number:'३ (घ)', isHard:false, text:'अधोलिखितानि वाक्यानि कः कं प्रति कथयति इति लिखत — भोः दुरात्मन् ! मा मैवं वद।', answer:{ answerKey:'धर्मबुद्धिः — पापबुद्धिं प्रति', schoolMethod:'धर्मबुद्धिः — पापबुद्धिं प्रति ।' } },
          { id:'q3e', number:'३ (ङ)', isHard:false, text:'अधोलिखितानि वाक्यानि कः कं प्रति कथयति इति लिखत — एतत् सर्वमपि पापबुद्धेः चेष्टितम्।', answer:{ answerKey:'पिता — सर्वान् जनान् प्रति', schoolMethod:'पिता — सर्वान् जनान् प्रति ।' } },
            { id:'q4a', number:'४ (क)', isHard:false, text:'उदाहरणानुसारं भूतकालिकवाक्यानि वर्तमानकालिकवाक्येषु परिवर्तयत — राजपुरुषाः, पापबुद्धिं दण्डितवन्तः।', answer:{ answerKey:'राजपुरुषाः पापबुद्धिं दण्डयन्ति।', schoolMethod:'राजपुरुषाः पापबुद्धिं दण्डयन्ति।' } },
            { id:'q4b', number:'४ (ख)', isHard:false, text:'पापबुद्धिः अत्यधिकं धनं सम्पादितवान्।', answer:{ answerKey:'पापबुद्धिः अत्यधिकं धनं सम्पादयति।', schoolMethod:'पापबुद्धिः अत्यधिकं धनं सम्पादयति।' } },
            { id:'q4c', number:'४ (ग)', isHard:false, text:'पापबुद्धिः वनदेवतायाः समीपम् आगतवान्।', answer:{ answerKey:'पापबुद्धिः वनदेवतायाः समीपम् आगच्छति।', schoolMethod:'पापबुद्धिः वनदेवतायाः समीपम् आगच्छति।' } },
            { id:'q4d', number:'४ (घ)', isHard:false, text:'अत्रान्तरे पापबुद्धिः शिरस्ताडयन् उक्तवान्।', answer:{ answerKey:'अत्रान्तरे पापबुद्धिः शिरस्ताडयन् वदति ।', schoolMethod:'अत्रान्तरे पापबुद्धिः शिरस्ताडयन् वदति ।' } },
            { id:'q4e', number:'४ (ङ)', isHard:false, text:'सर्वे जनाः धर्मबुद्धिं प्रशंसितवन्तः।', answer:{ answerKey:'सर्वे जनाः धर्मबुद्धिं प्रशंसन्ति।', schoolMethod:'सर्वे जनाः धर्मबुद्धिं प्रशंसन्ति।' } },
            { id:'q5a', number:'५ (क)', isHard:false, text:'श्लोकानां भावार्थान् विचिन्त्य कोष्ठकात् समुचितपदैः रिक्तस्थानानि पूरयत — सूर्यः चन्द्रः ……… अग्निः आकाशः भूमिः जलं ……… यमः दिवसः रात्रिः प्रभातं सायं च मनुष्याणां सर्वविधं …….. जानन्ति । (व्यवहारं / पवनः / हृदयं)', answer:{ answerKey:'पवनः, हृदयं, व्यवहारं', schoolMethod:'(क) पवनः, हृदयं, व्यवहारं' } },
            { id:'q5b', number:'५ (ख)', isHard:false, text:'यः ……… न अटति, विविधदेशानां संस्कृतीः …. च न जानाति, पृथिवीपृष्ठे तस्य जन्म ……. भाति । (भाषाः / व्यर्थं / अन्यदेशेषु)', answer:{ answerKey:'अन्यदेशेषु, भाषाः, व्यर्थं', schoolMethod:'(ख) अन्यदेशेषु, भाषाः, व्यर्थं' } },
            { id:'q5c', number:'५ (ग)', isHard:false, text:'सज्जनाः सर्वासु नारीषु ………. इव, अन्येषां ………. मृत्पिण्डम् इव, सर्वेषु प्राणिषु च …….. इव चिन्तयन्ति। (द्रव्येषु / स्वयम् / मातरः)', answer:{ answerKey:'मातरः, द्रव्येषु, स्वयम्', schoolMethod:'(ग) मातरः, द्रव्येषु, स्वयम्' } },
            { id:'q5d', number:'५ (घ)', isHard:false, text:'बुद्धिमान् मनुष्यः ………. मार्गान् समस्यादूरीकरणस्य …….. च ……..। (कौशलानि / कार्यसाधनस्य / जानीयात्)', answer:{ answerKey:'कार्यसाधनस्य, कौशलानि, जानीयात्।', schoolMethod:'(घ) कार्यसाधनस्य, कौशलानि, जानीयात्।' } },
            { id:'q6a', number:'६ (क)', isHard:false, text:'उदाहरणं दृष्ट्वा अधोलिखितानां पदानां विग्रहं मेलनं वा कुरुत — गुरुजनाज्ञया', answer:{ answerKey:'गुरुजनानाम् आज्ञया', schoolMethod:'गुरुजनाज्ञया – गुरुजनानाम् आज्ञया' } },
            { id:'q6b', number:'६ (ख)', isHard:false, text:'वनदेवता', answer:{ answerKey:'वनस्य देवता', schoolMethod:'वनदेवता – वनस्य देवता' } },
            { id:'q6c', number:'६ (ग)', isHard:false, text:'वित्तस्य अभावात्', answer:{ answerKey:'वित्ताभावात्', schoolMethod:'वित्ताभावात् – वित्तस्य अभावात्' } },
            { id:'q6d', number:'६ (घ)', isHard:false, text:'बुद्धिप्रभावेण', answer:{ answerKey:'बुद्धेः प्रभावेण', schoolMethod:'बुद्धिप्रभावेण – बुद्धेः प्रभावेण' } },
            { id:'q6e', number:'६ (ङ)', isHard:false, text:'धरण्याः पीठे', answer:{ answerKey:'धरणीपीठे', schoolMethod:'धरणीपीठे – धरण्याः पीठे' } },
            { id:'q6f', number:'६ (च)', isHard:false, text:'राजकुले', answer:{ answerKey:'राज्ञः कुले', schoolMethod:'राजकुले – राज्ञः कुले' } },
            { id:'q7', number:'७', isHard:false, text:'अधोलिखितानि वाक्यानि कथाक्रमानुसारं पुनः लिखत —\n(क) भवान् यदि मदुक्तप्रकारेण वदति तर्हि तद्धनं मयि स्थिरं तिष्ठति।\n(ख) ततस्तौ गुरुजनानाम् अनुमतिं प्राप्य शुभेऽहनि देशान्तरं प्रस्थितौ।\n(ग) द्वावपि गत्वा तत् स्थानं यावत् खनतः तावद् रिक्तं भाण्डं दृष्टवन्तौ।\n(घ) कस्मिंश्चिद्देशे धर्मबुद्धिः पापबुद्धिश्च द्वे मित्रे प्रतिवसतः स्म।\n(ङ) यथा द्वाभ्यां चिन्तितं तथैव भूमिं खनित्वा तत्रैव धनं निक्षिप्य स्वगृहं गतवन्तौ।\n(च) राजपुरुषाः पापबुद्धिं दण्डितवन्तः।', answer:{ answerKey:'(क) कस्मिंश्चिद्देशे धर्मबुद्धिः पापबुद्धिश्च द्वे मित्रे प्रतिवसतः स्म।\n(ख) ततस्तौ गुरुजनानाम् अनुमतिं प्राप्य शुभेऽहनि देशान्तरं प्रस्थितौ।\n(ग) यथा द्वाभ्यां चिन्तितं तथैव भूमिं खनित्वा तत्रैव धनं निक्षिप्य स्वगृहं गतवन्तौ।\n(घ) द्वावपि गत्वा तत् स्थानं यावत् खनतः तावद् रिक्तं भाण्डं दृष्टवन्तौ।\n(ङ) भवान् यदि मदुक्तप्रकारेण वदति तर्हि तद्धनं मयि स्थिरं तिष्ठति।\n(च) राजपुरुषाः पापबुद्धिं दण्डितवन्तः।', schoolMethod:'कथाक्रमः —\n(क) कस्मिंश्चिद्देशे धर्मबुद्धिः पापबुद्धिश्च द्वे मित्रे प्रतिवसतः स्म।\n(ख) ततस्तौ गुरुजनानाम् अनुमतिं प्राप्य शुभेऽहनि देशान्तरं प्रस्थितौ।\n(ग) यथा द्वाभ्यां चिन्तितं तथैव भूमिं खनित्वा तत्रैव धनं निक्षिप्य स्वगृहं गतवन्तौ।\n(घ) द्वावपि गत्वा तत् स्थानं यावत् खनतः तावद् रिक्तं भाण्डं दृष्टवन्तौ।\n(ङ) भवान् यदि मदुक्तप्रकारेण वदति तर्हि तद्धनं मयि स्थिरं तिष्ठति।\n(च) राजपुरुषाः पापबुद्धिं दण्डितवन्तः।' } },
          ]
        },
        ] },
      { id:'ch08', number:8,  title:'अन्नाद् आनन्दं प्रति',                                slug:'annad-anandam-prati',                      code:'0904sk08', exercises:[
        {
          id: 's1', title: 'अभ्यासाद् जायते सिद्धिः',
          questions: [
            { id:'q1a', number:'१ (क)', isHard:false, text:'एकपदेन रिक्तस्थानं पूरयत — अन्नेन शरीरं वर्धते ।', answer:{ answerKey:'अन्नेन', schoolMethod:'उदाहरणम् – अन्नेन शरीरं वर्धते ।' } },
            { id:'q1b', number:'१ (ख)', isHard:false, text:'………. शरीरं प्रतिष्ठितम्।', answer:{ answerKey:'प्राणे', schoolMethod:'(ख) प्राणे शरीरं प्रतिष्ठितम्।' } },
            { id:'q1c', number:'१ (ग)', isHard:false, text:'………. विना शरीरं क्रियाशून्यं भवति ।', answer:{ answerKey:'प्राणेन', schoolMethod:'(ग) प्राणेन विना शरीरं क्रियाशून्यं भवति ।' } },
            { id:'q1d', number:'१ (घ)', isHard:false, text:'……. एव इमानि भूतानि जायन्ते।', answer:{ answerKey:'प्राणात्', schoolMethod:'(घ) प्राणात् एव इमानि भूतानि जायन्ते।' } },
            { id:'q1e', number:'१ (ङ)', isHard:false, text:'…….. समस्तानि इन्द्रियाणि सञ्चाल्यन्ते ।', answer:{ answerKey:'मनसा', schoolMethod:'(ङ) मनसा समस्तानि इन्द्रियाणि सञ्चाल्यन्ते ।' } },
            { id:'q1f', number:'१ (च)', isHard:false, text:'….. बिना बोधशक्तेः तर्कशक्तेश्च विकासो न भवति ।', answer:{ answerKey:'बुद्धितत्त्वम्', schoolMethod:'(च) बुद्धितत्त्वं बिना बोधशक्तेः तर्कशक्तेश्च विकासो न भवति ।' } },
            { id:'q1g', number:'१ (छ)', isHard:false, text:'……. एव सर्वकर्मणः प्रवर्तकम्।', answer:{ answerKey:'मनः', schoolMethod:'(छ) मनः एव सर्वकर्मणः प्रवर्तकम्।' } },
            { id:'q2a', number:'२ (क)', isHard:false, text:'अधोलिखितानां प्रश्नानां पूर्णवाक्येन उत्तराणि लिखत — भृगोः जिज्ञासा कस्मिन् विषये आसीत् ?', answer:{ answerKey:'भृगोः जिज्ञासा ब्रह्मविषये आसीत्।', schoolMethod:'भृगोः जिज्ञासा ब्रह्मविषये आसीत् ।' } },
            { id:'q2b', number:'२ (ख)', isHard:false, text:'भृगुणा ब्रह्मज्ञानाय किम् आचरितम् ?', answer:{ answerKey:'भृगुणा ब्रह्मज्ञानाय तपः आचरितम्।', schoolMethod:'भृगुणा ब्रह्मज्ञानाय तपः आचरितम् ।' } },
            { id:'q2c', number:'२ (ग)', isHard:false, text:'भृगुः प्रथमं तपसा ब्रह्मरूपेण किं ज्ञातवान् ?', answer:{ answerKey:'भृगुः प्रथमं तपसा ब्रह्मरूपेण अन्नं ज्ञातवान् ।', schoolMethod:'भृगुः प्रथमं तपसा ब्रह्मरूपेण अन्नं ज्ञातवान् ।' } },
            { id:'q2d', number:'२ (घ)', isHard:false, text:'मनसः के जायन्ते ?', answer:{ answerKey:'मनसः सङ्कल्पाः भावाः विचाराः जायन्ते।', schoolMethod:'मनसः सङ्कल्पाः भावाः विचाराः जायन्ते ।' } },
            { id:'q2e', number:'२ (ङ)', isHard:false, text:'प्राणिनः कस्मात् जायन्ते ?', answer:{ answerKey:'प्राणिनः अन्नात् जायन्ते।', schoolMethod:'प्राणिनः अन्नात् जायन्ते ।' } },
            { id:'q2f', number:'२ (च)', isHard:false, text:'इन्द्रियाणि केन सञ्चाल्यन्ते ?', answer:{ answerKey:'इन्द्रियाणि मनसा सञ्चाल्यन्ते ।', schoolMethod:'इन्द्रियाणि मनसा सञ्चाल्यन्ते ।' } },
            { id:'q2g', number:'२ (छ)', isHard:false, text:'शरीरं कुत्र प्रतिष्ठितम् अस्ति ?', answer:{ answerKey:'शरीरं प्राणे प्रतिष्ठितम् अस्ति।', schoolMethod:'शरीरं प्राणे प्रतिष्ठितम् अस्ति ।' } },
            { id:'q2h', number:'२ (ज)', isHard:false, text:'केन विना स्मृतिशक्तेर्विकासो न भवति ?', answer:{ answerKey:'बुद्धितत्त्वेन विना स्मृतिशक्तेर्विकासो न भवति।', schoolMethod:'बुद्धितत्त्वेन विना स्मृतिशक्तेर्विकासो न भवति ।' } },
            { id:'q2i', number:'२ (झ)', isHard:false, text:'भृगुः तपसा केषां महत्त्वं ज्ञातवान् ?', answer:{ answerKey:'भृगुः तपसा अन्नस्य प्राणस्य मनसः विज्ञानस्य आनन्दस्य महत्त्वं ज्ञातवान् ।', schoolMethod:'भृगुः तपसा अन्नस्य प्राणस्य मनसः विज्ञानस्य आनन्दस्य महत्त्वं ज्ञातवान् ।' } },
            { id:'q3a', number:'३ (क)', isHard:false, text:'उदाहरणं दृष्ट्वा ‘किं सत्यं किम् असत्यम्’ इति रिक्तस्थाने पूरयत — प्रस्तुते पाठे पितापुत्रयोः संवादः अस्ति।', answer:{ answerKey:'सत्यम्', schoolMethod:'(क) सत्यम्' } },
            { id:'q3b', number:'३ (ख)', isHard:false, text:'अस्मिन् संवादे अन्नस्य महत्त्वं वर्णितम्।', answer:{ answerKey:'सत्यम्', schoolMethod:'(ख) सत्यम्' } },
            { id:'q3c', number:'३ (ग)', isHard:false, text:'प्राणिनः मनसः जायन्ते इति कथनम् अस्ति।', answer:{ answerKey:'असत्यम्', schoolMethod:'(ग) असत्यम्' } },
            { id:'q3d', number:'३ (घ)', isHard:false, text:'अन्नेन शरीरं वर्धते।', answer:{ answerKey:'सत्यम्', schoolMethod:'(घ) सत्यम्' } },
            { id:'q3e', number:'३ (ङ)', isHard:false, text:'मनः सारथिरूपेण अस्मान् कर्मणि प्रवर्तयति।', answer:{ answerKey:'असत्यम्', schoolMethod:'(ङ) असत्यम्' } },
            { id:'q3f', number:'३ (च)', isHard:false, text:'भृगुः वरुणस्य पुत्रोऽस्ति।', answer:{ answerKey:'सत्यम्', schoolMethod:'(च) सत्यम्' } },
            { id:'q3g', number:'३ (छ)', isHard:false, text:'भृगुः तपसा मनो ब्रह्मरूपेण ज्ञातवान्।', answer:{ answerKey:'सत्यम्', schoolMethod:'(छ) सत्यम्' } },
            { id:'q3h', number:'३ (ज)', isHard:false, text:'विना योगे तृतीया विभक्तिर्भवति।', answer:{ answerKey:'सत्यम्', schoolMethod:'(ज) सत्यम्' } },
            { id:'q4a', number:'४ (क)', isHard:false, text:'क्रियापदेन सह समुचितं पदं योजयत — प्राणिनः – १. क्रियताम्', answer:{ answerKey:'प्राणिनः – ३. जायन्ते', schoolMethod:'प्राणिनः – ३. जायन्ते' } },
            { id:'q4b', number:'४ (ख)', isHard:false, text:'शरीरम् – २. कुरुताम्', answer:{ answerKey:'शरीरम् – ४. वर्धते', schoolMethod:'शरीरम् – ४. वर्धते' } },
            { id:'q4c', number:'४ (ग)', isHard:false, text:'तपः – ३. जायन्ते', answer:{ answerKey:'तपः – २. कुरुताम्', schoolMethod:'तपः – २. कुरुताम्' } },
            { id:'q4d', number:'४ (घ)', isHard:false, text:'पितरं – ४. वर्धते', answer:{ answerKey:'पितरं – ५. ब्रूते', schoolMethod:'पितरं – ५. ब्रूते' } },
            { id:'q4e', number:'४ (ङ)', isHard:false, text:'यत्नः – ५. ब्रूते', answer:{ answerKey:'यत्नः – १. क्रियताम्', schoolMethod:'यत्नः – १. क्रियताम्' } },
            { id:'q5a', number:'५ (क)', isHard:false, text:'अवशिष्ट-धातुरूपाणि पूरयत — एकवचनम् – द्विवचनम् – बहुवचनम्\n(क) प्रथमपुरुषः — वर्तते – ……. – …………।', answer:{ answerKey:'वर्तते – वर्तेते – वर्तन्ते', schoolMethod:'(क) वर्तते – वर्तेते – वर्तन्ते' } },
            { id:'q5b', number:'५ (ख)', isHard:false, text:'(ख) मध्यमपुरुषः — ……. – ……. – …………।', answer:{ answerKey:'वर्तसे – वर्तेथे – वर्तध्वे', schoolMethod:'(ख) वर्तसे – वर्तेथे – वर्तध्वे' } },
            { id:'q5c', number:'५ (ग)', isHard:false, text:'(ग) उत्तमपुरुषः — …….. – ……. – …………।', answer:{ answerKey:'वर्ते – वर्तावहे – वर्तामहे', schoolMethod:'(ग) वर्ते – वर्तावहे – वर्तामहे' } },
          { id:'q6a', number:'६ (क)', isHard:false, text:'एतानि पदानि लट्-लकारस्य त्रिषु पुरुषेषु रूपाणि पठत लिखत च — प्रथमपुरुषः\nलभते, जायते, भाषते, विद्यते, मोदते, सेवते, सहते, शोभते, यतते, वर्धते, मन्यते, द्योतते, रोचते, कम्पते, याचते, सहते, स्पर्धते, लज्जते, क्षीयते', answer:{ answerKey:'लभते – लभेते – लभन्ते\nजायते – जायेते – जायन्ते\nभाषते – भाषेते – भाषन्ते\nविद्यते – विद्येते – विद्यन्ते\nमोदते – मोदेते – मोदन्ते\nसेवते – सेवेते – सेवन्ते\nसहते – सहेते – सहन्ते\nशोभते – शोभेते – शोभन्ते\nयतते – यतेते – यतन्ते\nवर्धते – वर्धेते – वर्धन्ते\nमन्यते – मन्येते – मन्यन्ते\nद्योतते – द्योतेते – द्योतन्ते\nरोचते – रोचेते – रोचन्ते\nकम्पते – कम्पेते – कम्पन्ते\nयाचते – याचेते – याचन्ते\nस्पर्धते – स्पर्धेते – स्पर्धन्ते\nलज्जते – लज्जेते – लज्जन्ते\nक्षीयते – क्षीयेते – क्षीयन्ते', schoolMethod:'लभते – लभेते – लभन्ते\nजायते – जायेते – जायन्ते\nभाषते – भाषेते – भाषन्ते\nविद्यते – विद्येते – विद्यन्ते\nमोदते – मोदेते – मोदन्ते\nसेवते – सेवेते – सेवन्ते\nसहते – सहेते – सहन्ते\nशोभते – शोभेते – शोभन्ते\nयतते – यतेते – यतन्ते\nवर्धते – वर्धेते – वर्धन्ते\nमन्यते – मन्येते – मन्यन्ते\nद्योतते – द्योतेते – द्योतन्ते\nरोचते – रोचेते – रोचन्ते\nकम्पते – कम्पेते – कम्पन्ते\nयाचते – याचेते – याचन्ते\nस्पर्धते – स्पर्धेते – स्पर्धन्ते\nलज्जते – लज्जेते – लज्जन्ते\nक्षीयते – क्षीयेते – क्षीयन्ते' } },
          { id:'q6b', number:'६ (ख)', isHard:false, text:'एतानि पदानि लट्-लकारस्य त्रिषु पुरुषेषु रूपाणि पठत लिखत च — मध्यमपुरुषः\nलभते, जायते, भाषते, विद्यते, मोदते, सेवते, सहते, शोभते, यतते, वर्धते, मन्यते, द्योतते, रोचते, कम्पते, याचते, सहते, स्पर्धते, लज्जते, क्षीयते', answer:{ answerKey:'लभसे – लभेथे – लभध्वे\nजायसे – जायेथे – जायध्वे\nभाषसे – भाषेथे – भाषध्वे\nविद्यसे – विद्येथे – विद्यध्वे\nमोदसे – मोदेथे – मोदध्वे\nसेवसे – सेवेथे – सेवध्वे\nसहसे – सहेथे – सहध्वे\nशोभसे – शोभेथे – शोभध्वे\nयतसे – यतेथे – यतध्वे\nवर्धसे – वर्धेथे – वर्धध्वे\nमन्यसे – मन्येथे – मन्यध्वे\nद्योतसे – द्योतेथे – द्योतध्वे\nरोचसे – रोचेथे – रोचध्वे\nकम्पसे – कम्पेथे – कम्पध्वे\nयाचसे – याचेथे – याचध्वे\nस्पर्धसे – स्पर्धेथे – स्पर्धध्वे\nलज्जसे – लज्जेथे – लज्जध्वे\nक्षीयसे – क्षीयेथे – क्षीयध्वे', schoolMethod:'लभसे – लभेथे – लभध्वे\nजायसे – जायेथे – जायध्वे\nभाषसे – भाषेथे – भाषध्वे\nविद्यसे – विद्येथे – विद्यध्वे\nमोदसे – मोदेथे – मोदध्वे\nसेवसे – सेवेथे – सेवध्वे\nसहसे – सहेथे – सहध्वे\nशोभसे – शोभेथे – शोभध्वे\nयतसे – यतेथे – यतध्वे\nवर्धसे – वर्धेथे – वर्धध्वे\nमन्यसे – मन्येथे – मन्यध्वे\nद्योतसे – द्योतेथे – द्योतध्वे\nरोचसे – रोचेथे – रोचध्वे\nकम्पसे – कम्पेथे – कम्पध्वे\nयाचसे – याचेथे – याचध्वे\nस्पर्धसे – स्पर्धेथे – स्पर्धध्वे\nलज्जसे – लज्जेथे – लज्जध्वे\nक्षीयसे – क्षीयेथे – क्षीयध्वे' } },
          { id:'q6c', number:'६ (ग)', isHard:false, text:'एतानि पदानि लट्-लकारस्य त्रिषु पुरुषेषु रूपाणि पठत लिखत च — उत्तमपुरुषः\nलभते, जायते, भाषते, विद्यते, मोदते, सेवते, सहते, शोभते, यतते, वर्धते, मन्यते, द्योतते, रोचते, कम्पते, याचते, सहते, स्पर्धते, लज्जते, क्षीयते', answer:{ answerKey:'लभे – लभावहे – लभामहे\nजाये – जायावहे – जायामहे\nभाषे – भाषावहे – भाषामहे\nविद्ये – विद्यावहे – विद्यामहे\nमोदे – मोदावहे – मोदामहे\nसेवे – सेवावहे – सेवामहे\nसहे – सहावहे – सहामहे\nशोभे – शोभावहे – शोभामहे\nयते – यतावहे – यतामहे\nवर्धे – वर्धावहे – वर्धामहे\nमन्ये – मन्यावहे – मन्यामहे\nद्योते – द्योतावहे – द्योतामहे\nरोचे – रोचावहे – रोचामहे\nकम्पे – कम्पावहे – कम्पामहे\nयाचे – याचावहे – याचामहे\nस्पर्धे – स्पर्धावहे – स्पर्धामहे\nलज्जे – लज्जावहे – लज्जामहे\nक्षीये – क्षीयावहे – क्षीयामहे', schoolMethod:'लभे – लभावहे – लभामहे\nजाये – जायावहे – जायामहे\nभाषे – भाषावहे – भाषामहे\nविद्ये – विद्यावहे – विद्यामहे\nमोदे – मोदावहे – मोदामहे\nसेवे – सेवावहे – सेवामहे\nसहे – सहावहे – सहामहे\nशोभे – शोभावहे – शोभामहे\nयते – यतावहे – यतामहे\nवर्धे – वर्धावहे – वर्धामहे\nमन्ये – मन्यावहे – मन्यामहे\nद्योते – द्योतावहे – द्योतामहे\nरोचे – रोचावहे – रोचामहे\nकम्पे – कम्पावहे – कम्पामहे\nयाचे – याचावहे – याचामहे\nस्पर्धे – स्पर्धावहे – स्पर्धामहे\nलज्जे – लज्जावहे – लज्जामहे\nक्षीये – क्षीयावहे – क्षीयामहे' } },
          { id:'q7a', number:'७ (क)', isHard:false, text:'आत्मनेपदिधातूनां लोट्-लकारे त्रिषु पुरुषेषु अभ्यासं कुरुत लिखत च —\nवन्द्-धातुः, लोट्-लकारः: वन्दताम् – वन्देताम् – वन्दन्ताम् / वन्दस्व – वन्देथाम् – वन्दध्वम् / वन्दै – वन्दावहै – वन्दामहै\n१. मोदताम् — एकवचनम् – द्विवचनम् – बहुवचनम्', answer:{ answerKey:'मोदताम् – मोदेताम् – मोदन्ताम्\nमोदस्व – मोदेथाम् – मोदध्वम्\nमोदै – मोदावहै – मोदामहै', schoolMethod:'मोदताम् – मोदेताम् – मोदन्ताम्\nमोदस्व – मोदेथाम् – मोदध्वम्\nमोदै – मोदावहै – मोदामहै' } },
          { id:'q7b', number:'७ (ख)', isHard:false, text:'आत्मनेपदिधातूनां लोट्-लकारे त्रिषु पुरुषेषु अभ्यासं कुरुत लिखत च —\nकृ-धातुः, लोट्-लकारः: कुरुताम् – कुर्वाताम् – कुर्वताम् / कुरुष्व – कुर्वाथाम् – कुरुध्वम् / करवै – करवावहै – करवामहै\n२. वर्धताम् — एकवचनम् – द्विवचनम् – बहुवचनम्', answer:{ answerKey:'वर्धताम् – वर्धेताम् – वर्धन्ताम्\nवर्धस्व – वर्धेथाम् – वर्धध्वम्\nवर्धै – वर्धावहै – वर्धामहै', schoolMethod:'वर्धताम् – वर्धेताम् – वर्धन्ताम्\nवर्धस्व – वर्धेथाम् – वर्धध्वम्\nवर्धै – वर्धावहै – वर्धामहै' } },
            { id:'q8a', number:'८ (क)', isHard:false, text:'कर्तृपदानुसारं लोट्-लकारेण क्रियापदं परिवर्तयत — बालकः अन्नस्य निन्दां न कुरुते । – भवान् …………', answer:{ answerKey:'भवान् अन्नस्य निन्दां न कुरुताम्।', schoolMethod:'भवान् अन्नस्य निन्दां न कुरुताम् ।' } },
            { id:'q8b', number:'८ (ख)', isHard:false, text:'मम जीवने यशो वर्धते । – तव ……………', answer:{ answerKey:'तव जीवने यशो वर्धताम् ।', schoolMethod:'तव जीवने यशो वर्धताम् ।' } },
            { id:'q8c', number:'८ (ग)', isHard:false, text:'अहं बौद्धिकविकासाय सदा योगासनं कुर्वे । – त्वं ………', answer:{ answerKey:'त्वं बौद्धिकविकासाय सदा योगासनं कुरुष्व ।', schoolMethod:'त्वं बौद्धिकविकासाय सदा योगासनं कुरुष्व ।' } },
            { id:'q8d', number:'८ (घ)', isHard:false, text:'रमेशः सर्वदा सत्यं भाषते । – दिनेशः …………', answer:{ answerKey:'दिनेशः सदा सत्यं भाषताम् ।', schoolMethod:'दिनेशः सदा सत्यं भाषताम् ।' } },
            { id:'q8e', number:'८ (ङ)', isHard:false, text:'छात्रः लक्ष्यसिद्धये कष्टं सहते। – अहं …………', answer:{ answerKey:'अहं लक्ष्यसिद्धये कष्टं सहै ।', schoolMethod:'अहं लक्ष्यसिद्धये कष्टं सहै ।' } },
            { id:'q8f', number:'८ (च)', isHard:false, text:'साधवः सर्वदा रमन्ते । – भवन्तः ………..', answer:{ answerKey:'भवन्तः सर्वदा रमन्ताम् ।', schoolMethod:'भवन्तः सर्वदा रमन्ताम् ।' } },
            { id:'q8g', number:'८ (छ)', isHard:false, text:'भवान् योगेन आरोग्यं लभते । – अहं ………….', answer:{ answerKey:'अहं योगेन आरोग्यं लभै ।', schoolMethod:'अहं योगेन आरोग्यं लभै ।' } },
            { id:'q8h', number:'८ (ज)', isHard:false, text:'रमा सदा सत्कर्मणि यतते । – लता ……….', answer:{ answerKey:'लता सदा सत्कर्मणि यतताम् ।', schoolMethod:'लता सदा सत्कर्मणि यतताम् ।' } },
            { id:'q8i', number:'८ (झ)', isHard:false, text:'भक्तः ईश्वरं वन्दते । – त्वं …………', answer:{ answerKey:'त्वं ईश्वरं वन्दस्व ।', schoolMethod:'त्वं ईश्वरं वन्दस्व ।' } },
          ]
        },
        ] },
      { id:'ch09', number:9,  title:'कृतं प्रतिकृतं भूयादेष धर्मः सनातनः',                 slug:'kritam-pratikritam-bhuyadesha-dharmah-sanatanah', code:'0904sk09', exercises:[
        { id:'s1', title:'अभ्यासाद् जायते सिद्धिः', questions:[
            { id:'q1a', number:'१ (क)', isHard:false, text:'एकपदेन उत्तरत — भीमस्य जननी का ?', answer:{ answerKey:'कुन्ती', schoolMethod:'भीमस्य जननी कुन्ती ।' } },
            { id:'q1b', number:'१ (ख)', isHard:false, text:'कुन्त्या निश्चितं कः न समर्थयति ?', answer:{ answerKey:'युधिष्ठिरः', schoolMethod:'युधिष्ठिरः कुन्त्याः निश्चितं न समर्थयति ।' } },
            { id:'q1c', number:'१ (ग)', isHard:false, text:'पाण्डवानाम् उपकर्ता कः ?', answer:{ answerKey:'विप्रः / ब्राह्मणः', schoolMethod:'पाण्डवानाम् उपकर्ता विप्रः (ब्राह्मणः) ।' } },
            { id:'q1d', number:'१ (घ)', isHard:false, text:'कं चिन्तयन् दुर्योधनः निद्रां न लभते ?', answer:{ answerKey:'भीमम्', schoolMethod:'भीमं चिन्तयन् दुर्योधनः निद्रां न लभते ।' } },
            { id:'q1e', number:'१ (ङ)', isHard:false, text:'पाण्डवाः कुत्र निवसन्ति स्म ?', answer:{ answerKey:'एकचक्रनगरे', schoolMethod:'पाण्डवाः एकचक्रनगरे निवसन्ति स्म ।' } },
            { id:'q1f', number:'१ (च)', isHard:false, text:'भरतवंशप्रदीपः कः ?', answer:{ answerKey:'भीमः', schoolMethod:'भरतवंशप्रदीपः भीमः ।' } },
            { id:'q1g', number:'१ (छ)', isHard:false, text:'कः भृशं परिदेवयते ?', answer:{ answerKey:'तपस्वी / ब्राह्मणः', schoolMethod:'तपस्वी (ब्राह्मणः) भृशं परिदेवयते ।' } },
            { id:'q2a', number:'२ (क)', isHard:false, text:'पूर्णवाक्येन उत्तरत — “भैक्षप्रदानेन ……” इति श्लोकानुसारं सनातनः धर्मः कः ?', answer:{ answerKey:'“भैक्षप्रदानेन …” इति श्लोकानुसारं ‘कृतं प्रतिकृतं भूयात्’ एषः सनातनः धर्मः भवति ।', schoolMethod:'“भैक्षप्रदानेन …” इति श्लोकानुसारं ‘कृतं प्रतिकृतं भूयात्’ एषः सनातनः धर्मः भवति ।' } },
            { id:'q2b', number:'२ (ख)', isHard:false, text:'बकनामा दैत्यः कुत्र वसति ?', answer:{ answerKey:'बकनामा दैत्यः एकचक्रस्य पुरस्य समीपे पर्वते वसति ।', schoolMethod:'बकनामा दैत्यः एकचक्रस्य पुरस्य समीपे पर्वते वसति ।' } },
            { id:'q2c', number:'२ (ग)', isHard:false, text:'कुन्ती किं प्रतिश्रुतवती ?', answer:{ answerKey:'ब्राह्मणपरिवारस्य दुःस्थितिं ज्ञात्वा कुन्ती प्रतिश्रुतवती यत् स्वपुत्रेषु एकं बकासुरस्य समीपं प्रेषयामि इति ।', schoolMethod:'ब्राह्मणपरिवारस्य दुःस्थितिं ज्ञात्वा कुन्ती प्रतिश्रुतवती यत् स्वपुत्रेषु एकं बकासुरस्य समीपं प्रेषयामि इति ।' } },
            { id:'q2d', number:'२ (घ)', isHard:false, text:'भीमस्य अग्रजः कः ?', answer:{ answerKey:'भीमस्य अग्रजः युधिष्ठिरः आसीत् ।', schoolMethod:'भीमस्य अग्रजः युधिष्ठिरः आसीत् ।' } },
            { id:'q2e', number:'२ (ङ)', isHard:false, text:'का प्रत्यादेशं न अर्हति ?', answer:{ answerKey:'मातुः आज्ञा प्रत्यादेशं न अर्हति।', schoolMethod:'मातुः आज्ञा प्रत्यादेशं न अर्हति ।' } },
            { id:'q2f', number:'२ (च)', isHard:false, text:'पौराः बकासुराय कथं बलिम् आहरन्ति ?', answer:{ answerKey:'पौराः बकासुराय पर्यायक्रमेण बलिम् आहरन्ति ।', schoolMethod:'पौराः बकासुराय पर्यायक्रमेण बलिम् आहरन्ति ।' } },
            { id:'q2g', number:'२ (छ)', isHard:false, text:'क्षत्रियाणां धर्मः कः ?', answer:{ answerKey:'नररक्षणं क्षत्रियाणां धर्मः अस्ति ।', schoolMethod:'नररक्षणं क्षत्रियाणां धर्मः अस्ति ।' } },
            { id:'q3', number:'३', isHard:false, text:'अधस्तात् दत्तानि वाक्यानि केन कं प्रति उक्तानि इति निर्दिशत —\nयथा — तस्माद् बालकस्य पिता तपस्वी शोचति। (कुन्त्या — भीमं प्रति)\n१. न हि मातुराज्ञा प्रत्यादेशमर्हति।\n२. न हि खरदंष्ट्रो मृगाधिपः सहायमपेक्षते।\n३. क्षत्रियाण्या यदुचितं तदनुष्ठितम्।\n४. अपि हस्तद्वयेन भोक्ष्यसे?\n५. तस्य भीमस्य प्रेषणं कथं नु त्वया सङ्कल्पितम् ?\n६. नरभक्षणं नाम मांसाशिनां राक्षसानां धर्मः।', answer:{ answerKey:'केन / कया – कं / कां प्रति\n१. भीमेन – युधिष्ठिरम्\n२. भीमेन – अर्जुनम्\n३. भीमेन – कुन्तीम्\n४. सहदेवेन – भीमम्\n५. युधिष्ठिरेण – कुन्तीम्\n६. बकासुरेण – भीमम्', schoolMethod:'केन / कया – कं / कां प्रति\n१. भीमेन – युधिष्ठिरम्\n२. भीमेन – अर्जुनम्\n३. भीमेन – कुन्तीम्\n४. सहदेवेन – भीमम्\n५. युधिष्ठिरेण – कुन्तीम्\n६. बकासुरेण – भीमम्' } },
            { id:'q4a', number:'४ (क)', isHard:false, text:'सन्धिं विभज्य सन्धिनाम लिखत — <u>सम्यगनुष्ठितम्</u>', answer:{ answerKey:'सम्यक् + अनुष्ठितम् – (व्यञ्जन सन्धिः)', schoolMethod:'सम्यक् + अनुष्ठितम् – (व्यञ्जन सन्धिः)' } },
            { id:'q4b', number:'४ (ख)', isHard:false, text:'<u>पुरस्यादूरवर्तिनि</u> पर्वते वसति बकनामा दैत्यः ।', answer:{ answerKey:'पुरस्य + अदूरवर्तिनि – (दीर्घ सन्धिः)', schoolMethod:'पुरस्य + अदूरवर्तिनि – (दीर्घ सन्धिः)' } },
            { id:'q4c', number:'४ (ग)', isHard:false, text:'श्रुतं तस्य <u>दुरात्मनो वृत्तम्</u> ।', answer:{ answerKey:'दुरात्मनः + वृत्तम् – (विसर्ग सन्धिः)', schoolMethod:'दुरात्मनः + वृत्तम् – (विसर्ग सन्धिः)' } },
            { id:'q4d', number:'४ (घ)', isHard:false, text:'भोज्यसमाहारे <u>मानुषोऽपि</u> तस्मै प्रेषयितव्यः।', answer:{ answerKey:'मानुषः + अपि – (विसर्ग सन्धिः)', schoolMethod:'मानुषः + अपि – (विसर्ग सन्धिः)' } },
            { id:'q4e', number:'४ (ङ)', isHard:false, text:'मातः! <u>नास्त्यत्र</u> किमप्यनुशोचितव्यम्।', answer:{ answerKey:'नास्ति + अत्र – (यण् सन्धिः)', schoolMethod:'नास्ति + अत्र – (यण् सन्धिः)' } },
            { id:'q4f', number:'४ (च)', isHard:false, text:'क्षत्रियाण्या <u>यदुचितं</u> तदनुष्ठितम्।', answer:{ answerKey:'यत् + उचितं – (व्यञ्जन सन्धिः)', schoolMethod:'यत् + उचितं – (व्यञ्जन सन्धिः)' } },
            { id:'q4g', number:'४ (छ)', isHard:false, text:'स खल्वेक<u>पुत्रस्तपस्वी</u> भृशं परिदेवयते ।', answer:{ answerKey:'पुत्रः + तपस्वी – (विसर्ग सन्धिः)', schoolMethod:'पुत्रः + तपस्वी – (विसर्ग सन्धिः)' } },
            { id:'q4h', number:'४ (ज)', isHard:false, text:'कथं नु त्वया <u>सङ्कल्पितम्</u> ।', answer:{ answerKey:'सम् + कल्पितम् – (व्यञ्जन सन्धिः)', schoolMethod:'सम् + कल्पितम् – (व्यञ्जन सन्धिः)' } },
            { id:'q4i', number:'४ (झ)', isHard:false, text:'<u>धर्मसङ्ग्रहोऽत्र</u> द्रष्टव्यः ।', answer:{ answerKey:'धर्मसङ्ग्रहः + अत्र – (विसर्ग सन्धिः)', schoolMethod:'धर्मसङ्ग्रहः + अत्र – (विसर्ग सन्धिः)' } },
            { id:'q4j', number:'४ (ञ)', isHard:false, text:'मानुषभोजी <u>स राक्षस</u> इति श्रूयते ।', answer:{ answerKey:'सः + राक्षसः – (विसर्ग सन्धिः)', schoolMethod:'सः + राक्षसः – (विसर्ग सन्धिः)' } },
            { id:'q5', number:'५', isHard:false, text:'पर्यायवाचि पदानां मेलनं कुरुत —\n(क) आयोधनम् – १. ब्राह्मणः\n(ख) विप्रः – २. जननी\n(ग) असुरः – ३. अग्निः\n(घ) अम्ब – ४. दैत्यः\n(ङ) हुताशनः – ५. युद्धम्', answer:{ answerKey:'(क) आयोधनम् – ५. युद्धम्\n(ख) विप्रः – १. ब्राह्मणः\n(ग) असुरः – ४. दैत्यः\n(घ) अम्ब – २. जननी\n(ङ) हुताशनः – ३. अग्निः', schoolMethod:'पर्यायमेलनम् —\n(क) आयोधनम् – ५. युद्धम्\n(ख) विप्रः – १. ब्राह्मणः\n(ग) असुरः – ४. दैत्यः\n(घ) अम्ब – २. जननी\n(ङ) हुताशनः – ३. अग्निः' } },
            { id:'q6a', number:'६ (क)', isHard:false, text:'विपरीतार्थकं शब्दं लिखत — उपकृतः', answer:{ answerKey:'अपकृतः', schoolMethod:'उपकृतः – अपकृतः' } },
            { id:'q6b', number:'६ (ख)', isHard:false, text:'अग्रजस्य', answer:{ answerKey:'अनुजस्य', schoolMethod:'अग्रजस्य – अनुजस्य' } },
            { id:'q6c', number:'६ (ग)', isHard:false, text:'उचितम्', answer:{ answerKey:'अनुचितम्', schoolMethod:'उचितम् – अनुचितम्' } },
            { id:'q6d', number:'६ (घ)', isHard:false, text:'हर्षः', answer:{ answerKey:'दुःख / शोकः', schoolMethod:'हर्षः – दुःख / शोकः' } },
            { id:'q7a', number:'७ (क)', isHard:false, text:'मञ्जूषातः समुचितं विशेषणपदं चित्वा लिखत — (मञ्जूषा: क्षत्रियाणी, शकटपूरं, प्रतिवेशी, खरदंष्ट्रः, जठरस्थः, कौन्तेयः, पीवरौ) — ………… मृष्टान्नम्', answer:{ answerKey:'शकटपूरं', schoolMethod:'शकटपूरं मृष्टान्नम्' } },
            { id:'q7b', number:'७ (ख)', isHard:false, text:'………… ब्राह्मणः', answer:{ answerKey:'प्रतिवेशी', schoolMethod:'प्रतिवेशी ब्राह्मणः' } },
            { id:'q7c', number:'७ (ग)', isHard:false, text:'………… मृगाधिपः', answer:{ answerKey:'खरदंष्ट्रः', schoolMethod:'खरदंष्ट्रः मृगाधिपः' } },
            { id:'q7d', number:'७ (घ)', isHard:false, text:'………… भीमः', answer:{ answerKey:'कौन्तेयः', schoolMethod:'कौन्तेयः भीमः' } },
            { id:'q7e', number:'७ (ङ)', isHard:false, text:'………… कुन्ती', answer:{ answerKey:'क्षत्रियाणी', schoolMethod:'क्षत्रियाणी कुन्ती' } },
            { id:'q7f', number:'७ (च)', isHard:false, text:'………… हुताशनः', answer:{ answerKey:'जठरस्थः', schoolMethod:'जठरस्थः हुताशनः' } },
            { id:'q8a', number:'८ (क)', isHard:false, text:'समस्तपदं लिखत — वीरस्य <u>भुजयोः बलम्</u> आश्रित्य वयं सुखं शेमहे ।', answer:{ answerKey:'भुजबलम्', schoolMethod:'भुजयोः बलम् – भुजबलम्' } },
            { id:'q8b', number:'८ (ख)', isHard:false, text:'भवता <u>धर्माणां सङ्ग्रहः</u> द्रष्टव्यः ।', answer:{ answerKey:'धर्मसङ्ग्रहः', schoolMethod:'धर्माणां सङ्ग्रहः – धर्मसङ्ग्रहः' } },
            { id:'q8c', number:'८ (ग)', isHard:false, text:'नहि <u>मातुः आज्ञा</u> प्रत्यादेशमर्हति ।', answer:{ answerKey:'मातुराज्ञा', schoolMethod:'मातुः आज्ञा – मातुराज्ञा' } },
            { id:'q8d', number:'८ (घ)', isHard:false, text:'<u>धनुः धरति</u> इति अहम् अनुगमिष्यामि ।', answer:{ answerKey:'धनुर्धरः', schoolMethod:'धनुः धरति – धनुर्धरः' } },
            { id:'q8e', number:'८ (ङ)', isHard:false, text:'नहि खरदंष्ट्रः <u>मृगाणाम् अधिपः</u> सहायमपेक्षते ।', answer:{ answerKey:'मृगाधिपः', schoolMethod:'मृगाणाम् अधिपः – मृगाधिपः' } },
            { id:'q8f', number:'८ (च)', isHard:false, text:'अस्य पुरस्य न <u>दूरे वर्तते</u> पर्वते वसति बकनामा दैत्यः।', answer:{ answerKey:'अदूरवर्तिनि', schoolMethod:'न दूरे वर्तते – अदूरवर्तिनि' } },
            { id:'q9', number:'९', isHard:false, text:'अधोलिखितवाक्यानाम् उचितभावैः सह सम्मेलनं कुरुत —\n(क) धनुर्धरोऽहमनुगमिष्यामि।\n(ख) भीमस्य प्रेषणं कथं नु त्वया सङ्कल्पितम् ?\n(ग) अपि हस्तद्वयेन भोक्ष्यसे ?\n(घ) हनिष्यामि तं दुरात्मानम्।\n(ङ) स खल्वेकपुत्रस्तपस्वी भृशं परिदेवयते ।\n(च) मानुषापसद, परिवेषय मे भोजनम् ।\nभावाः — १. हासः २. निराशा ३. ग्लानिः ४. अधिकारः ५. ओजः ६. धैर्यम्', answer:{ answerKey:'(क) धनुर्धरोऽहमनुगमिष्यामि । – ४. अधिकारः\n(ख) भीमस्य प्रेषणं कथं नु त्वया सङ्कल्पितम् ? – ६. धैर्यम्\n(ग) अपि हस्तद्वयेन भोक्ष्यसे ? – १. हासः\n(घ) हनिष्यामि तं दुरात्मानम् । – ५. ओजः\n(ङ) स खल्वेकपुत्रस्तपस्वी भृशं परिदेवयते । – २. निराशा\n(च) मानुषापसद, परिवेषय मे भोजनम् । – ३. ग्लानिः', schoolMethod:'भाव-मेलनम् —\n(क) धनुर्धरोऽहमनुगमिष्यामि । – ४. अधिकारः\n(ख) भीमस्य प्रेषणं कथं नु त्वया सङ्कल्पितम् ? – ६. धैर्यम्\n(ग) अपि हस्तद्वयेन भोक्ष्यसे ? – १. हासः\n(घ) हनिष्यामि तं दुरात्मानम् । – ५. ओजः\n(ङ) स खल्वेकपुत्रस्तपस्वी भृशं परिदेवयते । – २. निराशा\n(च) मानुषापसद, परिवेषय मे भोजनम् । – ३. ग्लानिः' } },
            { id:'q10a', number:'१० (क)', isHard:false, text:'वाच्यपरिवर्तनं कुरुत — कर्मवाच्यम् से कर्तृवाच्यम् — क्षत्रियाण्या अनुष्ठितम्।', answer:{ answerKey:'क्षत्रियाणी अनुष्ठितवती।', schoolMethod:'क्षत्रियाणी अनुष्ठितवती ।\nयथा — भवत्या प्रतिश्रुतम् → भवती प्रतिश्रुतवती ।' } },
            { id:'q10b', number:'१० (ख)', isHard:false, text:'भवत्या सज्जीक्रियताम्।', answer:{ answerKey:'भवती सज्जीकुरुताम्।', schoolMethod:'भवती सज्जीकुरुताम् ।' } },
            { id:'q10c', number:'१० (ग)', isHard:false, text:'भवत्या उपक्षिप्तम् ।', answer:{ answerKey:'भवती उपक्षिप्तवती।', schoolMethod:'भवती उपक्षिप्तवती ।' } },
            { id:'q10d', number:'१० (घ)', isHard:false, text:'त्वया सङ्कल्पितम् ।', answer:{ answerKey:'त्वं सङ्कल्पितवती।', schoolMethod:'त्वं सङ्कल्पितवती ।' } },
            { id:'q10e', number:'१० (ङ)', isHard:false, text:'भवता धर्मसङ्ग्रहः द्रष्टव्यः ।', answer:{ answerKey:'भवान् धर्मसङ्ग्रहं दृष्टवान्।', schoolMethod:'भवान् धर्मसङ्ग्रहं दृष्टवान् ।' } },
            { id:'q10f', number:'१० (च)', isHard:false, text:'पौरजनैः मानुषः प्रेषयितव्यः ।', answer:{ answerKey:'पौरजनाः मानुषं प्रेषितवन्तः।', schoolMethod:'पौरजनाः मानुषं प्रेषितवन्तः ।' } },
          ]
        },
        ] },
      { id:'ch10', number:10, title:'णमो अरिहन्ताणम्',                                   slug:'namo-arhantanam',                          code:'0904sk10', exercises:[
        { id:'s1', title:'अभ्यासाद् जायते सिद्धिः', questions:[
            { id:'q1a', number:'१ (क)', isHard:false, text:'एकपदेन उत्तरं लिखत — ऋषभेण निर्मितस्य नगरस्य नाम किम् ?', answer:{ answerKey:'विनिता', schoolMethod:'ऋषभेण निर्मितस्य नगरस्य नाम विनिता ।' } },
            { id:'q1b', number:'१ (ख)', isHard:false, text:'ऋषभस्य प्रसिद्धे द्वे कन्ये के ?', answer:{ answerKey:'ब्राह्मी सुन्दरी च', schoolMethod:'ऋषभस्य प्रसिद्धे द्वे कन्ये ब्राह्मी सुन्दरी च ।' } },
            { id:'q1c', number:'१ (ग)', isHard:false, text:'कस्यां लिप्यां नैकानि शास्त्राणि लिपिबद्धानि ?', answer:{ answerKey:'ब्राह्मीलिप्याम्', schoolMethod:'ब्राह्मीलिप्यां नैकानि शास्त्राणि लिपिबद्धानि ।' } },
            { id:'q1d', number:'१ (घ)', isHard:false, text:'विनिता नामकं राज्यं ऋषभः कस्मै समर्पितवान् ?', answer:{ answerKey:'भरताय', schoolMethod:'विनिता नामकं राज्यं ऋषभः भरताय समर्पितवान् ।' } },
            { id:'q1e', number:'१ (ङ)', isHard:false, text:'ऋषभः बाहुबलिने किं राज्यं प्रदत्तवान् ?', answer:{ answerKey:'तक्षशिला', schoolMethod:'ऋषभः बाहुबलिने तक्षशिलां राज्यं प्रदत्तवान् ।' } },
            { id:'q1f', number:'१ (च)', isHard:false, text:'प्रजाः भिक्षायां कानि वस्तूनि यच्छन्ति स्म ?', answer:{ answerKey:'आभरणानि अनर्घवस्तूनि च', schoolMethod:'प्रजाः भिक्षायां आभरणानि अनर्घवस्तूनि च यच्छन्ति स्म ।' } },
            { id:'q2a', number:'२ (क)', isHard:false, text:'पूर्णवाक्येन उत्तरत — देशे काः समस्याः सन्ति इति ऋषभदेवस्य कल्पना प्राप्ता ?', answer:{ answerKey:'जनानाम् आलस्यं, कृषिकार्ये न्यूनता, प्रजासु उत्पादनक्षमतायाः अभावः च इति एतादृश्याः अनेकाः समस्याः सन्ति इति ऋषभदेवस्य कल्पना प्राप्ता।', schoolMethod:'जनानाम् आलस्यं, कृषिकार्ये न्यूनता, प्रजासु उत्पादनक्षमतायाः अभावः च इति एतादृश्याः अनेकाः समस्याः सन्ति इति ऋषभदेवस्य कल्पना प्राप्ता।' } },
            { id:'q2b', number:'२ (ख)', isHard:false, text:'महाराजः केषु कार्येषु प्रजाः प्रशिक्षितवान् ?', answer:{ answerKey:'महाराजः कृषिकार्यं, विविधपदार्थैः भोजननिर्माणं, तन्तुभिः वस्त्रनिर्माणं, गवाम् अश्वादीनां पशूनां पालनं इत्यादि जीवनकौशलानि, काष्ठैः धातुभिः, शिलाभिः च गृहोपयोगिनां वस्तूनां निर्माणं, पात्रनिर्माणं, गृहनिर्माणं, नगरनिर्माणादिकं च प्रजाः प्रशिक्षितवान् ।', schoolMethod:'महाराजः कृषिकार्यं, विविधपदार्थैः भोजननिर्माणं, तन्तुभिः वस्त्रनिर्माणं, गवाम् अश्वादीनां पशूनां पालनं इत्यादि जीवनकौशलानि, काष्ठैः धातुभिः, शिलाभिः च गृहोपयोगिनां वस्तूनां निर्माणं, पात्रनिर्माणं, गृहनिर्माणं, नगरनिर्माणादिकं च प्रजाः प्रशिक्षितवान् ।' } },
            { id:'q2c', number:'२ (ग)', isHard:false, text:'ऋषभदेवस्य जीवनपरिवर्तिनी घटना का आसीत् ?', answer:{ answerKey:'एकदा राजप्रासादे नृत्यकलां प्रदर्शयन्ती नर्तकी सहसा मरणं प्राप्तवती । अनया घटनया ऋषभदेवस्य मनः विक्षुब्धम् अभवत्। एषा घटना तस्य जीवनपरिवर्तिनी घटना आसीत्।', schoolMethod:'एकदा राजप्रासादे नृत्यकलां प्रदर्शयन्ती नर्तकी सहसा मरणं प्राप्तवती । अनया घटनया ऋषभदेवस्य मनः विक्षुब्धम् अभवत्। एषा घटना तस्य जीवनपरिवर्तिनी घटना आसीत्।' } },
            { id:'q2d', number:'२ (घ)', isHard:false, text:'ऋषभदेवस्य दीर्घकालिकस्य उपवासस्य समाप्तिः कथम् अभवत् ?', answer:{ answerKey:'ऋषभदेवस्य प्रपौत्रः श्रेयांसः ऋषभदेवाय पानार्थम् इक्षुरसं दत्तवान् । अनेन ऋषभदेवस्य दीर्घकालिकस्य उपवासस्य समाप्तिः अभवत्।', schoolMethod:'ऋषभदेवस्य प्रपौत्रः श्रेयांसः ऋषभदेवाय पानार्थम् इक्षुरसं दत्तवान् । अनेन ऋषभदेवस्य दीर्घकालिकस्य उपवासस्य समाप्तिः अभवत्।' } },
            { id:'q2e', number:'२ (ङ)', isHard:false, text:'ऋषभदेवः कदा कुत्र च केवलज्ञानं प्राप्तवान् ?', answer:{ answerKey:'ऋषभदेवः फाल्गुनमासस्य कृष्णपक्षे एकादश्यां तिथौ प्रयागराजे अक्षयवटवृक्षस्य अधः केवलज्ञानं प्राप्तवान्।', schoolMethod:'ऋषभदेवः फाल्गुनमासस्य कृष्णपक्षे एकादश्यां तिथौ प्रयागराजे अक्षयवटवृक्षस्य अधः केवलज्ञानं प्राप्तवान्।' } },
            { id:'q2f', number:'२ (च)', isHard:false, text:'जनानां मार्गदर्शनार्थं कं क्रमं रचितवान् ?', answer:{ answerKey:'ऋषभदेवः जनानां मार्गदर्शनार्थं भिक्षुः भिक्षुणी श्रावकः श्राविका च इति क्रमं रचितवान्।', schoolMethod:'ऋषभदेवः जनानां मार्गदर्शनार्थं भिक्षुः भिक्षुणी श्रावकः श्राविका च इति क्रमं रचितवान्।' } },
            { id:'q3', number:'३', isHard:false, text:'समस्तपदानि लिखत —\n(क) महान् च असौ राजा च\n(ख) प्रजानां सुखम्\n(ग) मूलाः समस्याः\n(घ) भोजनस्य निर्माणम्\n(ङ) आर्थिकी स्थितिः\n(च) प्राप्तः आनन्दः येन सः\n(छ) विधिना लिखितम्\n(ज) गृहं गृहं प्रति\n(झ) ब्राह्मीनामा लिपिः', answer:{ answerKey:'(क) महाराजः\n(ख) प्रजासुखम्\n(ग) मूलसमस्याः\n(घ) भोजननिर्माणम्\n(ङ) आर्थिकस्थितिः\n(च) प्राप्तानन्दः\n(छ) विधिलिखितम्\n(ज) प्रतिगृहम्\n(झ) ब्राह्मीलिपिः', schoolMethod:'समस्तपदानि —\n(क) महाराजः\n(ख) प्रजासुखम्\n(ग) मूलसमस्याः\n(घ) भोजननिर्माणम्\n(ङ) आर्थिकस्थितिः\n(च) प्राप्तानन्दः\n(छ) विधिलिखितम्\n(ज) प्रतिगृहम्\n(झ) ब्राह्मीलिपिः' } },
            { id:'q4a', number:'४ (क)', isHard:false, text:'वाक्यानि उदाहरणानुसारं परिवर्तयत — यथा— जनैः स्वयमेव निर्माणकार्यम् आरब्धम्। जनाः स्वयमेव निर्माणकार्यम् आरब्धवन्तः। — महाराजेन राज्यं समर्पितम् ।', answer:{ answerKey:'महाराजः राज्यं समर्पितवान्।', schoolMethod:'महाराजः राज्यं समर्पितवान्।' } },
            { id:'q4b', number:'४ (ख)', isHard:false, text:'केनापि तत् न चिन्तितम् ।', answer:{ answerKey:'कश्चित् अपि तत् न चिन्तितवान् ।', schoolMethod:'कश्चित् अपि तत् न चिन्तितवान् ।' } },
            { id:'q4c', number:'४ (ग)', isHard:false, text:'ऋषभदेवेन दीर्घकालिकः उपवासः कृतः ।', answer:{ answerKey:'ऋषभदेवः दीर्घकालिकम् उपवासम् अकरोत्।', schoolMethod:'ऋषभदेवः दीर्घकालिकम् उपवासम् अकरोत्।' } },
            { id:'q4d', number:'४ (घ)', isHard:false, text:'जनैः जीवनपद्धतिः परिवर्तिता।', answer:{ answerKey:'जनाः जीवनपद्धतिं परिवर्तितवन्तः ।', schoolMethod:'जनाः जीवनपद्धतिं परिवर्तितवन्तः ।' } },
            { id:'q4e', number:'४ (ङ)', isHard:false, text:'ऋषभेण योजना कृता ।', answer:{ answerKey:'ऋषभः योजनां कृतवान्।', schoolMethod:'ऋषभः योजनां कृतवान्।' } },
            { id:'q5a', number:'५ (क)', isHard:false, text:'सन्धिं कुरुत — इति + अतः', answer:{ answerKey:'इत्यतः', schoolMethod:'इति + अतः = इत्यतः' } },
            { id:'q5b', number:'५ (ख)', isHard:false, text:'च + इति', answer:{ answerKey:'चेति', schoolMethod:'च + इति = चेति' } },
            { id:'q5c', number:'५ (ग)', isHard:false, text:'देवस्य + अपि', answer:{ answerKey:'देवस्यापि', schoolMethod:'देवस्य + अपि = देवस्यापि' } },
            { id:'q5d', number:'५ (घ)', isHard:false, text:'तथा + एव', answer:{ answerKey:'तथैव', schoolMethod:'तथा + एव = तथैव' } },
            { id:'q5e', number:'५ (ङ)', isHard:false, text:'इति + एतादृशाः', answer:{ answerKey:'इत्येतादृशाः', schoolMethod:'इति + एतादृशाः = इत्येतादृशाः' } },
            { id:'q5f', number:'५ (च)', isHard:false, text:'ब्राह्मीद्वारा + एव', answer:{ answerKey:'ब्राह्मीद्वारैव', schoolMethod:'ब्राह्मीद्वारा + एव = ब्राह्मीद्वारैव' } },
            { id:'q5g', number:'५ (छ)', isHard:false, text:'प्रस्थितः + अयम्', answer:{ answerKey:'प्रस्थितोऽयम्', schoolMethod:'प्रस्थितः + अयम् = प्रस्थितोऽयम्' } },
          ]
        },
        ] },
      { id:'ch11', number:11, title:'वर्णोच्चारण-शिक्षा २',                               slug:'varnoccarana-siksha-2',                    code:'0904sk11', exercises:[
        { id:'s1', title:'अभ्यासाद् जायते सिद्धिः', questions:[
            { id:'q1a', number:'१ (क)', isHard:false, text:'एकपदेन उत्तरत — वर्णानाम् उत्पत्त्यर्थं कति आवश्यकानि तत्त्वानि भवन्ति ?', answer:{ answerKey:'त्रीणि', schoolMethod:'वर्णानाम् उत्पत्त्यर्थं त्रीणि आवश्यकानि तत्त्वानि भवन्ति ।' } },
            { id:'q1b', number:'१ (ख)', isHard:false, text:'कति स्थानानि सन्ति ?', answer:{ answerKey:'षट्', schoolMethod:'षट् स्थानानि सन्ति ।' } },
            { id:'q1c', number:'१ (ग)', isHard:false, text:'आभ्यन्तर-प्रयत्नः कतिविधः ?', answer:{ answerKey:'पञ्चविधः', schoolMethod:'आभ्यन्तर-प्रयत्नः पञ्चविधः ।' } },
            { id:'q1d', number:'१ (घ)', isHard:false, text:'करणं यदा स्थानं स्पष्ट-रूपेण स्पृशति, तदा करणस्य कः प्रयत्नः भवति ?', answer:{ answerKey:'स्पृष्ट-प्रयत्नः', schoolMethod:'करणं यदा स्थानं स्पष्ट-रूपेण स्पृशति तदा करणस्य स्पृष्ट-प्रयत्नः भवति ।' } },
            { id:'q1e', number:'१ (ङ)', isHard:false, text:'अ-वर्णस्य कति उपभेदाः सन्ति ?', answer:{ answerKey:'त्रयः', schoolMethod:'अ-वर्णस्य त्रयः उपभेदाः सन्ति ।' } },
            { id:'q1f', number:'१ (च)', isHard:false, text:'संवृत-प्रयत्नः कुत्र भवति ?', answer:{ answerKey:'ह्रस्वस्य ‘अ’ वर्ण-प्रयोगे', schoolMethod:'संवृत-प्रयत्नः ह्रस्वस्य ‘अ’ वर्ण-प्रयोगे भवति ।' } },
            { id:'q2a', number:'२ (क)', isHard:false, text:'पूर्णवाक्येन उत्तरत — आभ्यन्तर-प्रयत्नः कः उच्यते ?', answer:{ answerKey:'आस्यस्य अभ्यन्तरे करणं येन प्रयत्नेन स्थानं स्पृशति स्थानस्य समीपं वा याति, सः प्रयत्नः आभ्यन्तर-प्रयत्नः इति उच्यते।', schoolMethod:'आस्यस्य अभ्यन्तरे करणं येन प्रयत्नेन स्थानं स्पृशति स्थानस्य समीपं वा याति, सः प्रयत्नः आभ्यन्तर-प्रयत्नः इति उच्यते।' } },
            { id:'q2b', number:'२ (ख)', isHard:false, text:'ईषत्स्पृष्ट-प्रयत्नः कदा भवति ?', answer:{ answerKey:'करणं यदा स्थानं स्वल्पम् एव स्पृशति, तदा ईषत्-स्पृष्ट-प्रयत्नः भवति।', schoolMethod:'करणं यदा स्थानं स्वल्पम् एव स्पृशति, तदा ईषत्-स्पृष्ट-प्रयत्नः भवति।' } },
            { id:'q2c', number:'२ (ग)', isHard:false, text:'करणस्य विवृत-प्रयत्नेन के स्वराः उच्चार्यन्ते ?', answer:{ answerKey:'करणस्य विवृत-प्रयत्नेन अ-कारं विहाय अन्ये सर्वे स्वराः उच्चार्यन्ते।', schoolMethod:'करणस्य विवृत-प्रयत्नेन अ-कारं विहाय अन्ये सर्वे स्वराः उच्चार्यन्ते।' } },
            { id:'q2d', number:'२ (घ)', isHard:false, text:'आभ्यन्तर-प्रयत्नाः कुत्र दृश्यन्ते ?', answer:{ answerKey:'कण्ठ्य-तालव्य-मूर्धन्य-दन्त्य-ओष्ठ्येषु पञ्चप्रकारेषु वर्णेषु आभ्यन्तर-प्रयत्नाः दृश्यन्ते।', schoolMethod:'कण्ठ्य-तालव्य-मूर्धन्य-दन्त्य-ओष्ठ्येषु पञ्चप्रकारेषु वर्णेषु आभ्यन्तर-प्रयत्नाः दृश्यन्ते।' } },
            { id:'q2e', number:'२ (ङ)', isHard:false, text:'आभ्यन्तर-प्रयत्ने स्वरेषु विशिष्टः स्वरः कः अस्ति ?', answer:{ answerKey:'अ-कारः।', schoolMethod:'स्वरेषु अ-कारः कश्चिद् विशिष्टः स्वरः अस्ति।' } },
          { id:'q3a', number:'३ (क)', isHard:false, text:'अधोलिखितानां वर्णानां क-स्तम्भेन सह मेलनं कुरुत —\nख-स्तम्भः: (१) व् (२) श् (३) ऋ (४) अ (५) ध्\nविवृत-प्रयत्नः', answer:{ answerKey:'विवृत-प्रयत्नः — (३) ऋ', schoolMethod:'विवृत-प्रयत्नः — (३) ऋ ।' } },
          { id:'q3b', number:'३ (ख)', isHard:false, text:'अधोलिखितानां वर्णानां क-स्तम्भेन सह मेलनं कुरुत —\nख-स्तम्भः: (१) व् (२) श् (३) ऋ (४) अ (५) ध्\nस्पृष्ट-प्रयत्नः', answer:{ answerKey:'स्पृष्ट-प्रयत्नः — (५) ध्', schoolMethod:'स्पृष्ट-प्रयत्नः — (५) ध् ।' } },
          { id:'q3c', number:'३ (ग)', isHard:false, text:'अधोलिखितानां वर्णानां क-स्तम्भेन सह मेलनं कुरुत —\nख-स्तम्भः: (१) व् (२) श् (३) ऋ (४) अ (५) ध्\nईषत्स्पृष्ट-प्रयत्नः', answer:{ answerKey:'ईषत्स्पृष्ट-प्रयत्नः — (१) व्', schoolMethod:'ईषत्स्पृष्ट-प्रयत्नः — (१) व् ।' } },
          { id:'q3d', number:'३ (घ)', isHard:false, text:'अधोलिखितानां वर्णानां क-स्तम्भेन सह मेलनं कुरुत —\nख-स्तम्भः: (१) व् (२) श् (३) ऋ (४) अ (५) ध्\nईषद्विवृत-प्रयत्नः', answer:{ answerKey:'ईषद्विवृत-प्रयत्नः — (२) श्', schoolMethod:'ईषद्विवृत-प्रयत्नः — (२) श् ।' } },
          { id:'q3e', number:'३ (ङ)', isHard:false, text:'अधोलिखितानां वर्णानां क-स्तम्भेन सह मेलनं कुरुत —\nख-स्तम्भः: (१) व् (२) श् (३) ऋ (४) अ (५) ध्\nसंवृत-प्रयत्नः', answer:{ answerKey:'संवृत-प्रयत्नः — (४) अ', schoolMethod:'संवृत-प्रयत्नः — (४) अ ।' } },
            { id:'q4a', number:'४ (क)', isHard:false, text:'आम् / न इति सन्दर्भानुसारं लिखत — ‘ई’ वर्णः सन्ध्यक्षरम् अस्ति', answer:{ answerKey:'न।', schoolMethod:'न। (‘ई’ दीर्घ स्वर है, सन्ध्यक्षर ‘ए, ऐ, ओ, औ’ होते हैं।)' } },
            { id:'q4b', number:'४ (ख)', isHard:false, text:'‘ऐ’ वर्णः सन्ध्यक्षरम् अस्ति ।', answer:{ answerKey:'आम्।', schoolMethod:'आम्। (सन्ध्यक्षर ‘ए, ऐ, ओ, औ’ हैं।)' } },
            { id:'q4c', number:'४ (ग)', isHard:false, text:'‘झ’ वर्णः स्पर्शः अस्ति ।', answer:{ answerKey:'आम्।', schoolMethod:'आम्। (च-वर्ग का वर्ण होने के कारण यह स्पर्श व्यंजन है।)' } },
            { id:'q4d', number:'४ (घ)', isHard:false, text:'‘र’ वर्णः स्पर्शेषु परिगण्यते ।', answer:{ answerKey:'न।', schoolMethod:'न। (‘र’ अन्तस्थ व्यंजन है।)' } },
            { id:'q4e', number:'४ (ङ)', isHard:false, text:'‘य, र, ल, व’ वर्णाः ऊष्माणः सन्ति ।', answer:{ answerKey:'न।', schoolMethod:'न। (ये अन्तस्थ वर्ण हैं); श, ष, स, ह ऊष्म वर्ण होते हैं।' } },
            { id:'q5a', number:'५ (क)', isHard:false, text:'रेखाङ्कितपदानि आधृत्य प्रश्ननिर्माणं कुरुत — <u>स्वराः</u> स्वतन्त्रवर्णाः सन्ति ।', answer:{ answerKey:'के स्वतन्त्रवर्णाः सन्ति ?', schoolMethod:'के स्वतन्त्रवर्णाः सन्ति ? (स्थूलपदम् – स्वराः)' } },
            { id:'q5b', number:'५ (ख)', isHard:false, text:'व्यञ्जनानि <u>अर्धमात्रिकाणि</u> भवन्ति ।', answer:{ answerKey:'व्यञ्जनानि कीदृशानि भवन्ति ?', schoolMethod:'व्यञ्जनानि कीदृशानि भवन्ति ? (स्थूलपदम् – अर्धमात्रिकाणि)' } },
            { id:'q5c', number:'५ (ग)', isHard:false, text:'स्वराणां <u>द्वौ</u> भेदौ भवतः ।', answer:{ answerKey:'स्वराणां कति भेदौ भवतः ?', schoolMethod:'स्वराणां कति भेदौ भवतः ? (स्थूलपदम् – द्वौ)' } },
            { id:'q5d', number:'५ (घ)', isHard:false, text:'<u>ह्रस्वस्य</u> उपभेदाः न भवन्ति ।', answer:{ answerKey:'कस्य उपभेदाः न भवन्ति ?', schoolMethod:'कस्य उपभेदाः न भवन्ति ? (स्थूलपदम् – ह्रस्वस्य)' } },
            { id:'q5e', number:'५ (ङ)', isHard:false, text:'व्यञ्जनानां <u>चत्वारो</u> भेदाः भवन्ति ।', answer:{ answerKey:'व्यञ्जनानां कति भेदाः भवन्ति ?', schoolMethod:'व्यञ्जनानां कति भेदाः भवन्ति ? (स्थूलपदम् – चत्वारः)' } },
            { id:'q6a', number:'६ (क)', isHard:false, text:'वर्णसमुच्चयं पाठात् चित्वा लिखत — एकस्थानि-वर्णाः', answer:{ answerKey:'अ, आ, इ, ई, उ, ऊ, ऋ, ॠ, ऌ, ॡ, क्, ख्, ग्, घ्, ङ्, च्, छ्, ज्, झ्, ञ्, ट्, ठ्, ड्, ढ्, ण्, त्, थ्, द्, ध्, न्, प्, फ्, ब्, भ्, म्, य्, र्, ल्, व्, श्, ष्, स्, ह्', schoolMethod:'एकस्थानि-वर्णाः — एकस्थान से उच्चरित स्वर और व्यञ्जनवर्ण।' } },
            { id:'q6b', number:'६ (ख)', isHard:false, text:'स्पर्श-व्यञ्जनानि', answer:{ answerKey:'क्, ख्, ग्, घ्, ङ्, च्, छ्, ज्, झ्, ञ्, ट्, ठ्, ड्, ढ्, ण्, त्, थ्, द्, ध्, न्, प्, फ्, ब्, भ्, म्', schoolMethod:'स्पर्श-व्यञ्जनानि — क्-वर्ग, च्-वर्ग, ट्-वर्ग, त्-वर्ग तथा प्-वर्ग के पच्चीस वर्ण।' } },
            { id:'q6c', number:'६ (ग)', isHard:false, text:'अयोगवाह-व्यञ्जनानि', answer:{ answerKey:'अनुस्वारः (ं), विसर्गः (ः)', schoolMethod:'अयोगवाह-व्यञ्जनानि — अनुस्वारः, विसर्गः (ः)' } },
            { id:'q6d', number:'६ (घ)', isHard:false, text:'ऊष्म-व्यञ्जनानि', answer:{ answerKey:'श्, ष्, स्, ह्', schoolMethod:'ऊष्म-व्यञ्जनानि — श्, ष्, स्, ह्' } },
            { id:'q6e', number:'६ (ङ)', isHard:false, text:'द्विस्थानि-वर्णाः', answer:{ answerKey:'ए, ऐ, ओ, औ', schoolMethod:'द्विस्थानि-वर्णाः — ए, ऐ, ओ, औ।' } },
          ]
        },
      ] },
    ],
  },
  {
    id: 'sanskrit-reva', name: 'Sanskrit', slug: 'sanskrit',
    book: 'R3 book- Iravati', bookSlug: 'iravati',
    code: '0904ir', icon: 'ॐ', color: 'orange',
    description: 'Class 9 Sanskrit (R3 book- Iravati) — NCERT 2026 Revised. All chapters with complete solutions.',
    chapters: IRAVATI_CHAPTERS,
  },
  {
    id: 'sst', name: 'Social Science', slug: 'sst',
    book: 'Understanding Society India and Beyond', bookSlug: 'understanding-society-india-and-beyond',
    code: '0904ss', icon: '🌍', color: 'indigo',
    downloadUrl: 'https://elbvuwnlfagngpbgcmkm.supabase.co/storage/v1/object/public/books/understanding-society-india-and-beyond-grade9-part1.pdf',
    description: 'Class 9 Social Science — Understanding Society India and Beyond. NCERT 2026 Revised.',
    chapters: SST_CHAPTERS,
  },
  {
    id: 'sst-part-2', name: 'Social Science', slug: 'sst',
    book: 'Understanding Society Part II', bookSlug: 'sst-part-2',
    code: '0904ss2', icon: '🌍', color: 'indigo',
    downloadUrl: '/ebooks/SSt-Part-II.pdf',
    description: 'Class 9 Social Science Part II — Understanding Society: India and Beyond (Oceans and Life … From Ideas to Startups). All 6 chapters with complete NCERT solutions. NCERT 2026 Revised.',
    partTwo: true,
    chapters: SST_PART2_CHAPTERS,
  },

  // ── IT (Code 402) — has two independently-selectable "parts" sharing the same
  // subject slug 'it'; the /class-9/it landing page lets the student choose
  // between them. Part A has no content yet (nothing supplied for it).
  {
    id: 'it-part-a', name: 'Employability Skills', slug: 'it',
    book: 'Employability Skills', bookSlug: 'employability-skills',
    code: '17974', icon: '🧭', color: 'teal',
    downloadUrl: '/ebooks/employability-skills-grade9.pdf',
    chapters: EMPLOYABILITY_CHAPTERS,
  },
  {
    id: 'it-part-b', name: 'Information Technology', slug: 'it',
    book: 'IT Code 402', bookSlug: 'information-technology',
    code: '17925', icon: '💻', color: 'teal',
    downloadUrl: '/ebooks/it-code402-grade9.pdf',
    chapters: IT_CHAPTERS,
  },
];

export function getSubject(slug: string, bookSlug?: string): Subject | undefined {
  const matches = CLASS_9_SUBJECTS.filter(s => s.slug === slug);
  if (matches.length <= 1) return matches[0];
  // Multiple "parts" share the same subject slug (e.g. IT has Part A: Employability
  // Skills + Part B: Information Technology) — bookSlug disambiguates which one.
  return bookSlug ? matches.find(s => s.bookSlug === bookSlug) : matches[0];
}

/**
 * Dropdown options for a list of subjects, keyed by subject id. When several
 * books share one subject name (Mathematics I/II, Social Science I/II, …) the
 * book name is appended so the options stay distinguishable.
 */
export function subjectOptions(subjects: Subject[]): { value: string; label: string }[] {
  return subjects.map(s => ({
    value: s.id,
    label: subjects.some(o => o.id !== s.id && o.name === s.name)
      ? `${s.name} — ${s.book}`
      : s.name,
  }));
}

export function getChapter(subjectSlug: string, chapterSlug: string, bookSlug?: string): Chapter | undefined {
  return getSubject(subjectSlug, bookSlug)?.chapters.find(c => c.slug === chapterSlug);
}

// ─── Per-chapter PDF downloads ────────────────────────────────────────────────
// Each chapter has its own official NCERT chapter PDF. The file lives at
// public/ebooks/<prefix>1<2-digit-chapter>.pdf
//   english → iebe101…iebe108   maths → iemh101…iemh108
//   science → iesc101…iesc113   sst   → iest101…iest109
//   arts    → iemr101…iemr117   kaushal-vikas → iekv101…iekv112
//   hindi (ganga) → ihga101…ihga112   hindi (reva) → reva101…reva110
//   sanskrit (sharda) → ihsh101…ihsh116   sanskrit (iravati) → iravati101…iravati111
//   maths part 2 → iemh201…iemh206 (chapter 9 → iemh201 … chapter 14 → iemh206)
const CHAPTER_PDF_PREFIX: Record<string, string> = {
  english: 'iebe',
  maths:   'iemh',
  science: 'iesc',
  sst:     'iest',
  arts:    'iemr',
  'kaushal-vikas': 'iekv',
  hindi:   'ihga',
  'hindi-reva': 'reva',
  'sanskrit-sharda': 'ihsh',
  'sanskrit-reva': 'iravati',
};

/** Returns the public URL of the chapter's own PDF (e.g. /ebooks/iemh103.pdf), or null if the subject has no per-chapter PDFs.
 *  Accepts subjectId to disambiguate subjects that share a slug (e.g. hindi → ganga vs reva). */
export function getChapterPdfUrl(subjectSlug: string, chapterNumber: number, subjectId?: string): string | null {
  // Ganita Manjari Part II keeps its own numbering: chapter 9 → iemh201 … chapter 14 → iemh206.
  if (subjectId === 'maths-part-2') {
    return `/ebooks/iemh2${String(chapterNumber - 8).padStart(2, '0')}.pdf`;
  }
  if (subjectId === 'sst-part-2') {
    return `/ebooks/iest2${String(chapterNumber).padStart(2, '0')}.pdf`;
  }
  const prefix = (subjectId && CHAPTER_PDF_PREFIX[subjectId]) || CHAPTER_PDF_PREFIX[subjectSlug];
  if (!prefix) return null;
  return `/ebooks/${prefix}1${String(chapterNumber).padStart(2, '0')}.pdf`;
}

// Book knowledge for AI context
export const MATHS_BOOK_CONTEXT = `
GANITA MANJARI - Grade 9 Mathematics (NCERT 2026 Revised Syllabus)

CHAPTER 1: Orienting Yourself: The Use of Coordinates
- Cartesian plane, x-axis, y-axis, origin
- Coordinates (x,y), quadrants I II III IV
- Distance formula, plotting points
- Real-world applications: room layout, mapping

CHAPTER 2: Introduction to Linear Polynomials
- Algebraic expressions, terms, coefficients, variables
- Degree of polynomial (0=constant, 1=linear, 2=quadratic, 3=cubic)
- Value of polynomial at a point
- Linear equations in one variable, real-world problems
- Graphical representation of linear polynomials

CHAPTER 3: The World of Numbers
- Natural numbers, integers, rational numbers
- Brahmagupta's laws for operations on integers
- Number line representation
- Closure, commutativity, associativity properties
- Historical context: Ishango Bone, ancient mathematics

CHAPTER 4: Exploring Algebraic Identities
- Standard identities: (a+b)², (a-b)², a²-b², (a+b+c)²
- Expansion and factorisation using identities
- Difference of squares
- Applications to mental arithmetic

CHAPTER 5: I'm Up and Down, and Round and Round
- Circles: radius, diameter, circumference (2πr), area (πr²)
- π = 22/7 ≈ 3.14
- Revolutions and distance covered
- Perimeter of circular/semi-circular shapes

CHAPTER 6: Measuring Space: Perimeter and Area
- Perimeter: rectangle 2(l+b), square 4s, triangle sum of sides
- Area: rectangle l×b, square s², triangle ½×b×h
- Paths around rectangles
- Composite figures

CHAPTER 7: The Mathematics of Maybe: Introduction to Probability
- Sample space, events, outcomes
- P(E) = favourable outcomes / total outcomes
- P(E) is always between 0 and 1
- Complementary events: P(E) + P(not E) = 1
- Simple experiments: coins, dice, cards

CHAPTER 8: Predicting What Comes Next: Exploring Sequences and Progressions
- Sequences and patterns
- Arithmetic Progression (AP): a, a+d, a+2d, ...
- Common difference d
- nth term: aₙ = a + (n-1)d
- Sum of n terms: Sₙ = n/2 × [2a + (n-1)d]

GANITA MANJARI PART II - Grade 9 Mathematics, Chapters 9-14 (NCERT 2026 Revised Syllabus)

CHAPTER 9: Propositions and Their Converses
- Statements, propositions and their truth values
- Converses of statements, verifying both directions
- Parallel lines and transversals (corresponding angles and their converses)
- Justifying arguments with logical reasoning

CHAPTER 10: How Quantities Combine: Understanding Data
- Organising and representing data, tables and bar graphs
- Mean, median and mode of raw data
- Reading and interpreting charts from daily life

CHAPTER 11: The World of Algorithms
- Algorithmic thinking: precise step-by-step instructions
- Designing algorithms for everyday tasks (sorting, searching)
- Flowcharts, conditions and loops in plain language

CHAPTER 12: Quadrilaterals
- Angle sum property of a quadrilateral
- Types: parallelogram, rectangle, square, rhombus, trapezium
- Properties of parallelograms (opposite sides/angles, diagonals)
- Mid-point theorem and converse

CHAPTER 13: Two Variables, One Line
- Linear equations in two variables ax + by + c = 0
- Solutions as ordered pairs, plotting lines on the Cartesian plane
- Lines parallel to the axes, unique solution of a linear pair

CHAPTER 14: Math of Space: Surface Area and Volume
- Cuboid and cube: total surface area and volume
- Cylinder: curved/total surface area and volume (πr²h)
- Cone and sphere: surface area and volume formulas
- Unit conversion and real-world mensuration problems
`;
