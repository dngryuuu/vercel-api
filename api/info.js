import axios from 'axios';
import https from 'https';
const agent = new https.Agent({  
  rejectUnauthorized: false
});
export default async function info(req, res) {
    const requestData = req.body;
    const response = await axios.get('https://sinhvien1.tlu.edu.vn/education/api/users/getCurrentUser',{headers : requestData,httpsAgent: agent});
    res.json(response.data)
}