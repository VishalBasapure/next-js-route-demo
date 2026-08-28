// const students = [
//     {id:101,name:"ravi",marks:85},
//     {id:102,name:"vishal",marks:34},
//     {id:103,name:"mohan",marks:78}
// ];
// export default async function Student() {
//     await new Promise((resolve) => setTimeout(resolve, 700));

//     return (
//         <div>
//             <h2>students</h2>
//             {students.map((student:any)=>(
//                 <p key={student.id}>{student.id}--{student.name}</p>
//             ))}
//         </div>
//     );
// }

import { notFound } from "next/navigation";
async function getStudent(id:string) {
    const response=await fetch(
        `https://jsonplaceholder.typicode.com/users/${id}`
    );
    if(!response.ok)
    {
        return null;
    }
    return response.json();
    
}
export default async function Student({params,}: {
    params:Promise<{id:string}>;
}){
    const {id}=await params;
    const student=await getStudent(id);
    if(!student){
        notFound();
    }
    return(
        <div>
            <h1>Student details</h1>
            <p><strong>ID:</strong>{student.id}</p>
            <p><strong>Name:</strong>{student.Name}</p>
        </div>
    )
}