import { useEffect,useState } from 'react';
import { useParams } from 'react-router-dom';
import ChatMCQ from './mcq_view';

const MCQTest = () => {

    const { id } = useParams();
    const [mcqTest, setMcqTest] = useState([]);
    const [selectedOptions, setSelectedOptions] = useState([]);
    var arr = []

    const fetchMCQTest = async () => {
        const response = await fetch(`http://127.0.0.1:8000/get_my_tests/${id}`,{
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
        })

        const res = await response.json();
        setMcqTest(res.results[0]);
        console.log(res.results[0]);
    }

    const handleSubmitbutton = async() => {
        for (let i = 0; i < mcqTest.length; i++) {
            var selectedOption = "";
            switch (true) {
                case document.getElementById(`mcq-${i+1}-option-a`).checked:
                    selectedOption = document.getElementById(`mcq-${i+1}-option-a`).value;
                    break;
                case document.getElementById(`mcq-${i+1}-option-b`).checked:
                    selectedOption = document.getElementById(`mcq-${i+1}-option-b`).value;
                    break;
                case document.getElementById(`mcq-${i+1}-option-c`).checked:
                    selectedOption = document.getElementById(`mcq-${i+1}-option-c`).value;
                    break;
                case document.getElementById(`mcq-${i+1}-option-d`).checked:
                    selectedOption = document.getElementById(`mcq-${i+1}-option-d`).value;
                    break;
            }
            
            arr.push(selectedOption)
            
    }

    const req_data  = await fetch('http://127.0.0.1:8000/submit_mcq_test', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            test_id: id,
            selected_options: arr,
            student_id: 2
        })
    });

    const res = await req_data.json();
    console.log(res);
    alert("Test submitted successfully!");
    window.close();

}

    useEffect(() => {
        // Fetch the MCQ test data using the ID
        fetchMCQTest();
    }, []);

    return (
        <div className="card bg-primary text-primary-content w-200 ml-100 mt-40">
            <div className="card-body">
                <h2 className="card-title">MCQS</h2>

                <div className="">
                    {
                        mcqTest.map((mcq, index) => {

                            return (
                            <>
                            <div>
                           
                                <p key={index}>Question {index+1} {mcq.question}</p>
                                <div>
                                    <p>
                                    <input type='radio' name={`mcq-${index}`} id={`mcq-${index+1}-option-a`} value={"option_a"} /> {mcq.option_a}
                                </p>
                                <p>
                                    <input type='radio' name={`mcq-${index}`} id={`mcq-${index+1}-option-b`} value={"option_b"} /> {mcq.option_b}
                                </p>
                                <p>
                                    <input type='radio' name={`mcq-${index}`} id={`mcq-${index+1}-option-c`} value={"option_c"} /> {mcq.option_c}
                                </p>
                                <p>
                                    <input type='radio' name={`mcq-${index}`} id={`mcq-${index+1}-option-d`} value={"option_d"} /> {mcq.option_d}
                                </p>
                                </div>
                                <br/>
                            </div><br/><br/></>)
                        })
                    }
                    <button class="btn btn-danger" onClick={handleSubmitbutton}>Submit</button>
                </div>
            </div>
        </div>
    );
}

export default MCQTest;
