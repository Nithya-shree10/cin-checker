# CIN and LLPIN Checker

Paste a list of CINs and LLPINs to see what each one means.

**Live page:** https://nithya-shree10.github.io/cin-checker/

**Tests:** https://nithya-shree10.github.io/cin-checker/tests.html

## What it does
- Shows each number as Valid, Check this or Invalid, with the reason
- Decodes listing status, state, year and company type from a CIN
- Accepts numbered lines, comma-separated values and headings
- Labels repeated numbers and can show only the problems
- Runs in your browser, so your numbers are not sent anywhere

## Files
- `checker.js`: the rules that check one number
- `index.html`: the page people use
- `tests.html`: tests for the rules in `checker.js`
- `RULES.md`: the rules in plain words

## Limits
- It checks the format only, not whether the company or LLP exists
- State and company type codes come from the FalconEbiz CIN guide, not an official MCA list
- All entries are checked, but valid results after the first 500 are not shown

## A decision I made
I chose "Check this" because it is a label that explains in detail what looks unusual and why.
