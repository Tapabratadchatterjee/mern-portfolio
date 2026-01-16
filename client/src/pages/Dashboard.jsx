import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Dashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('projects'); // 'projects', 'experience', 'education'
  const [dataList, setDataList] = useState([]); 
  const [messages, setMessages] = useState([]);
  
  // Form & Edit State
  const [showForm, setShowForm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);
  const [formData, setFormData] = useState({}); 

  useEffect(() => {
    const userInfo = JSON.parse(localStorage.getItem('userInfo'));
    if (!userInfo) navigate('/login');
    else {
      fetchMessages(userInfo.token);
      fetchData(activeTab); 
    }
  }, [navigate, activeTab]);

  const fetchMessages = async (token) => {
    try {
      const { data } = await axios.get('http://localhost:5000/api/contact', { headers: { Authorization: `Bearer ${token}` }});
      setMessages(data);
    } catch (error) { console.error(error); }
  };

  const fetchData = async (tab) => {
    try {
      const { data } = await axios.get(`http://localhost:5000/api/${tab}`);
      setDataList(data);
    } catch (error) { console.error(error); }
  };

  // --- DELETE ITEM ---
  const handleDelete = async (id) => {
    if (window.confirm("Delete this item?")) {
      try {
        const userInfo = JSON.parse(localStorage.getItem('userInfo'));
        await axios.delete(`http://localhost:5000/api/${activeTab}/${id}`, { headers: { Authorization: `Bearer ${userInfo.token}` }});
        setDataList(dataList.filter((item) => item._id !== id));
      } catch (error) { alert("Failed to delete"); }
    }
  };

  // --- PREPARE EDIT ---
  const handleEditClick = (item) => {
    const dataToEdit = { ...item };
    
    // Convert Arrays back to Strings for the input box
    if (activeTab === 'projects' && Array.isArray(item.techStack)) {
      dataToEdit.techStack = item.techStack.join(', ');
    }
    if (activeTab === 'experience' && Array.isArray(item.tech)) {
      dataToEdit.tech = item.tech.join(', ');
    }

    setFormData(dataToEdit);
    setEditId(item._id);
    setIsEditing(true);
    setShowForm(true);
    window.scrollTo(0, 0);
  };

  // --- SUBMIT (CREATE OR UPDATE) ---
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const userInfo = JSON.parse(localStorage.getItem('userInfo'));
      const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
      
      let payload = { ...formData };
      
      // Convert Strings back to Arrays for the database
      if (activeTab === 'projects' && typeof payload.techStack === 'string') {
        payload.techStack = payload.techStack.split(',').map(t => t.trim());
      }
      if (activeTab === 'experience' && typeof payload.tech === 'string') {
        payload.tech = payload.tech.split(',').map(t => t.trim());
      }

      let responseData;

      if (isEditing) {
        // UPDATE Existing
        const { data } = await axios.put(`http://localhost:5000/api/${activeTab}/${editId}`, payload, config);
        responseData = data;
        // Update list locally
        setDataList(dataList.map(item => item._id === editId ? responseData : item));
        alert(`${activeTab.toUpperCase()} Updated! ✅`);
      } else {
        // CREATE New
        const { data } = await axios.post(`http://localhost:5000/api/${activeTab}`, payload, config);
        responseData = data;
        setDataList([responseData, ...dataList]);
        alert(`${activeTab.toUpperCase()} Added! 🚀`);
      }
      
      // Reset Form
      setShowForm(false);
      setIsEditing(false);
      setFormData({});
      
    } catch (error) { 
      console.error(error);
      alert("Operation failed"); 
    }
  };

  // --- RENDER FORM FIELDS ---
  const renderFormFields = () => {
    const inputStyle = "w-full bg-black/50 border border-white/10 rounded p-2 text-white focus:outline-none focus:border-neonBlue mb-2";
    
    if (activeTab === 'projects') {
      return (
        <>
          <input placeholder="Title" className={inputStyle} value={formData.title || ''} onChange={(e) => setFormData({...formData, title: e.target.value})} required />
          
          {/* --- NEW CATEGORY DROPDOWN --- */}
          <select 
            className={inputStyle} 
            value={formData.category || 'Full Stack'} 
            onChange={(e) => setFormData({...formData, category: e.target.value})}
          >
            <option value="Full Stack">Full Stack</option>
            <option value="Automation">Automation</option>
            <option value="Frontend">Frontend</option>
            <option value="WordPress">WordPress</option>
            <option value="Other">Other</option>
          </select>
          {/* ----------------------------- */}

          <input placeholder="Image URL" className={inputStyle} value={formData.image || ''} onChange={(e) => setFormData({...formData, image: e.target.value})} required />
          <input placeholder="Tech Stack (comma separated)" className={`${inputStyle} md:col-span-2`} value={formData.techStack || ''} onChange={(e) => setFormData({...formData, techStack: e.target.value})} required />
          <textarea placeholder="Description" className={`${inputStyle} md:col-span-2`} value={formData.description || ''} onChange={(e) => setFormData({...formData, description: e.target.value})} required />
          <input placeholder="Live Link" className={inputStyle} value={formData.liveLink || ''} onChange={(e) => setFormData({...formData, liveLink: e.target.value})} />
          <input placeholder="GitHub Link" className={inputStyle} value={formData.githubLink || ''} onChange={(e) => setFormData({...formData, githubLink: e.target.value})} />
        </>
      );
    }
    if (activeTab === 'experience') {
      return (
        <>
          <input placeholder="Role (e.g. Web Intern)" className={inputStyle} value={formData.role || ''} onChange={(e) => setFormData({...formData, role: e.target.value})} required />
          <input placeholder="Company" className={inputStyle} value={formData.company || ''} onChange={(e) => setFormData({...formData, company: e.target.value})} required />
          <input placeholder="Date (e.g. Jun 2024 - Present)" className={inputStyle} value={formData.date || ''} onChange={(e) => setFormData({...formData, date: e.target.value})} required />
          <input placeholder="Technologies Used (comma separated)" className={inputStyle} value={formData.tech || ''} onChange={(e) => setFormData({...formData, tech: e.target.value})} required />
          <textarea placeholder="Description" className={`${inputStyle} md:col-span-2`} value={formData.description || ''} onChange={(e) => setFormData({...formData, description: e.target.value})} required />
        </>
      );
    }
    if (activeTab === 'education') {
      return (
        <>
          <input placeholder="Degree (e.g. B.Tech)" className={inputStyle} value={formData.degree || ''} onChange={(e) => setFormData({...formData, degree: e.target.value})} required />
          <input placeholder="School/University" className={inputStyle} value={formData.school || ''} onChange={(e) => setFormData({...formData, school: e.target.value})} required />
          <input placeholder="Date (e.g. 2022 - 2026)" className={inputStyle} value={formData.date || ''} onChange={(e) => setFormData({...formData, date: e.target.value})} required />
          <input placeholder="Grade (e.g. 90%)" className={inputStyle} value={formData.grade || ''} onChange={(e) => setFormData({...formData, grade: e.target.value})} required />
        </>
      );
    }
  };

  return (
    <div className="min-h-screen bg-darkBg text-white p-6 pt-32">
      <div className="container mx-auto">
        
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-4xl text-neonBlue font-bold">Admin Dashboard ⚡</h1>
          <button onClick={() => { localStorage.removeItem('userInfo'); navigate('/login'); }} className="bg-red-600 px-6 py-2 rounded hover:bg-red-700">Logout</button>
        </div>

        {/* --- TABS --- */}
        <div className="flex gap-4 mb-8 border-b border-white/10 pb-4">
          {['projects', 'experience', 'education'].map((tab) => (
            <button 
              key={tab}
              onClick={() => { setActiveTab(tab); setShowForm(false); setIsEditing(false); setFormData({}); }}
              className={`px-4 py-2 rounded capitalize font-bold transition ${activeTab === tab ? 'bg-neonBlue text-black' : 'bg-gray-800 text-gray-400 hover:text-white'}`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* --- TOGGLE BUTTON --- */}
        <button 
          onClick={() => { setShowForm(!showForm); setIsEditing(false); setFormData({}); }} 
          className="bg-green-600 text-white px-6 py-3 rounded mb-8 font-bold hover:bg-green-700 w-full md:w-auto transition"
        >
          {showForm ? "Close Form" : `+ Add New ${activeTab}`}
        </button>

        {/* --- FORM --- */}
        {showForm && (
          <div className="bg-gray-800 p-6 rounded-lg mb-10 border border-neonBlue shadow-neon">
            <h2 className="text-xl font-bold mb-4 capitalize text-neonBlue">
              {isEditing ? `Edit ${activeTab}` : `Add New ${activeTab}`}
            </h2>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {renderFormFields()}
              <button type="submit" className="bg-neonBlue text-black font-bold py-2 rounded md:col-span-2 hover:bg-white transition">
                {isEditing ? "Update" : "Submit"}
              </button>
            </form>
          </div>
        )}

        {/* --- LIST VIEW --- */}
        <div className="grid grid-cols-1 gap-4">
          {dataList.map((item) => (
            <div key={item._id} className="bg-gray-800 p-4 rounded flex flex-col md:flex-row justify-between items-center gap-4 border-l-4 border-white/10 hover:border-neonBlue transition duration-300">
              <div className="flex-1">
                <h3 className="font-bold text-lg text-white">
                  {item.title || item.role || item.degree} 
                </h3>
                <p className="text-sm text-gray-400">
                  {/* Smartly display subtitle based on what kind of item it is */}
                  {item.techStack?.join(', ') || item.company || item.school}
                </p>
                {/* Show date if it exists (Experience/Education) */}
                {item.date && <p className="text-xs text-gray-500 mt-1">{item.date}</p>}
              </div>
              
              <div className="flex gap-2 w-full md:w-auto">
                <button 
                  onClick={() => handleEditClick(item)} 
                  className="bg-blue-600/80 text-white px-4 py-2 rounded hover:bg-blue-500 text-sm flex-1 md:flex-none"
                >
                  Edit
                </button>
                <button 
                  onClick={() => handleDelete(item._id)} 
                  className="bg-red-900/80 text-red-200 px-4 py-2 rounded hover:bg-red-800 text-sm flex-1 md:flex-none"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
          {dataList.length === 0 && <p className="text-gray-500 text-center py-10">No entries found. Add one above!</p>}
        </div>
        
        {/* Inbox Section */}
        <div className="mt-16 pt-8 border-t border-white/10">
           <h2 className="text-2xl font-bold mb-4">Inbox ({messages.length})</h2>
           <div className="space-y-4">
             {messages.map((msg) => (
               <div key={msg._id} className="bg-gray-800 p-4 rounded border-l-4 border-neonPurple">
                 <h3 className="font-bold">{msg.name}</h3>
                 <p className="text-gray-400 text-xs">{msg.email}</p>
                 <p className="mt-1 text-gray-300">{msg.message}</p>
               </div>
             ))}
           </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;