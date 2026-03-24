import { useEffect, useState } from "react";
import { getContractEmpList } from "../../service/contractEmpService";
import Navbar from "../static/navbar";
import Datatable from "../../datatable/Datatable";
import { useNavigate } from "react-router-dom";
import { MdEdit, MdVisibility } from "react-icons/md";
import { Tooltip } from "react-tooltip";
import "./ContractEmployee.css";

const ContractEmployee = () => {
    const [employeeList, setEmployeeList] = useState([]);
    const [selectedEmployee, setSelectedEmployee] = useState(null);
    const [showCard, setShowCard] = useState(false);
    const [activeTab, setActiveTab] = useState("profile");
    const navigator = useNavigate();

    useEffect(() => {
        fetchEmployeeList();
        console.log(employeeList,"=============Employee================")
    }, []); // ✅ dependency array added

    const fetchEmployeeList = async () => {
        try {
            const list = await getContractEmpList();
            console.log("Employee List=============", list);
            setEmployeeList(list); // ✅ set state
        } catch (error) {
            console.error("Failed to fetch employee list", error);
        }
    };

    // Method to handle edit action - navigates to edit page with employee ID
    const EditEmployeeData = (data) => {
        navigator('/employee-addEdit', { state: { item: data } });

    };
    const handleView = (data) =>{
        setSelectedEmployee(data);
        setShowCard(true);
    }
    const formatDate = (date) => {
    if (!date) return "-";
    return new Date(date).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });
};

const columns = [
        { name: "SN", selector: (row) => row.sn, sortable: true, allign: 'text-center' },
        { name: "Employee Name", selector: (row) => row.empName, sortable: true, allign: 'text-start' },
        { name: "Action", selector: (row) => row.action, sortable: true, allign: 'text-center' },
]
const mapData = () => {
        return employeeList.map((item, index) => ({
            sn: index + 1,
            empName: item?.empName,
            contractEmpId: item?.contractEmpId,
            action: (<><button className="edit me-1"
                    onClick={() => EditEmployeeData(item)} data-tooltip-id="Tooltip"data-tooltip-content="Edit"data-tooltip-place="top"><MdEdit size={24} />
                    </button>
                    <Tooltip id="Tooltip" className='text-white tooltipName' />
                    <button
      className="view me-1"
      onClick={() => handleView(item)}
    >
      <MdVisibility size={24} />
    </button>
                </>)

            
        }));}
            
    return (
        <div>
            <Navbar />
            <h1>Contract Employee</h1>

            {/* {employeeList.length === 0 ? ( 
                <p>No employees found</p>
            ) : (
                <ul>
                    {employeeList.map(emp => (
                        <li key={emp.contractEmpId}>
                            {emp.empName} - {emp.phoneNo}
                        </li>
                    ))}
                </ul>
            )} */}
            <div id="card-body customized-card" className="p-2">
                {<Datatable columns={columns} data={mapData()} />}
            </div>
            {showCard && (
  <div 
    className="custom-modal-overlay"
    onClick={() => setShowCard(false)}
  >
    <div 
      className="custom-modal"
      onClick={(e) => e.stopPropagation()}
    >

      {/* HEADER */}
      <div className="modal-header">
        <h4>{selectedEmployee?.empName || "Employee Details"}</h4>
        <button className="close-btn" onClick={() => setShowCard(false)}>✖</button>
      </div>

      {/* BODY */}
      <div className="modal-body">

        {/* ✅ LOADING / EMPTY STATE INSIDE POPUP */}
        {!selectedEmployee ? (
          <div className="loading-box">
            <p>Loading employee details...</p>
          </div>
        ) : (
          <>
            {/* TABS */}
            <div className="tabs">
              <button 
                className={activeTab === "profile" ? "tab active-tab" : "tab"}
                onClick={() => setActiveTab("profile")}
              >
                Profile
              </button>

              <button 
                className={activeTab === "bank" ? "tab active-tab" : "tab"}
                onClick={() => setActiveTab("bank")}
              >
                Bank
              </button>

              <button 
                className={activeTab === "address" ? "tab active-tab" : "tab"}
                onClick={() => setActiveTab("address")}
              >
                Address
              </button>
            </div>

            {/* TAB CONTENT */}
            <div className="tab-content">

              {activeTab === "profile" && (
                <div className="grid">
                  <p><b>Gender:</b> {selectedEmployee?.gender}</p>
                  <p><b>DOB:</b> {formatDate(selectedEmployee?.dob)}</p>
                  <p><b>Phone:</b> {selectedEmployee?.phoneNo}</p>
                  <p><b>Marital:</b> {selectedEmployee?.maritalStatus}</p>
                  <p><b>Aadhar:</b> {selectedEmployee?.adhaarNo}</p>
                  <p><b>PAN:</b> {selectedEmployee?.panNo}</p>
                  <p><b>EPF:</b> {selectedEmployee?.epfNo}</p>
                  <p><b>ESIC:</b> {selectedEmployee?.esicNo}</p>
                </div>
              )}

              {activeTab === "bank" && (
                <div className="grid">
                  <p><b>Bank:</b> {selectedEmployee?.bankName}</p>
                  <p><b>Account:</b> {selectedEmployee?.bankAccountNo}</p>
                  <p><b>IFSC:</b> {selectedEmployee?.ifscCode}</p>
                </div>
              )}

              {activeTab === "address" && (
                <div className="grid">
                  <p><b>Present:</b> {selectedEmployee?.presentAddress}</p>
                  <p><b>Permanent:</b> {selectedEmployee?.permanentAddress}</p>
                  <p><b>Previous:</b> {selectedEmployee?.previousAddress}</p>
                </div>
              )}

            </div>
          </>
        )}

      </div>
    </div>
  </div>
)}


        </div>
    );
};

export default ContractEmployee;
