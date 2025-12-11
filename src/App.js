import { useState } from 'react';
import './App.css';
import { LayoutDashboard, ClipboardCheck, Umbrella, UserPlus, X, Edit2, Image as ImageIcon } from 'lucide-react';

/* STAR RATING COMPONENT */
function StarRating({ name, value, onChange }) {
  return (
    <div className="star-rating">
      {[1, 2, 3, 4, 5].map(star => (
        <span
          key={star}
          className={star <= value ? 'filled' : ''}
          onClick={() => onChange(star)}
        >
          ★
        </span>
      ))}
    </div>
  );
}

/* MAIN APP */
function App() {
  const [selectedMenu, setSelectedMenu] = useState('overview');
  const [employees, setEmployees] = useState([
    { id: 1, name: 'Ana Silva', role: 'HR Analyst', department: 'Human Resources', photo: 'https://randomuser.me/api/portraits/women/44.jpg' },
    { id: 2, name: 'João Souza', role: 'Developer', department: 'Technology', photo: 'https://randomuser.me/api/portraits/men/45.jpg' },
    { id: 3, name: 'Maria Oliveira', role: 'Project Manager', department: 'PMO', photo: 'https://randomuser.me/api/portraits/women/46.jpg' },
  ]);
  const [evaluated, setEvaluated] = useState([]);
  const [vacationEmployees, setVacationEmployees] = useState([
    {
      id: 99,
      name: 'Mario Souza',
      role: 'Designer',
      department: 'Design',
      photo: 'https://i.pravatar.cc/100?img=12',
      startDate: '2025-10-10',
      endDate: '2025-10-25'
    }
  ]);

  return (
    <div className="app">
      <aside className="sidebar">
        <h2 className="logo">HR Panel</h2>
        <nav className="nav-top">
          <ul>
            <li className={selectedMenu === 'overview' ? 'active' : ''} onClick={() => setSelectedMenu('overview')}>
              <LayoutDashboard size={18} /> <span>Overview</span>
            </li>
            <li className={selectedMenu === 'evaluate' ? 'active' : ''} onClick={() => setSelectedMenu('evaluate')}>
              <ClipboardCheck size={18} /> <span>Evaluate</span>
            </li>
            <li className={selectedMenu === 'vacation' ? 'active' : ''} onClick={() => setSelectedMenu('vacation')}>
              <Umbrella size={18} /> <span>Vacation</span>
            </li>
          </ul>
        </nav>
        <nav className="nav-bottom">
          <ul>
            <li className={selectedMenu === 'register' ? 'active' : ''} onClick={() => setSelectedMenu('register')}>
              <UserPlus size={18} /> <span>Register/Edit</span>
            </li>
          </ul>
        </nav>
      </aside>

      <main className="main">
        {selectedMenu === 'overview' && <Overview employees={employees} evaluated={evaluated} vacationEmployees={vacationEmployees} />}
        {selectedMenu === 'evaluate' && <Evaluate employees={employees} evaluated={evaluated} setEvaluated={setEvaluated} />}
        {selectedMenu === 'vacation' && <Vacation employees={employees} vacationEmployees={vacationEmployees} setVacationEmployees={setVacationEmployees} />}
        {selectedMenu === 'register' && <Register employees={employees} setEmployees={setEmployees} />}
      </main>
    </div>
  );
}

