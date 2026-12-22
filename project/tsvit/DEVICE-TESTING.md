# Real device and screen reader testing — TSVIT

Status: **not run.** Everything below is untested. The checks are defined in `templates/DEVICE-TESTING.md` on `main`.

## How to open the build
On a computer on the same Wi-Fi as the phone, in `library/`:

```bash
npm install
npm run storybook -- --host 0.0.0.0
```

On the phone open `http://<computer's local address>:6006`. This stays on your network and publishes nothing.

Tester and date:

## Checks
1 touch, 2 layout in portrait and landscape, 3 zoom at 200%, 4 screen reader names, states and announcements,
5 reading order, 6 keyboard on a computer, 7 Ukrainian and English.

| Component | iPhone + VoiceOver | Android + TalkBack | Computer keyboard | Failed checks and notes |
|---|---|---|---|---|
| Button | | | | |
| IconButton | | | | |
| TextLink | | | | |
| TextField | | | | |
| PasswordField | | | | |
| NumberField | | | | |
| SearchField and SearchResults | | | | |
| Dropdown | | | | |
| Combobox | | | | |
| DropdownList | | | | |
| DatePicker and Calendar | | | | |
| Checkbox | | | | |
| Radio | | | | |
| Switch | | | | |
| SegmentedControl | | | | |
| Slider | | | | |
| SizeSelector | | | | |
| QuantityStepper | | | | |
| FileUpload and FileItem | | | | |
| Header | | | | |
| MobileMenu and MenuItem | | | | |
| Footer | | | | |
| LanguageSwitch | | | | |
| BottomTabBar | | | | |
| Sidebar and NavItem | | | | |
| Tabs | | | | |
| Breadcrumbs | | | | |
| Pagination | | | | |
| Badge and Price | | | | |
| ProductCard | | | | |
| GiftCertificateCard | | | | |
| ImageGallery | | | | |
| Hero | | | | |
| OrderSteps | | | | |
| Accordion | | | | |
| Avatar | | | | |
| Skeleton | | | | |
| BasketDrawer and BagItem | | | | |
| Dialog | | | | |
| Notice | | | | |
| EmptyState | | | | |
| Popover | | | | |
| Tooltip | | | | |
| CheckoutStepper | | | | |
| CardPaymentForm | | | | |
| AccountPages | | | | |
| OrderRow | | | | |

## Look closely at
- Calendar on a 360 wide screen: day cells are about 40px, under the 44px touch target (accepted by the owner).
- MobileMenu: focus stays in the menu and returns to the menu button after closing.
- ImageGallery: swiping the photo does not fight page scrolling; dots are small (24px targets).
- Price on sale: both prices are read as "Price" and "Was".
- Dialog and BasketDrawer: bottom sheet on a phone, focus stays inside, closing returns focus.
- Forms: the right keyboard and autofill appear for email, password and card fields.
- Notice: errors and warnings are announced without moving focus.
- LanguageSwitch: the Ukrainian and English names are read in the right language.
- Slider with two thumbs: dragging each one.
- Dropdown and Combobox: whether VoiceOver and TalkBack follow the highlighted option.
- DatePicker: focus moving into the calendar and back.
