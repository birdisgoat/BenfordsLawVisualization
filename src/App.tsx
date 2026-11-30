import { useState, useEffect, type ChangeEvent } from "react";
import Papa from "papaparse";
import { Chart as ChartJS, CategoryScale, Tooltip, LinearScale, BarElement } from "chart.js";
import { Bar } from "react-chartjs-2";
import "./App.css";

type RowType = Record<string, string>;
ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip);

function App() {
  const [counts, setCounts] = useState<number[]>(Array(9).fill(0));
  const [rows, setRows] = useState<RowType[]>([]);
  const [columns, setColumns] = useState<string[]>([]);
  const [pickedColumn, setPickedColumn] = useState("");

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    Papa.parse<RowType>(file, {
      header: true,
      skipEmptyLines: true,
      complete: (result) => {
        const headers = result.meta.fields || [];
        setRows(result.data);
        setColumns(headers);
        setPickedColumn(headers[0] || "");
      },
    });
  };

  useEffect(() => {
    const digits: number[] = Array(9).fill(0);
    rows.forEach((row) => {
      const burd = row[pickedColumn]?.match(/[1-9]/);
      if (burd) {
        digits[Number(burd[0]) - 1]++;
      }
    });

    setCounts(digits);
  }, [rows, pickedColumn]);

  const chartData = {
    labels: ["1", "2", "3", "4", "5", "6", "7", "8", "9"],
    datasets: [
      {
        label: "Počet koučů",
        data: counts,
        backgroundColor: [
          "red",
          "orange",
          "gold",
          "green",
          "teal",
          "blue",
          "purple",
          "pink",
          "gray",
        ],
      },
    ],
  };

  return (
    <div>
      <h1>Bendův zákon</h1>
      <input type="file" accept=".csv" onChange={handleFileChange}/>
      <select value={pickedColumn} onChange={(event) => setPickedColumn(event.target.value)}>
        {columns.map((column) => (
          <option key={column} value={column}>
            {column}
          </option>
        ))}
      </select>
      <div style={{ width: 600 }}>
        <Bar data={chartData}/>
      </div>
    </div>
  );
}

export default App;