import { createContext, useContext, useState } from "react";
export const CountContext = createContext({
  count: 0,
  setCount: () => {},
});
export function CountContextProvider({ children }) {
  const [count, setCount] = useState(0);
  return (
    <CountContext.Provider value={{ count, setCount }}>
      {children}
    </CountContext.Provider>
  );
}
export default function Section({ level, children }) {
  const context = useContext(CountContext);

  return (
    <section className="section">
      {/* <CountContextProvider>
        <button onClick={() => setCount(count + 1)}>{count}</button>
        {children}
      </CountContextProvider> */}
    </section>
  );
}
