import { question, questionInt } from "readline-sync";
import { addit, sub, mult, divide, power, root } from "./utils/CalculOperations.js";

let choice = question(`choice:\n a. add:\n b. sub:\n c. mult:\n d. divide: \n e. power\n f. root: `);
while (choice != `a` && choice != `b` && choice != `c` && choice != `d` && choice != `e` && choice != `f`) {
    choice = question(`choice:\n a. add:\n b. sub:\n c. mult:\n d. divide: \n e. power\n f. root: `);
};
const num1 = questionInt(`Give me number one: `);
const num2 = questionInt(`Give me number too: `);
switch (choice) {
    case `a`: {
        const sum = addit(num1, num2);
        console.log(`${num1} + ${num2} = ${sum}`);
        break;
    };
    case `b`: {
        const sum = sub(num1, num2);
        console.log(`${num1} - ${num2} = ${sum}`);
        break;
    };
    case `c`: {
        const sum = mult(num1, num2);
        console.log(`${num1} * ${num2} = ${sum}`);
        break;
    };
    case `d`: {
        const sum = divide(num1, num2);
        console.log(`${num1} / ${num2} = ${sum}`);
        break;
    };
    case `e`: {
        const sum = power(num1, num2);
        console.log(`${num1} ** ${num2} = ${sum}`);
        break;
    };
    case `d`: {
        const sum = root(num1, num2);
        console.log(`${num1} ** / ${num2} = ${sum}`);
    };
};
