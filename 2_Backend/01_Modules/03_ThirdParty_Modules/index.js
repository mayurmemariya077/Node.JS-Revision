import chalk from "chalk";

import moment from "moment";

console.log(chalk.yellow("yellow"));

const todayDate = moment().format("MMMM Do YYYY, h:mm:ss a");

console.log("Today Date:", chalk.green(todayDate));
