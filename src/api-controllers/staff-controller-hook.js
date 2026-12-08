import { useAxiosInterceptor } from '../axios/axios-interceptors';

// https://stackoverflow.com/questions/75319009/how-to-use-hooks-within-function-in-react-js
const useStaffController = () => {
    const { xhrAxios } = useAxiosInterceptor();

    const register = async (signal, data) => {
        return await xhrAxios.post('/staff/register', data, {signal});
    }
    
    const resetPassword = async (data) => {
        return await xhrAxios.post(`/staff/pw/reset`, data);
    }
    
    const updatePassword = async (signal, data) => {
        return await xhrAxios.put(`/staff/profile/pw/update`, data, {signal});
    }
    
    const markEmailForUpdate = async (signal, data) => {
        return await xhrAxios.put(`/staff/profile/email/update`, data, {signal});
    }
    
    const dashboard = async (signal) => {
        return await xhrAxios.get(`/staff/dashboard`, {signal});
    }

    const findByIdWithAuths = async (signal, id) => {
        return await xhrAxios.get(`/staff/profile/search/${id}`, {signal});
    }
    
    const status = async (signal, data) => {
        return await xhrAxios.put(`/staff/status`, data, {signal});
    }
    
    const activeStaffPageInit = async (signal, pageSize) => {
        return await xhrAxios.get(`/staff/active/init/${pageSize}`, {signal});
    }
    
    const paginateFetch = async (signal, data) => {
        return await xhrAxios.get(`/staff/search/page/${data.page}`, {
            params: {
                pageSize: data.pageSize, status: data.userStatus, page: data.page
            }
        }, {signal});
    }
    
    const staffSearch = async (signal, data) => {
        return await xhrAxios.get(`/staff/query`, {
            params: {
                str: data.inputValue, status: data.userStatus
            }
        }, {signal});
    }

    const updateRoles = async (signal, data) => {
        return await xhrAxios.put('/staff/roles/update', data, {signal});
    }

    // get authorities to use in registering new users
    const getAuths = async (signal) => {
        return await xhrAxios.get(`/staff/auths`, {signal});
    }

    const updateTermsAndAgreement = async (signal, data) => {
        return await xhrAxios.post('/terms/update', data, {signal});
    };

    return {
        register,
        resetPassword,
        updatePassword,
        markEmailForUpdate,
        dashboard,
        findByIdWithAuths,
        status,
        activeStaffPageInit,
        paginateFetch,
        staffSearch,
        updateRoles,
        getAuths,
        updateTermsAndAgreement,
    }
}

export default useStaffController;