/* =====================
   OVERVIEW SCREEN
===================== */
function Overview({ employees, evaluated, vacationEmployees }) {
  const averagePerEmployee = employees.map(emp => {
    const record = evaluated.find(e => e.id === emp.id);
    if (!record) return { ...emp, average: null };
    const total = Object.values(record.scores).reduce((a,b)=>a+b,0);
    const count = Object.values(record.scores).length;
    return { ...emp, average: (total/count).toFixed(1) };
  });

  const itemsPerPage = 4;
  const [page, setPage] = useState(0);
  const totalPages = Math.ceil(averagePerEmployee.length / itemsPerPage);
  const paginatedEmployees = averagePerEmployee.slice(page*itemsPerPage, (page+1)*itemsPerPage);

  return (
    <div className="overview-grid">
      <div className="overview-card">Box 1</div>
      <div className="overview-card evaluation-box">
        <h2 className="box-title">⭐ Employee Ratings</h2>
        <div className="employee-list">
          {paginatedEmployees.map(emp => (
            <div key={emp.id} className="employee-item">
              <img src={emp.photo} alt={emp.name} className="employee-photo" />
              <span className="employee-name">{emp.name}</span>
              <span className="employee-average">{emp.average ? `${emp.average} ★` : 'Not evaluated'}</span>
            </div>
          ))}
        </div>
        {totalPages>1 && (
          <div className="pagination">
            <button disabled={page===0} onClick={()=>setPage(page-1)}>◀</button>
            <span>{page+1} / {totalPages}</span>
            <button disabled={page===totalPages-1} onClick={()=>setPage(page+1)}>▶</button>
          </div>
        )}
      </div>
      <div className="overview-card">Box 3</div>
      <div className="overview-card vacation-overview-table">
        <h2 className="box-title">🏖️ Employees on Vacation</h2>
        {vacationEmployees.length === 0 ? (
          <p>No employees currently on vacation.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Photo</th>
                <th>Name</th>
                <th>Role</th>
                <th>Start Date</th>
                <th>End Date</th>
              </tr>
            </thead>
            <tbody>
              {vacationEmployees.map(emp => (
                <tr key={emp.id}>
                  <td><img src={emp.photo} alt={emp.name} className="table-photo" /></td>
                  <td>{emp.name}</td>
                  <td>{emp.role}</td>
                  <td><strong>{emp.startDate}</strong></td>
                  <td><strong>{emp.endDate}</strong></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

/* =====================
   EVALUATE SCREEN
===================== */
function Evaluate({ employees, evaluated, setEvaluated }) {
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [tab, setTab] = useState('toEvaluate');
  const [ratings, setRatings] = useState({});

  const criteria = ['Punctuality', 'Teamwork', 'Work Quality', 'Communication', 'Proactivity'];
  const notEvaluatedEmployees = employees.filter(emp => !evaluated.some(e=>e.id===emp.id));

  const openEvaluationModal = (emp) => {
    setSelectedEmployee(emp);
    const existing = evaluated.find(e=>e.id===emp.id);
    if(existing) setRatings(existing.scores);
    else setRatings({});
  };

  const handleSubmitEvaluation = (e) => {
    e.preventDefault();
    const evaluation = { ...selectedEmployee, scores: ratings, date: new Date().toLocaleDateString() };
    setEvaluated(prev=>{
      const exists = prev.find(e=>e.id===evaluation.id);
      if(exists) return prev.map(e=>e.id===evaluation.id?evaluation:e);
      return [...prev,evaluation];
    });
    setSelectedEmployee(null);
    setRatings({});
  };

  return (
    <div>
      <h1>📊 Employee Evaluation</h1>
      <div className="tabs">
        <button className={tab==='toEvaluate'?'active':''} onClick={()=>setTab('toEvaluate')}>To Evaluate</button>
        <button className={tab==='evaluated'?'active':''} onClick={()=>setTab('evaluated')}>Evaluated</button>
      </div>

      {tab==='toEvaluate' && (
        <div className="grid-colaboradores">
          {notEvaluatedEmployees.length>0?notEvaluatedEmployees.map(emp=>(
            <div key={emp.id} className="card-colaborador">
              <img src={emp.photo} alt={emp.name} className="foto-colaborador" />
              <h3>{emp.name}</h3>
              <p>{emp.role}</p>
              <p className="departamento">{emp.department}</p>
              <button onClick={()=>openEvaluationModal(emp)}>Evaluate</button>
            </div>
          )):<p>✅ All employees evaluated</p>}
        </div>
      )}

      {tab==='evaluated' && (
        <div className="grid-colaboradores">
          {evaluated.length>0?evaluated.map(emp=>(
            <div key={emp.id} className="card-colaborador">
              <img src={emp.photo} alt={emp.name} className="foto-colaborador" />
              <h3>{emp.name}</h3>
              <p>{emp.role}</p>
              <p className="departamento">{emp.department}</p>
              <div className="evaluation-summary">
                <strong>Evaluated on:</strong> {emp.date}
                <ul>
                  {Object.entries(emp.scores).map(([crit,val])=>(
                    <li key={crit}>{crit}: <span>{val} ★</span></li>
                  ))}
                </ul>
              </div>
            </div>
          )):<p>No employees evaluated yet</p>}
        </div>
      )}

      {selectedEmployee && (
        <div className="modal-overlay" onClick={()=>setSelectedEmployee(null)}>
          <div className="modal" onClick={e=>e.stopPropagation()}>
            <div className="modal-header">
              <h2>Evaluation</h2>
              <button className="close-btn" onClick={()=>setSelectedEmployee(null)}><X size={20}/></button>
            </div>
            <div className="modal-body">
              <img src={selectedEmployee.photo} alt={selectedEmployee.name} className="modal-foto"/>
              <h3>{selectedEmployee.name}</h3>
              <p>{selectedEmployee.role} - {selectedEmployee.department}</p>

              <form onSubmit={handleSubmitEvaluation}>
                <ul className="lista-quesitos">
                  {criteria.map((c,i)=>(
                    <li key={i}>
                      <label>{c}</label>
                      <StarRating
                        name={c}
                        value={ratings[c]||0}
                        onChange={val=>setRatings(prev=>({...prev,[c]:val}))}
                      />
                    </li>
                  ))}
                </ul>
                <button type="submit" className="enviar-btn">Submit Evaluation</button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* =====================
   VACATION SCREEN
===================== */
function Vacation({ employees, vacationEmployees, setVacationEmployees }) {
  const [selectedEmployeeId, setSelectedEmployeeId] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [editEmployee, setEditEmployee] = useState(null);
  const [editStartDate, setEditStartDate] = useState('');
  const [editEndDate, setEditEndDate] = useState('');

  const handleAddVacation = e => {
    e.preventDefault();
    if (!selectedEmployeeId || !startDate || !endDate) return;

    const emp = employees.find(e => e.id === parseInt(selectedEmployeeId));
    if (!emp) return;

    if (vacationEmployees.find(v => v.id === emp.id)) {
      alert('Employee already on vacation!');
      return;
    }

    setVacationEmployees(prev => [...prev, { ...emp, startDate, endDate }]);
    setSelectedEmployeeId('');
    setStartDate('');
    setEndDate('');
  };

  const handleRemoveVacation = id => {
    setVacationEmployees(prev => prev.filter(emp => emp.id !== id));
  };

  const handleEditVacation = emp => {
    setEditEmployee(emp);
    setEditStartDate(emp.startDate);
    setEditEndDate(emp.endDate);
  };

  const handleSaveEdit = e => {
    e.preventDefault();
    if (!editStartDate || !editEndDate) return;

    setVacationEmployees(prev =>
      prev.map(emp =>
        emp.id === editEmployee.id ? { ...emp, startDate: editStartDate, endDate: editEndDate } : emp
      )
    );
    setEditEmployee(null);
  };

  return (
    <div className="vacation-container">
      <h1>🏖️ Vacation Management</h1>
      <div className="vacation-sections">

        {/* ==== ADD VACATION ==== */}
        <div className="vacation-section">
          <h2>Mark Employee on Vacation</h2>
          <form className="form-cadastro" onSubmit={handleAddVacation}>
            <label>
              Select Employee:
              <select value={selectedEmployeeId} onChange={e => setSelectedEmployeeId(e.target.value)}>
                <option value="">-- Select --</option>
                {employees.filter(emp => !vacationEmployees.some(v => v.id === emp.id))
                  .map(emp => <option key={emp.id} value={emp.id}>{emp.name} ({emp.role})</option>)}
              </select>
            </label>
            <label>
              Start Date:
              <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} />
            </label>
            <label>
              End Date:
              <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} />
            </label>
            <button type="submit">Mark Vacation</button>
          </form>
        </div>

        {/* ==== LIST VACATION ==== */}
        <div className="vacation-section">
          <h2>Employees on Vacation</h2>
          {vacationEmployees.length === 0 ? (
            <p>No employees currently on vacation.</p>
          ) : (
            <div className="vacation-list">
              {vacationEmployees.map(emp => (
                <div key={emp.id} className="vacation-item">
                  <div className="vacation-info">
                    <img src={emp.photo} alt={emp.name} className="employee-photo" />
                    <div>
                      <p className="employee-name">{emp.name}</p>
                      <p>{emp.role}</p>
                      <p className="dates">From: <strong>{emp.startDate}</strong> To: <strong>{emp.endDate}</strong></p>
                    </div>
                  </div>
                  <div className="vacation-actions">
                    <button className="edit-btn" onClick={() => handleEditVacation(emp)}>Edit</button>
                    <button className="remove-btn" onClick={() => handleRemoveVacation(emp.id)}>Remove</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

      {/* ==== EDIT MODAL ==== */}
      {editEmployee && (
        <div className="modal-overlay" onClick={() => setEditEmployee(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Edit Vacation Dates</h2>
              <button className="close-btn" onClick={() => setEditEmployee(null)}><X size={20}/></button>
            </div>
            <div className="modal-body">
              <img src={editEmployee.photo} alt={editEmployee.name} className="modal-foto" />
              <h3>{editEmployee.name}</h3>
              <p>{editEmployee.role}</p>
              <form onSubmit={handleSaveEdit} className="form-cadastro">
                <label>
                  Start Date:
                  <input type="date" value={editStartDate} onChange={e => setEditStartDate(e.target.value)} />
                </label>
                <label>
                  End Date:
                  <input type="date" value={editEndDate} onChange={e => setEditEndDate(e.target.value)} />
                </label>
                <button type="submit" className="enviar-btn">Save Changes</button>
              </form>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

/* =====================
   REGISTER SCREEN
===================== */
function Register({ employees, setEmployees }) {
  const [newEmployee,setNewEmployee] = useState({name:'',role:'',department:'',photo:null});
  const [photoPreviewAdd,setPhotoPreviewAdd] = useState(null);

  const [editEmployeeName,setEditEmployeeName] = useState('');
  const [editEmployee,setEditEmployee] = useState(null);
  const [photoPreviewEdit,setPhotoPreviewEdit] = useState(null);

  const handleAddSubmit = e=>{
    e.preventDefault();
    if(!newEmployee.name||!newEmployee.role||!newEmployee.department)return;
    const newEmp = {...newEmployee,id:Date.now()};
    setEmployees(prev=>[...prev,newEmp]);
    setNewEmployee({name:'',role:'',department:'',photo:null});
    setPhotoPreviewAdd(null);
  };

  const handlePhotoAddChange = e=>{
    const file = e.target.files[0];
    if(file){
      const reader = new FileReader();
      reader.onloadend=()=>{setPhotoPreviewAdd(reader.result);setNewEmployee(prev=>({...prev,photo:reader.result}));};
      reader.readAsDataURL(file);
    }
  };

  const handleSearchEmployee = ()=>{
    const emp = employees.find(e=>e.name.toLowerCase()===editEmployeeName.toLowerCase());
    if(emp){setEditEmployee({...emp}); setPhotoPreviewEdit(emp.photo);}
    else{setEditEmployee(null); setPhotoPreviewEdit(null);}
  };

  const handleEditSubmit = e=>{
    e.preventDefault();
    if(!editEmployee)return;
    setEmployees(prev=>prev.map(emp=>emp.id===editEmployee.id?editEmployee:emp));
    setEditEmployee(null); setEditEmployeeName(''); setPhotoPreviewEdit(null);
  };

  const handlePhotoEditChange = e=>{
    const file = e.target.files[0];
    if(file){
      const reader = new FileReader();
      reader.onloadend=()=>{setPhotoPreviewEdit(reader.result); setEditEmployee(prev=>({...prev,photo:reader.result}));};
      reader.readAsDataURL(file);
    }
  };

  const handleDeleteEmployee = id=>{
    const confirmDelete = window.confirm('Are you sure you want to delete this employee?');
    if(confirmDelete){
      setEmployees(prev=>prev.filter(emp=>emp.id!==id));
      setEditEmployee(null); setEditEmployeeName(''); setPhotoPreviewEdit(null);
    }
  };

  return (
    <div className="register-container">
      <div className="register-section">
        <h2>➕ Add New Employee</h2>
        <form className="form-cadastro" onSubmit={handleAddSubmit}>
          <label>Name:<input type="text" value={newEmployee.name} onChange={e=>setNewEmployee({...newEmployee,name:e.target.value})} /></label>
          <label>Role:<input type="text" value={newEmployee.role} onChange={e=>setNewEmployee({...newEmployee,role:e.target.value})} /></label>
          <label>Department:<input type="text" value={newEmployee.department} onChange={e=>setNewEmployee({...newEmployee,department:e.target.value})} /></label>

          <label className="photo-label">
            <span><ImageIcon size={16}/> Add Photo:</span>
            <input type="file" accept="image/*" onChange={handlePhotoAddChange}/>
          </label>
          {photoPreviewAdd &&
            <div className="photo-container">
              <img src={photoPreviewAdd} alt="Preview" className="photo-preview"/>
            </div>
          }

          <button type="submit">Register</button>
        </form>
      </div>

      <div className="vertical-divider"></div>

      <div className="register-section">
        <h2>✏️ Edit Employee</h2>
        <div className="form-cadastro">
          <label>Search by Name:
            <input type="text" value={editEmployeeName} onChange={e=>setEditEmployeeName(e.target.value)}/>
          </label>
          <button type="button" onClick={handleSearchEmployee}>Search</button>
        </div>

        {editEmployee&&(
          <form className="form-cadastro" onSubmit={handleEditSubmit}>
            <label>Name:<input type="text" value={editEmployee.name} onChange={e=>setEditEmployee({...editEmployee,name:e.target.value})}/></label>
            <label>Role:<input type="text" value={editEmployee.role} onChange={e=>setEditEmployee({...editEmployee,role:e.target.value})}/></label>
            <label>Department:<input type="text" value={editEmployee.department} onChange={e=>setEditEmployee({...editEmployee,department:e.target.value})}/></label>

            <label className="photo-label">
              <span><ImageIcon size={16}/> Change Photo:</span>
              <input type="file" accept="image/*" onChange={handlePhotoEditChange}/>
            </label>
            {photoPreviewEdit &&
              <div className="photo-container">
                <img src={photoPreviewEdit} alt="Preview" className="photo-preview"/>
              </div>
            }

            <div className="edit-buttons">
              <button type="submit" className="update-btn">Update</button>
              <button type="button" className="remove-btn" onClick={()=>handleDeleteEmployee(editEmployee.id)}>Remove</button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default App;
