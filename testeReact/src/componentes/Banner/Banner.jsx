import React from "react";
import "./Banner.css"; // add this so styles are applied

function Banner() {
  // use file from public/
  return <img src="/imagens/bannerifsp.png" alt="imagem aerea" style={{ display: "block", width: "100%" }} />;
}
export default Banner;