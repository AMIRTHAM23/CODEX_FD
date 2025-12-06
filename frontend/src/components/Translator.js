import React, { useState } from "react";
import axios from "axios";

const HOST = process.env.REACT_APP_RAPIDAPI_HOST;
const KEY = process.env.REACT_APP_RAPIDAPI_KEY;

export default function Translator() {
  const [text, setText] = useState("");
  const [targetLang, setTargetLang] = useState("ta");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleTranslate = async () => {
    setLoading(true);
    try {
      const response = await axios.post(
        "https://google-translate113.p.rapidapi.com/api/v1/translator/text",
        { from: "en", to: targetLang, text },
        {
          headers: {
            "Content-Type": "application/json",
            "X-RapidAPI-Key": KEY,
            "X-RapidAPI-Host": HOST,
          },
        }
      );
      setResult(response.data.trans);
    } catch {
      setResult("API Error — Check key/host.");
    }
    setLoading(false);
  };

  if (!HOST || !KEY) {
    return (
      <h1 className="text-center text-red-600 font-bold text-xl mt-20">
        Missing API keys (.env)
      </h1>
    );
  }

  return (
    <div className="flex justify-center items-center w-full mt-10 p-4">
      <div className="bg-white w-full max-w-xl p-6 rounded-2xl shadow-md border border-gray-200">

        <h1 className="text-2xl font-semibold text-center text-[#333] mb-4">
          Text Translator
        </h1>

        <textarea
          className="w-full p-3 border border-gray-300 rounded-xl text-[#333] focus:ring-1 focus:ring-gray-400 outline-none"
          rows="4"
          placeholder="Enter English text..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        ></textarea>

        <select
          className="w-full p-2 border border-gray-300 rounded-xl mt-3 text-[#333]"
          value={targetLang}
          onChange={(e) => setTargetLang(e.target.value)}
        >
          <option value="ta">Tamil</option>
          <option value="hi">Hindi</option>
          <option value="te">Telugu</option>
          <option value="ml">Malayalam</option>
          <option value="kn">Kannada</option>
          <option value="fr">French</option>
          <option value="es">Spanish</option>
          <option value="de">German</option>
        </select>

        <button
          onClick={handleTranslate}
          className="w-full mt-4 bg-gray-900 text-white py-3 rounded-xl font-medium hover:bg-black transition"
        >
          {loading ? "Translating..." : "Translate"}
        </button>

        {result && (
          <div className="mt-4 p-4 bg-gray-100 rounded-xl border border-gray-300">
            <h2 className="font-semibold text-[#333]">Output:</h2>
            <p className="text-[#555] mt-1">{result}</p>
          </div>
        )}
      </div>
    </div>
  );
}
