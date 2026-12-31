import React from "react";
import "./App.css";
import Parent from "./components/Parent";
import Product from "./Product";
import ProductClass from "./ProductClass";
import { ProductList } from "./data";
import EventDemo from "./EventDemo";
import StateDemo from "./components/StateDemo";
import StateDemoWithClass from "./components/StateDemoWithClass";
import Clock from "./components/Clock";
import UseRefDemo from "./components/UseRefDemo";

function App() {
  
  return (
    <div className="App">
      <h1>APP Component</h1>
      {/* {ProductList.map((p,index)=>
      <Product 
      pname={p.pname} 
      price={p.price} 
      soldBy={p.soldBy} 
      inStock={p.inStock}
      key={index}/>
      )} */}
      {/* {ProductList.map((p,index)=>
      <ProductClass
      pname={p.pname} 
      price={p.price} 
      soldBy={p.soldBy} 
      key={index} />
      )} */}
      {/* <EventDemo/> */}
      {/* <StateDemo/> */}
      {/* <StateDemoWithClass/> */}
      {/* <Parent/> */}
      {/* <Clock/> */}
      <UseRefDemo/>
    </div>
  );
}

export default App;


// import React, { useState } from "react";
// import "./App.css";

// function App() {

//     const [employees, setEmployees] = useState([
//         {id: 101, name: "Amit", email: "amit@gmail.com"},
//         {id: 102, name: "Ankita", email: "ankita@gmail.com"},
//         {id: 103, name: "Raj", email: "raj@gmail.com"},
//         {id: 104, name: "Paridhi", email: "paridhi@gmail.com"}
//     ]);

//     const [name, setName] = useState("");
//     const [email, setEmail] = useState("");

//     function addEmployee() {

//         if(name.trim() === "" || email.trim() === "") {
//             alert("Enter all details");
//             return;
//         }

//         let emp = employees.find((e) => e.email === email);

//         if(emp) {

//             // Update employee
//             let updated = employees.map((e) =>
//                 e.email === email ? {...e, name: name} : e
//             );

//             setEmployees(updated);
//             alert("Employee Updated");

//         } else {

//             // Add new employee
//             let newEmployee = {
//                 id: Date.now(),
//                 name: name,
//                 email: email
//             };

//             setEmployees([...employees, newEmployee]);
//             alert("Employee Added");
//         }

//         setName("");
//         setEmail("");
//     }

//     function removeEmployee(id) {

//         let updated = employees.filter((e) => e.id !== id);

//         setEmployees(updated);
//     }

//     return (
//         <div className="App">

//             <h1>CRUD Operation Demo</h1>

//             <label>Name </label>
//             <input
//                 type="text"
//                 value={name}
//                 onChange={(e) => setName(e.target.value)}
//             />

//             <br/>

//             <label>Email </label>
//             <input
//                 type="email"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//             />

//             <br/>

//             <button onClick={addEmployee}>
//                 AddEmployee
//             </button>

//             <table>
//                 <thead>
//                     <tr>
//                         <th>EmpId</th>
//                         <th>Name</th>
//                         <th>Email</th>
//                         <th>Action</th>
//                     </tr>
//                 </thead>

//                 <tbody>
//                     {employees.map((emp) => (
//                         <tr key={emp.id}>
//                             <td>{emp.id}</td>
//                             <td>{emp.name}</td>
//                             <td>{emp.email}</td>
//                             <td>
//                                 <button
//                                     style={{backgroundColor: "red", color: "white"}}
//                                     onClick={() => removeEmployee(emp.id)}
//                                 >
//                                     Remove
//                                 </button>
//                             </td>
//                         </tr>
//                     ))}
//                 </tbody>
//             </table>

//         </div>
//     );
// }

// export default App;
