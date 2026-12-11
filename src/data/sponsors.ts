/** Club sponsors, in display order. Used by the home page strip and the Sponsor page. */

export type Sponsor = {
  name: string;
  url: string;
  logo: string;
};

export const sponsors: Sponsor[] = [
  { name: 'Anduril', url: 'https://www.anduril.com', logo: '/sponsors/anduril.svg' },
  { name: 'Progressive RC', url: 'https://www.progressiverc.com', logo: '/sponsors/progressive-rc.png' },
  { name: 'SolidWorks', url: 'https://www.solidworks.com', logo: '/sponsors/solidworks-dark.png' },
  { name: 'Ansys', url: 'https://www.ansys.com', logo: '/sponsors/ansys-dark.png' },
  { name: 'SimScale', url: 'https://www.simscale.com', logo: '/sponsors/simscale-dark.png' },
  { name: 'Emerald Dynamics', url: 'https://emeralddynamics.app', logo: '/sponsors/emerald-dynamics.png' },
];

export const sponsorEmail = 'washingtonaerialrobotics@gmail.com';
