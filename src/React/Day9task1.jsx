import { useState } from "react"

const Day9task1 = () => {

    const [myFormDatas, setMYFormDatas] = useState({username:"",useremail:"",userage:""})

    const [arr, setArr] = useState([])

    const handleChange = (e) => {
        const updateObject = {...myFormDatas,[e.target.name]:e.target.value}

        setMYFormDatas(updateObject)
    }

    const handleSubmit = (e) => {
            e.preventDefault()

            setArr((p)=>[...p,myFormDatas])

            setMYFormDatas({username:"",useremail:"",userage:""})

            alert("sucessfully update")
    }

    return(<>
    <form onSubmit={handleSubmit}>
        <input type="text" name="username" onChange={handleChange} placeholder="Enter the Name" value={""}/>
        <input type="email" name="useremail" onChange={handleChange} placeholder="Enter the Email" value={""}/>
        <input type="number" name="userage" onChange={handleChange} placeholder="Enter the Age" value={""}/>
        <input type="submit" value={"ADD"} />
    </form>
    <div>
        {arr.length == 0 ? <p>Data Not Found</p>:arr.map((e,i)=>(
            <div>
                <h2>{e.username}</h2>
                <h2>{e.useremail}</h2>
                <h2>{e.userage}</h2>
                <button onClick={handleEdit}>Edit</button>
                <button onClick={handleDelele}>Delete</button>
                </div>
        ))}
    </div>
    </>)
}
export default Day9task1


