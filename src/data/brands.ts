import {
  siAstonmartin,
  siAudi,
  siBentley,
  siBmw,
  siCadillac,
  siChevrolet,
  siFerrari,
  siFord,
  siLamborghini,
  siMaserati,
  siMclaren,
  siNissan,
  siPorsche,
  siRollsroyce,
  siToyota,
  siVolkswagen,
  siVolvo,
} from 'simple-icons';

export interface BrandEntry {
  id: string;
  name: string;
  tier: 'Exotic' | 'Luxury' | 'Performance';
  svgPath?: string;
  wordmarkLabel?: string;
}

export const AUTOMOTIVE_BRANDS: BrandEntry[] = [
  { id: 'mercedes-benz', name: 'Mercedes-Benz', tier: 'Luxury', wordmarkLabel: 'MERCEDES-BENZ' },
  { id: 'bmw', name: 'BMW', tier: 'Performance', svgPath: siBmw.path },
  { id: 'audi', name: 'Audi', tier: 'Performance', svgPath: siAudi.path },
  { id: 'porsche', name: 'Porsche', tier: 'Exotic', svgPath: siPorsche.path },
  { id: 'lamborghini', name: 'Lamborghini', tier: 'Exotic', svgPath: siLamborghini.path },
  { id: 'ferrari', name: 'Ferrari', tier: 'Exotic', svgPath: siFerrari.path },
  { id: 'mclaren', name: 'McLaren', tier: 'Exotic', svgPath: siMclaren.path },
  { id: 'bentley', name: 'Bentley', tier: 'Luxury', svgPath: siBentley.path },
  { id: 'rolls-royce', name: 'Rolls-Royce', tier: 'Luxury', svgPath: siRollsroyce.path },
  { id: 'aston-martin', name: 'Aston Martin', tier: 'Exotic', svgPath: siAstonmartin.path },
  {
    id: 'range-rover',
    name: 'Range Rover / Land Rover',
    tier: 'Luxury',
    wordmarkLabel: 'RANGE ROVER',
  },
  { id: 'maserati', name: 'Maserati', tier: 'Exotic', svgPath: siMaserati.path },
  { id: 'lexus', name: 'Lexus', tier: 'Luxury', wordmarkLabel: 'LEXUS' },
  { id: 'toyota', name: 'Toyota', tier: 'Performance', svgPath: siToyota.path },
  { id: 'nissan', name: 'Nissan', tier: 'Performance', svgPath: siNissan.path },
  { id: 'chevrolet', name: 'Chevrolet', tier: 'Performance', svgPath: siChevrolet.path },
  { id: 'ford', name: 'Ford', tier: 'Performance', svgPath: siFord.path },
  { id: 'dodge', name: 'Dodge', tier: 'Performance', wordmarkLabel: 'DODGE' },
  { id: 'cadillac', name: 'Cadillac', tier: 'Luxury', svgPath: siCadillac.path },
  { id: 'jaguar', name: 'Jaguar', tier: 'Luxury', wordmarkLabel: 'JAGUAR' },
  { id: 'volvo', name: 'Volvo', tier: 'Luxury', svgPath: siVolvo.path },
  { id: 'volkswagen', name: 'Volkswagen', tier: 'Performance', svgPath: siVolkswagen.path },
];
