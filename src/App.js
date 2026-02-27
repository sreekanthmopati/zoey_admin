// import { useEffect, useState } from "react";

// const API_URL = "http://localhost:5000/jobs";

// const emptyJob = {
//   title: "",
//   location: "",
//   type: "Full-time",
//   category: "",
//   department: "",
//   experience: "",
//   description: "",
//   status: "ACTIVE",
//   postedDate: "",
//   closeDate: ""
// };

// export default function AdminJobs() {
//   const [jobs, setJobs] = useState([]);
//   const [form, setForm] = useState(emptyJob);
//   const [editingId, setEditingId] = useState(null);
//   const [loading, setLoading] = useState(false);

//   /* ================= FETCH JOBS ================= */
//   const fetchJobs = async () => {
//     setLoading(true);
//     try {
//       const res = await fetch(API_URL);
//       const data = await res.json();
//       setJobs(data.data || []);
//     } catch (err) {
//       console.error(err);
//     }
//     setLoading(false);
//   };

//   useEffect(() => {
//     fetchJobs();
//   }, []);

//   /* ================= HANDLE INPUT ================= */
//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   /* ================= FORMAT DATE ================= */
//   const formatDateForInput = (dateString) => {
//     if (!dateString) return "";
//     return new Date(dateString).toISOString().split("T")[0];
//   };

//   /* ================= CREATE / UPDATE ================= */
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const method = editingId ? "PUT" : "POST";
//     const url = editingId ? `${API_URL}/${editingId}` : API_URL;

//     try {
//       await fetch(url, {
//         method,
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           ...form,
//           postedDate: new Date(form.postedDate),
//           closeDate: new Date(form.closeDate)
//         })
//       });

//       setForm(emptyJob);
//       setEditingId(null);
//       fetchJobs();
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   /* ================= EDIT ================= */
//   const handleEdit = (job) => {
//     const {
//       id,
//       jobId,        // removed from editable fields
//       createdAt,
//       updatedAt,
//       ...editableFields
//     } = job;

//     setForm({
//       ...editableFields,
//       postedDate: formatDateForInput(job.postedDate),
//       closeDate: formatDateForInput(job.closeDate)
//     });

//     setEditingId(id);
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   /* ================= DELETE ================= */
//   const handleDelete = async (id) => {
//     if (!window.confirm("Are you sure you want to delete this job?")) return;

