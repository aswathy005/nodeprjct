// alert("success")

async function fetchdata() {
    try {
        const res = await fetch(' http://localhost:3005/getemployee')
        const data = await res.json()
        console.log(data);
        str = ''

        data.map((dt) => {
            str += `
   
   <tr>
  <td>  <input type="text" name="Name" value="${dt.Name}" id='Name-${dt._id}' disabled=true></td>
   <td>  <input type="text" name="desig" value="${dt.desig}" id='desig-${dt._id}' disabled=true></td>
    <td>  <input type="text" name="Salary" value="${dt.Salary}" id='Salary-${dt._id}' disabled=true></td>
     <td>  <input type="text" name="exp" value="${dt.exp}" id='exp-${dt._id}' disabled=true></td>


    <td><button onclick="handlesave('${dt._id}')" style="background: #0073e6;">save</button>
    <button onclick="handleclick('${dt._id}')">edit</button>
    <button onclick="handledelete('${dt._id}')">delete</button>
</td>
  </tr>
    `
        })
        document.getElementById('hometable').innerHTML = str


    } catch (error) {
        console.log(error);

    }

}
fetchdata()

function handleclick(id) {
    document.getElementById(`Name-${id}`).disabled = false;
    document.getElementById(`desig-${id}`).disabled = false;
    document.getElementById(`Salary-${id}`).disabled = false;
    document.getElementById(`exp-${id}`).disabled = false;

}

async function handlesave(id) {
    let Name = document.getElementById(`Name-${id}`).value;
    let desig = document.getElementById(`desig-${id}`).value;
    let Salary = document.getElementById(`Salary-${id}`).value;
    let exp = document.getElementById(`exp-${id}`).value;

    const data = { id, Name, desig, Salary, exp }

    console.log(data);

    const jsondata = JSON.stringify(data)
    const res = await fetch('http://localhost:3005/update', {

        "method": "PUT",
        "content-type": "text/json",
        "body": jsondata
    })
    const result = await res.text();
    if (result == "success") {
        alert("data updated successfully")
        fetchdata()
    }
    else {
        alert("updation failed")
    }

}

async function handledelete(id) {
    const res = await fetch('http://localhost:3005/delete', {
        "method": "DELETE",
        "content-type": "text/json",
        "body": id
    })
    const result = await res.text()
    if (result == "deleted") {
        alert("deleted successfully")
        fetchdata()
    }
    else {
        alert("deletion failed")
    }

}