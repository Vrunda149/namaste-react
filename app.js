/*
<div id="parent">
    <div id="child">
    <h1>i'm h1 tag</h1>
    <h2>i'm h2 tag</h2>
</div>
<div id="child2">
    <h1>i'm h1 tag</h1>
    <h2>i'm h2 tag</h2>
   
</div>

 */


const heading =React.createElement(
    "h1",
    { id : "heading",xyz: "abc"},
"   Hello world from React!"
);

console.log(heading); //object

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(heading);