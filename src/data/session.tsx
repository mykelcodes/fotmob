import { createContext, type ReactNode, useContext, useState } from 'react';

const initial = {
  name: 'Jerome Bell',
  balance: 1548,
  team: 'Real Madrid',
  badge: require('@/assets/clubs/madrid.png') as number | null,
  phone: '(406) 555-0120',
  address: ['', '', ''],
  notifications: false,
  security: [true, false, true, true],
  removed: [] as string[],
  selected: [] as string[],
  invite: '',
  competition: 0,
  reward: false,
};

type Session = typeof initial;
const SessionContext = createContext<{
  session: Session;
  update: (changes: Partial<Session>) => void;
  reset: () => void;
} | null>(null);

export function SessionProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState(initial);
  function update(changes: Partial<Session>) {
    setSession((previous) => ({ ...previous, ...changes }));
  }
  return (
    <SessionContext.Provider value={{ session, update, reset: () => setSession(initial) }}>
      {children}
    </SessionContext.Provider>
  );
}

export function useSession() {
  const value = useContext(SessionContext);
  if (!value) throw new Error('SessionProvider is missing');
  return value;
}
