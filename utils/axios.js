const axios = require("axios");

const axiosService = {};

axiosService.get = async (url, options) => {
    try {
        const response = await axios.get(url, options);
        console.log("get_response", response);
        return response;
    } catch (error) {
        console.log(`Axios Error: ${error}`);
        throw new Error(`Axios Error: ${error.message}`);
    }
};

axiosService.post = async (url, data, config) => {
    try {
        const response = await axios.post(url, data, config);
        console.log("post_response", response);
        return response;
    } catch (error) {
        console.log(`Axios Error: ${error}`);
        throw new Error(`Axios Error: ${error.message}`);
    }
};

axiosService.put = async (url, data, config) => {
    try {
        const response = await axios.put(url, data, config);
        console.log("put_response", response);
        return response;
    } catch (error) {
        console.log(`Axios Error: ${error}`);
        throw new Error(`Axios Error: ${error.message}`);
    }
};

module.exports = axiosService;
