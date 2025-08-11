import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Todo from './todo'

function App() {
  return (
    <>
      <h1>Vite + React</h1>
      <Todo 
      task='Learn React'
      isDone={false}>
      </Todo>
      {/* <Person></Person>
      <Device name="Laptop" price="55000"></Device>
      <Device name="Mobile" price="20000"></Device>
      <Student></Student>
      <Developer></Developer> */}
    </>
  )
}

// function Person(){
//   const age =25;
//   const money = 20;
//   const person = {name:'saadat', age:25};
//   return <h3>I'm a {person.name} with age {age+money}</h3>
// }

// function Device(props){
//   console.log(props)
//   return(
//     <h2>This device: {props.name} price: {props.price} </h2>
//   )
// }


// function Student(){
//   return (
//     <div className='student'>
//     <h3>This is a student</h3>
//     <p>Name: </p>
//     <p>Age: </p>
//     </div>
//   )
// }

// function Developer(){
//   const developerStyle ={
//     margin: '20px',
//     padding: '20px',
//     border: '2px solid purple'
//   }
//   return (
//     <div style={developerStyle}>
//       <h5>Devo Devo</h5>
//       <p>Coding:</p>
//     </div>
//   )  
// }

export default App
