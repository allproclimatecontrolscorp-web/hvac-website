
export type ServiceArea = {
  slug: string;
  name: string;
  state: "NY" | "CT";
  region: string;
  focus: string;
};

const ny = "Westchester County";
const ct = "Fairfield County";

export const locations: ServiceArea[] = [
  { slug: "port-chester-ny", name: "Port Chester", state: "NY", region: ny, focus: "Local HVAC service, boiler repairs, and heating maintenance" },
  { slug: "rye-ny", name: "Rye", state: "NY", region: ny, focus: "Central air conditioning, airflow diagnostics, and heating repairs" },
  { slug: "rye-brook-ny", name: "Rye Brook", state: "NY", region: ny, focus: "Heat pumps, furnaces, and seasonal HVAC maintenance" },
  { slug: "harrison-ny", name: "Harrison", state: "NY", region: ny, focus: "Furnace maintenance, water heaters, and cooling systems" },
  { slug: "purchase-ny", name: "Purchase", state: "NY", region: ny, focus: "Residential heating, air conditioning, and indoor air quality" },
  { slug: "mamaroneck-ny", name: "Mamaroneck", state: "NY", region: ny, focus: "Boilers, central air conditioning, and preventive maintenance" },
  { slug: "larchmont-ny", name: "Larchmont", state: "NY", region: ny, focus: "Humidity control, HVAC maintenance, and air distribution" },
  { slug: "scarsdale-ny", name: "Scarsdale", state: "NY", region: ny, focus: "Boiler troubleshooting, heat pumps, and AC installations" },
  { slug: "eastchester-ny", name: "Eastchester", state: "NY", region: ny, focus: "Heating repairs, air conditioning, and system replacements" },
  { slug: "tuckahoe-ny", name: "Tuckahoe", state: "NY", region: ny, focus: "Furnace service, boiler repairs, and AC maintenance" },
  { slug: "bronxville-ny", name: "Bronxville", state: "NY", region: ny, focus: "Residential heating, cooling, and indoor comfort" },
  { slug: "new-rochelle-ny", name: "New Rochelle", state: "NY", region: ny, focus: "HVAC repairs, heat pumps, and boiler service" },
  { slug: "pelham-ny", name: "Pelham", state: "NY", region: ny, focus: "Heating system repairs and central AC maintenance" },
  { slug: "pelham-manor-ny", name: "Pelham Manor", state: "NY", region: ny, focus: "Air conditioning, heating, and equipment upgrades" },
  { slug: "white-plains-ny", name: "White Plains", state: "NY", region: ny, focus: "HVAC diagnostics, system replacements, and maintenance" },
  { slug: "hartsdale-ny", name: "Hartsdale", state: "NY", region: ny, focus: "Boilers, furnaces, and cooling system maintenance" },
  { slug: "ardsley-ny", name: "Ardsley", state: "NY", region: ny, focus: "Heat pumps, air conditioning, and heating repairs" },
  { slug: "dobbs-ferry-ny", name: "Dobbs Ferry", state: "NY", region: ny, focus: "Boiler maintenance, heating repairs, and HVAC upgrades" },
  { slug: "hastings-on-hudson-ny", name: "Hastings-on-Hudson", state: "NY", region: ny, focus: "Heating, cooling, and indoor air quality improvements" },
  { slug: "irvington-ny", name: "Irvington", state: "NY", region: ny, focus: "Boilers, heat pumps, and air conditioning" },
  { slug: "tarrytown-ny", name: "Tarrytown", state: "NY", region: ny, focus: "Heating diagnostics, AC maintenance, and system replacements" },
  { slug: "sleepy-hollow-ny", name: "Sleepy Hollow", state: "NY", region: ny, focus: "Boiler service, furnace repairs, and cooling systems" },
  { slug: "elmsford-ny", name: "Elmsford", state: "NY", region: ny, focus: "Residential and commercial heating and cooling" },
  { slug: "greenburgh-ny", name: "Greenburgh", state: "NY", region: ny, focus: "HVAC maintenance, heat pumps, and boiler repairs" },
  { slug: "armonk-ny", name: "Armonk", state: "NY", region: ny, focus: "Cold-climate heat pumps, boilers, and heating repairs" },
  { slug: "chappaqua-ny", name: "Chappaqua", state: "NY", region: ny, focus: "Heat pumps, central air conditioning, and heating systems" },
  { slug: "bedford-ny", name: "Bedford", state: "NY", region: ny, focus: "Residential heating, cooling, and HVAC maintenance" },
  { slug: "bedford-hills-ny", name: "Bedford Hills", state: "NY", region: ny, focus: "Furnaces, boilers, and air conditioning" },
  { slug: "mount-kisco-ny", name: "Mount Kisco", state: "NY", region: ny, focus: "HVAC repairs, system upgrades, and maintenance" },
  { slug: "pleasantville-ny", name: "Pleasantville", state: "NY", region: ny, focus: "Heating service, heat pumps, and AC repairs" },
  { slug: "briarcliff-manor-ny", name: "Briarcliff Manor", state: "NY", region: ny, focus: "Boilers, central air conditioning, and maintenance" },
  { slug: "ossining-ny", name: "Ossining", state: "NY", region: ny, focus: "Heating repairs, heat pumps, and cooling installations" },
  { slug: "croton-on-hudson-ny", name: "Croton-on-Hudson", state: "NY", region: ny, focus: "Boiler service, HVAC repairs, and seasonal maintenance" },
  { slug: "yonkers-ny", name: "Yonkers", state: "NY", region: ny, focus: "Furnace repairs, boilers, and air conditioning" },
  { slug: "mount-vernon-ny", name: "Mount Vernon", state: "NY", region: ny, focus: "Heating repairs, AC service, and HVAC replacements" },
  { slug: "valhalla-ny", name: "Valhalla", state: "NY", region: ny, focus: "HVAC maintenance, boilers, and heat pumps" },
  { slug: "hawthorne-ny", name: "Hawthorne", state: "NY", region: ny, focus: "Heating, cooling, and equipment maintenance" },
  { slug: "thornwood-ny", name: "Thornwood", state: "NY", region: ny, focus: "Air conditioning, boilers, and furnace repairs" },
  { slug: "north-castle-ny", name: "North Castle", state: "NY", region: ny, focus: "Cold-climate heating, cooling, and system upgrades" },
  { slug: "somers-ny", name: "Somers", state: "NY", region: ny, focus: "Heat pumps, heating repairs, and AC installations" },

  { slug: "greenwich-ct", name: "Greenwich", state: "CT", region: ct, focus: "Boilers, heat pumps, central AC, and HVAC maintenance" },
  { slug: "old-greenwich-ct", name: "Old Greenwich", state: "CT", region: ct, focus: "Residential cooling, heating, and humidity control" },
  { slug: "riverside-ct", name: "Riverside", state: "CT", region: ct, focus: "Heat pumps, air conditioning, and indoor air quality" },
  { slug: "cos-cob-ct", name: "Cos Cob", state: "CT", region: ct, focus: "Heating repairs, boilers, and HVAC maintenance" },
  { slug: "glenville-ct", name: "Glenville", state: "CT", region: ct, focus: "Heating systems, heat pumps, and cooling repairs" },
  { slug: "stamford-ct", name: "Stamford", state: "CT", region: ct, focus: "Residential and commercial HVAC service" },
  { slug: "darien-ct", name: "Darien", state: "CT", region: ct, focus: "Central AC, heating, and high-efficiency heat pumps" },
  { slug: "new-canaan-ct", name: "New Canaan", state: "CT", region: ct, focus: "Heating systems, heat pumps, and HVAC upgrades" },

  { slug: "bronx-ny", name: "Bronx", state: "NY", region: "New York City", focus: "Boiler repairs, heating systems, and air conditioning" },
  { slug: "riverdale-ny", name: "Riverdale", state: "NY", region: "New York City", focus: "Residential HVAC repairs, boilers, and cooling systems" },
];

export const getLocation = (slug: string) =>
  locations.find((location) => location.slug === slug);
