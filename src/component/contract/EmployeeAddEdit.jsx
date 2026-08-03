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
import { 
  deleteExperience, 
  getExperienceByEmpId,
  saveAllExperience as saveAllExperienceApi,
  getFamilyByEmpId,
  saveAllFamily as saveAllFamilyApi,
  deleteFamily
} from "../../service/contractEmpService";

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

  // ================= EDUCATION STATE =================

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

  // ================= EXPERIENCE STATE (MOVED TO TOP LEVEL) =================

  const [experienceList, setExperienceList] = useState([]);
  const [isSavingExperience, setIsSavingExperience] = useState(false);
  const [categoryList, setCategoryList] = useState([]);

  // ================= EMPTY EXPERIENCE ROW =================
  const emptyExperienceRow = () => ({
    tempId: `exp-${Date.now()}-${Math.random()}`,
    experienceId: null,
    companyName: "",
    fromDate: "",
    toDate: "",
    categoryId: "",
    currentlyWorking: false,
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

  // ================= FETCH EDUCATION =================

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

  // ================= FETCH EXPERIENCE LIST =================

  const fetchExperienceList = async () => {
    if (!contractEmpId) return;
    try {
      const response = await getExperienceByEmpId(contractEmpId);
      if (response.data) {
        const rowsWithTempId = response.data.map((row) => ({
          tempId: `exp-existing-${row.experienceId}`,
          experienceId: row.experienceId,
          companyName: row.companyName || "",
          fromDate: row.fromDate?.split("T")[0] || "",
          toDate: row.toDate?.split("T")[0] || "",
          categoryId: row.categoryId || "",
          currentlyWorking: row.toDate === null || false,
        }));
        setExperienceList(rowsWithTempId);
      }
    } catch (error) {
      console.error('Error fetching experience:', error);
    }
  };

  // ================= FETCH CATEGORIES =================

  const fetchCategories = async () => {
    try {
      setCategoryList([
        { categoryId: 1, categoryName: 'Software Engineer' },
        { categoryId: 2, categoryName: 'Senior Developer' },
        { categoryId: 3, categoryName: 'Team Lead' },
        { categoryId: 4, categoryName: 'Project Manager' },
        { categoryId: 5, categoryName: 'Designer' },
        { categoryId: 6, categoryName: 'QA Engineer' },
        { categoryId: 7, categoryName: 'DevOps Engineer' },
      ]);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  // ================= USE EFFECTS =================

  useEffect(() => {
    if (contractEmpId) {
      fetchEducationList();
      fetchExperienceList();
      fetchCategories();
    }
  }, [contractEmpId]);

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
        await Swal.fire({
          icon: "success",
          title: "Updated!",
          text: "Employee details updated successfully.",
          confirmButtonColor: "#4338ca",
        });
      } else {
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

  // ================= EDUCATION HANDLERS =================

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

  // ================= EXPERIENCE HANDLERS =================

  // ADD EXPERIENCE ROW
  const addExperienceRow = () => {
    setExperienceList([...experienceList, emptyExperienceRow()]);
  };

  // HANDLE EXPERIENCE CHANGE
  const handleExperienceChange = (tempId, field, value) => {
    setExperienceList(
      experienceList.map((row) =>
        row.tempId === tempId ? { ...row, [field]: value } : row
      )
    );
  };

  // REMOVE EXPERIENCE ROW
  const removeExperienceRow = async (tempId, experienceId) => {
    if (experienceId) {
      const confirmResult = await Swal.fire({
        icon: "warning",
        title: "Delete this experience record?",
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
        await deleteExperience(experienceId);
        await fetchExperienceList();
        return;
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

    setExperienceList(experienceList.filter((row) => row.tempId !== tempId));
  };

  // SAVE ALL EXPERIENCE
  const saveAllExperience = async () => {
    // Validation
    const isValid = experienceList.every(exp => 
      exp.companyName && exp.fromDate && exp.categoryId
    );

    if (!isValid) {
      await Swal.fire({
        icon: 'warning',
        title: 'Incomplete Data',
        text: 'Please fill all required fields (Company Name, From Date, Category)',
        confirmButtonColor: '#4338ca'
      });
      return;
    }

    const confirmResult = await Swal.fire({
      icon: "question",
      title: "Save all experience records?",
      text: `This will save ${experienceList.length} record(s) to the database.`,
      showCancelButton: true,
      confirmButtonText: "Yes, save all",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#4338ca",
      cancelButtonColor: "#94a3b8",
    });

    if (!confirmResult.isConfirmed) {
      return;
    }

    setIsSavingExperience(true);

    try {
      const payload = experienceList.map((row) => ({
        ...(row.experienceId ? { experienceId: row.experienceId } : {}),
        contractEmpId: contractEmpId,
        companyName: row.companyName,
        fromDate: row.fromDate,
        toDate: row.currentlyWorking ? null : row.toDate,
        categoryId: row.categoryId,
        isActive: 1
      }));

      const response = await saveAllExperienceApi(payload);
      
      if (response.status === 200 || response.status === 201) {
        await Swal.fire({
          icon: 'success',
          title: 'Saved!',
          text: 'All experience records saved successfully.',
          confirmButtonColor: '#4338ca'
        });
        await fetchExperienceList();
      }
    } catch (error) {
      console.error('Error saving experience:', error);
      Swal.fire({
        icon: 'error',
        title: 'Save Failed',
        text: error.message || 'Failed to save experience details',
        confirmButtonColor: '#dc2626'
      });
    } finally {
      setIsSavingExperience(false);
    }
  };

  // ================= ***********FAMILY STATE************* =================

const [familyList, setFamilyList] = useState([]);
const [isSavingFamily, setIsSavingFamily] = useState(false);

const emptyFamilyRow = () => ({
  tempId: `fam-${Date.now()}-${Math.random()}`,
  familyId: null,
  familyName: "",
  contactNo: "",
  relation: "",
  age: "",
  maritalStatus: "",
  occupationalDetails: "",
});

// ================= FETCH FAMILY LIST =================

const fetchFamilyList = async () => {
  if (!contractEmpId) return;
  try {
    const response = await getFamilyByEmpId(contractEmpId);
    if (response.data) {
      const rowsWithTempId = response.data.map((row) => ({
        tempId: `fam-existing-${row.familyId}`,
        familyId: row.familyId,
        familyName: row.familyName || "",
        contactNo: row.contactNo || "",
        relation: row.relation || "",
        age: row.age ?? "",
        maritalStatus: row.maritalStatus || "",
        occupationalDetails: row.occupationalDetails || "",
      }));
      setFamilyList(rowsWithTempId);
    }
  } catch (error) {
    console.error('Error fetching family details:', error);
  }
};

// ================= FAMILY HANDLERS =================

const addFamilyRow = () => {
  setFamilyList([...familyList, emptyFamilyRow()]);
};

const handleFamilyChange = (tempId, field, value) => {
  setFamilyList(
    familyList.map((row) =>
      row.tempId === tempId ? { ...row, [field]: value } : row
    )
  );
};

const removeFamilyRow = async (tempId, familyId) => {
  if (familyId) {
    const confirmResult = await Swal.fire({
      icon: "warning",
      title: "Delete this family record?",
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
      await deleteFamily(familyId);
      await fetchFamilyList();
      return;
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

  setFamilyList(familyList.filter((row) => row.tempId !== tempId));
};

const saveAllFamily = async () => {
  if (familyList.length === 0) {
    Swal.fire({
      icon: "info",
      title: "Nothing to save",
      text: "Add at least one family row first.",
      confirmButtonColor: "#4338ca",
    });
    return;
  }

  const isValid = familyList.every(
    (row) => row.familyName && row.relation
  );

  if (!isValid) {
    await Swal.fire({
      icon: 'warning',
      title: 'Incomplete Data',
      text: 'Please fill all required fields (Name, Relation)',
      confirmButtonColor: '#4338ca'
    });
    return;
  }

  const confirmResult = await Swal.fire({
    icon: "question",
    title: "Save all family records?",
    text: `This will save ${familyList.length} record(s) to the database.`,
    showCancelButton: true,
    confirmButtonText: "Yes, save all",
    cancelButtonText: "Cancel",
    confirmButtonColor: "#4338ca",
    cancelButtonColor: "#94a3b8",
  });

  if (!confirmResult.isConfirmed) {
    return;
  }

  setIsSavingFamily(true);

  try {
    const payload = familyList.map((row) => ({
      ...(row.familyId ? { familyId: row.familyId } : {}),
      contractEmpId: contractEmpId,
      familyName: row.familyName,
      contactNo: row.contactNo,
      relation: row.relation,
      age: row.age ? parseInt(row.age, 10) : null,
      maritalStatus: row.maritalStatus,
      occupationalDetails: row.occupationalDetails,
      isActive: 1,
    }));

    const response = await saveAllFamilyApi(payload);

    if (response.status === 200 || response.status === 201) {
      await Swal.fire({
        icon: 'success',
        title: 'Saved!',
        text: 'All family records saved successfully.',
        confirmButtonColor: '#4338ca'
      });
      await fetchFamilyList();
    }
  } catch (error) {
    console.error('Error saving family details:', error);
    Swal.fire({
      icon: 'error',
      title: 'Save Failed',
      text: error.message || 'Failed to save family details',
      confirmButtonColor: '#dc2626'
    });
  } finally {
    setIsSavingFamily(false);
  }
};
  // ================= RENDER SECTION =================

  const renderSection = () => {

    switch (activeSection) {

      // ================= BASIC INFORMATION =================

      case "Basic Information":
        return (
          <div className="glass-card">
            <div className="section-header">
              <FaUser />
              <h4>Employee Basic Information</h4>
            </div>

            {/* PERSONAL INFORMATION */}
            <div className="section-box">
              <h5 className="mini-title">Personal Information</h5>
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
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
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
                    <option value="">Select Status</option>
                    <option value="Single">Single</option>
                    <option value="Married">Married</option>
                  </select>
                </div>
              </div>
            </div>

            {/* GOVERNMENT DETAILS */}
            <div className="section-box">
              <h5 className="mini-title">Government Details</h5>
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

            {/* ADDRESS INFORMATION */}
            <div className="section-box">
              <h5 className="mini-title">Address Information</h5>
              <div className="row">
                <div className="col-md-4 mb-3">
                  <label>Present Address</label>
                  <textarea
                    name="presentAddress"
                    value={basicForm.presentAddress}
                    onChange={handleChange}
                    className="form-control custom-input"
                    rows="2"
                  />
                </div>

                <div className="col-md-4 mb-3">
                  <label>Permanent Address</label>
                  <textarea
                    name="permanentAddress"
                    value={basicForm.permanentAddress}
                    onChange={handleChange}
                    className="form-control custom-input"
                    rows="2"
                  />
                </div>

                <div className="col-md-4 mb-3">
                  <label>Previous Address</label>
                  <textarea
                    name="previousAddress"
                    value={basicForm.previousAddress}
                    onChange={handleChange}
                    className="form-control custom-input"
                    rows="2"
                  />
                </div>
              </div>
            </div>

            {/* BANK INFORMATION */}
            <div className="section-box">
              <h5 className="mini-title">Bank Information</h5>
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

            {/* PROFESSIONAL INFORMATION */}
            <div className="section-box">
              <h5 className="mini-title">Professional Information</h5>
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

            {/* SAVE BUTTON */}
            <div className="text-center mt-4">
              <button className="save-btn" onClick={saveBasic}>
                <FaSave /> Save Employee
              </button>
            </div>
          </div>
        );

      // ================= EDUCATION =================

      case "Education Details":
        const educationColumns = [
          { name: "Education", selector: (row) => row.education, width: "18%" },
          { name: "University", selector: (row) => row.university, width: "20%" },
          { name: "Year", selector: (row) => row.yop, width: "12%" },
          { name: "Subject", selector: (row) => row.subject, width: "18%" },
          { name: "Percentage", selector: (row) => row.percentage, width: "14%" },
          { name: "Action", selector: (row) => row.action, width: "10%", align: "text-center" },
        ];

        const mapEducationData = () => {
          return educationRows.map((row) => ({
            education: (
              <input
                type="text"
                className="custom-input"
                value={row.education}
                onChange={(e) => handleEducationRowChange(row.tempId, "education", e.target.value)}
                placeholder="e.g. B.Tech"
              />
            ),
            university: (
              <input
                type="text"
                className="custom-input"
                value={row.university}
                onChange={(e) => handleEducationRowChange(row.tempId, "university", e.target.value)}
                placeholder="University"
              />
            ),
            yop: (
              <input
                type="text"
                className="custom-input"
                value={row.yop}
                onChange={(e) => handleEducationRowChange(row.tempId, "yop", e.target.value)}
                placeholder="2020"
              />
            ),
            subject: (
              <input
                type="text"
                className="custom-input"
                value={row.subject}
                onChange={(e) => handleEducationRowChange(row.tempId, "subject", e.target.value)}
                placeholder="Subject"
              />
            ),
            percentage: (
              <input
                type="text"
                className="custom-input"
                value={row.percentage}
                onChange={(e) => handleEducationRowChange(row.tempId, "percentage", e.target.value)}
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
            <div className="section-header" style={{ justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <FaGraduationCap />
                <h4>Education Details</h4>
              </div>
              <button className="add-btn" onClick={addEducationRow} style={{ marginBottom: 0 }} title="Add Row">
                +
              </button>
            </div>

            {educationRows.length === 0 ? (
              <p className="empty-text">No education rows yet. Click "+ Add Row" to start.</p>
            ) : (
              <>
                <Datatable columns={educationColumns} data={mapEducationData()} />
                <div className="text-center mt-4">
                  <button className="save-btn" onClick={saveAllEducation}>
                    <FaSave /> Submit All
                  </button>
                </div>
              </>
            )}
          </div>
        );

      // ================= EXPERIENCE =================

      case "Experience Details":
        const experienceColumns = [
          { name: "Company Name", selector: (row) => row.companyName, width: "25%" },
          { name: "Designation", selector: (row) => row.designation, width: "20%" },
          { name: "From Date", selector: (row) => row.fromDate, width: "15%" },
          { name: "To Date", selector: (row) => row.toDate, width: "15%" },
          { name: "Action", selector: (row) => row.action, width: "15%", align: "text-center" },
        ];

        const mapExperienceData = () => {
          return experienceList.map((row) => ({
            companyName: (
              <input
                type="text"
                className="custom-input"
                value={row.companyName}
                onChange={(e) => handleExperienceChange(row.tempId, "companyName", e.target.value)}
                placeholder="e.g. Google"
              />
            ),
            designation: (
              <select
                className="custom-input"
                value={row.categoryId || ''}
                onChange={(e) => handleExperienceChange(row.tempId, "categoryId", e.target.value)}
              >
                <option value="">Select</option>
                <option value="1">Software Engineer</option>
                <option value="2">Senior Developer</option>
                <option value="3">Team Lead</option>
                <option value="4">Project Manager</option>
                <option value="5">Designer</option>
                <option value="6">QA Engineer</option>
                <option value="7">DevOps Engineer</option>
              </select>
            ),
            fromDate: (
              <input
                type="date"
                className="custom-input"
                value={row.fromDate || ''}
                onChange={(e) => handleExperienceChange(row.tempId, "fromDate", e.target.value)}
              />
            ),
            toDate: (
              <input
                type="date"
                className="custom-input"
                value={row.toDate || ''}
                onChange={(e) => handleExperienceChange(row.tempId, "toDate", e.target.value)}
                disabled={row.currentlyWorking}
              />
            ),
            action: (
              <div className="d-flex gap-2 align-items-center justify-content-center">
                <button
                  className="reset-btn"
                  style={{ padding: "4px 10px", fontSize: "12px" }}
                  onClick={() => removeExperienceRow(row.tempId, row.experienceId)}
                >
                  Remove
                </button>
                <div className="form-check">
                  <input
                    type="checkbox"
                    className="form-check-input"
                    id={`currentlyWorking-${row.tempId}`}
                    checked={row.currentlyWorking || false}
                    onChange={(e) => {
                      handleExperienceChange(row.tempId, 'currentlyWorking', e.target.checked);
                      if (e.target.checked) {
                        handleExperienceChange(row.tempId, 'toDate', '');
                      }
                    }}
                  />
                  <label className="form-check-label text-white" htmlFor={`currentlyWorking-${row.tempId}`}>
                    Current
                  </label>
                </div>
              </div>
            ),
          }));
        };

        return (
          <div className="glass-card">
            <div className="section-header" style={{ justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <FaBriefcase />
                <h4>Experience Details</h4>
              </div>
              <button 
                className="add-btn" 
                onClick={addExperienceRow} 
                style={{ marginBottom: 0 }} 
                title="Add Row"
                disabled={!contractEmpId}
              >
                +
              </button>
            </div>

            {experienceList.length === 0 ? (
              <p className="empty-text">No experience rows yet. Click "+" to start.</p>
            ) : (
              <>
                <Datatable columns={experienceColumns} data={mapExperienceData()} />
                <div className="text-center mt-4">
                  <button className="save-btn" onClick={saveAllExperience} disabled={isSavingExperience}>
                    {isSavingExperience ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2"></span>
                        Saving...
                      </>
                    ) : (
                      <>
                        <FaSave /> Submit All
                      </>
                    )}
                  </button>
                </div>
              </>
            )}
          </div>
        );

      // ================= FAMILY =================


      
     // ================= FAMILY =================

case "Family Details":
  const familyColumns = [
    { name: "Name", selector: (row) => row.familyName, width: "18%" },
    { name: "Relation", selector: (row) => row.relation, width: "15%" },
    { name: "Age", selector: (row) => row.age, width: "10%" },
    { name: "Contact No", selector: (row) => row.contactNo, width: "15%" },
    { name: "Marital Status", selector: (row) => row.maritalStatus, width: "15%" },
    { name: "Occupation", selector: (row) => row.occupationalDetails, width: "17%" },
    { name: "Action", selector: (row) => row.action, width: "10%", align: "text-center" },
  ];

  const mapFamilyData = () => {
    return familyList.map((row) => ({
      familyName: (
        <input
          type="text"
          className="custom-input"
          value={row.familyName}
          onChange={(e) => handleFamilyChange(row.tempId, "familyName", e.target.value)}
          placeholder="Full Name"
        />
      ),
      relation: (
        <select
          className="custom-input"
          value={row.relation || ''}
          onChange={(e) => handleFamilyChange(row.tempId, "relation", e.target.value)}
        >
          <option value="">Select</option>
          <option value="Father">Father</option>
          <option value="Mother">Mother</option>
          <option value="Spouse">Spouse</option>
          <option value="Son">Son</option>
          <option value="Daughter">Daughter</option>
          <option value="Sibling">Sibling</option>
          <option value="Guardian">Guardian</option>
        </select>
      ),
      age: (
        <input
          type="number"
          className="custom-input"
          value={row.age}
          onChange={(e) => handleFamilyChange(row.tempId, "age", e.target.value)}
          placeholder="Age"
          min="0"
        />
      ),
      contactNo: (
        <input
          type="text"
          className="custom-input"
          value={row.contactNo}
          onChange={(e) => handleFamilyChange(row.tempId, "contactNo", e.target.value)}
          placeholder="Contact Number"
        />
      ),
      maritalStatus: (
        <select
          className="custom-input"
          value={row.maritalStatus || ''}
          onChange={(e) => handleFamilyChange(row.tempId, "maritalStatus", e.target.value)}
        >
          <option value="">Select</option>
          <option value="Single">Single</option>
          <option value="Married">Married</option>
          <option value="Widowed">Widowed</option>
          <option value="Divorced">Divorced</option>
        </select>
      ),
      occupationalDetails: (
        <input
          type="text"
          className="custom-input"
          value={row.occupationalDetails}
          onChange={(e) => handleFamilyChange(row.tempId, "occupationalDetails", e.target.value)}
          placeholder="Occupation"
        />
      ),
      action: (
        <button
          className="reset-btn"
          style={{ padding: "6px 12px" }}
          onClick={() => removeFamilyRow(row.tempId, row.familyId)}
        >
          Remove
        </button>
      ),
    }));
  };

  return (
    <div className="glass-card">
      <div className="section-header" style={{ justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <FaUsers />
          <h4>Family Details</h4>
        </div>
        <button
          className="add-btn"
          onClick={addFamilyRow}
          style={{ marginBottom: 0 }}
          title="Add Row"
          disabled={!contractEmpId}
        >
          +
        </button>
      </div>

      {familyList.length === 0 ? (
        <p className="empty-text">No family records yet. Click "+" to start.</p>
      ) : (
        <>
          <Datatable columns={familyColumns} data={mapFamilyData()} />
          <div className="text-center mt-4">
            <button className="save-btn" onClick={saveAllFamily} disabled={isSavingFamily}>
              {isSavingFamily ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2"></span>
                  Saving...
                </>
              ) : (
                <>
                  <FaSave /> Submit All
                </>
              )}
            </button>
          </div>
        </>
      )}
    </div>
  );

      // ================= SOCIAL =================

      case "Social Details":
        return (
          <div className="glass-card">
            <h4>Social Details</h4>
            <button className="save-btn mt-3" disabled={!contractEmpId}>
              + Add Social
            </button>
          </div>
        );

      // ================= FOREIGN =================

      case "Foreign Employee Details":
        return (
          <div className="glass-card">
            <h4>Foreign Employee Details</h4>
            <button className="save-btn mt-3" disabled={!contractEmpId}>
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
    { name: "Basic Information", icon: <FaUser /> },
    { name: "Education Details", icon: <FaGraduationCap /> },
    { name: "Experience Details", icon: <FaBriefcase /> },
    { name: "Family Details", icon: <FaUsers /> },
    { name: "Social Details", icon: <FaShareAlt /> },
    { name: "Foreign Employee Details", icon: <FaGlobe /> },
  ];

  // ================= RETURN =================

  return (
    <>
      <Navbar />
      <div className="employee-page">
        <div className="employee-header">
          <div className="header-left">
            <h1 className="employee-title">Contract Employee Management</h1>
            <p className="employee-subtitle">Manage all employee details in one place</p>
          </div>
        </div>

        <div className="container-fluid">
          <div className="row">
            <div className="col-md-3">
              <div className="sidebar-glass">
                {sections.map((sec) => (
                  <button
                    key={sec.name}
                    className={`sidebar-btn ${activeSection === sec.name ? "active-sidebar" : ""}`}
                    onClick={() => setActiveSection(sec.name)}
                    disabled={!contractEmpId && sec.name !== "Basic Information"}
                  >
                    <span className="sidebar-icon">{sec.icon}</span>
                    {sec.name}
                  </button>
                ))}
              </div>
            </div>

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