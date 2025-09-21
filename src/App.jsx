// import { add, diff, mult, divide as div } from "./Utils/Math/math";

import { Suspense } from "react";
import Bottles from "./Components/Bottles/Bottles";

const bottlePromise = fetch("./public/bottles.json").then((res) => res.json());

function App() {
  /*

  const sum = add(2, 4);
  const sub = diff(12, 8);
  const mul = mult(2, 3);
  const divideNum = div(25, 5);
  console.log(sum, sub, mul, divideNum);

  */

  return (
    <>
      <h1> Buy awesome water bottle </h1>
      <Suspense fallback={<h3>Bottles are loading...</h3>}>
        <Bottles bottlePromise={bottlePromise}></Bottles>
      </Suspense>
    </>
  );
}

export default App;
