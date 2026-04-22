import { useContext } from "react";
import { CountContext } from "./Section";
function useCount() {
  return useContext(CountContext);
}
export default function Heading({ level, children }) {
  const count = useCount();
  let content;
  console.log("Heading count:", count);

  switch (level) {
    case 1:
      content = <h1>{children}</h1>;
      break;
    case 2:
      content = <h2>{children}</h2>;
      break;
    case 3:
      content = <h3>{children}</h3>;
      break;
    case 4:
      content = <h4>{children}</h4>;
      break;
    case 5:
      content = <h5>{children}</h5>;
      break;
    case 6:
      content = <h6>{children}</h6>;
      break;
  }
  return <>{content}</>;
}
