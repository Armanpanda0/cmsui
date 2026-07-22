import { useEffect, useState } from "react";
import { getContractEmpList, deleteContractEmployee } from "../../service/contractEmpService";
import Navbar from "../static/navbar";
import { FaVenusMars, FaBirthdayCake, FaPhone, FaUser, FaIdCard, FaBuilding, FaCreditCard, FaMoneyCheckAlt, FaMapMarkerAlt, FaUsers, FaUserCheck, FaUserClock, FaUserTimes } from "react-icons/fa";
import Datatable from "../../datatable/Datatable";
import { useNavigate } from "react-router-dom";
import { MdEdit, MdVisibility, MdDelete } from "react-icons/md";
import { Tooltip } from "react-tooltip";
import Swal from "sweetalert2";
import "./ContractEmployee.css";

const ContractEmployee = () => {

    const [employeeList, setEmployeeList] = useState([]);
    const [selectedEmployee, setSelectedEmployee] = useState(null);
    const [showCard, setShowCard] = useState(false);
    const [activeTab, setActiveTab] = useState("profile");
    const [loading, setLoading] = useState(false);

    const navigator = useNavigate();

    useEffect(() => {
        fetchEmployeeList();
    }, []);

    // ================= FETCH EMPLOYEE =================

    const fetchEmployeeList = async () => {
        setLoading(true);
        try {
            const list = await getContractEmpList();
            setEmployeeList(list);
        } catch (error) {
            console.error("Failed to fetch employee list", error);
        } finally {
            setLoading(false);
        }
    };

    // ================= EDIT =================

    const EditEmployeeData = (data) => {
        navigator('/employee-addEdit', {
            state: { item: data }
        });
    };

    // ================= VIEW =================

    const handleView = (data) => {
        setSelectedEmployee(data);
        setShowCard(true);
    };

    // ================= DELETE =================

    const handleDelete = async (data) => {

        const confirmResult = await Swal.fire({
            icon: "warning",
            title: "Deactivate this employee?",
            text: `${data.empName} will be removed from the active list.`,
            showCancelButton: true,
            confirmButtonText: "Yes, deactivate",
            cancelButtonText: "Cancel",
            confirmButtonColor: "#dc2626",
            cancelButtonColor: "#94a3b8",
        });

        if (!confirmResult.isConfirmed) {
            return;
        }

        try {
            await deleteContractEmployee(data.contractEmpId);

            await Swal.fire({
                icon: "success",
                title: "Deactivated!",
                text: `${data.empName} has been removed from the active list.`,
                confirmButtonColor: "#4338ca",
            });

            fetchEmployeeList();

        } catch (error) {
            console.error("Failed to delete employee", error);
            Swal.fire({
                icon: "error",
                title: "Delete Failed",
                confirmButtonColor: "#dc2626",
            });
        }
    };

    // ================= DATE FORMAT =================

    const formatDate = (date) => {

        if (!date) return "-";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });
    };

    // ================= TABLE COLUMNS =================

    const columns = [
        {name: "SN", selector: (row) => row.sn, sortable: true, width: '60px', align: 'center'},
        {name: "Employee Name", selector: (row) => row.empName, sortable: true},
        {name: "Phone No", selector: (row) => row.phoneNo, sortable: true, align: 'center'},
        {name: "Gender", selector: (row) => row.gender, sortable: true, align: 'center'},
        {name: "ESIC No", selector: (row) => row.esicNo, sortable: true, align: 'center'},
        {name: "Status", selector: (row) => row.status, sortable: true, align: 'center'},
        {name: "Action", selector: (row) => row.action, sortable: false, align: 'center', width: '150px'},
    ];

    // ================= MAP DATA =================

    const mapData = () => {

        return employeeList.map((item, index) => ({
            sn: index + 1,
            empName: item?.empName || "-",
            phoneNo: item?.phoneNo || "-",
            gender: item?.gender || "-",
            esicNo: item?.esicNo || "-",
            status: (
                <span className={`status-badge ${item?.isActive === 1 ? 'status-active' : 'status-inactive'}`}>
                    <span className="status-dot"></span>
                    {item?.isActive === 1 ? 'Active' : 'Inactive'}
                </span>
            ),
            action: (
                <div className="action-buttons">
                    <button
                        className="action-btn edit-btn"
                        onClick={() => EditEmployeeData(item)}
                        data-tooltip-id="Tooltip"
                        data-tooltip-content="Edit"
                        data-tooltip-place="top"
                    >
                        <MdEdit size={18} />
                    </button>

                    <button
                        className="action-btn view-btn"
                        onClick={() => handleView(item)}
                        data-tooltip-id="Tooltip"
                        data-tooltip-content="View"
                        data-tooltip-place="top"
                    >
                        <MdVisibility size={18} />
                    </button>

                    <button
                        className="action-btn delete-btn"
                        onClick={() => handleDelete(item)}
                        data-tooltip-id="Tooltip"
                        data-tooltip-content="Delete"
                        data-tooltip-place="top"
                    >
                        <MdDelete size={18} />
                    </button>

                    <Tooltip id="Tooltip" className="custom-tooltip" />
                </div>
            )
        }));
    };

    // Calculate statistics
    const totalEmployees = employeeList.length;
    const activeEmployees = employeeList.filter(e => e?.isActive === 1).length;
    const inactiveEmployees = employeeList.filter(e => e?.isActive !== 1).length;

    return (

        <div className="employee-page">

            <Navbar />

            {/* ================= PAGE HEADER ================= */}

            <div className="employee-header">
                <div className="header-content-wrapper">
                    <div className="header-left">
                        <h1 className="employee-title">
                            <i className="fas fa-users me-3"></i>
                            Contract Employee Management
                        </h1>
                        <p className="employee-subtitle">Manage and track all contract employees</p>
                    </div>
                    <div className="header-right">
                        <button className="add-employee-btn" onClick={() => navigator('/employee-addEdit')}>
                            <i className="fas fa-plus me-2"></i>
                            Add Employee
                        </button>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="stats-grid">
                    <div className="stat-card">
                        <div className="stat-icon-wrapper" style={{ background: 'rgba(99, 102, 241, 0.15)' }}>
                            <FaUsers className="stat-icon" style={{ color: '#6366f1' }} />
                        </div>
                        <div className="stat-info">
                            <span className="stat-label">Total Employees</span>
                            <span className="stat-value">{totalEmployees}</span>
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon-wrapper" style={{ background: 'rgba(34, 197, 94, 0.15)' }}>
                            <FaUserCheck className="stat-icon" style={{ color: '#22c55e' }} />
                        </div>
                        <div className="stat-info">
                            <span className="stat-label">Active</span>
                            <span className="stat-value text-success">{activeEmployees}</span>
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon-wrapper" style={{ background: 'rgba(234, 179, 8, 0.15)' }}>
                            <FaUserClock className="stat-icon" style={{ color: '#eab308' }} />
                        </div>
                        <div className="stat-info">
                            <span className="stat-label">Pending</span>
                            <span className="stat-value text-warning">0</span>
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon-wrapper" style={{ background: 'rgba(239, 68, 68, 0.15)' }}>
                            <FaUserTimes className="stat-icon" style={{ color: '#ef4444' }} />
                        </div>
                        <div className="stat-info">
                            <span className="stat-label">Inactive</span>
                            <span className="stat-value text-danger">{inactiveEmployees}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* ================= TABLE ================= */}

            <div className="table-card">
                <Datatable 
                    columns={columns}
                    data={mapData()}
                    title="Employee List"
                    showEntries={true}
                    showSearch={true}
                    enableExport={true}
                    loading={loading}
                />
            </div>

            {/* ================= VIEW MODAL ================= */}

            {showCard && (

                <div
                    className="custom-modal-overlay"
                    onClick={() => setShowCard(false)}
                >

                    <div
                        className="custom-modal"
                        onClick={(e) => e.stopPropagation()}
                    >

                        {/* ================= HEADER ================= */}

                        <div className="modal-header">

                            <div className="profile">

                                <div className="avatar">
                                    {selectedEmployee?.empName?.charAt(0)}
                                </div>

                                <div>

                                    <h4>
                                        {selectedEmployee?.empName}
                                    </h4>

                                    <p>
                                        Contract Employee
                                    </p>

                                    <span
                                        className={
                                            selectedEmployee?.isActive === 1
                                                ? "badge active"
                                                : "badge inactive"
                                        }
                                    >
                                        {
                                            selectedEmployee?.isActive === 1
                                                ? "Active"
                                                : "Inactive"
                                        }
                                    </span>

                                </div>

                            </div>

                            <button
                                className="close-btn"
                                onClick={() => setShowCard(false)}
                            >
                                ✕
                            </button>

                        </div>

                        {/* ================= BODY ================= */}

                        <div className="modal-body">

                            {/* ================= TABS ================= */}

                            <div className="tabs">

                                <button
                                    className={
                                        activeTab === "profile"
                                            ? "tab active-tab"
                                            : "tab"
                                    }
                                    onClick={() => setActiveTab("profile")}
                                >
                                    <i className="fas fa-user me-2"></i>
                                    Profile
                                </button>

                                <button
                                    className={
                                        activeTab === "bank"
                                            ? "tab active-tab"
                                            : "tab"
                                    }
                                    onClick={() => setActiveTab("bank")}
                                >
                                    <i className="fas fa-university me-2"></i>
                                    Bank
                                </button>

                                <button
                                    className={
                                        activeTab === "address"
                                            ? "tab active-tab"
                                            : "tab"
                                    }
                                    onClick={() => setActiveTab("address")}
                                >
                                    <i className="fas fa-map-marker-alt me-2"></i>
                                    Address
                                </button>

                            </div>

                            {/* ================= TAB CONTENT ================= */}

                            <div className="tab-content">

                                {/* ================= PROFILE ================= */}

                                {activeTab === "profile" && (

                                    <div className="info-section">

                                        <div className="section-title">
                                            <i className="fas fa-id-card me-2"></i>
                                            Personal Information
                                        </div>

                                        <div className="modern-grid">

                                            <div className="info-box">
                                                <div className="info-icon">
                                                    <FaVenusMars />
                                                </div>

                                                <div>
                                                    <span>Gender</span>
                                                    <h6>{selectedEmployee?.gender || "-"}</h6>
                                                </div>
                                            </div>

                                            <div className="info-box">
                                                <div className="info-icon">
                                                    <FaBirthdayCake />
                                                </div>

                                                <div>
                                                    <span>Date of Birth</span>
                                                    <h6>{formatDate(selectedEmployee?.dob)}</h6>
                                                </div>
                                            </div>

                                            <div className="info-box">
                                                <div className="info-icon">
                                                    <FaPhone />
                                                </div>

                                                <div>
                                                    <span>Phone Number</span>
                                                    <h6>{selectedEmployee?.phoneNo || "-"}</h6>
                                                </div>
                                            </div>

                                            <div className="info-box">
                                                <div className="info-icon">
                                                    <FaUser />
                                                </div>

                                                <div>
                                                    <span>Marital Status</span>
                                                    <h6>{selectedEmployee?.maritalStatus || "-"}</h6>
                                                </div>
                                            </div>

                                            <div className="info-box">
                                                <div className="info-icon">
                                                    <FaIdCard />
                                                </div>

                                                <div>
                                                    <span>Aadhaar Number</span>
                                                    <h6>{selectedEmployee?.adhaarNo || "-"}</h6>
                                                </div>
                                            </div>

                                            <div className="info-box">
                                                <div className="info-icon">
                                                    <FaIdCard />
                                                </div>

                                                <div>
                                                    <span>PAN Number</span>
                                                    <h6>{selectedEmployee?.panNo || "-"}</h6>
                                                </div>
                                            </div>

                                        </div>

                                    </div>
                                )}

                                {/* ================= BANK ================= */}

                                {activeTab === "bank" && (

                                    <div className="info-section">

                                        <div className="section-title">
                                            <i className="fas fa-university me-2"></i>
                                            Banking Information
                                        </div>

                                        <div className="modern-grid">

                                            <div className="info-box">
                                                <div className="info-icon">
                                                    <FaBuilding />
                                                </div>

                                                <div>
                                                    <span>Bank Name</span>
                                                    <h6>{selectedEmployee?.bankName || "-"}</h6>
                                                </div>
                                            </div>

                                            <div className="info-box">
                                                <div className="info-icon">
                                                    <FaCreditCard />
                                                </div>

                                                <div>
                                                    <span>Account Number</span>
                                                    <h6>{selectedEmployee?.bankAccountNo || "-"}</h6>
                                                </div>
                                            </div>

                                            <div className="info-box">
                                                <div className="info-icon">
                                                    <FaMoneyCheckAlt />
                                                </div>

                                                <div>
                                                    <span>IFSC Code</span>
                                                    <h6>{selectedEmployee?.ifscCode || "-"}</h6>
                                                </div>
                                            </div>

                                        </div>

                                    </div>
                                )}

                                {/* ================= ADDRESS ================= */}

                                {activeTab === "address" && (

                                    <div className="info-section">

                                        <div className="section-title">
                                            <i className="fas fa-map-marker-alt me-2"></i>
                                            Address Information
                                        </div>

                                        <div className="modern-grid">

                                            <div className="info-box address-box">
                                                <div className="info-icon">
                                                    <FaMapMarkerAlt />
                                                </div>

                                                <div>
                                                    <span>Present Address</span>
                                                    <h6>{selectedEmployee?.presentAddress || "-"}</h6>
                                                </div>
                                            </div>

                                            <div className="info-box address-box">
                                                <div className="info-icon">
                                                    <FaMapMarkerAlt />
                                                </div>

                                                <div>
                                                    <span>Permanent Address</span>
                                                    <h6>{selectedEmployee?.permanentAddress || "-"}</h6>
                                                </div>
                                            </div>

                                            <div className="info-box address-box">
                                                <div className="info-icon">
                                                    <FaMapMarkerAlt />
                                                </div>

                                                <div>
                                                    <span>Previous Address</span>
                                                    <h6>{selectedEmployee?.previousAddress || "-"}</h6>
                                                </div>
                                            </div>

                                        </div>

                                    </div>
                                )}

                            </div>

                        </div>

                    </div>

                </div>
            )}

        </div>
    );
};

export default ContractEmployee;