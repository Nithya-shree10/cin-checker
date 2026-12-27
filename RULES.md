# CIN checker rules

## Results
- Valid: the format is correct and nothing looks unusual.
- Check this: the format is correct, but something is unusual. Always explain why.
- Invalid: the format is broken. Say exactly which part is wrong.

## CIN (21 characters)
| Position | Meaning | Rule |
|---|---|---|
| 1 | Listing | L or U |
| 2-6 | Industry code | 5 digits |
| 7-8 | State or ROC code | Known code |
| 9-12 | Year | 1850 to the current year |
| 13-15 | Company type | Known type code |
| 16-21 | Registration number | 6 digits |

## Company types
PTC, PLC, OPC, NPL, FTC, FLC, GOI, SGC, GAP, GAT, ULL, ULT

## State and ROC codes
AN AP AR AS BR CH CT DC DD DL DN GA GJ HP HR JH JK KA KL LD LH
ME MH ML MN MP MR MZ NL OD OR PB PN PY RJ SK TG TN TR TS TZ
UP UR UT UW WB WR

PN is the Pune registrar and TZ is the Coimbatore registrar.
DC, ME, MR, UW and WR are used from February 2026.

## LLPIN
3 letters, a hyphen, 4 digits (example: AAA-1234).
State, year and listing status are not part of the number.

## Check this
- Listed (L) with a private type: PTC, OPC, ULT, GAT or FTC
- OPC with a year before 2014
- Registration number 000000

## Source
FalconEbiz CIN guide (updated 22 November 2026). Not checked against an official MCA list.
