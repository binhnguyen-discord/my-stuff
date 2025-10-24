// made by me haha
// didn't expect that, didn't you?
console.log("toms_stuff.js loaded")

// "My Stuff" category
elements.solid_element = {
    color: "#287cb8",
    behaviors: behaviors.WALL,
    category: "My Stuff",
    state: "solid",
    stateHigh: "ash",
    tempHigh: "2345",
    tempLow: "-234",
    stateLow: "ice",
    description: "A test solid.",
}
elements.liquid_element = {
    color: "#00eeff",
    behavior: behaviors.LIQUID,
    category: "My Stuff",
    state: "liquid",
    stateHigh: "steam",
    tempHigh: "2345",
    tempLow: "-234",
    stateLow: "ice",
    description: "A test liquid.",
}
// "CellMachine" category

// movers
elements.mover = {
    color: "#2f00ff",
    behavior: [
        "XX|XX|XX",
        "XX|XX|M1",
        "XX|XX|XX",
    ],
    category: "Movers",
    state: "solid",
    stateHigh: "molten_metal",
    tempHigh: "2500",
    tempLow: "-2345",
    stateLow: "ice",
    description: "A mover that moves right."
}

elements.reverse_mover = {
    color: "#2f00ff",
    behavior: [
        "XX|XX|XX",
        "M1|XX|XX",
        "XX|XX|XX",
    ],
    category: "Movers",
    state: "solid",
    stateHigh: "molten_metal",
    tempHigh: "2500",
    tempLow: "-2345",
    stateLow: "ice",
    description: "A mover that moves left."
}

elements.up_mover = {
    color: "#2f00ff",
    behavior: [
        "XX|M1|XX",
        "XX|XX|XX",
        "XX|XX|XX",
    ],
    category: "Movers",
    state: "solid",
    stateHigh: "molten_metal",
    tempHigh: "2500",
    tempLow: "-2345",
    stateLow: "ice",
    description: "A mover that moves up."
}

elements.down_mover = {
    color: "#2f00ff",
    behavior: [
        "XX|XX|XX",
        "XX|XX|XX",
        "XX|M1|XX",
    ],
    category: "Movers",
    state: "solid",
    stateHigh: "molten_metal",
    tempHigh: "2500",
    tempLow: "-2345",
    stateLow: "ice",
    description: "A mover that moves down."
}

// trashes
elements.trash = {
    color: "#ff00ff",
    behavior: [
        "XX|DL|XX",
        "DL|XX|DL",
        "XX|DL|XX",
    ],
    category: "Trashes",
    state: "solid",
    stateHigh: "molten_metal",
    tempHigh: "2500",
    tempLow: "-2345",
    stateLow: "ice",
    description: "A trash that deletes movers on contact."
}

// does enemies count as trashes?
// eh , why not
elements.enemy = {
    color: "#ff0000",
    behavior: [
        "XX|DB|XX",
        "DB|XX|DB",
        "XX|DB|XX",
    ],
    category: "Trashes",
    state: "solid",
    stateHigh: "molten_metal",
    stateHigh: "molten_metal",
    tempHigh: "2500",
    tempLow: "-2345",
    stateLow: "ice",
    description: "An enemy that destroys movers on contact."
}

// generators
elements.directional_generator = {
    color: "#00ff00",
    behavior: [
        "XX|CF|XX",
        "CF|XX|CF",
        "XX|CF|XX",
    ],
    category: "Generators",
    state: "solid",
    stateHigh: "molten_metal",
    stateHigh: "molten_metal",
    tempHigh: "2500",
    tempLow: "-2345",
    stateLow: "ice",
    description: "Generates the cell that touches it in 4 directions."
}

// nuke cell
elements.nuke_cell = {
    color: "#ffff00",
    behavior: [
        "DL|CL|DL",
        "CL|XX|CL",
        "DL|CL|DL",
    ],
    category: "Special",
    state: "solid",
    stateHigh: "molten_metal",
    tempHigh: "2500",
    tempLow: "-2345",
    stateLow: "ice",
    description: "A cell that fills the entire canvas with itself when placed." 
}