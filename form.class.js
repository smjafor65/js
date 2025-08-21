class FormDataCollect {
     formdata() {
        let form = document.getElementById("form");
        form.addEventListener("submit", function (e) {
            e.preventDefault();

            let name = document.getElementById("name").value;
            let email = document.getElementById("email").value;
            let contact = document.getElementById("contact").value;
            let passowrd = document.getElementById("password").value;
            let city = document.getElementById("City").value;
            let comment = document.getElementById("Comment").value;

            let selectGender = "";
            let selectSubject = [];
            let gender = document.getElementsByName("gender");

            let subject = document.getElementsByName("subject");

            Array.from(gender).forEach((g) => {
                if (g.checked) {
                    selectGender += g.value;
                }
            });
            Array.from(subject).forEach((s) => {
                if (s.checked) {

                    selectSubject.push(s.value);
                }
            });



            let w = open("", "_blank", "width=500, height=600");

            // w.document.write(`<h3>${name}</h3>`);
            // w.document.write(`<h3>${email}</h3>`);
            // w.document.write(`<h3>${contact}</h3>`);
            // w.document.write(`<h3>${passowrd}</h3>`);
            // w.document.write(`<h3>${selectGender}</h3>`);
            // w.document.write(`<h3>${selectSubject}</h3>`);
            // w.document.write(`<h3>${city}</h3>`);
            // w.document.write(`<h3>${comment}</h3>`);
            // w.document.write(`<button onclick="self.close()">Close</button>`);
            // w.document.write(`<button onclick="print()">Print</button>`);
            w.document.write(`
                
                <!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
      <style>
    body {
      font-family: Arial, sans-serif;
      padding: 20px;
      
    }
    h3 {
      margin: 8px 0;
      font-weight: normal;
    }
    button {
      margin-top: 10px;
      padding: 6px 12px;
      border: 1px solid #ccc;
      background: #eee;
      cursor: pointer;
    }
    button:hover {
      background: #ddd;
    }
  </style>
</head>
<body> 
      
        <h3> Name:${name}</h3>
        <h3>Email:${email}</h3>
        <h3>Contact:${contact}</h3>
        <h3>Password:${passowrd}</h3>
        <h3>Gender:${selectGender}</h3>
        <h3>Subject:${selectSubject}</h3>
        <h3>City:${city}</h3>
        <h3>Comment:${comment}</h3>
        <button onclick="self.close()">Close</button>
        <button onclick="print()">Print</button>
</body>
</html>
                `)

        });
    }

    static namevalidation() {
        let name = document.getElementById("name").value;
        let pattern = /^[a-zA-Z .]{4,}$/;
        let nametest = pattern.test(name);
        if (nametest) {
            document.getElementById("name").style.border = "5px solid green";
             document.getElementsByClassName("namevalidation")[0].style.display =
                "none";
        } else {
            document.getElementsByClassName("namevalidation")[0].style.display =
                "block";
                     document.getElementById("name").style.border = "5px solid red";
        }
    }

    static emailvalidation(){
        let email=document.getElementById("email").value;
        let pattern=/^[a-zA-z0-9_]{3,}[@][a-zA-Z]{2,}[.][a-zA-Z]{2,4}$/;
        let nametest=pattern.test(email);

        if (nametest) {
            document.getElementById("email").style.border = "5px solid green";
            document.getElementsByClassName("emailvalidation")[0].style.display =
                "none";
        }else{
             document.getElementsByClassName("emailvalidation")[0].style.display =
                "block";

                document.getElementById("email").style.border = "5px solid red";
        }
    };


 static contactvalidation(){
    let contact = document.getElementById("contact").value;
    let pattern=/^01[3-9]{1}[0-9]{8}$/;
    let contacttenst=pattern.test(contact);
    if (contacttenst) {
        document.getElementById("contact").style.border = "5px solid green";
            document.getElementsByClassName("contactvalidation")[0].style.display =
                "none";
    }else{
         document.getElementsByClassName("contactvalidation")[0].style.display =
                "block";

                document.getElementById("contact").style.border = "5px solid red";
    }
 
 }

  

}