// export default function Todo({task, isDone}){
  
//         if(isDone == true){
//             return <li>Finished: {task}</li>
//         }
//         else{
//             return <li>Work One: {task}</li>
//         }
    
// }

export default function Todo({task, isDone}){
    return(
        <li>{isDone ? 'Finished' : 'Work on'}:{task}
        </li>
    )
        
    
}