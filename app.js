// const heading = document.createElement('h1');
// heading.innerHTML = "Hello Worlds!"
// const root = document.getElementById('root');
// root.appendChild(heading);
const parent = React.createElement("div", {id: "parent"},
    React.createElement("div", {id: "child"},
        React.createElement("h1", {id: "heading1"}, "Hello1"),
        React.createElement("h2", {id: "heading2"}, "Hello2")
    ),
    React.createElement("div", {id: "child"},
        React.createElement("h1", {id: "heading1"}, "Hello1"),
        React.createElement("h2", {id: "heading2"}, "Hello2")
    )
);
console.log(parent);
const heading = React.createElement("h1", {id: "heading", syz: "abc"}, "Hello World!");
console.log(heading); // object
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(heading)
root.render(parent)