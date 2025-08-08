import { useRef, useState } from "react";
import ChatMCQ from "./mcq_view";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBullhorn } from '@fortawesome/free-solid-svg-icons';



export default function ChatViewStudent() {

      function isValidUrl(string) {
      try {
        new URL(string);
        return true;
      } catch (_) {
        return false;
      }
    }


    const isTestTaken = async(url) => {
        // Logic to determine if the URL is a test link
        // For example, check if the URL contains a specific keyword
        // test_id = str(url)
        var url = url.split("/").pop();
        console.log(url)
        const response = await fetch(`http://127.0.0.1:8000/check_test_availability/${url}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
        });
        const data = await response.json();
        console.log(data.available)
        return data.available;
      };

    const fileInputRef = useRef();
    const [sel_file, setSelFile] = useState(null);
    const [fileName, setFileName] = useState('')
    const [showLoader, setShowLoader] = useState(false)

    const chat_message = useRef()
    const [chat_messages, setChatMessages] = useState([{ "bot": 'Hello! How can I help you? I am edubot , Take MCQs Test , Query Course Material , See your Progress' }])


    const handleFileClick = () => {
        fileInputRef.current.click();
    };



    const handleFileChange = (e) => {
        const file = e.target.files[0];
        setSelFile(file)
        if (file) {
            console.log("File selected:", file.name);

        }
    };

    const HandleSendButton = async () => {
        setShowLoader(true)
        console.log(chat_message.current.value)

        const req_data = {
            conversation_id: "123",
            file_id: fileName,
            prompt: chat_message.current.value
        }

        var chat_arr = chat_messages
        // setChatMessages([...chat_arr, {
           
        // }])

        console.log(req_data)

        try {
            var res = await fetch('http://127.0.0.1:8000/conversation_student', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'  // Important!
                },
                body: JSON.stringify(req_data)
            })

            res = await res.json()

            chat_arr = chat_messages
            setChatMessages([...chat_arr,{
                "user": chat_message.current.value
            }, {
                
                "bot": res.output
            }])
            setShowLoader(false)

        }
        catch (err) {
            setShowLoader(false)
            alert("These was some error");
        }


    }

    const handleUploadFile = async () => {
        const formData = new FormData()
        formData.append("file", sel_file)
        try {
            const res = await fetch('http://127.0.0.1:8000/uploadFile', {
                method: 'POST',
                body: formData
            })
            const result = await res.json()
            alert("File uploaded as: " + result.filename);
            setFileName(result.file_gid)
        }
        catch (err) {
            console.error("Upload error:", err);
        }
    }

    return (
        <div className="min-h-screen bg-base-100 flex items-center justify-center p-4">
            <div className="card w-full max-w-3xl bg-base-200 shadow-xl">
                <div className="card-body p-4">
                    <h2 className="text-xl font-bold mb-4">John Doe</h2>

                    <div className="h-64 overflow-y-auto space-y-2 bg-base-100 p-2 rounded-box">
                        {
                            chat_messages.map((chatMessage, index) => {

                                if (Object.keys(chatMessage) == 'bot') {
                                    console.log(chatMessage.bot)
                                    try {
                                        const parsed = JSON.parse(chatMessage.bot.replace(/'/g, '"'));
                                        console.log(parsed);
                                        return (
                                            <>
                                                <div className="chat chat-start">
                                                    <div className="chat-bubble">
                                                        {parsed.map((item, idx) => (
                                                            <>
                                                                <FontAwesomeIcon icon={faBullhorn} />&nbsp;&nbsp;
                                                                {isValidUrl(item) ? (isTestTaken(item)?<a key={idx} href={item} target="_blank" className="link link-accent"  rel="noopener noreferrer">{ item.includes("localhost") ?  "Test Link " + (idx+1) :"File " + (idx+1) }</a>:<span key={idx} rel="noopener noreferrer">{ item.includes("localhost") ?  "Test Link " + (idx+1) :"File " + (idx+1) }</span>) : <span>{item}</span>}
                                                                <br />
                                                            </>
                                                        ))}

                                                    </div>
                                                </div>
                                            </>
                                        );

                                    } catch (e) {

                                        return <>
                                            <div className="chat-bubble">
                                                {chatMessage.bot}
                                            </div>
                                        </>
                                    }


                                }
                                return (
                                    <div className="chat chat-end">
                                        <div className="chat-bubble chat-bubble-primary">{chatMessage.user}</div>
                                    </div>
                                )


                            })
                        }


                    </div>

                    <div className="mt-4 flex items-center gap-2">
                        <input
                            ref={fileInputRef}
                            type="file"
                            className="hidden"
                            onChange={handleFileChange}
                        />
                        <button className="btn btn-outline btn-sm" onClick={handleFileClick}>
                            📎
                        </button>

                        <button className="btn btn-info h-[30px]" onClick={handleUploadFile}>Upload</button>

                        <input
                            type="text"
                            placeholder="Type a message"
                            className="input input-bordered input-sm flex-1"
                            ref={chat_message}
                        />

                        {
                            showLoader ? <span className="loading loading-spinner loading-xl"></span> : <button className="btn btn-primary btn-sm" onClick={HandleSendButton}>Send</button>
                        }
                    </div>
                    <div>{sel_file ? sel_file.name : null}</div>
                </div>
            </div>

        </div>
    );


}
