import { Poster, PosterSize, FrameOption, PaperFinish } from '../types';

export const POSTER_SIZES: PosterSize[] = [
  { id: 'a5', label: 'A5', dimensions: '14.8 × 21 cm', priceDelta: 0 },
  { id: 'a4', label: 'A4', dimensions: '21 × 29.7 cm', priceDelta: 40 },
  { id: 'a3', label: 'A3', dimensions: '29.7 × 42 cm', priceDelta: 80 },
];

export const FRAME_OPTIONS: FrameOption[] = [
  { 
    id: 'none', 
    name: 'Without Frame', 
    color: '#171717', 
    borderStyle: 'border-0', 
    price: 0, 
    description: 'Archival print only, shipped safely rolled in protective tube.' 
  },
  { 
    id: 'black-frame', 
    name: 'Matte Black Frame', 
    color: '#000000', 
    borderStyle: 'border-[6px] border-neutral-900 shadow-2xl', 
    price: 150, 
    description: 'Sleek matte black wood frame with crystal clear protective glass.' 
  },
  { 
    id: 'white-frame', 
    name: 'Minimal White Frame', 
    color: '#f5f5f5', 
    borderStyle: 'border-[6px] border-neutral-300 shadow-2xl', 
    price: 150, 
    description: 'Clean white wood frame with high-contrast mat mount.' 
  },
 
];

export const PAPER_FINISHES: PaperFinish[] = [
  { 
    id: 'cotton-rag', 
    name: '300gsm Archival Cotton Smooth', 
    weight: '300 GSM', 
    price: 0, 
    description: '100% pure rag paper with velvet smooth surface and deep jet blacks.' 
  },
  { 
    id: 'german-etching', 
    name: '310gsm Textured Fine Art', 
    weight: '310 GSM', 
    price: 12, 
    description: 'Hahnemühle traditional mould-made paper with delicate copperplate feel.' 
  },
  { 
    id: 'satin-baryta', 
    name: '325gsm Satin Baryta Photo', 
    weight: '325 GSM', 
    price: 18, 
    description: 'Barium sulphate coating offering darkroom-grade optical density and sheen.' 
  },
];

export const POSTERS: Poster[] = [
  {
    id: 'p1',
    title: 'Ferrari F40',
    category: 'Cars',
    basePrice: 100,
    imageUrl1: 'https://res.cloudinary.com/shaikhazrath/image/upload/v1786859314/posters/wxvvctmidadc6zjovcl4.png',
    imageUrl2:'https://res.cloudinary.com/shaikhazrath/image/upload/v1786859318/posters/swqxcjqj7moqsuxrtdjz.png',
    imageUrl3: 'https://res.cloudinary.com/shaikhazrath/image/upload/v1786859308/posters/h5jgthtaopk3ohxvxm7h.png',

    isNew: true,
    isLimited: true,
  },

    {
    id: 'p2',
    title: 'Supra GR A90',
    category: 'Cars',
    basePrice: 100,
    imageUrl1:'https://res.cloudinary.com/shaikhazrath/image/upload/v1786859316/posters/dle8uonz6fpdmvpnr8f1.png',
    imageUrl2: 'https://res.cloudinary.com/shaikhazrath/image/upload/v1786859318/posters/r9vgbsgybidmuxnvszaw.png',
    imageUrl3: 'https://res.cloudinary.com/shaikhazrath/image/upload/v1786859308/posters/ooy873eeqxmkfxbp7udz.png',
    isNew: true,
    isLimited: true,
  },

    {
    id: 'p3',
    title: 'Nissan Skyline GT-R',
    category: 'Cars',
    basePrice: 100,
    imageUrl1: 'https://res.cloudinary.com/shaikhazrath/image/upload/v1786859315/posters/s1asekwa8s6n5tblupcr.png',
    imageUrl2: 'https://res.cloudinary.com/shaikhazrath/image/upload/v1786859315/posters/zp9d851kx88kjnjk8adu.png',
    imageUrl3:'https://res.cloudinary.com/shaikhazrath/image/upload/v1786859308/posters/i4urnofucnzglgsmxsx5.png',
    isNew: true,
    isLimited: true,
  },
     {
    id: 'p4',
    title: 'One Piece',
    category: 'Anime',
    basePrice: 100,
    imageUrl1: 'https://res.cloudinary.com/shaikhazrath/image/upload/v1786859265/posters/mdfqgtls4imnksd9rggk.png',
    imageUrl2: 'https://res.cloudinary.com/shaikhazrath/image/upload/v1786859265/posters/sqfrfeynilnznvjtlvf6.png',
    imageUrl3:'https://res.cloudinary.com/shaikhazrath/image/upload/v1786859266/posters/bfi6vgic4a0oxcqoctqr.png',
    isNew: true,
    isLimited: true,
  },


     {
    id: 'p5',
    title: 'Attack On Titan',
    category: 'Anime',
    basePrice: 100,  
    imageUrl1: 'https://res.cloudinary.com/shaikhazrath/image/upload/v1786859271/posters/lyerqyd7tlltpm6m2r2e.png',
    imageUrl2: 'https://res.cloudinary.com/shaikhazrath/image/upload/v1786859274/posters/fntvh4iyja1rgp5xsfx4.png',
    imageUrl3:'https://res.cloudinary.com/shaikhazrath/image/upload/v1786859264/posters/rih1x7k3tyul0grmnt0k.png',
    isNew: true,
    isLimited: true,
  },


  {
    id: 'p6',
    title: 'Demon Slayer',
    category: 'Anime',
    basePrice: 100,
    imageUrl1: 'https://res.cloudinary.com/shaikhazrath/image/upload/v1786862842/posters/zmstc1iyhxlxjbbhwcf6.png',
    imageUrl2: 'https://res.cloudinary.com/shaikhazrath/image/upload/v1786859265/posters/sqfrfeynilnznvjtlvf6.png',
    imageUrl3:'https://res.cloudinary.com/shaikhazrath/image/upload/v1786859266/posters/vcrqxofqaaiz3rm9d50h.png',
    isNew: true,
    isLimited: true,
  },

];
