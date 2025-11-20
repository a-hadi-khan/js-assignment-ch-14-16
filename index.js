// queation 01
 students = []
students = ["ali","wali","ayesha","amna","ahmed"]

// question 02
 foodName = []
foodName = ["biryani","pilaow","korma","bbq","fast food"]

// question 03
 stringArray = ["pepsi","7up","sting","pakola"]

// question 04
 numberArray = [1,2,3,4,5,6,7,8,9,10]

// question 05
 booleanArray = [true,false,undefined,null,NaN]

// question 06
 mixArray = [true,"ali",2,null,"pepsi",6,false,"biryani",10,NaN,"wali",7,null,"ayesha",3,undefined]

// question 07
 education = ["<br><br><br><br>SSC<br>" + "HSC<br>" + "BCS<br>" + "BS<br>" + "BCOM<br>" + "MS<br>" + "M.Phil<br>" + "PHD<br>"]
document.write(education, "<br><br><br><br>")

// question 08
 studentsName = ["amna","wali","ali"]
 totalScore = 500
 studentsScore = ["200","400","300"]

 calculation0 = studentsScore[0] / 500 * 100;
 calculation1 = studentsScore[1] / 500 * 100;
 calculation2 = studentsScore[2] / 500 * 100;

document.write(studentsName[0] + " got " + studentsScore[0] + ".percentage " + calculation0 +"%" + "<br>")
document.write(studentsName[1] + " got " + studentsScore[1] + ".percentage " + calculation1 +"%" + "<br>")
document.write(studentsName[2] + " got " + studentsScore[2] + ".percentage " + calculation2    +"%" + "<br><br><br><br><br>")

// question 09
 colors = ["red","blue","green","yellow"]
colors.unshift("pink")
document.getElementById("colors").innerHTML = colors

function addInStart() {
 addInBeginning = prompt ("add a color in the  beginning.")
if (addInBeginning !== "" && addInBeginning !== null) {
    colors.unshift(addInBeginning)
    document.getElementById("colors").innerHTML = colors
} else {
    alert("add a value")
}
} 

function deleteInStart() {
    colors.shift()
    document.getElementById("colors").innerHTML = colors
}

 drinks = ["pepsi","7up","sting","pakola"]
drinks.push("soda")
document.getElementById("drinks").innerHTML = drinks

function addInEnd() {
 addInEnd = prompt ("add a drink in the  end.")
if (addInEnd !== "" && addInEnd !== null) {
    drinks.push(addInEnd)
    document.getElementById("drinks").innerHTML = drinks
} else {
    alert("add a value")
}
} 

function deleteInEnd() {
    drinks.pop()
    document.getElementById("drinks").innerHTML = drinks
}

 children = ["ali," + "wali,"+"ayesha," + "amna," + "ahmed"]
document.getElementById("childern").innerHTML = (children)

function addInCenter() {
     whereToStartAdding = prompt ("Where to start adding?")
     HowManyToRemove = prompt ("How many to remove?")
     WahtYouWantToAdd = prompt ("what you want to add?")
    children.splice(whereToStartAdding,HowManyToRemove,WahtYouWantToAdd)
    document.getElementById("childern").innerHTML = children
}

// question 10
const boysScore = [50,60,40]
boysScore.sort(function(a, b) {
    return a - b;
});
document.getElementById("boys-score").innerHTML = (boysScore + "");


// question 11 
//     end       1           2           3            4      5          6
//     start     0           1           2            3      4          5
 cities = ["karachi","islamabad","fiaslabad","lahore","quetta","rawalpindi"]
 selectedCities = cities.slice(2,5)

document.write(selectedCities , "<br><br><br><br>")

// question 12
 cat = ["this","is","my","cat"]
 singalString = cat.join(" ")
document.write(cat , "<br>" , singalString)

// question 13
 reverseIsStart = []
reverseIsStart.shift("<br><br><br>hello")
reverseIsStart.shift("everyone")
document.write(reverseIsStart)
// 
reverseIsStart.unshift("<br><br><br>hello")
reverseIsStart.unshift("everyone")
document.write(reverseIsStart)


// question 14
 reverseInEnd = []

reverseInEnd.push("<br><br><br>hello")
reverseInEnd.push("world<br><br><br>")
document.write(reverseInEnd)

reverseInEnd.pop()
reverseInEnd.pop()
document.write(reverseInEnd)

// question 15            0      1         2       3        4
const phone_company = ["nokia","apple","samsung","sony","Motorola"]

document.write("<select><option>" ,phone_company[0] ,"</option>", "<option>", phone_company[1] , "</option>" , "<option>", phone_company[2], "</option>" , "<option>", phone_company[3] , "</option>" , "<option>" , phone_company[4],"</option></select>")