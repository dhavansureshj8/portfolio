import React from "react";
import Typewriter from "typewriter-effect";

function Type() {
  return (
    <Typewriter
      options={{
        strings: [
          "UI/UX Designer",
          "Brand Experience Designer",
          "Product Designer",
          "Visual Storyteller",
        ],
        autoStart: true,
        loop: true,
        deleteSpeed:30,
      }}
    />
  );
}

export default Type;
