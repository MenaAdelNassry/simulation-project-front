import { useState } from "react";
import { Plus, Trash2, Play } from "lucide-react";
import { runSimulation } from "../services/api";
import { useNavigate } from "react-router-dom";
import ServerCard from "../components/ServerCard";
import InputField from "../components/InputField";
import ConfigCard from "../components/ConfigCard";
import TableCard from "../components/TableCard";
import { transformToRanges, calculateTotal } from "../utils/utilities";

const SimulationForm = () => {
  const navigate = useNavigate();

  // --- 1. State ---
  const [reportName, setReportName] = useState("ER Simulation Run #1");
  const [patientCount, setPatientCount] = useState("");
  const [arrivalRows, setArrivalRows] = useState([{ prob: "", value: "" }]);
  const [servers, setServers] = useState([]);

  // --- 2. Handlers (Logic) ---
  const handleAddArrival = () =>
    setArrivalRows([...arrivalRows, { prob: "", value: "" }]);

  const handleUpdateArrival = (index, field, val) => {
    const updated = [...arrivalRows];
    updated[index][field] = val;
    setArrivalRows(updated);
  };

  const handleAddServer = () =>
    setServers([
      ...servers,
      {
        id: Date.now(),
        name: `Doctor ${servers.length + 1}`,
        serviceTable: [{ prob: "", value: "" }],
      },
    ]);

  const updateRow = (sIdx, rIdx, field, val) => {
    const newServers = [...servers];
    newServers[sIdx].serviceTable[rIdx][field] = val;
    setServers(newServers);
  };

  const addRow = (sIdx) => {
    const newServers = [...servers];
    newServers[sIdx].serviceTable.push({ prob: "", value: "" });
    setServers(newServers);
  };

  const removeRow = (sIdx, rIdx) => {
    const newServers = [...servers];
    if (newServers[sIdx].serviceTable.length > 1) {
      newServers[sIdx].serviceTable.splice(rIdx, 1);
      setServers(newServers);
    }
  };

  // --- 3. Submission & Validation ---
  const validateTables = () => {
    if (calculateTotal(arrivalRows) !== 100)
      return "Arrival table must sum to 100%";
    for (const s of servers) {
      if (calculateTotal(s.serviceTable) !== 100)
        return `Service table for ${s.name} must sum to 100%`;
    }
    return null;
  };

  const handleSubmit = async () => {
    const error = validateTables();
    if (error) return alert(error);

    try {
      const payload = {
        reportName,
        patientCount: parseInt(patientCount),
        arrivalTable: transformToRanges(arrivalRows),
        servers: servers.map((s) => ({
          name: s.name,
          serviceTable: transformToRanges(s.serviceTable),
        })),
      };

      const response = await runSimulation(payload);
      if (response.data.success) {
        const reportId = response.data.reportId;

        navigate(`/dashboard/${reportId}`, {
          state: {
            results: response.data.data,
            summary: response.data.summary,
            reportName: response.data.reportName
          },
        });
      }
    } catch (err) {
      alert("Backend connection failed!");
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen font-sans max-w-6xl mx-auto">
      <h1 className="text-3xl font-black text-blue-900 mb-10 text-center">
        🏥 ER Simulator Setup
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Left: Arrivals */}
        <section className="space-y-6">
          <ConfigCard label="General Info">
            <InputField
              label="Report Name"
              value={reportName}
              onChange={setReportName}
              type="text"
            />
            <InputField
              label="Patient Count"
              value={patientCount}
              onChange={setPatientCount}
              type="number"
            />
          </ConfigCard>

          <TableCard
            title="Arrival Probabilities"
            rows={arrivalRows}
            onAdd={handleAddArrival}
            onUpdate={handleUpdateArrival}
            onRemove={(idx) =>
              setArrivalRows(arrivalRows.filter((_, i) => i !== idx))
            }
          />
        </section>

        {/* Right: Servers */}
        <section className="space-y-6">
          {servers.map((server, sIdx) => (
            <ServerCard
              key={server.id}
              server={server}
              onRemove={() =>
                setServers(servers.filter((s) => s.id !== server.id))
              }
              onUpdateRow={(rIdx, field, val) =>
                updateRow(sIdx, rIdx, field, val)
              }
              onAddRow={() => addRow(sIdx)}
              onRemoveRow={(rIdx) => removeRow(sIdx, rIdx)}
            />
          ))}
          <button
            onClick={handleAddServer}
            className="w-full p-4 border-2 border-dashed border-blue-200 rounded-2xl text-blue-500 font-bold hover:bg-blue-50 transition-all"
          >
            + Add Doctor
          </button>
        </section>
      </div>

      <div className="mt-12 text-center">
        <button
          onClick={handleSubmit}
          className="bg-green-600 text-white px-20 py-4 rounded-full font-black text-xl shadow-xl hover:scale-105 transition-transform flex items-center gap-3 mx-auto"
        >
          <Play fill="white" /> Run Simulation
        </button>
      </div>
    </div>
  );
};

export default SimulationForm;
