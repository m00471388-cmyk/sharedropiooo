import { createContext, useContext } from 'react';

export const ProFeaturesContext = createContext({ isPro: false });

export const ProGuard = ({ children }: { children: React.ReactNode }) => {
  // Logic to check auth/subscription
  const isPro = false; 
  return (
    <ProFeaturesContext.Provider value={{ isPro }}>
      {children}
    </ProFeaturesContext.Provider>
  );
};
