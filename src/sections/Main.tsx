import List from "../components/List";
import Contact from "./Contact";
import Hero from "./Hero";
import Portfolio from "./Portfolio";
import Service from "./Service";
import Testimonial from "./Testimonial";

function Main() {
  return (
    <>
      <main>
        <Hero level={1} id="home">
          <List />
        </Hero>

        <Service />

        <Portfolio />

        <Testimonial />

        <Contact />
      </main>
    </>
  );
}
export default Main;
