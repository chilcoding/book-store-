import React, { createContext, useState } from "react";


export const searchContext = createContext()

const SearchProvider = ({ children }) => {
  const [search, setSearch] = useState("")
  return (
    <div>
      <searchContext.Provider value={{ search, setSearch }}>
        {children}

      </searchContext.Provider>


    </div>
  );
};

export default SearchProvider;