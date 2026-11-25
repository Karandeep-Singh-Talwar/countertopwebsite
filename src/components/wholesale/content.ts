// Copy and static data for the /wholesale page. Every figure here comes from
// the product catalogue (porcelain-catalog-data.ts) or the existing site copy.

export interface Audience {
  title: string;
  body: string;
}

export const AUDIENCES: readonly Audience[] = [
  {
    title: 'Real estate developers',
    body: 'One porcelain for every unit: kitchen counters, bathroom walls and floors, ordered in one batch so the colour matches across the building.',
  },
  {
    title: 'Interior designers',
    body: 'Island, backsplash and floor in the same veining. Order samples of each design before you present the scheme to your client.',
  },
  {
    title: 'Architects',
    body: 'Each design is 9 mm vitrified porcelain with water absorption under 0.04%, in 600×1200 and 600×600 mm formats for your drawings.',
  },
  {
    title: 'Contractors',
    body: 'Your crew cuts and sets it with a standard diamond wet saw and thin-set. No fabricator, no templating visit, no slab-yard wait.',
  },
  {
    title: 'Fabricators',
    body: 'Slabs arrive flat in timber crates, ready to cut and mitre for waterfall edges in your own shop.',
  },
  {
    title: 'Bulk buyers',
    body: 'Full pallets for hotels, rental portfolios and stockists. Each box holds two 600×1200 mm pieces, so freight is easy to quote.',
  },
];

export interface Look {
  palette: 'white' | 'green' | 'black' | 'earth' | 'blue';
  label: string;
  image: string;
}

export const LOOKS: readonly Look[] = [
  { palette: 'white', label: 'White and grey', image: '/catalog/products/slab_calcatta_extra.jpg' },
  { palette: 'green', label: 'Green', image: '/catalog/products/slab_amazonite.jpg' },
  { palette: 'black', label: 'Black and gold', image: '/catalog/products/slab_fuji_gold.jpg' },
  { palette: 'earth', label: 'Brown', image: '/catalog/products/slab_emperadore_brown.jpg' },
  { palette: 'blue', label: 'Blue', image: '/catalog/products/slab_labradorite.jpg' },
];

export interface OrderStep {
  title: string;
  body: string;
}

export const ORDER_STEPS: readonly OrderStep[] = [
  {
    title: 'Open a trade account',
    body: 'Send the form below with your company and the volume you expect. We reply within one business day.',
  },
  {
    title: 'Order samples',
    body: 'Pick your designs and we ship swatches, so you can see the glaze under your own lighting.',
  },
  {
    title: 'Get a crate quote',
    body: 'Send the square footage. We quote the box count, crate weight and freight to your site.',
  },
  {
    title: 'Take delivery',
    body: 'Crates arrive in reinforced timber frames, with liftgate offloading at the driveway or jobsite.',
  },
];

export const PACKAGING_SPECS: readonly { label: string; value: string }[] = [
  { label: 'Piece size', value: '600 × 1200 mm (24 × 48 in)' },
  { label: 'Thickness', value: '9 mm' },
  { label: 'Pieces per box', value: '2' },
  { label: 'Coverage per box', value: '15.5 sq ft (1.44 m²)' },
  { label: 'Box weight', value: '29 kg (64 lb)' },
  { label: 'Water absorption', value: 'Under 0.04%' },
];

export const GALLERY_PHOTOS: readonly { src: string; alt: string }[] = [
  { src: '/catalog/products/room_nero_persia.jpg', alt: 'Living room floored in black porcelain with gold veining' },
  { src: '/catalog/products/room_soveraia_blue.jpg', alt: 'Boutique floored in blue-grey marble-look porcelain tile' },
  { src: '/catalog/products/room_baltic_brown.jpg', alt: 'Hotel lobby with a high-gloss brown stone-look floor and walls' },
];

export const BUSINESS_TYPES: readonly string[] = AUDIENCES.map((a) => a.title);

export const VOLUME_OPTIONS: readonly string[] = [
  'Under 500 sq ft',
  '500 to 2,000 sq ft',
  '2,000 to 10,000 sq ft',
  'Over 10,000 sq ft',
];
