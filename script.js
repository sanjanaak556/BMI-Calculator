function calculateBMI() {
    // get input values
    let weight = document.getElementById("weight").value
    let height = document.getElementById("height").value

    // check if both values are entered
    if (weight === "" || height === "") {
        document.getElementById("result").innerText = "Please enter both weight and height"
        document.getElementById("result").className = ""
        return
    }

    // convert height from cm to meters
    height = height / 100

    // BMI formula
    let bmi = weight / (height * height)
    bmi = bmi.toFixed(2)

    // decide category and color
    let category = ""
    let className = ""

    if (bmi < 18.5) {
        category = "Underweight"
        className = "underweight"
    }
    else if (bmi > 18.5 && bmi <= 24.9) {
        category = "Normal Weight"
        className = "normal"
    }
    else if (bmi >= 25 && bmi <= 29.9) {
        category = "Overweight"
        className = "overweight"
    }
    else {
        category = "Obese"
        className = "obese"
    }

    // show result with color
    let resultDiv = document.getElementById("result")
    resultDiv.innerText = `Your BMI is ${bmi} (${category})`
    resultDiv.className = className

    // clear inputs after calculation
    document.getElementById("weight").value = ""
    document.getElementById("height").value = ""
}

function resetFields() {
    document.getElementById("weight").value = ""
    document.getElementById("height").value = ""
    let resultDiv = document.getElementById("result")
    resultDiv.innerText = ""
    resultDiv.className = ""
}