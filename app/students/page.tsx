const students=[
    {id:101,name:"ravi",marks:85},
    {id:102,name:"vishal",marks:34},
    {id:103,name:"mohan",marks:78}
];
export default function Student(){
    return(
        <div>
            <h2>student list</h2>
            {students.map((student)=>(
                <div key={student.id}>
                    <p>ID:{student.id}</p>
                    <p>name:{student.name}</p>
                    <p>marks:{student.marks}</p>
                </div>
            ))}
        </div>
    )
}
