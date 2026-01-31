import axios from 'axios';
import https from 'https';
const agent = new https.Agent({  
  rejectUnauthorized: false
});
export default async function exam(req, res) {
    const requestData = await req.body;
    const semester = await axios.get('https://sinhvien1.tlu.edu.vn/education/api/semester/semester_info',{headers : requestData,httpsAgent: agent})
    const semesterid = semester.data.id
    const semester_info = await axios.get(`https://sinhvien1.tlu.edu.vn/education/api/registerperiod/find/${semesterid}`,{headers : requestData,httpsAgent: agent});
    const info_id = semester_info.data[2].id
    const response = await axios.get(`https://sinhvien1.tlu.edu.vn/education/api/semestersubjectexamroom/getListRoomByStudentByLoginUser/${semesterid}/${info_id}/1`,{headers : requestData,httpsAgent: agent});
    res.json(response.data)
}
