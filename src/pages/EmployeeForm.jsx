import { useNavigate, useParams } from "react-router-dom";
import { useRef, useState } from 'react';
import Button from 'react-bootstrap/Button';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import FloatingLabel from 'react-bootstrap/FloatingLabel';

function EmployeeForm({records, setRecord}){
    const {id} = useParams();
    const navigate = useNavigate();
    const formData = useRef(id !== undefined? records[id] : {salary: "0"});
    function handleSubmit(e){
        e.preventDefault();
        const form = e.currentTarget;
        if (form.checkValidity() === false) {
            e.preventDefault();
            e.stopPropagation();
            alert("Please enter a valid data");
        }
        else {
            setRecord(id ?? Date.now().toString(), formData.current.name, formData.current.email, formData.current.phone, formData.current.salary, formData.current.status);
            navigate("/");
        }
    }
    const render = (
        <div className="p-5">
            <Form noValidate validated={true} onSubmit={handleSubmit}>
                <Row className="mb-3">
                    <Form.Group as={Col}>
                        <Form.Label>Employee Name</Form.Label>
                        <FloatingLabel
                            controlId="floatingInput"
                            label="Employee Name"
                            className="mb-3">

                            <Form.Control
                                required
                                pattern=".{5,}"
                                type="text"
                                placeholder="Employee Name"
                                onChange={function(e){formData.current.name = e.target.value}}
                                defaultValue={formData.current?.name ?? ""}
                                />
                        <Form.Control.Feedback type="invalid">Must be atleast 5 character long</Form.Control.Feedback>
                        <Form.Control.Feedback type="valid">Good!</Form.Control.Feedback>
                        </FloatingLabel>
                    </Form.Group>

                    <Form.Group as={Col}>
                        <Form.Label>Email</Form.Label>
                        <FloatingLabel
                            controlId="floatingInput"
                            label="Email"
                            className="mb-3">

                            <Form.Control
                                required
                                type="email"
                                placeholder="Email"
                                onChange={function(e){formData.current.email = e.target.value}}
                                defaultValue={formData.current?.email ?? ""}
                                />
                        <Form.Control.Feedback type="invalid">Enter valid Email!</Form.Control.Feedback>
                        <Form.Control.Feedback type="valid">Good!</Form.Control.Feedback>
                        </FloatingLabel>
                    </Form.Group>
                </Row>
                <Row>
                    <Form.Group as={Col}>
                        <Form.Label>Email</Form.Label>
                        <FloatingLabel
                            controlId="floatingInput"
                            label="Phone Number"
                            className="mb-3">

                            <Form.Control
                                required
                                type="tel"
                                pattern="\d{10}"
                                placeholder="Phone Number"
                                onChange={function(e){formData.current.phone = e.target.value}}
                                defaultValue={formData.current?.phone ?? ""}
                                />
                        <Form.Control.Feedback type="invalid">Enter valid Phone Number!</Form.Control.Feedback>
                        <Form.Control.Feedback type="valid">Good!</Form.Control.Feedback>
                        </FloatingLabel>
                    </Form.Group>
                    <Form.Group as={Col}>
                        <Form.Label>Salary</Form.Label>
                        <FloatingLabel
                            controlId="floatingInput"
                            label="Salary"
                            className="mb-3">

                            <Form.Control
                                required
                                type="text"
                                pattern="\d{1,}"
                                placeholder="Salary"
                                onChange={function(e){formData.current.salary = e.target.value}}
                                defaultValue={formData.current?.salary ?? "0"}
                                />
                        <Form.Control.Feedback type="invalid">Enter valid Salary!</Form.Control.Feedback>
                        <Form.Control.Feedback type="valid">Good!</Form.Control.Feedback>
                        </FloatingLabel>
                    </Form.Group>
                </Row>
                <Row>
                    <Form.Group as={Col}>
                        <Form.Label>Salary</Form.Label>
                        <Form.Select aria-label="" onChange={function(e){formData.current.status = e.target.value}}>
                            <option value="Active">Active</option>
                            <option value="Inactive">Inactive</option>
                        </Form.Select>
                    </Form.Group>
                    <Form.Group as={Col}>
                    </Form.Group>
                    <Form.Group as={Col}>
                    </Form.Group>
                    <Form.Group as={Col}>
                    </Form.Group>
                </Row>
                <Button variant="primary" type="submit" className="my-5">Save</Button>
            </Form>
        </div>
    );
    return render;
}

export default EmployeeForm;