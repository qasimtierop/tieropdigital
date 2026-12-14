/** Real collaborators only. */
export type Collaborator = { name: string; place: string; logo: string; logoWidth: number; logoHeight: number; light?: boolean };

export const collaborators: Collaborator[] = [
  { name: "Techverse", place: "UMT", logo: "/collaborators/techverse.webp", logoWidth: 480, logoHeight: 480 },
  { name: "Pestee Crop Science", place: "Shop in Toba Tek Singh", logo: "/assets/products/no-fly/pestee-logo.webp", logoWidth: 634, logoHeight: 312, light: true },
];
