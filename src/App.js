import { useState, useEffect } from 'react';
import './App.css';
import { LayoutDashboard, ClipboardCheck, Umbrella, UserPlus, X, Image as ImageIcon, Users, AlertCircle, Search } from 'lucide-react';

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
  // Carregar dados do localStorage ou usar valores padrão
  const loadFromStorage = (key, defaultValue) => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.error(`Error loading ${key} from localStorage:`, error);
      return defaultValue;
    }
  };

  const defaultEmployees = [
    { id: 1, name: 'Ana Silva', role: 'HR Analyst', department: 'Human Resources', photo: 'https://randomuser.me/api/portraits/women/44.jpg' },
    { id: 2, name: 'João Souza', role: 'Developer', department: 'Technology', photo: 'https://randomuser.me/api/portraits/men/45.jpg' },
    { id: 3, name: 'Maria Oliveira', role: 'Project Manager', department: 'PMO', photo: 'https://randomuser.me/api/portraits/women/46.jpg' },
    { id: 4, name: 'Carlos Mendes', role: 'Senior Developer', department: 'Technology', photo: 'https://randomuser.me/api/portraits/men/32.jpg' },
    { id: 5, name: 'Juliana Costa', role: 'UX Designer', department: 'Design', photo: 'https://randomuser.me/api/portraits/women/28.jpg' },
    { id: 6, name: 'Roberto Santos', role: 'QA Engineer', department: 'Technology', photo: 'https://randomuser.me/api/portraits/men/22.jpg' },
    { id: 7, name: 'Fernanda Lima', role: 'Marketing Manager', department: 'Marketing', photo: 'https://randomuser.me/api/portraits/women/33.jpg' },
    { id: 8, name: 'Pedro Alves', role: 'DevOps Engineer', department: 'Technology', photo: 'https://randomuser.me/api/portraits/men/29.jpg' },
    { id: 9, name: 'Camila Rodrigues', role: 'Product Owner', department: 'PMO', photo: 'https://randomuser.me/api/portraits/women/50.jpg' },
    { id: 10, name: 'Lucas Ferreira', role: 'Frontend Developer', department: 'Technology', photo: 'https://randomuser.me/api/portraits/men/36.jpg' },
    { id: 11, name: 'Beatriz Martins', role: 'Backend Developer', department: 'Technology', photo: 'https://randomuser.me/api/portraits/women/42.jpg' },
    { id: 12, name: 'Rafael Oliveira', role: 'Scrum Master', department: 'PMO', photo: 'https://randomuser.me/api/portraits/men/41.jpg' },
  ];

  const defaultVacations = [
    {
      id: 5,
      name: 'Juliana Costa',
      role: 'UX Designer',
      department: 'Design',
      photo: 'https://randomuser.me/api/portraits/women/28.jpg',
      startDate: '2025-01-15',
      endDate: '2025-01-30'
    },
    {
      id: 4,
      name: 'Carlos Mendes',
      role: 'Senior Developer',
      department: 'Technology',
      photo: 'https://randomuser.me/api/portraits/men/32.jpg',
      startDate: '2025-01-20',
      endDate: '2025-02-05'
    },
    {
      id: 7,
      name: 'Fernanda Lima',
      role: 'Marketing Manager',
      department: 'Marketing',
      photo: 'https://randomuser.me/api/portraits/women/33.jpg',
      startDate: '2025-01-25',
      endDate: '2025-02-10'
    },
    {
      id: 8,
      name: 'Pedro Alves',
      role: 'DevOps Engineer',
      department: 'Technology',
      photo: 'https://randomuser.me/api/portraits/men/29.jpg',
      startDate: '2025-02-01',
      endDate: '2025-02-15'
    },
    {
      id: 9,
      name: 'Camila Rodrigues',
      role: 'Product Owner',
      department: 'PMO',
      photo: 'https://randomuser.me/api/portraits/women/50.jpg',
      startDate: '2025-02-05',
      endDate: '2025-02-20'
    },
    {
      id: 11,
      name: 'Beatriz Martins',
      role: 'Backend Developer',
      department: 'Technology',
      photo: 'https://randomuser.me/api/portraits/women/42.jpg',
      startDate: '2025-02-10',
      endDate: '2025-02-25'
    }
  ];

  const [selectedMenu, setSelectedMenu] = useState('overview');
  const [employees, setEmployees] = useState(() => loadFromStorage('hr_employees', defaultEmployees));
  const [evaluated, setEvaluated] = useState(() => loadFromStorage('hr_evaluated', []));
  const [vacationEmployees, setVacationEmployees] = useState(() => loadFromStorage('hr_vacations', defaultVacations));
  const [employeeRatingsFilter, setEmployeeRatingsFilter] = useState('all'); // 'all' | 'evaluated' | 'notEvaluated'

  // Salvar no localStorage sempre que os dados mudarem
  useEffect(() => {
    localStorage.setItem('hr_employees', JSON.stringify(employees));
  }, [employees]);

  useEffect(() => {
    localStorage.setItem('hr_evaluated', JSON.stringify(evaluated));
  }, [evaluated]);

  useEffect(() => {
    localStorage.setItem('hr_vacations', JSON.stringify(vacationEmployees));
  }, [vacationEmployees]);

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
  const [employeeRatingsFilter, setEmployeeRatingsFilter] = useState('all'); // 'all' | 'evaluated' | 'notEvaluated'

  const averagePerEmployee = employees.map(emp => {
    const record = evaluated.find(e => e.id === emp.id);
    if (!record) return { ...emp, average: null };
    const total = Object.values(record.scores).reduce((a,b)=>a+b,0);
    const count = Object.values(record.scores).length;
    return { ...emp, average: (total/count).toFixed(1) };
  });

  const itemsPerPage = 3;
  const [page, setPage] = useState(0);
  const filteredEmployees = averagePerEmployee.filter(emp => {
    if(employeeRatingsFilter==='evaluated') return emp.average !== null;
    if(employeeRatingsFilter==='notEvaluated') return emp.average === null;
    return true;
  });
  const totalPages = Math.ceil(filteredEmployees.length / itemsPerPage);
  const paginatedEmployees = filteredEmployees.slice(page*itemsPerPage, (page+1)*itemsPerPage);

  const totalEmployees = employees.length;
  const evaluatedCount = evaluated.length;
  const notEvaluatedCount = totalEmployees - evaluatedCount;
  const averageRating = evaluated.length > 0 
    ? (evaluated.reduce((sum, e) => {
        const scores = Object.values(e.scores);
        const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
        return sum + avg;
      }, 0) / evaluated.length).toFixed(1)
    : '0.0';

  // Próximas férias (ordenadas por data de início) - com paginação
  const allUpcomingVacations = [...vacationEmployees]
    .sort((a, b) => new Date(a.startDate) - new Date(b.startDate));
  const itemsPerPageVacations = 3;
  const [pageVacations, setPageVacations] = useState(0);
  const totalPagesVacations = Math.ceil(allUpcomingVacations.length / itemsPerPageVacations);
  const upcomingVacations = allUpcomingVacations.slice(pageVacations * itemsPerPageVacations, (pageVacations + 1) * itemsPerPageVacations);

  // Funcionários sem avaliação - com paginação
  const allNotEvaluated = employees.filter(emp => !evaluated.some(e => e.id === emp.id));
  const itemsPerPageAlerts = 3;
  const [pageAlerts, setPageAlerts] = useState(0);
  const totalPagesAlerts = Math.ceil(allNotEvaluated.length / itemsPerPageAlerts);
  const notEvaluatedList = allNotEvaluated.slice(pageAlerts * itemsPerPageAlerts, (pageAlerts + 1) * itemsPerPageAlerts);

  // Tab para alternar entre alertas
  const [alertTab, setAlertTab] = useState('notEvaluated');

  // Férias no overview - com paginação
  const itemsPerPageVacationOverview = 4;
  const [pageVacationOverview, setPageVacationOverview] = useState(0);
  const totalPagesVacationOverview = Math.ceil(vacationEmployees.length / itemsPerPageVacationOverview);
  const paginatedVacationEmployees = vacationEmployees.slice(pageVacationOverview * itemsPerPageVacationOverview, (pageVacationOverview + 1) * itemsPerPageVacationOverview);

  return (
    <div className="overview-grid">
      <div className="overview-card stats-card">
        <h2 className="box-title">
          <Users size={20} />
          Statistics
        </h2>
        <div className="stats-grid">
          <div className="stat-item">
            <div className="stat-value">{totalEmployees}</div>
            <div className="stat-label">Total Employees</div>
          </div>
          <div className="stat-item">
            <div className="stat-value">{evaluatedCount}</div>
            <div className="stat-label">Evaluated</div>
          </div>
          <div className="stat-item">
            <div className="stat-value">{notEvaluatedCount}</div>
            <div className="stat-label">Pending</div>
          </div>
          <div className="stat-item">
            <div className="stat-value">{averageRating} ★</div>
            <div className="stat-label">Avg Rating</div>
          </div>
        </div>
      </div>
      <div className="overview-card evaluation-box">
        <h2 className="box-title" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <span>⭐ Employee Ratings</span>
          <div style={{display:'flex', gap:'8px'}}>
            <button 
              className={employeeRatingsFilter==='all' ? 'filter-btn active' : 'filter-btn'} 
              onClick={()=>setEmployeeRatingsFilter('all')}
            >Todos</button>
            <button 
              className={employeeRatingsFilter==='evaluated' ? 'filter-btn active' : 'filter-btn'} 
              onClick={()=>setEmployeeRatingsFilter('evaluated')}
            >Avaliados</button>
            <button 
              className={employeeRatingsFilter==='notEvaluated' ? 'filter-btn active' : 'filter-btn'} 
              onClick={()=>setEmployeeRatingsFilter('notEvaluated')}
            >Não avaliados</button>
          </div>
        </h2>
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
      <div className="overview-card alerts-card">
        <h2 className="box-title">
          <AlertCircle size={20} />
          Alerts & Reminders
        </h2>
        <div className="alerts-tabs">
          <button 
            className={alertTab === 'notEvaluated' ? 'active' : ''} 
            onClick={() => {setAlertTab('notEvaluated'); setPageAlerts(0);}}
          >
            ⚠️ Not Evaluated
          </button>
          <button 
            className={alertTab === 'vacations' ? 'active' : ''} 
            onClick={() => {setAlertTab('vacations'); setPageVacations(0);}}
          >
            📅 Upcoming Vacations
          </button>
        </div>
        <div className="alerts-content">
          {alertTab === 'notEvaluated' && (
            allNotEvaluated.length > 0 ? (
              <div className="alert-section">
                <ul className="alert-list">
                  {notEvaluatedList.map(emp => (
                    <li key={emp.id} className="alert-item">
                      <img src={emp.photo} alt={emp.name} className="alert-photo" />
                      <span>{emp.name}</span>
                    </li>
                  ))}
                </ul>
                {totalPagesAlerts > 1 && (
                  <div className="pagination">
                    <button disabled={pageAlerts===0} onClick={()=>setPageAlerts(pageAlerts-1)}>◀</button>
                    <span>{pageAlerts+1} / {totalPagesAlerts}</span>
                    <button disabled={pageAlerts===totalPagesAlerts-1} onClick={()=>setPageAlerts(pageAlerts+1)}>▶</button>
                  </div>
                )}
              </div>
            ) : (
              <p className="no-alerts">✅ All employees evaluated!</p>
            )
          )}
          {alertTab === 'vacations' && (
            allUpcomingVacations.length > 0 ? (
              <div className="alert-section">
                <ul className="alert-list">
                  {upcomingVacations.map(emp => (
                    <li key={emp.id} className="alert-item">
                      <img src={emp.photo} alt={emp.name} className="alert-photo" />
                      <span>{emp.name}</span>
                      <span className="alert-date">{emp.startDate}</span>
                    </li>
                  ))}
                </ul>
                {totalPagesVacations > 1 && (
                  <div className="pagination">
                    <button disabled={pageVacations===0} onClick={()=>setPageVacations(pageVacations-1)}>◀</button>
                    <span>{pageVacations+1} / {totalPagesVacations}</span>
                    <button disabled={pageVacations===totalPagesVacations-1} onClick={()=>setPageVacations(pageVacations+1)}>▶</button>
                  </div>
                )}
              </div>
            ) : (
              <p className="no-alerts">✅ No upcoming vacations!</p>
            )
          )}
        </div>
      </div>
      <div className="overview-card vacation-overview-table">
        <h2 className="box-title">🏖️ Employees on Vacation</h2>
        {vacationEmployees.length === 0 ? (
          <div className="empty-state">
            <Umbrella size={48} style={{ color: '#cbd5e1', marginBottom: '10px' }} />
            <p style={{ color: '#64748b', fontStyle: 'italic' }}>No employees currently on vacation.</p>
          </div>
        ) : (
          <>
            <div className="vacation-compact-list">
              {paginatedVacationEmployees.map(emp => (
                <div key={emp.id} className="vacation-compact-item">
                  <img src={emp.photo} alt={emp.name} className="vacation-compact-photo" />
                  <div className="vacation-compact-info">
                    <div className="vacation-compact-name">{emp.name}</div>
                    <div className="vacation-compact-dates">{emp.startDate} → {emp.endDate}</div>
                  </div>
                </div>
              ))}
            </div>
            {totalPagesVacationOverview > 1 && (
              <div className="pagination">
                <button disabled={pageVacationOverview===0} onClick={()=>setPageVacationOverview(pageVacationOverview-1)}>◀</button>
                <span>{pageVacationOverview+1} / {totalPagesVacationOverview}</span>
                <button disabled={pageVacationOverview===totalPagesVacationOverview-1} onClick={()=>setPageVacationOverview(pageVacationOverview+1)}>▶</button>
              </div>
            )}
          </>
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
  const [pageToEvaluate, setPageToEvaluate] = useState(0);
  const [pageEvaluated, setPageEvaluated] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('name');

  const criteria = ['Punctuality', 'Teamwork', 'Work Quality', 'Communication', 'Proactivity'];
  
  // Filtrar e ordenar funcionários não avaliados
  let notEvaluatedEmployees = employees.filter(emp => !evaluated.some(e=>e.id===emp.id));
  
  // Aplicar busca
  if (searchTerm) {
    notEvaluatedEmployees = notEvaluatedEmployees.filter(emp => 
      emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.department.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }
  
  // Aplicar ordenação
  notEvaluatedEmployees = [...notEvaluatedEmployees].sort((a, b) => {
    if (sortBy === 'name') {
      return a.name.localeCompare(b.name);
    } else if (sortBy === 'department') {
      return a.department.localeCompare(b.department);
    }
    return 0;
  });
  
  // Filtrar e ordenar funcionários avaliados
  let evaluatedEmployees = [...evaluated];
  if (searchTerm) {
    evaluatedEmployees = evaluatedEmployees.filter(emp => 
      emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.department.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }
  evaluatedEmployees = evaluatedEmployees.sort((a, b) => {
    if (sortBy === 'name') {
      return a.name.localeCompare(b.name);
    } else if (sortBy === 'department') {
      return a.department.localeCompare(b.department);
    }
    return 0;
  });
  
  const itemsPerPage = 6;
  const totalPagesToEvaluate = Math.ceil(notEvaluatedEmployees.length / itemsPerPage);
  const totalPagesEvaluated = Math.ceil(evaluatedEmployees.length / itemsPerPage);
  const paginatedNotEvaluated = notEvaluatedEmployees.slice(pageToEvaluate * itemsPerPage, (pageToEvaluate + 1) * itemsPerPage);
  const paginatedEvaluated = evaluatedEmployees.slice(pageEvaluated * itemsPerPage, (pageEvaluated + 1) * itemsPerPage);

  const openEvaluationModal = (emp) => {
    setSelectedEmployee(emp);
    const existing = evaluated.find(e=>e.id===emp.id);
    if(existing) setRatings(existing.scores);
    else setRatings({});
  };

  const [message, setMessage] = useState({ type: '', text: '' });

  const showMessage = (type, text) => {
    setMessage({ type, text });
    setTimeout(() => setMessage({ type: '', text: '' }), 3000);
  };

  const handleSubmitEvaluation = (e) => {
    e.preventDefault();
    const allRated = criteria.every(c => ratings[c] && ratings[c] > 0);
    
    if (!allRated) {
      showMessage('error', 'Please rate all criteria');
      return;
    }

    const evaluation = { ...selectedEmployee, scores: ratings, date: new Date().toLocaleDateString() };
    setEvaluated(prev=>{
      const exists = prev.find(e=>e.id===evaluation.id);
      if(exists) return prev.map(e=>e.id===evaluation.id?evaluation:e);
      return [...prev,evaluation];
    });
    setSelectedEmployee(null);
    setRatings({});
    showMessage('success', 'Evaluation submitted successfully!');
  };

  return (
    <div>
      <h1>📊 Employee Evaluation</h1>
      {message.text && (
        <div className={`message ${message.type}`}>
          {message.text}
        </div>
      )}
      <div className="tabs">
        <button className={tab==='toEvaluate'?'active':''} onClick={()=>{setTab('toEvaluate'); setPageToEvaluate(0); setSearchTerm('');}}>To Evaluate</button>
        <button className={tab==='evaluated'?'active':''} onClick={()=>{setTab('evaluated'); setPageEvaluated(0); setSearchTerm('');}}>Evaluated</button>
      </div>
      
      {/* Barra de busca e ordenação */}
      <div className="search-sort-bar">
        <div className="search-box">
          <Search size={18} />
          <input 
            type="text" 
            placeholder="Search by name, role or department..." 
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setPageToEvaluate(0);
              setPageEvaluated(0);
            }}
            className="search-input"
          />
        </div>
        <div className="sort-box">
          <label>Sort by:</label>
          <select value={sortBy} onChange={(e) => {
            setSortBy(e.target.value);
            setPageToEvaluate(0);
            setPageEvaluated(0);
          }} className="sort-select">
            <option value="name">Name</option>
            <option value="department">Department</option>
          </select>
        </div>
      </div>

      {tab==='toEvaluate' && (
        <>
          <div className="grid-colaboradores">
            {paginatedNotEvaluated.length>0?paginatedNotEvaluated.map(emp=>(
              <div key={emp.id} className="card-colaborador">
                <img src={emp.photo} alt={emp.name} className="foto-colaborador" />
                <h3>{emp.name}</h3>
                <p>{emp.role}</p>
                <p className="departamento">{emp.department}</p>
                <button onClick={()=>openEvaluationModal(emp)}>Evaluate</button>
              </div>
            )):(
              <div className="empty-state">
                <ClipboardCheck size={48} style={{ color: '#10b981', marginBottom: '10px' }} />
                <p style={{ color: '#64748b', fontSize: '1.1rem' }}>✅ All employees evaluated</p>
              </div>
            )}
          </div>
          {totalPagesToEvaluate > 1 && (
            <div className="pagination">
              <button disabled={pageToEvaluate===0} onClick={()=>setPageToEvaluate(pageToEvaluate-1)}>◀</button>
              <span>{pageToEvaluate+1} / {totalPagesToEvaluate}</span>
              <button disabled={pageToEvaluate===totalPagesToEvaluate-1} onClick={()=>setPageToEvaluate(pageToEvaluate+1)}>▶</button>
            </div>
          )}
        </>
      )}

      {tab==='evaluated' && (
        <>
          <div className="grid-colaboradores">
            {paginatedEvaluated.length>0?paginatedEvaluated.map(emp=>(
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
            )):(
              <div className="empty-state">
                <ClipboardCheck size={48} style={{ color: '#cbd5e1', marginBottom: '10px' }} />
                <p style={{ color: '#64748b', fontSize: '1.1rem' }}>No employees evaluated yet</p>
              </div>
            )}
          </div>
          {totalPagesEvaluated > 1 && (
            <div className="pagination">
              <button disabled={pageEvaluated===0} onClick={()=>setPageEvaluated(pageEvaluated-1)}>◀</button>
              <span>{pageEvaluated+1} / {totalPagesEvaluated}</span>
              <button disabled={pageEvaluated===totalPagesEvaluated-1} onClick={()=>setPageEvaluated(pageEvaluated+1)}>▶</button>
            </div>
          )}
        </>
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
  const [page, setPage] = useState(0);
  
  const itemsPerPage = 5;
  const totalPages = Math.ceil(vacationEmployees.length / itemsPerPage);
  const paginatedVacations = vacationEmployees.slice(page * itemsPerPage, (page + 1) * itemsPerPage);

  const [message, setMessage] = useState({ type: '', text: '' });

  const showMessage = (type, text) => {
    setMessage({ type, text });
    setTimeout(() => setMessage({ type: '', text: '' }), 3000);
  };

  const handleAddVacation = e => {
    e.preventDefault();
    if (!selectedEmployeeId || !startDate || !endDate) {
      showMessage('error', 'Please fill in all fields');
      return;
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const start = new Date(startDate);
    start.setHours(0, 0, 0, 0);
    const end = new Date(endDate);
    end.setHours(0, 0, 0, 0);

    if (start < today) {
      showMessage('error', 'Start date cannot be in the past');
      return;
    }

    if (start > end) {
      showMessage('error', 'Start date must be before end date');
      return;
    }

    const emp = employees.find(e => e.id === parseInt(selectedEmployeeId));
    if (!emp) {
      showMessage('error', 'Employee not found');
      return;
    }

    if (vacationEmployees.find(v => v.id === emp.id)) {
      showMessage('error', 'Employee already on vacation!');
      return;
    }

    setVacationEmployees(prev => [...prev, { ...emp, startDate, endDate }]);
    setSelectedEmployeeId('');
    setStartDate('');
    setEndDate('');
    showMessage('success', 'Vacation marked successfully!');
  };

  const handleRemoveVacation = id => {
    setVacationEmployees(prev => prev.filter(emp => emp.id !== id));
    setPage(0); // Reset to first page after removal
    showMessage('success', 'Vacation removed successfully!');
  };

  const handleEditVacation = emp => {
    setEditEmployee(emp);
    setEditStartDate(emp.startDate);
    setEditEndDate(emp.endDate);
  };

  const handleSaveEdit = e => {
    e.preventDefault();
    if (!editStartDate || !editEndDate) {
      showMessage('error', 'Please fill in all fields');
      return;
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const start = new Date(editStartDate);
    start.setHours(0, 0, 0, 0);
    const end = new Date(editEndDate);
    end.setHours(0, 0, 0, 0);

    if (start < today) {
      showMessage('error', 'Start date cannot be in the past');
      return;
    }

    if (start > end) {
      showMessage('error', 'Start date must be before end date');
      return;
    }

    setVacationEmployees(prev =>
      prev.map(emp =>
        emp.id === editEmployee.id ? { ...emp, startDate: editStartDate, endDate: editEndDate } : emp
      )
    );
    setEditEmployee(null);
    showMessage('success', 'Vacation dates updated successfully!');
  };

  return (
    <div className="vacation-container">
      <h1>🏖️ Vacation Management</h1>
      {message.text && (
        <div className={`message ${message.type}`}>
          {message.text}
        </div>
      )}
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
              <input 
                type="date" 
                value={startDate} 
                onChange={e => setStartDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
              />
            </label>
            <label>
              End Date:
              <input 
                type="date" 
                value={endDate} 
                onChange={e => setEndDate(e.target.value)}
                min={startDate || new Date().toISOString().split('T')[0]}
              />
            </label>
            <button type="submit">Mark Vacation</button>
          </form>
        </div>

        {/* ==== LIST VACATION ==== */}
        <div className="vacation-section">
          <h2>Employees on Vacation</h2>
          {vacationEmployees.length === 0 ? (
            <div className="empty-state">
              <Umbrella size={48} style={{ color: '#cbd5e1', marginBottom: '10px' }} />
              <p style={{ color: '#64748b', fontStyle: 'italic' }}>No employees currently on vacation.</p>
            </div>
          ) : (
            <>
              <div className="vacation-list">
                {paginatedVacations.map(emp => (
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
              {totalPages > 1 && (
                <div className="pagination">
                  <button disabled={page===0} onClick={()=>setPage(page-1)}>◀</button>
                  <span>{page+1} / {totalPages}</span>
                  <button disabled={page===totalPages-1} onClick={()=>setPage(page+1)}>▶</button>
                </div>
              )}
            </>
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
                  <input 
                    type="date" 
                    value={editStartDate} 
                    onChange={e => setEditStartDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                  />
                </label>
                <label>
                  End Date:
                  <input 
                    type="date" 
                    value={editEndDate} 
                    onChange={e => setEditEndDate(e.target.value)}
                    min={editStartDate || new Date().toISOString().split('T')[0]}
                  />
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
  const [nameSuggestions, setNameSuggestions] = useState([]);

  const [message, setMessage] = useState({ type: '', text: '' });

  const showMessage = (type, text) => {
    setMessage({ type, text });
    setTimeout(() => setMessage({ type: '', text: '' }), 3000);
  };

  const handleAddSubmit = e=>{
    e.preventDefault();
    if(!newEmployee.name||!newEmployee.role||!newEmployee.department){
      showMessage('error', 'Please fill in all required fields');
      return;
    }
    const newEmp = {...newEmployee,id:Date.now(), photo: newEmployee.photo || 'https://i.pravatar.cc/100?img=1'};
    setEmployees(prev=>[...prev,newEmp]);
    setNewEmployee({name:'',role:'',department:'',photo:null});
    setPhotoPreviewAdd(null);
    showMessage('success', 'Employee registered successfully!');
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
    if(!editEmployee){
      showMessage('error', 'Please search for an employee first');
      return;
    }
    if(!editEmployee.name||!editEmployee.role||!editEmployee.department){
      showMessage('error', 'Please fill in all required fields');
      return;
    }
    setEmployees(prev=>prev.map(emp=>emp.id===editEmployee.id?editEmployee:emp));
    setEditEmployee(null); setEditEmployeeName(''); setPhotoPreviewEdit(null);
    showMessage('success', 'Employee updated successfully!');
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
      showMessage('success', 'Employee deleted successfully!');
    }
  };

  return (
    <div className="register-container">
      {message.text && (
        <div className={`message ${message.type}`}>
          {message.text}
        </div>
      )}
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
          <div style={{ position: 'relative', width: '100%' }}>
            <label>Search by Name:
              <input type="text" value={editEmployeeName} onChange={e=>{
                setEditEmployeeName(e.target.value);
                if(e.target.value.trim() !== ""){
                  const filtered = employees.filter(emp => emp.name.toLowerCase().includes(e.target.value.toLowerCase()));
                  setNameSuggestions(filtered.map(emp=>emp.name));
                } else {
                  setNameSuggestions([]);
                }
              }}/>
            </label>
            {nameSuggestions.length > 0 && (
              <ul className="name-suggestions">
                {nameSuggestions.map((name, idx) => (
                  <li key={idx} onClick={()=>{
                    setEditEmployeeName(name);
                    setNameSuggestions([]);
                  }}>{name}</li>
                ))}
              </ul>
            )}
          </div>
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
