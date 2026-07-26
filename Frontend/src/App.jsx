import { useState } from "react";
import Editor from "@monaco-editor/react";
import axios from "axios";
import Markdown from "react-markdown"
import "./App.css";

function App() {
  const [code, setCode] = useState(`function sum(a, b) {
  return a + b;
}`);
const [review,setReview]=useState(`no review generated yet`)
const [language, setLanguage] = useState("javascript");
const getReview = async () => {
  try {
    const response = await axios.post(
  `${import.meta.env.VITE_API_URL}/ai/get-response`,
  { code }
);
    setReview(response.data);
  } catch (error) {
    if (error.response?.status === 503) {
      alert("The AI service is temporarily unavailable. Please try again in a moment.");
    } else {
      console.error("An unexpected error occurred:", error);
    }
  }
};



  return (
    <main>
      <div className="left">
        <div className="code">
          <Editor
            height="100%"
            width="100%"
            defaultLanguage="javascript"
            theme="vs-dark"
            value={code}
            onChange={(value) => setCode(value || "")}
            options={{
              minimap: {
                enabled: false,
              },
              fontSize: 16,
              automaticLayout: true,
              wordWrap: "on",
              scrollBeyondLastLine: false,
            }}
          />
        </div>

        <button onClick={getReview} className="codeReviewbtn"> 
          Review
        </button>
      </div>

      <div className="right">
      <Markdown>{review}</Markdown>
      </div>
    </main>
  );
}

export default App;
