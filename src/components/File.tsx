import { useRef } from "react";
import { useLocation, useParams, useSearchParams } from "react-router";

export default function File() {
  const { "*": filepath } = useParams();
  const [searchParam, setSearchParam] = useSearchParams();
  const modelRef = useRef<HTMLInputElement>(null);
  const makeRef = useRef<HTMLInputElement>(null);
  const location = useLocation();

  const filterModels = (e: React.SubmitEvent) => {
    e.preventDefault();
    setSearchParam({
      model: modelRef?.current?.value || "",
      make: makeRef?.current?.value || "",
    });
  };
  return (
    <>
      <h1>File Page</h1>
      <form onSubmit={filterModels}>
        <input type="text" ref={modelRef} placeholder="Enter Model" />
        <input type="text" ref={makeRef} placeholder="Enter Make" />
        <input type="submit" />
      </form>
    </>
  );
}
