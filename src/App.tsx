import './App.css'
import type { CSSProperties} from 'react';
import { useState } from 'react';

function App() {
  const[color, setColor] = useState("blue"); // Default value is blue

  let data = {
    title: "My React App",
    footerText: "footer text",
    author: {
      name: "John Doe",
      phone: "800-555-1212",
      email: "jdoe@gmail.com"
    }, 
    books: [
      {isbn:'123', title:'The Time Machine', price: 5.95},
      {isbn:'456', title:'War of the Worlds', price: 6.95},
      {isbn:'789', title:'The Invisible Man', price: 4.95}
    ]
  }
  return (
    <div className={'boxed'}>
      <Header {...data}/>
      <Body color={color} {...data}/>
      <Footer {...data}/>
    </div>
  );
}

const divStyle: CSSProperties = {
  backgroundColor: 'lightgrey',
  margin: '0px',
  padding: '5px',
  textAlign: 'center',
};

// const title = "My React App";
// var footerText = "footer text";
// var author = {
//   name: "John Doe",
//   phone: "800-555-1212",
//   email: "jdoe@gmail.com"
// }

function Header(props: any) {
  return <h3 style={divStyle}>{props.title}</h3>;
}

function Body(props: any){
  return(
  <div>
    <p>Author: {props.author.name} </p>
    <BookList books = {props.books}/>
    <p>Enter your favourite color:</p>
    <input type='text' name='color' value={props.color}/>
  </div>);
}

function BookList(props: any): any{
  return(
    <ul>
      {props.books.map(
        (book: any, index: number) => {
          return (
            <li key={index}>
              {book.title}
            </li>
          );
        }
      )}
    </ul>
  )
}

function Footer( props: any ){
  return(
  <div>
    <h4 style={divStyle}>{props.footerText}</h4>
  </div>
  );
}

// function FragTest(){
//   return <ul><ColorList /></ul>
// }

function ColorList(){
  return <>
  <li>Red</li>
  <li>Yellow</li>
  <li>Blue</li>
  </>
}

export default App
