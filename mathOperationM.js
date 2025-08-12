/*
  This code uses the modern ES Modules system available in JavaScript (especially in browsers and modern Node.js with type: "module").

  ------------------------
  EXPORT SECTION (mathOperationM.js)
  ------------------------

  - 'export function add(a, b)' and 'export function subtract(a, b)' are named exports.
    These functions are exported with their names, and must be imported using those same names in other files.

  - 'export default function multiply(a, b)' is a default export.
    This means it's the main item exported from the file and can be imported with any name.

  ------------------------
  IMPORT SECTION (Module Import File)
  ------------------------

  - 'import multiply from "./mathOperationM.js"' imports the default export.
    Since it's a default export, we don't use curly braces and can name it anything (here: 'multiply').

  - 'import { add, subtract } from "./mathOperationM.js"' imports the named exports.
    These must be written inside curly braces and must exactly match the names used in the exporting file.

  ------------------------
  HOW IT WORKS TOGETHER:

  - The file exports one default function (multiply) and two named functions (add and subtract).
  - Another file imports and uses them with the correct syntax.
  - This modular approach helps keep code organized and reusable across multiple files.

  Note: To run this using Node.js, make sure your package.json includes "type": "module"
  or rename the file with .mjs extension.
*/

export function add(a,b) {
    return a+b;
}
export function subtract(a,b) {
    return a-b;
    
}
export default function multiply(a,b) {
    return a*b 
}