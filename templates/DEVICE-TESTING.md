# Real device and screen reader testing

The agent fills in the components and expected results. A person runs the tests on real hardware.

Build under test (commit or URL):
Tester and date:

## Devices
| Device | OS version | Browser | Screen reader |
|---|---|---|---|
| iPhone | | Safari | VoiceOver |
| Android phone | | Chrome | TalkBack |
| Computer (if desktop is in scope) | | | VoiceOver or NVDA |

## Checks for every component
1. Touch: easy to tap, no accidental neighbour taps, no hover-only behaviour.
2. Layout: no horizontal scrolling, nothing cut off, portrait and landscape.
3. Zoom and large text (200%): content stays readable and usable.
4. Screen reader: the name, role and state are read, and changes and errors are announced.
5. Order: swiping moves through the content in a sensible order; dialogs keep focus inside.
6. Keyboard (computer): everything works without a mouse and focus is visible.
7. Languages: Ukrainian and English are read and displayed correctly.

## Results
| Component | Check | iPhone | Android | Computer | Notes |
|---|---|---|---|---|---|
| | | Pass / Fail / Not run | | | |

Anything left empty is reported as **untested**.
