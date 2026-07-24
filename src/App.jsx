import { useState } from "react";
import "./App.css";
import QRCode from "react-qr-code";
import { toPng } from "html-to-image";

function App() {
  const [text, setText] = useState("");
  const downloadQR = () => {
  const qrCode = document.getElementById("qr-code");

  if (!qrCode) return;

  toPng(qrCode)
    .then((dataUrl) => {
      const link = document.createElement("a");
      link.download = "qrcode.png";
      link.href = dataUrl;
      link.click();
    })
    .catch((err) => {
      console.log(err);
    });
};

  return (
    <div className="container">
      <h1 className="hero">QR Code Generator</h1>

      <input
        type="text"
        placeholder="Enter text"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <div className="qr-box" id="qr-code">
   {text && (
    <div
      style={{
        background: "white",
        padding: "15px",
        display: "inline-block",
      }}
    >
      <QRCode value={text} size={200} />
    </div>
  )}
</div>
<button onClick={() => setText("")} disabled={!text}>
  Clear
</button>

<button onClick={downloadQR} disabled={!text}>
  Download QR
</button>
    </div>
  );
}

export default App;