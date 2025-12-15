// attributes = {
//     className: "element", 
//     id: "first",
//     style: {
//      fontSize: '30px', 
//      backgroundColor: 'orange',
//      color: 'white'}
// }

// element = {
//     tag : 'h1',
//     textContent: 'Hello Coder Army',
//     className: 'element',
//     id: 'first',
//   style: {
//      fontSize: '30px', 
//      backgroundColor: 'orange',
//      color: 'white'}
// }
//}

//create h1 element using js
//console.log(element1);

// const element1 = document.createElement('h1');
// element1.textContent = "Hello Coder Army";
// element1.className = 'element';
// element1.id = "first";
// element1.style.fontSize = '30px';
// element1.style.backgroundColor = 'orange';
// element1.style.color = 'white';

// const element2 = document.createElement('h2');
// element2.textContent = "Strike is Launched";
// element2.className = 'element';
// element2.id = "second";
// element2.style.fontSize = '30px';
// element2.style.backgroundColor = 'pink';
// element2.style.color = 'green';

//custom React
// const React = {
//   createElement: function(tag, attributes, children){
//   const element = document.createElement(tag);
//   element.textContent = children;
  
//   for(const key in attributes){
//     if(key === 'style'){
//         Object.assign(element.style, attributes.style); //yeh ek obj ki property ko dusre obj ki property me assign kr skta h.
//     }
//     else{
//     element[key] = attributes[key]; //iterating because methods in attribute can be many
//     }
//   }

//   return element;

// }
// }

// //another js object that works all the operations of DOM
// const ReactDOM = {
//     render: function(child, parent){
//        parent.append(child);
    
//     }
// }

//Original React

// const React = {
//     createElement(type, props, children){

//     return {
//         type: type,
//         props: {
//             ...props, //spread operator
//             children: children
//         }
//     }
//   }
// }

// const reactElement = {
//    type: 'h1',
//    props: {
//     className:"element",
//     id: "first",
//     style: {fontSize: '30px', backgroundColor: 'orange', color: 'white'},
//     children: "Hello Coder Army"
//    }
// }

// const ReactDOM = {
//     render: function(reactElement, root){
       
//        root.innerHTML = ''; //yeh last wale render ka hi use krega pehle wale ko hata dega

//        const element = document.createElement(reactElement.type);
       
//        const{props} = reactElement;

//        for(const key in props){
//         if(key === 'style'){
//             Object.assign(element.style, props.style);
//         }
//         else if(key === 'children'){
//             element.textContent = props[key];
//         }
//         else{
//             element[key] = props[key];
//         }
//        }

//        root.append(element);
//     }
// }


//calling a method from object react. so basically react is an obj having various methods and fn.
const element1 = React.createElement("h1", {className: "element", id: "first", style: {fontSize: '30px', backgroundColor: 'orange', color: 'white'}}, "Hello Coder Army"); 
const element2 = React.createElement("h2", {className: "element", id: "second", style: {fontSize: '30px', backgroundColor: 'pink', color: 'green'}}, "Strive is Launched"); 

//console.log(element1);
// ReactDOM.render(element1, document.getElementById('root'));
// ReactDOM.render(element2, document.getElementById('root'));


const div = React.createElement('div', null,
    React.createElement("h1", {className: "element", id: "first", style: {fontSize: '30px', backgroundColor: 'orange', color: 'white'}}, "Hello Coder Army"),
    React.createElement("h2", {className: "element", id: "second", style: {fontSize: '30px', backgroundColor: 'pink', color: 'green'}}, "Strive is Launched"),
 ); //tag - div, type - null, children - element1, element2.

//main container to render react elements
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(div);

//console.log(div);

//const root = document.getElementById('root');
// root.append(element1); //.append() - child bn jayega
// root.append(element2); //for appending it with parent we have reactDOM 
//ReactDOM.render(element1, root);
//ReactDOM.render(element2, root); //pehle kch bhi likha ho use hata ke yeh render kr dega



