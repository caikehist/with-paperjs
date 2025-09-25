// The current path being drawn
let path;

// The onMouseDown function is called when a mouse button is pressed
function onMouseDown(event) {
    // Create a new path with the desired style properties
    path = new Path({
        strokeColor: 'black',
        strokeWidth: 2
    });

    // Add the mouse's starting point to the path
    path.add(event.point);
}

// The onMouseDrag function is called while the mouse is being dragged
function onMouseDrag(event) {
    // Add the new mouse point to the path, extending the line
    path.add(event.point);
}