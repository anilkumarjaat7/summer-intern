import { useState } from "react";

function Rigster() {
  const [count, setCount] = useState(0);

  //   let count = 0;

  //   let increment = () => {
  //     count++;
  //     console.log(count);
  //   };
  return (
    <div className="">
      <h2>{count}</h2>
      <button
        onClick={() => {
          setCount(count + 1);
        }}
      >
        Click
      </button>
    </div>
  );
}
export default Rigster;

// hook ()
