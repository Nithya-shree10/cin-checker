# CIN checker rules (draft)

## Results
- Valid: the format is correct and nothing looks unusual.
- Check this: the format is correct, but something is unusual. Always explain why.
- Invalid: the format is broken. Say exactly which part is wrong.

## CIN (21 characters)
| Position | Meaning | Rule |
|---|---|---|
| 1 | Listing | L or U |
| 2-6 | Industry code | 5 digits |
| 7-8 | State | Known state code |
| 9-12 | Year | 1850 to the current year |
| 13-15 | Company type | Known type code |
| 16-21 | Registration number | 6 digits |

## Company types
PTC, PLC, OPC, NPL, FTC, GOI, SGC, FLC, GAP, GAT, ULL, ULT

## State codes (still to be verified)
AN AP AR AS BR CH CG CT DD DL DN GA GJ HP HR JH JK KA KL LA LD
MH ML MN MP MZ NL OD OR PB PY RJ SK TG TS TN TR UP UR UT WB

## LLPIN
3 letters, a hyphen, 4 digits (example: AAA-1234).
State, year and listing status are not part of the number.

## Check this
- Listed (L) with a private type: PTC, OPC, ULT, GAT or FTC
- OPC with a year before 2014
- Registration number 000000
