import { use, useState } from "react";
import { useParams } from "react-router-dom";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const MCQEvaluation = () => {
    var { id } = useParams();
    id = id.replace('test_id = ', '');
    console.log(id);

    const [results, setResults] = useState([]);

    const get_evaluation_report = async (id) => {
        const response = await fetch(`http://127.0.0.1:8000/get_mcq_tests_report/${id}`);
        const data = await response.json();
        setResults(data.report);
    }

    useEffect(() => {
        // Fetch evaluation report using the id
        get_evaluation_report(id);
    }, []);
    return (
        <div>

            {/* Render the evaluation report here */}

            <ul className="list bg-base-100 rounded-box shadow-md">

                <li className="p-4 pb-2 text-xs opacity-60 tracking-wide"><h1>MCQ Evaluation Report for Test ID: {id}</h1></li>

                {
                    results.map((result, index) => (
                        <li className="list-row">
                            {/* <div><img className="size-10 rounded-box" src="https://img.daisyui.com/images/profile/demo/1@94.webp" /></div> */}
                            <div>
                                <div>Student id - {result.student_id}</div>
                                <div className="text-xs uppercase font-semibold opacity-60">Score</div>
                            </div>
                            <p className="list-col-wrap text-xs">
                                {result.score}
                            </p>
                    
                        </li>
                    ))
                }


            </ul>
        </div>
    );
}

export default MCQEvaluation;
