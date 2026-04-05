import React, { createContext, useContext, useMemo, useState } from "react";

const AdvancedFeaturesContext = createContext({
  enabled: false,
  setEnabled: () => {},
});

export function AdvancedFeaturesProvider({ children }) {
  const [enabled, setEnabled] = useState(false);
  const value = useMemo(() => ({ enabled, setEnabled }), [enabled]);
  return (
    <AdvancedFeaturesContext.Provider value={value}>
      {children}
    </AdvancedFeaturesContext.Provider>
  );
}

export function useAdvancedFeatures() {
  return useContext(AdvancedFeaturesContext);
}