//     try {
//       await fetch(`${API_URL}/${id}`, {
//         method: "DELETE"
//       });
//       fetchJobs();
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   return (
//     <div className="max-w-5xl mx-auto p-4">
//       <h1 className="text-2xl font-bold mb-6">Admin Job Management</h1>

//       {/* ================= FORM ================= */}
//       <form
//         onSubmit={handleSubmit}
//         className="bg-white shadow-md rounded-lg p-4 mb-8 space-y-3"
//       >
//         <div className="grid md:grid-cols-2 gap-3">
//           <input
//             name="title"
//             placeholder="Title"
//             value={form.title}
//             onChange={handleChange}
//             className="border p-2 rounded"
//             required
//           />
//           <input
//             name="location"
//             placeholder="Location"
//             value={form.location}
//             onChange={handleChange}
//             className="border p-2 rounded"
//             required
//           />
//           <input
//             name="category"
//             placeholder="Category"
//             value={form.category}
//             onChange={handleChange}
//             className="border p-2 rounded"
//           />
//           <input
//             name="department"
//             placeholder="Department"
//             value={form.department}
//             onChange={handleChange}
//             className="border p-2 rounded"
//           />
//           <input
//             name="experience"
//             placeholder="Experience"
//             value={form.experience}
//             onChange={handleChange}
//             className="border p-2 rounded"
//           />
//         </div>

//         <div className="grid md:grid-cols-2 gap-3">
//           <select
//             name="type"
//             value={form.type}
//             onChange={handleChange}
//             className="border p-2 rounded"
//           >
//             <option>Full-time</option>
//             <option>Part-time</option>
//             <option>Internship</option>
//           </select>

//           <select
//             name="status"
//             value={form.status}
//             onChange={handleChange}
//             className="border p-2 rounded"
//           >
//             <option value="ACTIVE">ACTIVE</option>
//             <option value="DRAFT">DRAFT</option>
//             <option value="CLOSED">CLOSED</option>
//           </select>
//         </div>

//         <div className="grid md:grid-cols-2 gap-3">
//           <input
//             type="date"
//             name="postedDate"
//             value={form.postedDate}
//             onChange={handleChange}
//             className="border p-2 rounded"
//             required
//           />
//           <input
//             type="date"
//             name="closeDate"
//             value={form.closeDate}
//             onChange={handleChange}
//             className="border p-2 rounded"
//             required
//           />
//         </div>

//         <textarea
//           name="description"
//           placeholder="Job Description"
//           value={form.description}
//           onChange={handleChange}
//           className="border p-2 rounded w-full"
//           rows="4"
//           required
//         />

//         <button
//           type="submit"
//           className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
//         >
//           {editingId ? "Update Job" : "Create Job"}
//         </button>
//       </form>

//       {/* ================= JOB LIST ================= */}
//       {loading ? (
//         <p>Loading jobs...</p>
//       ) : (
//         <div className="space-y-4">
//           {jobs.map((job) => (
//             <div
//               key={job.id}
//               className="bg-white shadow p-4 rounded-lg flex flex-col md:flex-row md:justify-between md:items-center"
//             >
//               <div>
//                 {/* Display generated jobId */}
//                 <p className="text-xs text-gray-500 font-medium">
//                   {job.jobId}
//                 </p>

//                 <h3 className="font-semibold text-lg">{job.title}</h3>
//                 <p className="text-sm text-gray-600">
//                   {job.location} • {job.type}
//                 </p>
//                 <p className="text-sm mt-1">
//                   Status:{" "}
//                   <span className="font-medium">{job.status}</span>
//                 </p>
//               </div>

//               <div className="mt-3 md:mt-0 space-x-2">
//                 <button
//                   onClick={() => handleEdit(job)}
//                   className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
//                 >
//                   Edit
//                 </button>
//                 <button
//                   onClick={() => handleDelete(job.id)}
//                   className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
//                 >
//                   Delete
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }























