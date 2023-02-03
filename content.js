var url = "https://mail.google.com/mail/u/0/?tab=rm&ogbl#inbox/FMfcgzGrcFcqxGJmLnkfHhMdCFLctmZB";

var dataArr = [];
var emailEle = url.split('#')[0];
console.log(emailEle);
 var my_url = emailEle.split('?')[0];

    if(my_url){
        crm_icon();  
    }else{
        console.log('no data found');
    }

function save_data() {
    var name = document.getElementById("name").value;
    var my_email = document.getElementById("person_email").value;
    var phone_number = document.getElementById("phone_number").value;
    var job_title = document.getElementById("job_title").value;
    var company_website = document.getElementById("company_website").value;
    var amount = document.getElementById("amount").value;
    var lead_source = document.getElementById("lead_source").value;
    var assigned_to = document.getElementById("assigned_to").value;
    var product = document.getElementById("product").value;
    var plan_type = document.getElementById("plan_type").value;
    var added_by = document.getElementById("added_by").value;
    var company_name = document.getElementById("company_name").value;
    dataArr.push({
        person_name: name,
        email: my_email,
        job_title: job_title,
        phone_number: phone_number,
        company_website: company_website,
        amount: amount,
        lead_source: lead_source,
        assigned_to: assigned_to,
        product: product,
        plan_type: plan_type,
        added_by: added_by,
        company_name: company_name
    })
    console.log(dataArr);
    var my_data = JSON.stringify(dataArr);
    var formData = new FormData();
    formData.append('data', my_data);
    var requestSubmit = {
        method: 'POST',
        redirect: 'follow',
        body: formData,
    };
    fetch('http://localhost/crm_data/submit.php', requestSubmit)
        .then((result) => {
            console.log(result.status);
            if(result.status === 200 ){
                document.getElementById('loader').style.display="none";
                document.getElementById('msg').style.display="block";
            }
            
            console.log("data saved");
        })
        .catch(error => console.log('error', error))
    //location.reload();

}

