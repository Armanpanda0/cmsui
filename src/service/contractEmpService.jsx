// src/service/contractEmpService.jsx
import axios from "axios";
import config from "../environment/config";

const API_URL = config.API_URL;

// ================= CONTRACT EMPLOYEE =================

export const getContractEmpList = async () => {
    try {
        const response = await axios.get(
            `${API_URL}api/contractEmp/get-all-employee`
        );
        return response.data;
    } catch (error) {
        console.error("Error fetching contract employees", error);
        throw error;
    }
};

export const deleteContractEmployee = async (contractEmpId) => {
    try {
        await axios.delete(
            `${API_URL}api/contractEmp/delete/${contractEmpId}`
        );
    } catch (error) {
        console.error("Error deleting contract employee", error);
        throw error;
    }
};

// ================= EXPERIENCE API CALLS =================

// Get experience by employee ID
export const getExperienceByEmpId = async (contractEmpId) => {
    try {
        const response = await axios.get(
            `${API_URL}api/experience/get-by-emp/${contractEmpId}`
        );
        return response;
    } catch (error) {
        console.error('Error fetching experience:', error);
        throw error;
    }
};

// Save all experience records
export const saveAllExperience = async (experienceList) => {
    try {
        const response = await axios.post(
            `${API_URL}api/experience/save-all`,
            experienceList
        );
        return response;
    } catch (error) {
        console.error('Error saving experience:', error);
        throw error;
    }
};

// Delete experience by ID
export const deleteExperience = async (experienceId) => {
    try {
        const response = await axios.delete(
            `${API_URL}api/experience/delete/${experienceId}`
        );
        return response;
    } catch (error) {
        console.error('Error deleting experience:', error);
        throw error;
    }
};


// ================= Family API CALLS =================
// Get family details by employee ID
export const getFamilyByEmpId = async (contractEmpId) => {
    try {
        const response = await axios.get(
            `${API_URL}api/family/get-by-emp/${contractEmpId}`
        );
        return response;
    } catch (error) {
        console.error('Error fetching family details:', error);
        throw error;
    }
};

// Save all family records
export const saveAllFamily = async (familyList) => {
    try {
        const response = await axios.post(
            `${API_URL}api/family/save-all`,
            familyList
        );
        return response;
    } catch (error) {
        console.error('Error saving family details:', error);
        throw error;
    }
};

// Delete family record by ID
export const deleteFamily = async (familyId) => {
    try {
        const response = await axios.delete(
            `${API_URL}api/family/delete/${familyId}`
        );
        return response;
    } catch (error) {
        console.error('Error deleting family details:', error);
        throw error;
    }
};