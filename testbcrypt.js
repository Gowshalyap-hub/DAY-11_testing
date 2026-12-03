import bcrypt from 'bcryptjs';
const pw = "gowshi@123";
const hpw = await bcrypt.hash(pw, 12);
console.log("original password: ", pw);
console.log("hashed password: ", hpw);


const ismatch = await bcrypt.compare(
    "gowshi@23", 
    hpw
);
console.log("is password match: ", ismatch);