function icon_click() {
    var url = window.location.href;
    const modal = document.createElement("dialog");
    modal.setAttribute(
        "style", `
            height:600px;
            border: none;
            top:75px;
            border-radius:20px;
            background-color:white;
            width: 357px;
            margin-left: 1085px;
            margin-top: 14px;
            position: fixed; box-shadow: 0px 12px 48px rgba(29, 5, 64, 0.32);
            `
    );
    modal.innerHTML = `<iframe id="popup-content"; style="height:100%"></iframe>
            <div style="position:absolute; top:0px; left:5px;">
            <button style="padding: 8px 12px; font-size: 16px; border: none; border-radius: 20px;margin-left: -6px;">x</button>
            <hr/>
            <div>
            <div">
            <div style="margin-left: 26px; margin-top:10px;">
            <label>Person's Name</label><br>
            <input type="text" id="name" name="person_name" style="height: 29px;width: 307px;border: 1px solid #b6abab; margin-top: 7px; margin-bottom: 7px;" placeholder="Please enter person name"><br>
            </div>
            <div style="margin-left: 26px;">
            <label>Phone number</label>
            <input type="number" id="phone_number"  style="height: 29px;width: 307px;border: 1px solid #b6abab; margin-top: 7px; margin-bottom: 7px;" name="phone_number" placeholder="Please enter phone number">
            </div>
            <div style="margin-left: 26px;">
            <label>Email</label><br>
            <input type="text" id="person_email"   style="height: 29px;width: 307px;border: 1px solid #b6abab; margin-top: 7px; margin-bottom: 7px;" name="email" placeholder="Please enter email">
            </div>
            <div style="margin-left: 26px;">
            <label>Job title</label><br>
            <input type="text" id="job_title"  style="height: 29px;width: 307px;border: 1px solid #b6abab; margin-top: 7px;margin-bottom: 7px;"  name="job_title" placeholder="Please enter job title">
            </div>
            <div style="margin-left: 26px;">
            <label>Company name</label><br>
            <input type="text" id="company_name"  style="height: 29px;width: 307px;border: 1px solid #b6abab; margin-top: 7px; margin-bottom: 7px;" name="company_name" placeholder="Please enter company name">
            </div>
            <div style="margin-left: 26px;">
            <label>Company website</label><br>
            <input type="text" id="company_website"  style="height: 29px;width: 307px;border: 1px solid #b6abab; margin-top: 7px; margin-bottom: 7px;" name="company_website"; placeholder="Please enter company_website">
            </div>
            <div style="margin-left: 26px;">
            <label>Amount</label><br>
            <input type="number" id="amount"  style="height: 29px;width: 307px;border: 1px solid #b6abab; margin-top: 7px; margin-bottom: 7px;" name="amount"; placeholder="Please enter amount">
            </div>
            <div style="margin-left: 26px;">
            <label>Lead source</label><br>
            <select name="lead_source" id="lead_source" style="height: 29px;width: 313px;border: 1px solid #c0b5b5;color: #565252; margin-top: 7px;margin-bottom: 7px;">
                <option value="">Select One</option>
                <option value="LinkedIn Inbound">LinkedIn Inbound</option>
                <option value="Support Call">Support Call</option>
                <option value="Support Email">Support Email</option>
                <option value="New Signup">New Signup</option>
                <option value="Cold Call">Cold Call</option>
                <option value="Inbound Call">Inbound Call</option>
                <option value="Inbound Email">Inbound Email</option>
                <option value="Referral">Referral</option>
                <option value="Existing Paid User">Existing Paid User</option>
                <option value="Cold Email">Cold Email</option>
                <option value="Direct Demo">Direct Demo</option>
                <option value="What's app campaign">What's app campaign</option>
            </select>
            </div>
            <div style="margin-left: 26px;">
            <label>Assigned To</label><br>
            <select name="assigned_to" id="assigned_to" style="height: 29px;width: 313px;border: 1px solid #c0b5b5;color: #565252;margin-top: 7px;margin-bottom: 7px;">
                <option value="">Select One</option>
                <option value="Ashish">Ashish</option>
                <option value="Nitin">Nitin</option>
                <option value="Shiva">Shiva</option>
                <option value="Divya">Divya</option>
                <option value="Amisha">Amisha</option>
                <option value="Shreyaa">Shreyaa</option>
                <option value="Yam">Yam</option>
                <option value="Malika">Malika</option>
                <option value="Garima">Garima</option>
            </select>
            </div>
            <div style="margin-left: 26px;">
            <label>Product</label><br>
            <select name="product" id="product" style="height: 29px;width: 313px;border: 1px solid #c0b5b5;color: #565252;margin-top: 7px;margin-bottom: 7px;">
                <option value="">Select One</option>
                <option value="Custom">Custom</option>
                <option value="Tool">Tool</option>
                <option value="EasyProspect">EasyProspect</option>
            </select>
            </div>
            <div style="margin-left: 26px;">
            <label>Plan Type</label><br>
            <select name="plan_type" id="plan_type" style="height: 29px;width: 313px;border: 1px solid #c0b5b5;color: #565252; margin-top: 7px;margin-bottom: 7px;">
                <option value="">Select One</option>
                <option value="Monthly">Monthly</option>
                <option value="Annual">Annual</option>
            </select>
            </div>
            <div style="margin-left: 26px;">
            <label>Added By</label><br>
            <select name="added_by" id="added_by" style="height: 29px;width: 313px;border: 1px solid #c0b5b5;color: #565252; margin-top: 7px;margin-bottom: 7px;">
                <option value="">Select One</option>
                <option value="Ashish">Ashish</option>
                <option value="Nitin">Nitin</option>
                <option value="Shiva">Shiva</option>
                <option value="Divya">Divya</option>
                <option value="Amisha">Amisha</option>
                <option value="Shreyaa">Shreyaa</option>
                <option value="Yam">Yam</option>
                <option value="Malika">Malika</option>
                <option value="Garima">Garima</option>
            </select>
            <div style="margin-left: 26px;">
            <br>
            <input type="submit" id="submit"value="submit"><br><br>
            <div id="msg" style="display:none;color: #3a9d1a;font-weight: 600;">Data inserted successfully</div>
            <div id="loader" style=" border: 16px solid #f3f3f3;border-radius: 50%;border-top: 16px solid #3498db;width: 50px;height: 50px;-webkit-animation: spin 2s linear infinite; /* Safari */animation: spin 2s linear infinite;  display:none;"></div><br><br><br><br>
            <br><br>
            </div>
            </div>
            </div>`;
            document.body.appendChild(modal);
            const dialog = document.querySelector("dialog");
            dialog.showModal();
            const iframe = document.getElementById("popup-content");
            iframe.frameBorder = 0;
            dialog.querySelector("button").addEventListener("click", () => {
                dialog.close();
            });
    
    var nameEle = document.querySelectorAll('[data-message-id]');

    // TO email and name

    for (var i = 0; i < nameEle.length; i++) {
        var namEl = nameEle[i].querySelector('.ady span[data-hovercard-id]');
        var emailEle = namEl.getAttribute('email');
        var name = namEl.getAttribute('name');
        document.getElementById("name").value = name;
        document.getElementById("person_email").value = emailEle;
    }
    // FROM name and email

    // for (var i = 0; i < nameEle.length; i++) {
    //     var namEl = nameEle[i].querySelector('span[data-hovercard-id]');
    //     var name = namEl.getAttribute('name');
    //     var emailEle = namEl.getAttribute('email');
    //     document.getElementById("name").value = name;
    //     document.getElementById("person_email").value = emailEle;
    // }

     document.getElementById('submit').addEventListener("click", function(){
        setTimeout(function(){
            document.getElementById('loader').style.display="block";
        }, 1000);
        setTimeout(save_data, 3000);
    });
}

function crm_icon() {

    var icon = document.getElementById('icon');

    var elemDiv = document.createElement('div');
    elemDiv.id = "icon";

    elemDiv.style = "position:fixed;right:10px;top:20%;display:block;z-index:99999";

    elemDiv.innerHTML = "<div style='position: absolute; cursor: pointer;display: flex;align-items: center;border-radius:30px;justify-content: center;top: 30%;right: -2px;width: 50px;height: 50px;z-index: 9999;background-color: #1991eb;color:#fff;cursor:pointer;font-size:20px'><h3>C</h3></div>";
    document.documentElement.insertBefore(elemDiv, document.body.nextSibling);
    document.getElementById('icon').addEventListener('click', icon_click);

}