import React, { useState, useCallback, useEffect } from "react";

export default function RandomString() {
  const [length, setLength] = useState(8);
  const [includeUpper, setIncludeUpper] = useState(true);
  const [includeLower, setIncludeLower] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(false);
  const [randomString, setRandomString] = useState("");
  const [autoGenerate, setAutoGenerate] = useState(false);
  const [copied, setCopied] = useState(false);

  const generateString = useCallback(() => {
    let chars = "";
    if (includeUpper) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (includeLower) chars += "abcdefghijklmnopqrstuvwxyz";
    if (includeNumbers) chars += "0123456789";
    if (includeSymbols) chars += "!@#$%^&*()_+-=[]{}|;:,.<>?";

    if (!chars) {
      setRandomString("Select at least one option!");
      return;
    }

    let out = "";
    for (let i = 0; i < length; i++) {
      out += chars[Math.floor(Math.random() * chars.length)];
    }
    setRandomString(out);
  }, [length, includeUpper, includeLower, includeNumbers, includeSymbols]);

  useEffect(() => {
    if (autoGenerate) generateString();
  }, [generateString, autoGenerate]);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(randomString);
    setCopied(true);
    setTimeout(() => setCopied(false), 1000);
  };

  return (
    <div className="flex justify-center mt-10 p-4 w-full">
      <div className="bg-white w-full max-w-md p-6 rounded-2xl shadow-md border border-gray-200">

        <h1 className="text-2xl font-semibold text-center mb-4 text-[#333]">
          Random String Generator
        </h1>

        <div className="flex items-center justify-between bg-gray-100 p-3 rounded-xl border border-gray-300">
          <span className="truncate text-[#333] font-medium">
            {randomString}
          </span>
          <button
            onClick={copyToClipboard}
            className="px-3 py-1 bg-gray-800 text-white rounded-lg hover:bg-black transition"
          >
            {copied ? "Copied!" : "Copy"}
          </button>
        </div>

        <div className="mt-4 text-[#333]">
          <label className="font-medium">Length: {length}</label>
          <input
            type="range"
            min="4"
            max="50"
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="w-full accent-gray-900 mt-2"
          />
        </div>

        {/* Options */}
        <div className="grid grid-cols-2 gap-3 mt-4 text-[#333]">
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={includeUpper} onChange={() => setIncludeUpper(!includeUpper)} />
            Uppercase
          </label>

          <label className="flex items-center gap-2">
            <input type="checkbox" checked={includeLower} onChange={() => setIncludeLower(!includeLower)} />
            Lowercase
          </label>

          <label className="flex items-center gap-2">
            <input type="checkbox" checked={includeNumbers} onChange={() => setIncludeNumbers(!includeNumbers)} />
            Numbers
          </label>

          <label className="flex items-center gap-2">
            <input type="checkbox" checked={includeSymbols} onChange={() => setIncludeSymbols(!includeSymbols)} />
            Symbols
          </label>
        </div>

        <div className="mt-4 flex gap-2 items-center text-[#333]">
          <input
            type="checkbox"
            checked={autoGenerate}
            onChange={() => setAutoGenerate(!autoGenerate)}
          />
          <label className="font-medium">Auto-generate</label>
        </div>

        <button
          onClick={generateString}
          className="w-full mt-4 bg-gray-900 text-white py-2 rounded-xl hover:bg-black transition"
        >
          Generate
        </button>

      </div>
    </div>
  );
}
