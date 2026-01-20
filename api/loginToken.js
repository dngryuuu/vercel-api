import axios from 'axios';
import https from 'https';
const agent = new https.Agent({  
  rejectUnauthorized: false
});
export default async function handler(req, res) {
    try{
    const requestData = req.body;
    const mainHeaders = {
        'Content-Type': 'application/json',
        'User-Agent': 'Mozilla/5.0 (Winzzdows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/135.0.0.0 Safari/537.36',
        'Origin': 'https://sinhvien1.tlu.edu.vn',
        'Referer': 'https://sinhvien1.tlu.edu.vn/',
        'withCredentials': true
      };
    const response = await axios.post('https://sinhvien1.tlu.edu.vn/education/oauth/token', requestData,{headers : mainHeaders,httpsAgent: agent});
    res.json(response.data)
    } catch (error) {res.json(error)}
}
