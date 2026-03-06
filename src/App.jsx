// import './App.css';
import { Routes, Route } from 'react-router-dom';
import EmployeeList from './pages/EmployeeList';
import EmployeeForm from './pages/EmployeeForm';
import NavigationBar from './components/NavigationBar';

const records = JSON.parse(localStorage.getItem("employees")) || {};

function setEmployee(eid, name, email, phone, salary, status){
  records[eid] = { name, email, phone, salary, status };
  sync();
}

function deleteEmployee(eid){
  delete records[eid];
  sync();
}

function getAllEmployeeIds(){
  return Object.keys(records);
}

function sync(){
  localStorage.setItem("employees", JSON.stringify(records));
}

function App() {
  return (
    <>
      <NavigationBar/>
      <Routes>
        <Route path="/" element={<EmployeeList records={records} functions={{getAllEmployeeIds, deleteEmployee}}/>} />
        <Route path="/addrecord" element={<EmployeeForm records={records} setRecord={setEmployee}/>} />
        <Route path="/editrecord/:id" element={<EmployeeForm records={records} setRecord={setEmployee}/>} />
      </Routes>
    </>
  )
}

export default App
