import Axios from 'axios';

const axios = Axios.create({
  // baseURL is optional because we’ll proxy /api to the server during dev
});

export default axios;
