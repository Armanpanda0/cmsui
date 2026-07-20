import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import Navbar from "../static/navbar";

import {
  FaUser,
  FaGraduationCap,
  FaBriefcase,
  FaUsers,
  FaGlobe,
  FaShareAlt,
  FaSave,
} from "react-icons/fa";

import "./EmployeeAddEdit.css";
import Datatable from "../../datatable/Datatable";

const EmployeeAddEdit = () => {

  const location = useLocation();
  const navigate = useNavigate();
  const editData = location.state?.item;

  // ================= EMPLOYEE ID =================

  const [contractEmpId, setContractEmpId] = useState(
    editData?.contractEmpId || null
  );

  // ================= ACTIVE SECTION =================

  const [activeSection, setActiveSection] = useState(
    "Basic Information"
  );

  // ================= BASIC FORM =================

  const [basicForm, setBasicForm] = useState({

    empName: "",
    gender: "",
    dob: "",
    maritalStatus: "",
    phoneNo: "",

    adhaarNo: "",
    panNo: "",
    epfNo: "",
    esicNo: "",

    presentAddress: "",
    permanentAddress: "",
    previousAddress: "",

    presentStatus: "",
    permanentStatus: "",
    previousStatus: "",

    bankName: "",
    bankAccountNo: "",
    ifscCode: "",

    skillTypeId: "",
    desigId: "",

  });

  // ================= EDIT MODE =================

  useEffect(() => {

    if (editData) {

      setBasicForm({

        empName: editData.empName || "",
        gender: editData.gender || "",
        dob: editData.dob?.split("T")[0] || "",
        maritalStatus: editData.maritalStatus || "",
        phoneNo: editData.phoneNo || "",

        adhaarNo: editData.adhaarNo || "",
        panNo: editData.panNo || "",
        epfNo: editData.epfNo || "",
        esicNo: editData.esicNo || "",

        presentAddress: editData.presentAddress || "",
        permanentAddress: editData.permanentAddress || "",
        previousAddress: editData.previousAddress || "",

        presentStatus: editData.presentStatus || "",
        permanentStatus: editData.permanentStatus || "",
        previousStatus: editData.previousStatus || "",

        bankName: editData.bankName || "",
        bankAccountNo: editData.bankAccountNo || "",
        ifscCode: editData.ifscCode || "",

        skillTypeId: editData.skillTypeId || "",
        desigId: editData.desigId || "",

      });
    }

  }, [editData]);

  // ================= HANDLE CHANGE =================

  const handleChange = (e) => {

    setBasicForm({
      ...basicForm,
      [e.target.name]: e.target.value,
    });

  };

  // ================= SAVE BASIC =================

  const saveBasic = async () => {

    const confirmResult = await Swal.fire({
      icon: "question",
      title: editData ? "Update this employee?" : "Add this employee?",
      text: editData
        ? "Are you sure you want to update this employee's details?"
        : "Are you sure you want to add this new employee?",
      showCancelButton: true,
      confirmButtonText: editData ? "Yes, update" : "Yes, add",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#4338ca",
      cancelButtonColor: "#94a3b8",
    });

    if (!confirmResult.isConfirmed) {
      return;
    }

    try {

      const payload = editData
        ? { ...basicForm, contractEmpId: contractEmpId }
        : basicForm;

      const res = await fetch(
        `http://${window.location.hostname}:8089/api/contractEmp/save`,
        {
          method: editData ? "PUT" : "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify(payload),
        }
      );

      const data = await res.json();

      setContractEmpId(data.contractEmpId);

      if (editData) {

        // EDIT MODE: stay on the same page
        await Swal.fire({
          icon: "success",
          title: "Updated!",
          text: "Employee details updated successfully.",
          confirmButtonColor: "#4338ca",
        });

      } else {

        // ADD MODE: go back to the list page
        await Swal.fire({
          icon: "success",
          title: "Saved!",
          text: "Employee added successfully.",
          confirmButtonColor: "#4338ca",
        });

        navigate("/contract");

      }

    } catch (error) {

      console.error(error);

      Swal.fire({
        icon: "error",
        title: "Save Failed",
        text: "Something went wrong while saving. Please try again.",
        confirmButtonColor: "#dc2626",
      });

    }

  };

  // ================= EDUCATION STATE =================

  // ================= EDUCATION STATE (multi-row) =================

  const emptyEducationRow = () => ({
    tempId: `new-${Date.now()}-${Math.random()}`,
    educationId: null,
    education: "",
    university: "",
    yop: "",
    subject: "",
    percentage: "",
  });

  const [educationRows, setEducationRows] = useState([]);

  const fetchEducationList = async () => {
    try {
      const res = await fetch(
        `http://${window.location.hostname}:8089/api/contractEducation/get-by-emp/${contractEmpId}`
      );
      const data = await res.json();

      const rowsWithTempId = data.map((row) => ({
        tempId: `existing-${row.educationId}`,
        educationId: row.educationId,
        education: row.education || "",
        university: row.university || "",
        yop: row.yop || "",
        subject: row.subject || "",
        percentage: row.percentage || "",
      }));

      setEducationRows(rowsWithTempId);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (contractEmpId) {
      fetchEducationList();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [contractEmpId]);

  const addEducationRow = () => {
    setEducationRows([...educationRows, emptyEducationRow()]);
  };

  const handleEducationRowChange = (tempId, field, value) => {
    setEducationRows(
      educationRows.map((row) =>
        row.tempId === tempId ? { ...row, [field]: value } : row
      )
    );
  };

  const removeEducationRow = async (tempId, educationId) => {

    if (educationId) {

      const confirmResult = await Swal.fire({
        icon: "warning",
        title: "Delete this education record?",
        text: "This will permanently remove it from the database.",
        showCancelButton: true,
        confirmButtonText: "Yes, delete",
        cancelButtonText: "Cancel",
        confirmButtonColor: "#dc2626",
        cancelButtonColor: "#94a3b8",
      });

      if (!confirmResult.isConfirmed) {
        return;
      }

      try {
        await fetch(
          `http://${window.location.hostname}:8089/api/contractEducation/delete/${educationId}`,
          { method: "DELETE" }
        );
      } catch (error) {
        console.error(error);
        Swal.fire({
          icon: "error",
          title: "Delete Failed",
          confirmButtonColor: "#dc2626",
        });
        return;
      }
    }

    setEducationRows(educationRows.filter((row) => row.tempId !== tempId));
  };

  const saveAllEducation = async () => {

    if (educationRows.length === 0) {
      Swal.fire({
        icon: "info",
        title: "Nothing to save",
        text: "Add at least one education row first.",
        confirmButtonColor: "#4338ca",
      });
      return;
    }

    const confirmResult = await Swal.fire({
      icon: "question",
      title: "Save all education records?",
      text: `This will save ${educationRows.length} record(s) to the database.`,
      showCancelButton: true,
      confirmButtonText: "Yes, save all",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#4338ca",
      cancelButtonColor: "#94a3b8",
    });

    if (!confirmResult.isConfirmed) {
      return;
    }

    try {

      const payload = educationRows.map((row) => ({
        ...(row.educationId ? { educationId: row.educationId } : {}),
        contractEmpId: contractEmpId,
        education: row.education,
        university: row.university,
        yop: row.yop,
        subject: row.subject,
        percentage: row.percentage,
      }));

      await fetch(
        `http://${window.location.hostname}:8089/api/contractEducation/save-all`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      await Swal.fire({
        icon: "success",
        title: "Saved!",
        text: "All education records saved successfully.",
        confirmButtonColor: "#4338ca",
      });

      fetchEducationList();

    } catch (error) {
      console.error(error);
      Swal.fire({
        icon: "error",
        title: "Save Failed",
        confirmButtonColor: "#dc2626",
      });
    }
  };

  // ================= RENDER SECTION =================

  const renderSection = () => {

    switch (activeSection) {

      // ================= BASIC =================

      case "Basic Information":

        return (

          <div className="glass-card">

            <div className="section-header">
              <FaUser />
              <h4>Employee Basic Information</h4>
            </div>

            {/* PERSONAL */}

            <div className="section-box">

              <h5 className="mini-title">
                Personal Information
              </h5>

              <div className="row">

                <div className="col-md-4 mb-3">
                  <label>Employee Name</label>

                  <input
                    type="text"
                    name="empName"
                    value={basicForm.empName}
                    onChange={handleChange}
                    className="form-control custom-input"
                    placeholder="Enter Employee Name"
                  />
                </div>

                <div className="col-md-4 mb-3">
                  <label>Gender</label>

                  <select
                    name="gender"
                    value={basicForm.gender}
                    onChange={handleChange}
                    className="form-control custom-input"
                  >
                    <option value="">
                      Select Gender
                    </option>

                    <option value="Male">
                      Male
                    </option>

                    <option value="Female">
                      Female
                    </option>

                  </select>
                </div>

                <div className="col-md-4 mb-3">
                  <label>Date Of Birth</label>

                  <input
                    type="date"
                    name="dob"
                    value={basicForm.dob}
                    onChange={handleChange}
                    className="form-control custom-input"
                  />
                </div>

                <div className="col-md-4 mb-3">
                  <label>Phone Number</label>

                  <input
                    type="text"
                    name="phoneNo"
                    value={basicForm.phoneNo}
                    onChange={handleChange}
                    className="form-control custom-input"
                    placeholder="Enter Phone Number"
                  />
                </div>

                <div className="col-md-4 mb-3">
                  <label>Marital Status</label>

                  <select
                    name="maritalStatus"
                    value={basicForm.maritalStatus}
                    onChange={handleChange}
                    className="form-control custom-input"
                  >
                    <option value="">
                      Select Status
                    </option>

                    <option value="Single">
                      Single
                    </option>

                    <option value="Married">
                      Married
                    </option>

                  </select>
                </div>

              </div>

            </div>

            {/* GOVT */}

            <div className="section-box">

              <h5 className="mini-title">
                Government Details
              </h5>

              <div className="row">

                <div className="col-md-3 mb-3">
                  <label>Aadhar Number</label>

                  <input
                    type="text"
                    name="adhaarNo"
                    value={basicForm.adhaarNo}
                    onChange={handleChange}
                    className="form-control custom-input"
                  />
                </div>

                <div className="col-md-3 mb-3">
                  <label>PAN Number</label>

                  <input
                    type="text"
                    name="panNo"
                    value={basicForm.panNo}
                    onChange={handleChange}
                    className="form-control custom-input"
                  />
                </div>

                <div className="col-md-3 mb-3">
                  <label>EPF Number</label>

                  <input
                    type="text"
                    name="epfNo"
                    value={basicForm.epfNo}
                    onChange={handleChange}
                    className="form-control custom-input"
                  />
                </div>

                <div className="col-md-3 mb-3">
                  <label>ESIC Number</label>

                  <input
                    type="text"
                    name="esicNo"
                    value={basicForm.esicNo}
                    onChange={handleChange}
                    className="form-control custom-input"
                  />
                </div>

              </div>

            </div>

            {/* ADDRESS */}

            <div className="section-box">

              <h5 className="mini-title">
                Address Information
              </h5>

              <div className="row">

                <div className="col-md-4 mb-3">
                  <label>Present Address</label>

                  <textarea
                    name="presentAddress"
                    value={basicForm.presentAddress}
                    onChange={handleChange}
                    className="form-control custom-input"
                  />
                </div>

                <div className="col-md-4 mb-3">
                  <label>Permanent Address</label>

                  <textarea
                    name="permanentAddress"
                    value={basicForm.permanentAddress}
                    onChange={handleChange}
                    className="form-control custom-input"
                  />
                </div>

                <div className="col-md-4 mb-3">
                  <label>Previous Address</label>

                  <textarea
                    name="previousAddress"
                    value={basicForm.previousAddress}
                    onChange={handleChange}
                    className="form-control custom-input"
                  />
                </div>

              </div>

            </div>

            {/* BANK */}

            <div className="section-box">

              <h5 className="mini-title">
                Bank Information
              </h5>

              <div className="row">

                <div className="col-md-4 mb-3">
                  <label>Bank Name</label>

                  <input
                    type="text"
                    name="bankName"
                    value={basicForm.bankName}
                    onChange={handleChange}
                    className="form-control custom-input"
                  />
                </div>

                <div className="col-md-4 mb-3">
                  <label>Account Number</label>

                  <input
                    type="text"
                    name="bankAccountNo"
                    value={basicForm.bankAccountNo}
                    onChange={handleChange}
                    className="form-control custom-input"
                  />
                </div>

                <div className="col-md-4 mb-3">
                  <label>IFSC Code</label>

                  <input
                    type="text"
                    name="ifscCode"
                    value={basicForm.ifscCode}
                    onChange={handleChange}
                    className="form-control custom-input"
                  />
                </div>

              </div>

            </div>

            {/* PROFESSIONAL */}

            <div className="section-box">

              <h5 className="mini-title">
                Professional Information
              </h5>

              <div className="row">

                <div className="col-md-6 mb-3">
                  <label>Skill Type ID</label>

                  <input
                    type="text"
                    name="skillTypeId"
                    value={basicForm.skillTypeId}
                    onChange={handleChange}
                    className="form-control custom-input"
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label>Designation ID</label>

                  <input
                    type="text"
                    name="desigId"
                    value={basicForm.desigId}
                    onChange={handleChange}
                    className="form-control custom-input"
                  />
                </div>

              </div>

            </div>

            {/* BUTTON */}

            <div className="text-center mt-4">

              <button
                className="save-btn"
                onClick={saveBasic}
              >
                <FaSave />
                Save Employee
              </button>

            </div>

          </div>

        );

      // ================= EDUCATION =================

      case "Education Details":

        // ================= EDUCATION COLUMNS =================

        const educationColumns = [

          {
            name: "Education",
            selector: (row) => row.education,
            width: "18%",
          },
          {
            name: "University",
            selector: (row) => row.university,
            width: "20%",
          },
          {
            name: "Year",
            selector: (row) => row.yop,
            width: "12%",
          },
          {
            name: "Subject",
            selector: (row) => row.subject,
            width: "18%",
          },
          {
            name: "Percentage",
            selector: (row) => row.percentage,
            width: "14%",
          },
          {
            name: "Action",
            selector: (row) => row.action,
            width: "10%",
            align: "text-center",
          },

        ];

        // ================= MAP EDUCATION ROWS =================

        const mapEducationData = () => {

          return educationRows.map((row) => ({

            education: (
              <input
                type="text"
                className="custom-input"
                value={row.education}
                onChange={(e) =>
                  handleEducationRowChange(row.tempId, "education", e.target.value)
                }
                placeholder="e.g. B.Tech"
              />
            ),

            university: (
              <input
                type="text"
                className="custom-input"
                value={row.university}
                onChange={(e) =>
                  handleEducationRowChange(row.tempId, "university", e.target.value)
                }
                placeholder="University"
              />
            ),

            yop: (
              <input
                type="text"
                className="custom-input"
                value={row.yop}
                onChange={(e) =>
                  handleEducationRowChange(row.tempId, "yop", e.target.value)
                }
                placeholder="2020"
              />
            ),

            subject: (
              <input
                type="text"
                className="custom-input"
                value={row.subject}
                onChange={(e) =>
                  handleEducationRowChange(row.tempId, "subject", e.target.value)
                }
                placeholder="Subject"
              />
            ),

            percentage: (
              <input
                type="text"
                className="custom-input"
                value={row.percentage}
                onChange={(e) =>
                  handleEducationRowChange(row.tempId, "percentage", e.target.value)
                }
                placeholder="78.5"
              />
            ),

            action: (
              <button
                className="reset-btn"
                style={{ padding: "6px 12px" }}
                onClick={() => removeEducationRow(row.tempId, row.educationId)}
              >
                Remove
              </button>
            ),

          }));

        };

        return (

          <div className="glass-card">

            <div
              className="section-header"
              style={{ justifyContent: "space-between" }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <FaGraduationCap />
                <h4>Education Details</h4>
              </div>

              <button
                className="add-btn"
                onClick={addEducationRow}
                style={{ marginBottom: 0 }}
                title="Add Row"
              >
                +
              </button>
            </div>

            {educationRows.length === 0 ? (

              <p className="empty-text">
                No education rows yet. Click "+ Add Row" to start.
              </p>

            ) : (

              <>

                <Datatable
                  columns={educationColumns}
                  data={mapEducationData()}
                />

                <div className="text-center mt-4">

                  <button className="save-btn" onClick={saveAllEducation}>
                    <FaSave />
                    {" "}Submit All
                  </button>

                </div>

              </>

            )}

          </div>

        );

      // ================= EXPERIENCE =================

      case "Experience Details":

        return (

          <div className="glass-card">

            <h4>
              Experience Details
            </h4>

            <button
              className="save-btn mt-3"
              disabled={!contractEmpId}
            >
              + Add Experience
            </button>

          </div>

        );

      // ================= FAMILY =================

      case "Family Details":

        return (

          <div className="glass-card">

            <h4>
              Family Details
            </h4>

            <button
              className="save-btn mt-3"
              disabled={!contractEmpId}
            >
              + Add Family
            </button>

          </div>

        );

      // ================= SOCIAL =================

      case "Social Details":

        return (

          <div className="glass-card">

            <h4>
              Social Details
            </h4>

            <button
              className="save-btn mt-3"
              disabled={!contractEmpId}
            >
              + Add Social
            </button>

          </div>

        );

      // ================= FOREIGN =================

      case "Foreign Employee Details":

        return (

          <div className="glass-card">

            <h4>
              Foreign Employee Details
            </h4>

            <button
              className="save-btn mt-3"
              disabled={!contractEmpId}
            >
              + Add Foreign
            </button>

          </div>

        );

      default:

        return null;

    }

  };

  // ================= SIDEBAR =================

  const sections = [

    {
      name: "Basic Information",
      icon: <FaUser />
    },

    {
      name: "Education Details",
      icon: <FaGraduationCap />
    },

    {
      name: "Experience Details",
      icon: <FaBriefcase />
    },

    {
      name: "Family Details",
      icon: <FaUsers />
    },

    {
      name: "Social Details",
      icon: <FaShareAlt />
    },

    {
      name: "Foreign Employee Details",
      icon: <FaGlobe />
    },

  ];

  // ================= RETURN =================

  return (

    <>

      <Navbar />

      <div className="employee-page">

        {/* HEADER */}

        <div className="employee-header">

          <div className="header-left">

            <h1 className="employee-title">
              Contract Employee Management
            </h1>

            <p className="employee-subtitle">
              Manage all employee details in one place
            </p>

          </div>

        </div>

        {/* MAIN */}

        <div className="container-fluid">

          <div className="row">

            {/* SIDEBAR */}

            <div className="col-md-3">

              <div className="sidebar-glass">

                {

                  sections.map((sec) => (

                    <button
                      key={sec.name}
                      className={`sidebar-btn ${
                        activeSection === sec.name
                          ? "active-sidebar"
                          : ""
                      }`}
                      onClick={() => setActiveSection(sec.name)}
                      disabled={
                        !contractEmpId &&
                        sec.name !== "Basic Information"
                      }
                    >

                      <span className="sidebar-icon">
                        {sec.icon}
                      </span>

                      {sec.name}

                    </button>

                  ))

                }

              </div>

            </div>

            {/* CONTENT */}

            <div className="col-md-9">

              {renderSection()}

            </div>

          </div>

        </div>

      </div>

    </>

  );

};

export default EmployeeAddEdit;