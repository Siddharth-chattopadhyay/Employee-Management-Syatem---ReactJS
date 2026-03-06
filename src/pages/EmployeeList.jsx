import { useState } from "react";
import EmployeeRow from "../components/EmployeeRow";
import Table from 'react-bootstrap/Table';
import { Button } from "react-bootstrap";

function EmployeeList({functions, records}){
    const [version, update] = useState(0);
    const ids = functions.getAllEmployeeIds();
    if (ids.length === 0)
        return (<div className="fw-bolder py-5 text-center">No Employee Records found. You might need to create a new record.</div>);
    return (
        <div>
            <h1>Total Records: {ids.length}</h1>
            <div className="p-2 mb-5">
                <h2>Recently Added:</h2>
                <Table striped bordered hover className="border border-dark">
                    <thead>
                        <tr>
                            <th>EID</th>
                            <th>Full Name</th>
                            <th>Email</th>
                            <th>Phone</th>
                            <th>Salary</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        <EmployeeRow eid={ids.at(-1)} records={records} deleteFunc={(id) => {
                            if (!confirm(`Do you want to delete ${records[id].name}'s Record?`)) return;
                            functions.deleteEmployee(id);
                            update(version + 1);
                            }}/>
                    </tbody>
                </Table>
            </div>
            <h2>All Records:</h2>
            <Table striped bordered hover className="border border-dark">
                <thead>
                    <tr>
                        <th>EID</th>
                        <th>Full Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Salary</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {ids.map((v, i) => {return <EmployeeRow eid={v} key={i} records={records} deleteFunc={(id) => {
                            if (!confirm(`Do you want to delete '${records[id].name}'?`)) return;
                            functions.deleteEmployee(id);
                            update(version + 1);
                            }}/>})}
                </tbody>
            </Table>
            <Button variant="danger" onClick={function(){
                if (confirm("Do you want to delete all records?"))
                    ids.forEach(id => {
                        functions.deleteEmployee(id)
                    });
                    update(version + 1);
            }}>Delete all records</Button>
        </div>
    );
}

export default EmployeeList;
