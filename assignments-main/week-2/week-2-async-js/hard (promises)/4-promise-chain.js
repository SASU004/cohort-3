/*
 * Write 3 different functions that return promises that resolve after t1, t2, and t3 seconds respectively.
 * Write a function that sequentially calls all 3 of these functions in order.
 * Return a promise chain which return the time in milliseconds it takes to complete the entire operation.
 * Compare it with the results from 3-promise-all.js
 */


function wait1(time) {
    return new Promise(resolve => setTimeout(resolve, time*1000));
}

// Placeholder wait function
function wait2(time) {
    return new Promise(resolve => setTimeout(resolve, time*1000));
}

// Placeholder wait function
function wait3(time) {
    return new Promise(resolve => setTimeout(resolve, time*1000));
}

function calculateTime(t1, t2, t3) {// this is user input timines 
    let start = new Date(); //curr time

    return call(t1, t2, t3)// call the call fucntion 
        .then(function () {
            let end = new Date();//then record the finish time 
            return end.getTime() - start.getTime();//then get the difference
        });
}

function call(t1, t2, t3) {//gets the values 
    return wait1(t1)//call wait 1 and so on ...
        .then(function () {
            return wait2(t2);
        })
        .then(function () {
            return wait3(t3);
        });
}

module.exports = calculateTime;
