import React from "react";
import First from "./components/First";
import Second from "./components/Second";
import Third from "./components/Third";
import Fourth from "./components/Fourth";
import Fifth from "./components/Fifth";

const Sixth = () => {
  return <p>This is sixth component.</p>;
};

const Seventh = () => {
  return <p>This is seventh component.</p>;
};

const Eighth = () => {
  return <p>This is eighth component.</p>;
};

const Ninth = () => {
  return <p>This is ninth component.</p>;
};

const Tenth = () => {
  return <p>This is tenth component.</p>;
};

const App = () => {
  return (
    <>
      <h1>Five Components</h1>
      <First />
      <Second />
      <Third />
      <Fourth />
      <Fifth />
      <h1>Five More Components</h1>
      <Sixth />
      <Seventh />
      <Eighth />
      <Ninth />
      <Tenth />
    </>
  );
};

export default App;
