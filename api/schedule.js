import axios from 'axios';
import https from 'https';
const agent = new https.Agent({  
  rejectUnauthorized: false
});
export default async function schedule(req, res) {
    const requestData = await req.body;
    const semester = await axios.get('https://sinhvien1.tlu.edu.vn/education/api/semester/semester_info',{headers : requestData,httpsAgent: agent})
    const semesterid = semester.data.id
    const response = await axios.get(`https://sinhvien1.tlu.edu.vn/education/api/StudentCourseSubject/studentLoginUser/${semesterid}`,{headers : requestData,httpsAgent: agent});
    console.log(response.data)
    res.json(response.data)
}
