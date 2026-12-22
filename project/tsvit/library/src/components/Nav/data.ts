export const links = [
  { label: 'Sets', href: '#sets', selected: true },
  { label: 'Gift certificate', href: '#gift' },
  { label: 'Size guide', href: '#size' },
  { label: 'How to order', href: '#order' },
];
export const columns = [
  { title: 'Shop', links: links.slice(0, 3) },
  {
    title: 'Help',
    links: [
      { label: 'How to order', href: '#order' },
      { label: 'Delivery and payment', href: '#delivery' },
      { label: 'Returns', href: '#returns' },
    ],
  },
  {
    title: 'Follow',
    links: [
      { label: 'Instagram', href: '#instagram' },
      { label: 'Message us', href: '#message' },
    ],
  },
];
export const tabs = [
  { icon: 'home', label: 'Home', href: '#home', selected: true },
  { icon: 'search', label: 'Search', href: '#search' },
  { icon: 'heart', label: 'Saved', href: '#saved' },
  { icon: 'bag', label: 'Bag', href: '#bag' },
] as const;
