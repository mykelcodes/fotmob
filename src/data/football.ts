export const competitions = ['Daily Games', 'Weekend League'];
export const fixtures = [
  { home: 'Real Madrid', away: 'PSG', score: '7:30 PM' },
  { home: 'Milan', away: 'Manchester', score: '2 : 1' },
  { home: 'Bayern', away: 'Ajax', score: '7 : 3' },
  { home: 'Benfica', away: 'Barcelona', score: '8:00 PM' },
] as const;

export const crests: Record<string, number> = {
  Atalanta: require('@/assets/clubs/atalanta.png'),
  'Atletico Madrid': require('@/assets/clubs/atletico.png'),
  Barcelona: require('@/assets/clubs/barcelona.png'),
  'Bayern Munich': require('@/assets/clubs/bayern-large.png'),
  Benfica: require('@/assets/clubs/benfica.png'),
  'Borussia Dortmund': require('@/assets/clubs/dortmund.png'),
  'Real Madrid': require('@/assets/clubs/madrid.png'),
  PSG: require('@/assets/clubs/psg.png'),
  Milan: require('@/assets/clubs/milan.png'),
  Manchester: require('@/assets/clubs/manchester.png'),
  Bayern: require('@/assets/clubs/bayern.png'),
  Ajax: require('@/assets/clubs/ajax.png'),
};

export const friends = [
  { name: 'Kristin Watson', photo: require('@/assets/people/kristin-invite.jpg') },
  { name: 'Brooklyn Simmons', photo: require('@/assets/people/brooklyn.jpg') },
  { name: 'Kathryn Murphy', photo: require('@/assets/people/kathryn.jpg') },
  { name: 'Annette Black', photo: require('@/assets/people/annette.jpg') },
  { name: 'Wade Warren', photo: require('@/assets/people/wade.jpg') },
  { name: 'Courtney Henry', photo: require('@/assets/people/courtney.jpg') },
  { name: 'Albert Flores', photo: require('@/assets/people/albert.jpg') },
];