import { useEffect, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const API_URL = "http://localhost:5000/jobs";

const emptyJob = {
  title: "",
  location: "",
  type: "Full-time",
  category: "",
  department: "",
  experience: "",
  description: "",
  status: "ACTIVE",
  postedDate: "",
  closeDate: ""
};

// Category options
const categoryOptions = [
  "Engineering",
  "Marketing",
  "Sales",
  "Human Resources",
  "Finance",
  "Operations",
  "Product",
  "Design",
  "Customer Support",
  "Legal",
  "Healthcare",
  "Education",
  "Other"
];

export default function AdminJobs() {
  const [jobs, setJobs] = useState([]);
  const [form, setForm] = useState(emptyJob);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [formErrors, setFormErrors] = useState({});
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, id: null, title: '' });
  const [closeModal, setCloseModal] = useState({ isOpen: false, id: null, title: '' });

  /* ================= FETCH JOBS ================= */
  const fetchJobs = async () => {
    setLoading(true);
    try {
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error('Failed to fetch jobs');
      const data = await res.json();
      setJobs(data.data || []);
    } catch (err) {
      console.error(err);
      toast.error('Failed to load jobs. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  /* ================= HANDLE INPUT ================= */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    if (formErrors[name]) {
      setFormErrors({ ...formErrors, [name]: null });
    }
  };

  /* ================= VALIDATE FORM ================= */
  const validateForm = () => {
    const errors = {};
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const postedDate = new Date(form.postedDate);
    const closeDate = new Date(form.closeDate);

    if (!form.title.trim()) errors.title = "Title is required";
    if (!form.location.trim()) errors.location = "Location is required";
    if (!form.category) errors.category = "Category is required";
    if (!form.experience.trim()) errors.experience = "Experience is required";
    if (!form.description.trim()) errors.description = "Description is required";
    if (!form.postedDate) errors.postedDate = "Posted date is required";
    if (!form.closeDate) errors.closeDate = "Close date is required";
    
    if (form.postedDate && form.closeDate) {
      if (closeDate < postedDate) {
        errors.closeDate = "Close date must be after posted date";
      }
    }

    return errors;
  };

  /* ================= FORMAT DATE ================= */
  const formatDateForInput = (dateString) => {
    if (!dateString) return "";
    return new Date(dateString).toISOString().split("T")[0];
  };

  const formatDisplayDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  /* ================= CREATE / UPDATE ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      toast.error('Please fix the errors in the form');
      return;
    }

    const method = editingId ? "PUT" : "POST";
    const url = editingId ? `${API_URL}/${editingId}` : API_URL;

    const loadingToast = toast.loading(editingId ? 'Updating job...' : 'Creating job...');

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          postedDate: new Date(form.postedDate),
          closeDate: new Date(form.closeDate)
        })
      });

      if (!res.ok) throw new Error(`Failed to ${editingId ? 'update' : 'create'} job`);

      setForm(emptyJob);
      setEditingId(null);
      setFormErrors({});
      await fetchJobs();
      
      toast.update(loadingToast, {
        render: `Job ${editingId ? 'updated' : 'created'} successfully!`,
        type: "success",
        isLoading: false,
        autoClose: 3000
      });
    } catch (err) {
      console.error(err);
      toast.update(loadingToast, {
        render: `Failed to ${editingId ? 'update' : 'create'} job. Please try again.`,
        type: "error",
        isLoading: false,
        autoClose: 3000
      });
    }
  };

  /* ================= EDIT ================= */
  const handleEdit = (job) => {
    const {
      id,
      jobId,
      createdAt,
      updatedAt,
      ...editableFields
    } = job;

    setForm({
      ...editableFields,
      postedDate: formatDateForInput(job.postedDate),
      closeDate: formatDateForInput(job.closeDate)
    });

    setEditingId(id);
    setFormErrors({});
    window.scrollTo({ top: 0, behavior: "smooth" });
    toast.info('Editing job details', { autoClose: 2000 });
  };

  /* ================= MAKE ACTIVE ================= */
  const handleMakeActive = (job) => {
    const {
      id,
      jobId,
      createdAt,
      updatedAt,
      ...editableFields
    } = job;

    setForm({
      ...editableFields,
      status: "ACTIVE",
      postedDate: formatDateForInput(job.postedDate),
      closeDate: formatDateForInput(job.closeDate)
    });

    setEditingId(id);
    setFormErrors({});
    window.scrollTo({ top: 0, behavior: "smooth" });
    toast.info('Making job active - please review and update', { autoClose: 2000 });
  };

  /* ================= CLOSE JOB ================= */
  const handleCloseClick = (id, jobTitle) => {
    setCloseModal({ isOpen: true, id, title: jobTitle });
  };

const confirmClose = async () => {
  const { id, title } = closeModal;
  setCloseModal({ isOpen: false, id: null, title: '' });

  const loadingToast = toast.loading(`Closing "${title}"...`);

  try {
    const updateRes = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        status: "CLOSED"
      })
    });

    if (!updateRes.ok) throw new Error('Failed to close job');

    await fetchJobs();

    toast.update(loadingToast, {
      render: 'Job closed successfully!',
      type: "success",
      isLoading: false,
      autoClose: 3000
    });

  } catch (err) {
    console.error(err);
    toast.update(loadingToast, {
      render: 'Failed to close job. Please try again.',
      type: "error",
      isLoading: false,
      autoClose: 3000
    });
  }
};

  const cancelClose = () => {
    setCloseModal({ isOpen: false, id: null, title: '' });
  };

  /* ================= DELETE ================= */
  const handleDeleteClick = (id, jobTitle) => {
    setDeleteModal({ isOpen: true, id, title: jobTitle });
  };

  const confirmDelete = async () => {
    const { id, title } = deleteModal;
    setDeleteModal({ isOpen: false, id: null, title: '' });

    const loadingToast = toast.loading(`Deleting "${title}"...`);

    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
      });

      if (!res.ok) throw new Error('Failed to delete job');

      await fetchJobs();
      
      toast.update(loadingToast, {
        render: 'Job deleted successfully!',
        type: "success",
        isLoading: false,
        autoClose: 3000
      });
    } catch (err) {
      console.error(err);
      toast.update(loadingToast, {
        render: 'Failed to delete job. Please try again.',
        type: "error",
        isLoading: false,
        autoClose: 3000
      });
    }
  };

  const cancelDelete = () => {
    setDeleteModal({ isOpen: false, id: null, title: '' });
  };

  /* ================= CANCEL EDIT ================= */
  const handleCancel = () => {
    setForm(emptyJob);
    setEditingId(null);
    setFormErrors({});
    toast.info('Edit cancelled', { autoClose: 2000 });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-6 px-4 sm:px-6 lg:px-8">
      <ToastContainer 
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
        limit={3}
      />
      
      {/* Delete Confirmation Modal */}
      {deleteModal.isOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 animate-fade-in shadow-2xl">
            <div className="flex items-center justify-center w-16 h-16 mx-auto bg-red-50 rounded-2xl mb-4">
              <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-slate-900 text-center mb-2">
              Delete Job Posting
            </h3>
            <p className="text-sm text-slate-500 text-center mb-6">
              Are you sure you want to delete "<span className="font-semibold text-slate-700">{deleteModal.title}</span>"? This action cannot be undone.
            </p>
            <div className="flex gap-3">
              <button
                onClick={cancelDelete}
                className="flex-1 px-4 py-3 bg-slate-100 text-slate-700 rounded-xl hover:bg-slate-200 transition duration-200 font-medium focus:outline-none focus:ring-2 focus:ring-slate-400"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="flex-1 px-4 py-3 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-xl hover:from-red-600 hover:to-red-700 transition duration-200 font-medium focus:outline-none focus:ring-2 focus:ring-red-500 shadow-lg shadow-red-500/25"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Close Job Confirmation Modal */}
      {closeModal.isOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 animate-fade-in shadow-2xl">
            <div className="flex items-center justify-center w-16 h-16 mx-auto bg-yellow-50 rounded-2xl mb-4">
              <svg className="w-8 h-8 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-slate-900 text-center mb-2">
              Close Job Posting
            </h3>
            <p className="text-sm text-slate-500 text-center mb-6">
              Are you sure you want to close "<span className="font-semibold text-slate-700">{closeModal.title}</span>"? This will mark the job as closed.
            </p>
            <div className="flex gap-3">
              <button
                onClick={cancelClose}
                className="flex-1 px-4 py-3 bg-slate-100 text-slate-700 rounded-xl hover:bg-slate-200 transition duration-200 font-medium focus:outline-none focus:ring-2 focus:ring-slate-400"
              >
                Cancel
              </button>
              <button
                onClick={confirmClose}
                className="flex-1 px-4 py-3 bg-gradient-to-r from-yellow-500 to-yellow-600 text-white rounded-xl hover:from-yellow-600 hover:to-yellow-700 transition duration-200 font-medium focus:outline-none focus:ring-2 focus:ring-yellow-500 shadow-lg shadow-yellow-500/25"
              >
                Close Job
              </button>
            </div>
          </div>
        </div>
      )}
      
      <div className="max-w-7xl mx-auto">
        {/* Company Header */}
        <div className="mb-8">
          <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col sm:flex-row items-center gap-6">
            {/* Company Logo - using original image from public folder */}
            <div className="w-20 h-20 rounded-2xl overflow-hidden shadow-lg shadow-indigo-500/30 flex-shrink-0">
              <img 
                src="/zoey_logo.jpeg" 
                alt="Zoey Careers Logo"
                className="w-full h-full object-cover"
                onError={(e) => {
                  // Fallback if image doesn't load
                  e.target.onerror = null;
                  e.target.style.display = 'none';
                  e.target.parentElement.innerHTML = `
                    <div class="w-full h-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                      <svg class="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                  `;
                }}
              />
            </div>
            
            {/* Company Info */}
            <div className="flex-1 text-center sm:text-left">
              <h1 className="text-3xl font-bold text-slate-900 mb-1">
                Zoey Careers
              </h1>
              <p className="text-slate-500 flex items-center justify-center sm:justify-start gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Admin Dashboard • Job Management
              </p>
            </div>
            
            {/* Stats Badge */}
            <div className="bg-indigo-50 px-4 py-2 rounded-xl">
              <p className="text-sm text-indigo-600 font-medium">Total Jobs</p>
              <p className="text-2xl font-bold text-indigo-700 text-center">{jobs.length}</p>
            </div>
          </div>
        </div>

        {/* ================= FORM ================= */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-8 transform transition-all duration-300 hover:shadow-2xl border border-slate-100">
          <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 px-6 py-5">
            <h2 className="text-lg font-semibold text-white flex items-center">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              {editingId ? 'Edit Job Posting' : 'Create New Job Posting'}
            </h2>
            <p className="text-indigo-100 text-sm mt-1">
              {editingId ? 'Update the job details below' : 'Fill in the information below to create a new job posting'}
            </p>
          </div>
          
          <div className="px-6 py-6">
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Title and Location */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label htmlFor="title" className="block text-sm font-semibold text-slate-700 flex items-center">
                    <svg className="w-4 h-4 mr-1.5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    Job Title <span className="text-red-400 ml-1">*</span>
                  </label>
                  <input
                    id="title"
                    name="title"
                    type="text"
                    placeholder="e.g., Senior Software Engineer"
                    value={form.title}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition duration-200 ${
                      formErrors.title ? 'border-red-300 bg-red-50' : 'border-slate-200 hover:border-indigo-200'
                    }`}
                  />
                  {formErrors.title && (
                    <p className="text-xs text-red-500 flex items-center mt-1.5">
                      <svg className="w-3.5 h-3.5 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {formErrors.title}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="location" className="block text-sm font-semibold text-slate-700 flex items-center">
                    <svg className="w-4 h-4 mr-1.5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    Location <span className="text-red-400 ml-1">*</span>
                  </label>
                  <input
                    id="location"
                    name="location"
                    type="text"
                    placeholder="e.g., New York, NY or Remote"
                    value={form.location}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition duration-200 ${
                      formErrors.location ? 'border-red-300 bg-red-50' : 'border-slate-200 hover:border-indigo-200'
                    }`}
                  />
                  {formErrors.location && (
                    <p className="text-xs text-red-500 flex items-center mt-1.5">
                      <svg className="w-3.5 h-3.5 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {formErrors.location}
                    </p>
                  )}
                </div>
              </div>

              {/* Category and Department */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label htmlFor="category" className="block text-sm font-semibold text-slate-700 flex items-center">
                    <svg className="w-4 h-4 mr-1.5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l5 5a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-5-5A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                    </svg>
                    Category <span className="text-red-400 ml-1">*</span>
                  </label>
                  <select
                    id="category"
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition duration-200 bg-white appearance-none ${
                      formErrors.category ? 'border-red-300 bg-red-50' : 'border-slate-200 hover:border-indigo-200'
                    }`}
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
                      backgroundPosition: 'right 0.75rem center',
                      backgroundRepeat: 'no-repeat',
                      backgroundSize: '1.5em 1.5em',
                      paddingRight: '2.5rem'
                    }}
                  >
                    <option value="">Select a category</option>
                    {categoryOptions.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                  {formErrors.category && (
                    <p className="text-xs text-red-500 flex items-center mt-1.5">
                      <svg className="w-3.5 h-3.5 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {formErrors.category}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="department" className="block text-sm font-semibold text-slate-700 flex items-center">
                    <svg className="w-4 h-4 mr-1.5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                    Department
                  </label>
                  <input
                    id="department"
                    name="department"
                    type="text"
                    placeholder="e.g., Product Development"
                    value={form.department}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent hover:border-indigo-200 transition duration-200"
                  />
                </div>
              </div>

              {/* Experience and Type */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label htmlFor="experience" className="block text-sm font-semibold text-slate-700 flex items-center">
                    <svg className="w-4 h-4 mr-1.5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Experience Required <span className="text-red-400 ml-1">*</span>
                  </label>
                  <input
                    id="experience"
                    name="experience"
                    type="text"
                    placeholder="e.g., 3-5 years"
                    value={form.experience}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition duration-200 ${
                      formErrors.experience ? 'border-red-300 bg-red-50' : 'border-slate-200 hover:border-indigo-200'
                    }`}
                  />
                  {formErrors.experience && (
                    <p className="text-xs text-red-500 flex items-center mt-1.5">
                      <svg className="w-3.5 h-3.5 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {formErrors.experience}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="type" className="block text-sm font-semibold text-slate-700 flex items-center">
                    <svg className="w-4 h-4 mr-1.5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    Job Type <span className="text-red-400 ml-1">*</span>
                  </label>
                  <select
                    id="type"
                    name="type"
                    value={form.type}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent hover:border-indigo-200 transition duration-200 bg-white appearance-none"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
                      backgroundPosition: 'right 0.75rem center',
                      backgroundRepeat: 'no-repeat',
                      backgroundSize: '1.5em 1.5em',
                      paddingRight: '2.5rem'
                    }}
                  >
                    <option>Full-time</option>
                    <option>Part-time</option>
                    <option>Internship</option>
                    <option>Contract</option>
                  </select>
                </div>
              </div>

              {/* Status and Dates */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="space-y-1.5">
                  <label htmlFor="status" className="block text-sm font-semibold text-slate-700 flex items-center">
                    <svg className="w-4 h-4 mr-1.5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Status
                  </label>
                  <select
                    id="status"
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent hover:border-indigo-200 transition duration-200 bg-white appearance-none"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
                      backgroundPosition: 'right 0.75rem center',
                      backgroundRepeat: 'no-repeat',
                      backgroundSize: '1.5em 1.5em',
                      paddingRight: '2.5rem'
                    }}
                  >
                    <option value="ACTIVE">ACTIVE</option>
                    <option value="DRAFT">DRAFT</option>
                    <option value="CLOSED">CLOSED</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="postedDate" className="block text-sm font-semibold text-slate-700 flex items-center">
                    <svg className="w-4 h-4 mr-1.5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    Posted Date <span className="text-red-400 ml-1">*</span>
                  </label>
                  <input
                    type="date"
                    id="postedDate"
                    name="postedDate"
                    value={form.postedDate}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition duration-200 ${
                      formErrors.postedDate ? 'border-red-300 bg-red-50' : 'border-slate-200 hover:border-indigo-200'
                    }`}
                  />
                  {formErrors.postedDate && (
                    <p className="text-xs text-red-500 flex items-center mt-1.5">{formErrors.postedDate}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="closeDate" className="block text-sm font-semibold text-slate-700 flex items-center">
                    <svg className="w-4 h-4 mr-1.5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Close Date <span className="text-red-400 ml-1">*</span>
                  </label>
                  <input
                    type="date"
                    id="closeDate"
                    name="closeDate"
                    value={form.closeDate}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition duration-200 ${
                      formErrors.closeDate ? 'border-red-300 bg-red-50' : 'border-slate-200 hover:border-indigo-200'
                    }`}
                  />
                  {formErrors.closeDate && (
                    <p className="text-xs text-red-500 flex items-center mt-1.5">{formErrors.closeDate}</p>
                  )}
                </div>
              </div>

              {/* Description */}
              <div className="space-y-1.5">
                <label htmlFor="description" className="block text-sm font-semibold text-slate-700 flex items-center">
                  <svg className="w-4 h-4 mr-1.5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" />
                  </svg>
                  Job Description <span className="text-red-400 ml-1">*</span>
                </label>
                <textarea
                  id="description"
                  name="description"
                  placeholder="Describe the job responsibilities, requirements, and benefits..."
                  value={form.description}
                  onChange={handleChange}
                  rows="4"
                  className={`w-full px-4 py-3 border rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition duration-200 resize-none ${
                    formErrors.description ? 'border-red-300 bg-red-50' : 'border-slate-200 hover:border-indigo-200'
                  }`}
                />
                {formErrors.description && (
                  <p className="text-xs text-red-500 flex items-center mt-1.5">{formErrors.description}</p>
                )}
              </div>

              {/* Form Actions */}
              <div className="flex flex-col sm:flex-row gap-3 pt-4">
                <button
                  type="submit"
                  className="px-8 py-3 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white rounded-xl hover:from-indigo-700 hover:to-indigo-800 transition duration-200 font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 shadow-lg shadow-indigo-500/30 hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={editingId ? "M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" : "M12 6v6m0 0v6m0-6h6m-6 0H6"} />
                  </svg>
                  {editingId ? 'Update Job' : 'Create Job'}
                </button>
                
                {editingId && (
                  <button
                    type="button"
                    onClick={handleCancel}
                    className="px-8 py-3 bg-slate-100 text-slate-700 rounded-xl hover:bg-slate-200 transition duration-200 font-semibold focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 flex items-center justify-center gap-2"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* ================= JOB LIST ================= */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100">
          <div className="bg-gradient-to-r from-slate-800 to-slate-900 px-6 py-5">
            <h2 className="text-lg font-semibold text-white flex items-center justify-between">
              <span className="flex items-center">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Job Listings
              </span>
              <span className="bg-white/20 text-white px-3 py-1 rounded-full text-sm font-medium backdrop-blur-sm">
                {jobs.length} {jobs.length === 1 ? 'Job' : 'Jobs'}
              </span>
            </h2>
          </div>

          <div className="px-6 py-6">
            {loading ? (
              <div className="flex justify-center items-center py-16">
                <div className="animate-spin rounded-full h-12 w-12 border-4 border-indigo-600 border-t-transparent"></div>
                <span className="ml-4 text-slate-600 font-medium">Loading jobs...</span>
              </div>
            ) : jobs.length === 0 ? (
              <div className="text-center py-16">
                <div className="bg-indigo-50 rounded-full w-24 h-24 mx-auto flex items-center justify-center mb-4">
                  <svg className="w-12 h-12 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">No job postings yet</h3>
                <p className="text-slate-500">Get started by creating your first job posting above.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {jobs.map((job, index) => (
                  <div
                    key={job.id}
                    className="group bg-white border border-slate-200 rounded-xl hover:shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-indigo-200"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="p-5">
                      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                        {/* Job Info */}
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2 mb-3">
                            <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium bg-indigo-50 text-indigo-700 border border-indigo-100">
                              <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l5 5a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-5-5A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                              </svg>
                              {job.jobId}
                            </span>
                            <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium border ${
                              job.status === 'ACTIVE' ? 'bg-green-50 text-green-700 border-green-200' :
                              job.status === 'DRAFT' ? 'bg-yellow-50 text-yellow-700 border-yellow-200' :
                              'bg-slate-100 text-slate-700 border-slate-200'
                            }`}>
                              <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${
                                job.status === 'ACTIVE' ? 'bg-green-500' :
                                job.status === 'DRAFT' ? 'bg-yellow-500' :
                                'bg-slate-500'
                              }`}></span>
                              {job.status}
                            </span>
                          </div>
                          
                          <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors">
                            {job.title}
                          </h3>
                          
                          <div className="flex flex-wrap gap-2 text-sm text-slate-600 mb-3">
                            <span className="flex items-center bg-slate-50 px-3 py-1.5 rounded-lg">
                              <svg className="w-4 h-4 mr-1.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                              </svg>
                              {job.location}
                            </span>
                            <span className="flex items-center bg-slate-50 px-3 py-1.5 rounded-lg">
                              <svg className="w-4 h-4 mr-1.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                              </svg>
                              {job.type}
                            </span>
                            {job.experience && (
                              <span className="flex items-center bg-slate-50 px-3 py-1.5 rounded-lg">
                                <svg className="w-4 h-4 mr-1.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                {job.experience}
                              </span>
                            )}
                          </div>
                          
                          {/* Category and Department Tags */}
                          {(job.category || job.department) && (
                            <div className="flex flex-wrap gap-2 mb-3">
                              {job.category && (
                                <span className="px-3 py-1.5 bg-purple-50 text-purple-700 rounded-lg text-xs font-medium border border-purple-100 flex items-center">
                                  <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l5 5a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-5-5A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                                  </svg>
                                  {job.category}
                                </span>
                              )}
                              {job.department && (
                                <span className="px-3 py-1.5 bg-blue-50 text-blue-700 rounded-lg text-xs font-medium border border-blue-100 flex items-center">
                                  <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                  </svg>
                                  {job.department}
                                </span>
                              )}
                            </div>
                          )}
                          
                          {/* Dates */}
                          <div className="flex items-center text-xs text-slate-500 bg-slate-50 px-3 py-2 rounded-lg">
                            <span className="flex items-center">
                              <svg className="w-3.5 h-3.5 mr-1.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                              </svg>
                              Posted: {formatDisplayDate(job.postedDate)}
                            </span>
                            <span className="mx-3 text-slate-300">•</span>
                            <span className="flex items-center">
                              <svg className="w-3.5 h-3.5 mr-1.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                              Closes: {formatDisplayDate(job.closeDate)}
                            </span>
                          </div>
                        </div>

                        {/* Action Buttons - Fixed for mobile */}
                        <div className="flex flex-row lg:flex-col gap-2 w-full lg:w-auto lg:min-w-[130px]">
                          <button
                            onClick={() => handleEdit(job)}
                            className="flex-1 lg:flex-none bg-gradient-to-r from-amber-500 to-amber-600 text-white px-2 py-2 sm:px-3 sm:py-2.2 rounded-xl hover:from-amber-600 hover:to-amber-700 transition duration-200 text-xs sm:text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 flex items-center justify-center gap-1 sm:gap-2"
                          >
                            <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                            </svg>
                            <span className="truncate">Edit</span>
                          </button>

                          {job.status === 'CLOSED' ? (
                            <button
                              onClick={() => handleMakeActive(job)}
                              className="flex-1 lg:flex-none bg-gradient-to-r from-green-500 to-green-600 text-white px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl hover:from-green-600 hover:to-green-700 transition duration-200 text-xs sm:text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 flex items-center justify-center gap-1 sm:gap-2"
                            >
                              <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                              <span className="truncate">Make Active</span>
                            </button>
                          ) : (
                            <button
                              onClick={() => handleCloseClick(job.id, job.title)}
                              className="flex-1 lg:flex-none bg-gradient-to-r from-yellow-500 to-yellow-600 text-white px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl hover:from-yellow-600 hover:to-yellow-700 transition duration-200 text-xs sm:text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:ring-offset-2 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 flex items-center justify-center gap-1 sm:gap-2"
                            >
                              <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                              <span className="truncate">Close</span>
                            </button>
                          )}

                          <button
                            onClick={() => handleDeleteClick(job.id, job.title)}
                            className="flex-1 lg:flex-none bg-gradient-to-r from-red-500 to-red-600 text-white px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl hover:from-red-600 hover:to-red-700 transition duration-200 text-xs sm:text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 flex items-center justify-center gap-1 sm:gap-2"
                          >
                            <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                            <span className="truncate">Delete</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.2s ease-out;
        }
      `}</style>
    </div>
  );
}