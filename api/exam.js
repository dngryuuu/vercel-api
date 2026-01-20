import axios from 'axios';
import https from 'https';
const agent = new https.Agent({  
  rejectUnauthorized: false
});
export default async function exam(req, res) {
    const requestData = await req.body;
    const response = await axios.get('https://sinhvien1.tlu.edu.vn/education/api/semestersubjectexamroom/getListRoomByStudentByLoginUser/12/48/1',{headers : requestData,httpsAgent: agent});
    res.json(response.data)
}
