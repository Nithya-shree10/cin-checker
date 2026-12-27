# CIN and LLPIN Checker

Paste a list of CINs and LLPINs to see what each one means.

**Live page:** https://nithya-shree10.github.io/cin-checker/

## What it does
- Shows each number as Valid, Check this or Invalid, with the reason
- Decodes listing status, state, year and company type from a CIN
- Accepts numbered lines, comma-separated values and headings
- Labels repeated numbers and can show only the problems
- Runs in your browser, so your numbers are not sent anywhere

## Files
- `checker.js`: the rules that check one number
- `index.html`: the page people use
- `RULES.md`: the rules in plain words

## Limits
- It checks the format only, not whether the company or LLP exists
- The state and company type codes have not been verified against official MCA material
- Only the first 500 entries are shown

## A decision I made
(Write here, in your own words, why you added "Check this".)
