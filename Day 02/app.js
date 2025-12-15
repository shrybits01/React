
//const element = React.createElement('h1', {id: 'title'}, "Hello Coder Army");

// const element2 = React.createElement('div', null, 
//     [React.createElement('h1', null, "Hello Coder Army"),
//     React.createElement('h2', null, "hi")]);


//JSX: Javascript XML: Looks like HTML
// Babel cdn - convert JSX to React.createElement() ---> React Element (JS Obj) ---> Real DOM (HTML Element)
//const element = React.createElement('h1', {id: 'title'}, "Hello Coder Army");

//BTS:
//<h1 id = "title">Hello Coder Army</h1>
// JSX ko Babel convert ---> React.createElement('h1', {id: 'title'}, "Hello Coder Army") 
// React create krta el---> {type:'h1', props:{id:"title", children:"Hello Coder Army"}} 
// (JS OBJ and ReactDOM converts React Element → Browser DOM.) ---> HTML ELement

//const element = <h1 id = "title" className = "first">Hello Coder Army</h1>; //through this we can create el act as React.createElement() - babel cdn


// const element2 = (<div>
// <h1>Hello</h1>
// <h2>Hi</h2>
// </div>);  //good practice to use inbracket

// React needs ONE parent element. Multiple elements like h1 + h2
// can't be returned alone, so we wrap them in a parent (div/fragment).


//React Element:
// const element3 = (<div>
//     <h1>Hello Coder Army</h1>
//     <h2>Kaise ho</h2> //individually can't write like this , we need to rapp it under some element (root)
//     </div>
// )


//React Componenet: a fn that returns JSX and 1st letter of fnName must be caps

// function App(name){


//     return (
//         <h1>Hello Coder Army {name} </h1> //for js code we have to use {}
//     )
// }

//const a = App("Shreya");
// text/element : JS any exp can be written here
//Num, string, array, ternary operator
// true - false, null, undefined - render hoga & ui pe display nhi hoga
//obj: {name: "Shreya", age: "18"}- nhi hoga & even it will throw error

//const course = ["HTML", "CSS", "JS", "React"]
// In Js map returns a new array
// [<li>HTML</li>, <li>CSS</li>, <li>JS</li>, <li>React</li>]

//const element = <h1>Hello Coder {age > 10 ? "Teeneger" : "Kid"} {<h2>Hi Jee</h2>}</h1>
//const element = <h1>Hello Coder {isLoggedIn ? <h2>Logged In</h2> : <h3>Kindly Sign in</h3>}</h1>

//React.createElement("ul", null, [React.createElement("ul", null, <li>HMTL</li>),
//React.createElement("ul", null, <li>CSS</li>), ] )

// const element = (
// <ul>
//     {course.map(course=><li>{course}</li>)}
// </ul>
// )

//const ab = {backgroundColor: "orange", color: "white"} //style will also pass as an obj
//const element = <h1 id = "title" className = "first" style ={{backgroundColor: "orange", color: "white"}}>Hello Coder Army</h1>
//style will pass as an obj & 1st curly brace - Js exp & 2nd one for obj

// function App(props){

//     return (
//         <h1>Hello Coder Army {props.name} {props.age} </h1>
//     )
// }

// {
//     name = "Shreya",
//     age: 18
// }

//React.createElement("App") //h1 rhega to call nhi jayega
//const element = <App name = "Shreya" age = {18}></App>


//root.render(<App/>); //root.render(App()); - can call in these 2 way

// root.render(element2);
// console.log(element2);

function Header({name}){

    return(
        <h1> {name} Welcome to Indian Election Commission Website</h1>
    )
}

const props = {
    name: "Shreya"
}

const {name} = props;

function Main({user}){

    return(
        <>
        <h2>Hi {user.name}</h2>
        <h3>{user.age > 18 ? "You are eligble for vote" : "You are not eligible for vote"}</h3>
        <h4>Your city is {user.city}</h4>
        </>
    )
}

function Footer(){

    return(
        
        <h3>Thanks for visitng our website</h3>
    )
}

function App(){


    return ( //created react fragment works like root <> better than <div>
        <>           
            <Header name = "Shreya"></Header>
            <Main user = {{name: "Shreya", age: 18, city: "Chandigarh"}}></Main>
            <Footer />
        </>
       
    )
}


const root = ReactDOM.createRoot(document.getElementById('root')); //attaching with html file so we need ReactDOM

root.render(App());



