

const fs = require("fs");
const path = require("path");

//   יצרת  את הקבצים ו  

const motext = path.join(__dirname, 'texts');
let char = 96;
const line = 3;
for (let i = 1; i <= line; i++) {
  char++;
  let str = String.fromCharCode(char) + 1;


  let newfile = path.join(motext, `File${i}.txt`);       //   מלאת את התוכן בקבצים
  for (let j = 2; j <= i * 4; j++) {

    str += "\n";
    str += String.fromCharCode(char) + j;

  }
  fs.writeFileSync(newfile, str);

}





//  מצאת ה אורך הגדול ביותר בין כל הקבצים 

let max = 0;

for (let k = 1; k<= line; k++) {
  let ss = fs.readFileSync(path.join(__dirname, 'texts', `File${k}.txt`), 'utf-8')
  let arr = ss.split('\n');

  if (max < arr.length)
    max = arr.length;

}





//  יצרת  הקובץ  outtxt  והכנסת את התוכן  לפי הביקוש

let count = 0;
let inde = 0;
const newfile = path.join(__dirname, 'texts', `out.txt`);
let strout = "";


while (inde < max) {     //   לולאא רצה   עוד שיגיע להאנדיקס האחרון
  count++;



  for (let x = 1; x <= line; x++) {   ///   לולאא  בשביל לקבל התוכן מהקבצים   להחזיר 

    let str = fs.readFileSync(path.join(__dirname, 'texts', `File${x}.txt`), 'utf-8');

    let arr = str.split('\n');   //  הופכת את התוכן של הקובץ למערך לפי שורות
    let coind = inde;  // מחזירה את ערך האינדקס ההתחלתי  אחרי כול קובץ

// count+ind   זה הערך המקסימלה בכול סיבוב

    while (coind < count + inde && coind < arr.length) {  // לולאא  עוברת על כל קובץ  ולקוחת ממנו את השורות לפי הסיבובים

      strout += arr[coind] + "\n";
      coind++;


    }
    if (x === line)  //   שיגיע לקובץ האחרון בכול סיבוב אז מעדכן את האינדקס ההתחלתי
      inde = inde + count;


  }

}

fs.writeFileSync(newfile, strout);   