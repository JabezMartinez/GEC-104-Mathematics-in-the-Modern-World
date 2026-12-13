# GEC-104-Mathematics-in-the-Modern-World
The GEC 104 Chapter 7 Reviewer is a study website for Mathematics in the Modern World. It turns a Word reviewer and a final exam solution set into an interactive web page that works offline in any browser.

# GEC 104 Chapter 7 Reviewer

An interactive study website for **GEC 104: Mathematics in the Modern World**, covering **confidence intervals and sample size**. It includes the four Chapter 7 lessons, 12 solved final exam questions, a practice quiz, and calculators.

Built with plain HTML, CSS, and JavaScript. There are no frameworks and no build step.

## Features

- **Basics:** symbols table, common z-values, and the basic operations with examples
- **Algebra:** the algebra behind every formula
  - Order of operations, squares and square roots, and percent/decimal conversion
  - Rearranging formulas, such as solving E = zσ/√n for n or σ, and p̂ = X/n for X
  - Finding x̄ and E from an interval, plus rounding rules
  - 12 practice problems with instant checking and worked solutions
- **The four lessons:** formulas, worked examples, steps, and an "In short" summary for
  - 7.1 Mean, σ known (Z)
  - 7.2 Mean, σ unknown (t)
  - 7.3 Proportion (Z)
  - 7.4 Variance and standard deviation (chi-square)
- **Which formula?:** choose what the problem gives or asks for, and get the matching formula and clues
- **Identify and solve:** 12 new practice questions, each in four steps
  - Pick the question type, with a hint if you are wrong
  - See why it is that type, then the formula
  - Reveal the full solution and a one-line "In short" summary
  - Includes a "Spot the type" clue table
- **Solved final exam:** all 12 questions with full working
  - Practice mode hides solutions until you click "Show solution"
  - Mark questions as reviewed and track your progress in the sidebar
- **Practice quiz:** 12 multiple-choice questions with an explanation after each answer
- **Calculators:** Mean (Z), Mean (t), Proportion, Sample size, and Variance and SD, each showing the substitution steps
- **Cheat sheet:** formula table and key reminders
- Light and dark themes, a mobile-friendly layout, and print styles

## Getting started

1. Keep `index.html`, `style.css`, and `script.js` in the same folder.
2. Open `index.html` in any modern browser.

That's it. No installation or server is required.

## Project structure

```
gec104-reviewer/
├── index.html   Page structure and lesson content
├── style.css    Layout, themes, and responsive styles
├── script.js    Exam data, formula finder, quiz, calculators, progress
├── formulas/    JPG images of every formula (00 is the combined cheat sheet)
└── README.md
```

## Using the calculators

| Calculator | Inputs |
| --- | --- |
| Mean (Z) | x̄, σ, n, confidence level |
| Mean (t) | x̄, s, n, t value from the table |
| Proportion | X, n, confidence level |
| Sample size | σ, E, confidence level |
| Variance and SD | n, s, χ² right, χ² left |

z-values are computed automatically and rounded to three decimals to match standard tables. For t and chi-square, enter the critical value from your table (use df = n − 1).

## Notes

- Progress and theme are saved in your browser's local storage. Use "Reset progress" in the sidebar to clear the exam progress.
- Fonts (Bricolage Grotesque and Newsreader) load from Google Fonts. Without an internet connection, the page falls back to system fonts.
- Small differences in the last decimal place can happen because of rounding or table precision.
- In the Question 7 solution, the standard error is 27.6777 ÷ 3.1623 = 8.7525, with t = 2.8214.

## Source

Based on the Chapter 7 lecture reviewer and the GEC 104 final exam step-by-step solutions.
