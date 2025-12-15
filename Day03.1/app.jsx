import React from "react";
import ReactDOM from "react-dom/client";

const element = <h1>Hello Coder Army</h1>

//React.createElement("h1", null, "Hello Coder Army");
//React.createElement(null, "h1", "Hello Coder Army"); - major update code big bug dega

ReactDOM.createRoot(document.getElementById('root')).render(element);


