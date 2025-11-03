"use client";
import React, { useState } from "react";
import * as XLSX from "xlsx";

export default function InventoryUploader() {
  const [rows, setRows] = useState<any[]>([]);

  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      const data = evt.target?.result;
      const wb = XLSX.read(data, { type: "binary" });
      const ws = wb.Sheets[wb.SheetNames[0]];
      const json = XLSX.utils.sheet_to_json(ws, { defval: "" });
      setRows(json as any[]);
    };
    reader.readAsBinaryString(f);
  }

  return (
    <div>
      <label className="block mb-2 font-medium">Upload Inventory Excel (.xlsx):</label>
      <input type="file" accept=".xlsx" onChange={handleFile} />
      <div className="mt-4 overflow-x-auto">
        {rows.length > 0 ? (
          <table className="min-w-full bg-white border">
            <thead>
              <tr>
                {Object.keys(rows[0]).map((k) => (
                  <th className="p-2 border" key={k}>{k}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i}>
                  {Object.values(r).map((v, j) => (
                    <td className="p-2 border" key={j}>{String(v)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="text-gray-500">No file loaded</p>
        )}
      </div>
    </div>
  );
}
