// <!-- IT 102 JavaScript Functions With Conditionals -->
// <!-- Matt Grimm -->

/*
JavaScript function: assignedScore
purpose: take in one int parameter(score),
check the value of score,
return a string message to display the correct grade
*/

function assignedScore(score) {
    // 0 <= score <= 100
    if (score < 0 || score > 100) {
        return "Please enter a score between 0 and 100.";
    }
    //   90 or higher: Return a message for an A grade.
    else if (score >= 90) {
        return "Grade: A";
    }
    // 80 or higher: Return a message for a B grade.
    else if (score >= 80) {
        return "Grade: B";
    }
    // 70 or higher: Return a message for a C grade.
    else if (score >= 70) {
        return "Grade: C";
    }
    // 60 or higher: Return a message for a D grade.
    else if (score >= 60) {
        return "Grade: D";
    }
    // Below 60: Return a message for an F grade.
    else {
        return "Grade: F";
    }
}

alert(assignedScore(92));

// alert(assignedScore(105))

// alert(assignedScore(95))

// alert(assignedScore(85))

// alert(assignedScore(75))

// alert(assignedScore(65))

// alert(assignedScore(50))


/*
Testing

//

Test Case 1
input:
alert(assignedScore(92));

output:
Grade: A

//

Test Case 2
input:
alert(assignedScore(105))

output:
Please enter a score between 0 and 100.

//

Test Case 3
input:
alert(assignedScore(95))

output:
Grade: A

//

Test Case 4
input:
alert(assignedScore(85))

output:
Grade: B

//

Test Case 5
input:
alert(assignedScore(75))

output:
Grade: C

//

Test Case 6
input:
alert(assignedScore(65))

output:
Grade: D

//

Test Case 7
input:
alert(assignedScore(50))

output:
Grade: F

//

*/