//  single line

line = " "

for (i = 1; i <= 4; i++) {
    line = line + '*'
}

console.log(line)

//star pattern 1 --- square

for (i = 1; i <= 4; i++) {

    line = " "

    for (j = 1; j <= 4; j++) {
        line = line + "* "


    }

    console.log(line)
}

// star pattern 2 --- right-angled triangle

for (i = 1; i <= 4; i++) {

    line = " "

    for (j = 1; j <= i; j++) {

        line += "* "

    }

    console.log(line)
}

//star pattern 3 --- inverted right-angled triangle

for (i = 4; i >= 1; i--) {

    line = " "

    for (j = 1; j <= i; j++) {
        line += "* "
    }

    console.log(line)
}

//star pattern 4 --- pyramid

for (i = 1; i <= 4; i++) {

    line = " "

    for (j = 1; j <= 4 + i - 1; j++) {
        if (j <= 4 - i) {

            line += "  "
        } else {
            line += "* "
        }
    }
    console.log(line)
}


// star pattern 5 --- diamond

for (i = 1; i <= 4; i++) {

    line = " "

    for (j = 1; j <= 4 + i - 1; j++) {
        if (j <= 4 - i) {

            line += "  "
        } else {
            line += "* "
        }
    }
    console.log(line)
}

for (i = 3; i >= 1; i--) {

    line = " "

    for (j = 1; j <= 4 + i - 1; j++) {
        if (j <= 4 - i) {

            line += "  "
        } else {
            line += "* "
        }
    }
    console.log(line)
}


// star pattern 6 --- number pyramid

for (i = 1; i <= 4; i++) {

    line = " "

    for (j = 1; j <= 4 + i - 1; j++) {
        if (j <= 4 - i) {

            line += "  "
        } else {
            line += i + " "
        }
    }

    console.log(line)
}

// star pattern 7 --- Pascal’s Triangle


for (let i = 0; i < 4; i++) {
    let num = 1;
    let line = " ";

    for (let j = 0; j <= i; j++) {

        line += num + " ";
        num = num * (i - j) / (j + 1);
    }

    console.log(line);
}


//star pattern 8 --- hollow square

for(i = 1; i<=8; i++){

    line = ""
    
    for(j=1; j<=8; j++){

        if(i === 1 || i===8 || j===1 || j==8){
            line += "* "
        }else{
            line += "  "
        }
    }

    console.log(line)

}


// star pattern 9 --- hourglass pattern

for (i = 4; i >= 1; i--) {

    let line = " ";

    for (j = 1; j <= 4 + i - 1; j++) {
        if (j <= 4 - i) {
            line += "  ";
        } else {
            line += "* ";
        }
    }

    console.log(line);
}

for (i = 3; i <= 4; i++) {

    line = " ";

    for (let j = 1; j <= 4 + i - 1; j++) {
        if (j <= 4 - i) {
            line += "  ";
        } else {
            line += "* ";
        }
    }

    console.log(line);
}


// star pattern --- zig-zag 

for(i=1; i<=3; i++){

    line = " "

    for(j=1; j<=9; j++){

        if((i === 1 && j % 4 === 1) || (i === 2 && j % 2 === 0) || (i === 3 && j % 4 === 3)){
            line += "* "
        }else{
            line += "  "
        }
    }

    console.log(line)
}


               //  inverted zig-zag pattern
for (let i = 1; i <= 3; i++) {
    let line = " ";

    for (let j = 1; j <= 9; j++) {
       
        if (
            (i === 1 && j % 4 === 3) || 
            (i === 2 && j % 2 === 0) || 
            (i === 3 && j % 4 === 1)
        ) {
            line += "* ";
        } else {
            line += "  ";
        }
    }

    console.log(line);
}

