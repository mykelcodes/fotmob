export type Player = {
  name: string;
  avatar: number;
  preview?: number;
  selectedPhoto?: number;
  photo?: number;
  crop?: string;
};

export const players: Player[] = [
  {
    name: 'Sergio Ramos',
    avatar: require('@/assets/players/ramos.png'),
    preview: require('@/assets/players/ramos-preview.png'),
    photo: require('@/assets/players/ramos-card.png'),
    selectedPhoto: require('@/assets/players/ramos-selected.png'),
    crop: 'left-0 top-[4.33%] h-[119.55%] w-full',
  },
  {
    name: 'Karim Benzema',
    avatar: require('@/assets/players/benzema.png'),
    preview: require('@/assets/players/benzema-preview.png'),
    photo: require('@/assets/players/benzema-card.png'),
    selectedPhoto: require('@/assets/players/benzema-selected.png'),
    crop: '-left-[15.73%] top-[7.54%] h-[190.4%] w-[161.11%]',
  },
  { name: 'Toni Kroos', avatar: require('@/assets/players/kroos.png') },
  {
    name: 'Marcelo',
    avatar: require('@/assets/players/marcelo.png'),
    photo: require('@/assets/players/marcelo-card.png'),
    crop: '-left-[6.46%] -top-[1.2%] h-[137.1%] w-[112.93%]',
  },
  { name: 'Casemiro', avatar: require('@/assets/players/casemiro.png') },
  { name: 'Luka Modrić', avatar: require('@/assets/players/modric.png') },
  { name: 'Thibaut Courtois', avatar: require('@/assets/players/courtois.png') },
  { name: 'Eden Hazard', avatar: require('@/assets/players/hazard.png') },
  {
    name: 'Vinícius Júnior',
    avatar: require('@/assets/players/vinicius.png'),
    photo: require('@/assets/players/vinicius-card.png'),
    selectedPhoto: require('@/assets/players/vinicius-selected.png'),
  },
];
