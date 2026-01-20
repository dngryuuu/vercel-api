import axios from 'axios';
import https from 'https';
const agent = new https.Agent({  
  rejectUnauthorized: false
});
export default async function grade(req, res) {
    const requestData = await req.body;
    const response = await axios.get('https://sinhvien1.tlu.edu.vn/education/api/studentsubjectmark/getListMarkDetailStudent',{headers : requestData,httpsAgent: agent});
    const responsed = await axios.get('https://sinhvien1.tlu.edu.vn/education/api/studentsummarymark/getbystudent',{headers : requestData,httpsAgent: agent});
    var resp = []
    resp.push(response.data)
    resp.push(responsed.data)
    res.json(resp)
}
