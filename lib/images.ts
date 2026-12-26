/**
 * Photos used on the site. All are from Wikimedia Commons under Creative Commons licences,
 * so each one must be shown with its credit.
 */
export interface SitePhoto {
  src: string;
  width: number;
  height: number;
  alt: string;
  author: string;
  license: string;
  licenseUrl: string;
  sourceUrl: string;
}

export const photos = {
  ghatsMorning: {
    src: "/images/varanasi-ghats-morning.jpg",
    width: 1600,
    height: 1067,
    alt: "Boats on the Ganga at sunrise along the ghats of Varanasi",
    author: "travelwayoflife",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Scindia_Ghat_in_morning,_Varanasi,_Uttar_Pradesh,_India_(2012).jpg",
  },
  sarnath: {
    src: "/images/sarnath-dhamek-stupa.jpg",
    width: 1600,
    height: 900,
    alt: "Dhamek Stupa and the ruins of the ancient monastery at Sarnath near Varanasi",
    author: "Deepak Purti",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Dhamekh_Stupa_and_Jain_Temple,_Sarnath.jpg",
  },
} satisfies Record<string, SitePhoto>;
