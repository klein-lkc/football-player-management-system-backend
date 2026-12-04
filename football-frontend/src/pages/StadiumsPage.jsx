import {useEffect, useState} from "react";
import {
    deleteStadium,
    getAllStadiums,
    createStadium,
    updateStadium,
    getFreeStadiums} from "../services/stadiumService";

const EMPTY_FORM = {
    name: "",
    stadiumNumber: "",
};

export default function StadiumsPage() {
    const [stadiums, setStadiums] = useState([]);
    const [form, setForm] = useState(EMPTY_FORM);
    const [editingId, setEditingId] = useState(null);
    const [onlyFree, setOnlyFree] = useState(false);
    const[loading, setLoading] = useState(true);
    const [saving,setSaving] = useState(false);
    const [error, setError] = useState("");
    const[message, setMessage] = useState("");

    async function loadStadiums(freeOnly = onlyFree) { // function to load stadiums
        setLoading(true);
        setError("");

        try {
            const data = freeOnly ? await getFreeStadiums(): await getAllStadiums();
            setStadiums(data);
        }catch (err){
             setError(
            err.response?.data?.message ?? err.response?.data ?? "There was an issue with loading the stadiums. Check if the backend is running"
        );
        }finally {
            setLoading(false);
    }    
}    

   useEffect(() => {
        loadStadiums(onlyFree);
    },[onlyFree]);


function handleChange(e){ // function to handle form input changes
    const {name, value} = e.target;
    setForm((prev) => ({...prev, [name]: value}));
}

function handleEdit(stadium){ // function to handle editing a stadium
    setEditingId(stadium.id);
    setForm({
        name: stadium.name ?? "",
        stadiumNumber: stadium.stadiumNumber ?? "",
    });
    setError("");
    setMessage("");
}

function handleCancel(){ // function to handle canceling the edit
    setEditingId(null);
    setForm(EMPTY_FORM);
    setError("");
}

async function handleSubmit(e){ // function to handle form submission
    e.preventDefault();
    setSaving(true);
    setError("");
    setMessage("");

    const payload = {
        name: form.name.trim(),
        stadiumNumber: Number(form.stadiumNumber),
    };
    try{
        if(editingId !== null){
            const res = await updateStadium(editingId, payload);
            setMessage(typeof res === "string" ? res : "Stadium updated successfully");
            setEditingId(null);
        }else{
            const res = await createStadium(payload);
            setMessage(typeof res === "string" ? res : "Stadium created successfully");
        }
        setForm(EMPTY_FORM);
        await loadStadiums(onlyFree);
    }catch (err){
        setError(
            err.response?.data?.message ?? err.response?.data ?? "save operation failed"
        );
    }finally {
        setSaving(false);

    }
}    

    async function handleDelete(id){ // function to handle deleting a stadium
        if(!window.confirm("Are you sure you want to delete this stadium?"))return;
        setError("");
        setMessage("");
        try{
            const res = await deleteStadium(id);
            setMessage(typeof res === "string" ? res : "Stadium deleted successfully");
            setStadiums((prev) => prev.filter((s) => s.id !== id));
        }catch (err){
            setError(
                err.response?.data?.message ?? err.response?.data ?? "delete operation failed"
            );
        }
    }
    
    

    // desin 
   const inputClass = "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-sky-500 focus:bg-white focus:ring-4 focus:ring-sky-100";

return (
  <div className="min-h-screen bg-slate-50 p-4 md:p-8">

    <div className="mx-auto max-w-7xl space-y-8">

      {/* HEADER */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-sky-700 via-sky-600 to-blue-500 p-8 text-white shadow-xl">

        <div className="absolute right-0 top-0 h-64 w-64 translate-x-16 -translate-y-16 rounded-full bg-yellow-400/20"></div>

        <div className="absolute bottom-0 right-40 h-40 w-40 translate-y-20 rounded-full bg-green-500/20"></div>

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-6">

          <div>
            <div className="mb-3 flex items-center gap-2">
              <span className="rounded-full bg-yellow-400 px-3 py-1 text-xs font-bold text-slate-900">
                RWANDA FOOTBALL
              </span>

              <span className="text-sm text-sky-100">
                Management System
              </span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
              Stadium Management
            </h1>

            <p className="mt-2 text-sm text-sky-100 md:text-base">
              Manage and monitor football stadiums across Rwanda.
            </p>
          </div>

          <div className="rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-sm">
            <p className="text-sm text-sky-100">
              Total stadiums
            </p>

            <p className="mt-1 text-4xl font-bold">
              {stadiums.length}
            </p>

            <div className="mt-2 h-1.5 w-24 rounded-full bg-yellow-400"></div>
          </div>

        </div>

        {/* RWANDA COLORS */}
        <div className="absolute bottom-0 left-0 flex h-1.5 w-full">
          <div className="w-1/3 bg-green-600"></div>
          <div className="w-1/3 bg-yellow-400"></div>
          <div className="w-1/3 bg-sky-500"></div>
        </div>

      </div>


      {/* STATISTICS */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">

            <div>
              <p className="text-sm font-medium text-slate-500">
                All Stadiums
              </p>

              <h2 className="mt-2 text-3xl font-bold text-slate-800">
                {stadiums.length}
              </h2>

              <p className="mt-1 text-xs text-slate-400">
                Currently displayed
              </p>
            </div>

            <div className="rounded-xl bg-sky-100 p-4 text-2xl">
              🏟️
            </div>

          </div>
        </div>


        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">

            <div>
              <p className="text-sm font-medium text-slate-500">
                Current View
              </p>

              <h2 className="mt-2 text-xl font-bold text-green-700">
                {onlyFree ? "Available" : "All Stadiums"}
              </h2>

              <p className="mt-1 text-xs text-slate-400">
                Stadium filtering status
              </p>
            </div>

            <div className="rounded-xl bg-green-100 p-4 text-2xl">
              ⚽
            </div>

          </div>
        </div>

      </div>


      {/* ADD STADIUM FORM */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

        <div className="mb-6 flex items-center justify-between">

          <div>
            <h2 className="text-xl font-bold text-slate-800">
              {editingId ? "Update Stadium" : "Add New Stadium"}
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Enter the stadium information below.
            </p>
          </div>

          <div className="hidden rounded-xl bg-yellow-100 px-4 py-3 text-2xl sm:block">
            🏟️
          </div>

        </div>


        <form
          onSubmit={handleSubmit}
          className="grid gap-4 md:grid-cols-3"
        >

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Stadium Name
            </label>

            <input
              className={inputClass}
              name="name"
              placeholder="Enter stadium name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>


          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Stadium Number
            </label>

            <input
              className={inputClass}
              type="number"
              name="stadiumNumber"
              placeholder="Enter stadium number"
              value={form.stadiumNumber}
              onChange={handleChange}
              required
            />
          </div>


          <div className="flex items-end gap-2">

            <button
              type="submit"
              disabled={saving}
              className="flex-1 rounded-xl bg-sky-600 px-5 py-3 text-sm font-bold text-white shadow-md transition hover:bg-sky-700 hover:shadow-lg disabled:opacity-50"
            >
              {saving
                ? "Saving..."
                : editingId
                  ? "Save Changes"
                  : "+ Add Stadium"}
            </button>

            {editingId && (
              <button
                type="button"
                onClick={handleCancel}
                className="rounded-xl border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-100"
              >
                Cancel
              </button>
            )}

          </div>

        </form>

      </div>


      {/* MESSAGES */}
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
          ⚠️ {error}
        </div>
      )}

      {message && (
        <div className="rounded-xl border border-green-200 bg-green-50 p-4 text-sm font-medium text-green-700">
          ✓ {message}
        </div>
      )}


      {/* STADIUM TABLE */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 p-6">

          <div>
            <h2 className="text-xl font-bold text-slate-800">
              Stadium Directory
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Manage all registered football stadiums.
            </p>
          </div>


          <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-800 transition hover:bg-green-100">

            <input
              type="checkbox"
              checked={onlyFree}
              onChange={(e) => setOnlyFree(e.target.checked)}
              className="h-4 w-4 accent-green-600"
            />

            Show free stadiums only

          </label>

        </div>


        {loading ? (

          <div className="p-12 text-center">
            <p className="font-medium text-slate-500">
              Loading stadiums...
            </p>
          </div>

        ) : stadiums.length === 0 ? (

          <div className="p-12 text-center">
            <div className="mb-3 text-5xl">🏟️</div>

            <h3 className="font-bold text-slate-700">
              No stadiums found
            </h3>

            <p className="mt-1 text-sm text-slate-400">
              There are currently no stadiums to display.
            </p>
          </div>

        ) : (

          <div className="overflow-x-auto">

            <table className="w-full text-left text-sm">

              <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">

                <tr>
                  <th className="px-6 py-4">Number</th>
                  <th className="px-6 py-4">Stadium Name</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>

              </thead>


              <tbody className="divide-y divide-slate-100">

                {stadiums.map((s) => (

                  <tr
                    key={s.id}
                    className="transition hover:bg-sky-50/60"
                  >

                    <td className="px-6 py-5">

                      <span className="rounded-lg bg-sky-100 px-3 py-2 font-bold text-sky-700">
                        #{s.stadiumNumber}
                      </span>

                    </td>


                    <td className="px-6 py-5">

                      <div className="flex items-center gap-3">

                        <div className="rounded-lg bg-green-100 p-2 text-lg">
                          ⚽
                        </div>

                        <span className="font-semibold text-slate-700">
                          {s.name}
                        </span>

                      </div>

                    </td>


                    <td className="px-6 py-5">

                      <div className="flex justify-end gap-2">

                        <button
                          type="button"
                          onClick={() => handleEdit(s)}
                          className="rounded-lg bg-yellow-100 px-4 py-2 font-semibold text-yellow-800 transition hover:bg-yellow-200"
                        >
                          Edit
                        </button>


                        <button
                          type="button"
                          onClick={() => handleDelete(s.id)}
                          className="rounded-lg bg-red-50 px-4 py-2 font-semibold text-red-600 transition hover:bg-red-100"
                        >
                          Delete
                        </button>

                      </div>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

        <div className="border-t border-slate-100 bg-slate-50 px-6 py-4 text-xs text-slate-500">
          Rwanda Football Management System
        </div>

      </div>

    </div>

  </div>
);
}



