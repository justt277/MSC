import { useState, useEffect } from "react";
import { getReport } from "../API/reportApi.js";


function ReportPage () {
    const [report, setReport] = useState([]);

    const fetchReport = async () => {
        try {
            const res = await getReport()
            setReport(res.data.Report)
        }catch (error) {
            console.log(error);
        }
    }  

    useEffect(() => {
        fetchReport();
    },[]);

    return(
        <div>
            <table>
                <thead>
                    <tr>
                        <th>Song Name</th>
                        <th>Artist R.Name</th>
                        <th>Artist N.Name</th>
                        <th>Age</th>
                        <th>nationality</th>
                        <th>Gender</th>
                        <th>Genre</th>
                        <th>Released_Date</th>
                        <th>Producer</th>
                    </tr>
                </thead>
                <tbody>
                    {report.map((r) => (
                        <tr key={r._id}>
                            <td>{r.song?.name}</td>
                            <td>{r.artist?.real_name}</td>
                            <td>{r.artist?.nickname}</td>
                            <td>{r.artist?.age}</td>
                            <td>{r.artist?.nationality}</td>
                            <td>{r.artist?.gender}</td>
                            <td>{r.artist?.genre}</td>
                            <td>{r.song?.released_date}</td>
                            <td>{r.producer?.name}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default ReportPage;