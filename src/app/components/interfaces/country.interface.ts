export interface Country {
  name: {
    common: string;
    official: string;
  };
  capital: string[];
  flags: {
    png: string;
    svg: string;
    alt: string;
  };
  population: number;
  maps: {
    googleMaps: string ;
  };
}