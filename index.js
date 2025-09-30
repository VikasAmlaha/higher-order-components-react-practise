import React from "react";
import ReactDOM from "react-dom";

// Step 1: Normanl text
const Normal = ({text}) => {
  return <h3>{text}</h3>;
};

// Step 2: A simple Higher-Order Component (HOC)
// Capital text
const capitalText = (WrappedComponent) => {
  return function (props) {
    // modigy the text prop
    const newProps = {...props, text: props.text.toUpperCase() };
    return <WrappedComponent {...newProps} />;
  }
}

// Step 3: Use the HOC
const CapitalText = capitalText(Normal);

// Step 4: App component
function App() {
  return (
    <div>
     
      <Normal text="I live in Amlaha" />
      <CapitalText text="I live in Amlaha" />
    </div>
  );
}

// Render the app
ReactDOM.render(
  <App/>, 
  document.getElementById('root')
);