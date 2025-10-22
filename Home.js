$("#home").click(function () {
    location.reload();

});
function hide() {
    $("#left").click(function () {
        $(".hide").hide();
        $("#right").prop("disabled", false);
        $("#left").prop("disabled", true);
    });
}

function ToRight() {
    var img = $(".Types");
    img.removeClass("Right-animation");
    void img[0].offsetWidth;
    $(".Types").addClass("Right-animation");

}
function ToLeft() {
    var img = $(".Types");
    img.removeClass("Type-animation");
    void img[0].offsetWidth;
    $(".Types").addClass("Type-animation");
}

$("#closePopup").click(function () {
    $("#Info").hide();
});

let card = document.querySelectorAll(".GalleryData");
$(".GalleryData").click(function () {
    $("#ImageOverview > h1 ").show();
    $("#navbar").hide();

});

const thumb = document.querySelectorAll(".card");
const modal = document.getElementById("imageModel");
const fullimage = document.getElementById("fullimage");
thumb.forEach((img) => {
    img.addEventListener("click", function () {
        modal.style.display = "block"
        fullimage.src = this.src;
    });
});

function closeModal() {
    document.getElementById("imageModel").style.display = "none";
    $("#navbar").show();
    $(".statusConfirmation").hide();
}

//Gallery Showing Up
var element = document.querySelector(".GalleryData");

const options = {
    root: null,
    threshold: 0.1
};
const observer = new IntersectionObserver((enteries) => {
    enteries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("Header");
        }
    })
}, options);
observer.observe(element);


/// Header Data
var element1 = document.getElementById("gallery_text");
const option = {
    root: null,
    threshold: 0.5
};
const obs = new IntersectionObserver((enteries) => {
    enteries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("HeaderforUp");
            // entry.target.classList.remove("hidden");


        }

    })

}, options);
obs.observe(element1);


///To hide the Navbar
var Nav = document.getElementById("navbar");
var Cls = document.querySelector(".nav");

let Change = (entries, observer) => {
    //let entry  = enteries;
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            Nav.style.display = "none";
            //entry.target.classList.add("tohide");
        }
        else {
            //    entry.target.classList.remove("hide");
            Nav.style.display = "block";
        }
    });
};
const opt = {
    root: null,
    threshold: 0.1
};
let Observer = new IntersectionObserver(Change, opt);
Observer.observe(Cls);




//Footer Intersection Browser 
let footer = document.querySelector(".footer");

let Moving = (enteries) => {
    enteries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("HeaderforUp");
        }
    });
}
let Target =
{
    root: null,
    threshold: 0.1
}
let watcher = new IntersectionObserver(Moving, Target);
watcher.observe(footer);



let Form = document.querySelector(".contactDetails");

//Contact details Intersection Observer
let details = (enteries) => {
    enteries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("leftToRight");
        }
    })
}
let targets =
{
    root: null,
    threshold: 0.2
}
let watcher2 = new IntersectionObserver(details, targets);
watcher2.observe(Form);



//Form data validation 
function validation() {
    const name = document.getElementById('Username').value;
    const email = document.getElementById('email').value;
    const phonenumber = document.getElementById("number").value;
    const nopeople = document.getElementById("nopeople");
    const dateofBooking = document.querySelector("input[type='date']").value;
    const timeofBooking = document.querySelector("input[type='time']").value;
    const emailPattern = /^[a-zA-Z][a-zA-Z0-9._%+-]*@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const numberofPeople = document.getElementById("numofPeople").value;

    if (name == "") {

        alert("Please enter Name. ");
        document.getElementById("Username").value = "";
        document.getElementById("Username").focus();
        return false;
    }


    if (!emailPattern.test(email)) {
        alert("Please enter email.Id ");
        document.getElementById('email').value = "";
        document.getElementById('email').focus();
        return false;
    }


    if (phonenumber.length == "") {
        alert("Enter Phone Number");
        document.getElementById('number').focus();
        return false;
    }
    else if (phonenumber.length > 10) {
        alert("enter Proper Phone Number");
        document.getElementById('number').value = "";
        document.getElementById('number').focus();
        return false;
    }
    //$("#btn-form").prop("disabled",false).css("cursor","auto");
if (dateofBooking === "" || timeofBooking === "" || numberofPeople === "") {
       document.querySelector("input[type='date']").focus();
      alert("Please fill all the fields before booking.");
        if (dateofBooking === "") {
            document.querySelector("input[type='date']").focus();
        } else if (timeofBooking === "") {
            document.querySelector("input[type='time']").focus();
        } else if (numberofPeople === "") {
            document.getElementById("numofPeople").focus();
        }

        return false;
    }
    if (!dateofBooking === "" || timeofBooking === "" || numberofPeople === "") {
 
    }
 
    alert("Your table has been booked successfully");
    document.getElementById("myForm").reset();
    return true;
}


$("#Feedback").click(function () {
    const box = $(".FeedbackData");
    box.removeClass("hideFeedback");
    box.show();
    box.addClass("animation", "FromRightToLeft 2s  ease-in");
});

function closeFeedback() {
    $(".FeedbackData").addClass("hideFeedback");
}
function SuccessFeedback() {
    $(".response").hide();
    $("div>p").hide();
    $(".btn-asklater").hide();
    $(".FeedbackData").css("height", "250");
    $(".doneFeedback").css({
        "display": "flex",
        "align-items": "center",
        "justify-content": "center",
        "margin-top": "60px",
        "font-size": "50px",
    });
    $(".hideContent").css({
        "display": "flex",
        "align-items": "center",
        "justify-content": "center"
    });
}
function closeSuccessFeedback() {
    $(".FeedbackData").addClass("hideFeedback");
    $("#my-form").get(0).reset();
    const myTimeout = setTimeout(Sample, 2000);
}
function Sample() {
    $(".response").show();
    $("div>p").show();
    $(".btn-asklater").show();
    $(".FeedbackData").css("height", "160");
    $(".doneFeedback").css("display", "none");
    $(".hideContent").css("display", "none");
    $(".Badfeedback").css("display", "none");
}

function closebadFeedback() {

    $(".Badfeedback").show();
    $(".response").hide();
    $("div>p").hide();
    $(".btn-asklater").hide();
    $(".FeedbackData").css("height", "260");
    $("#btn-disable").css("opacity", "0.2");
    $("#btn-disable").css("cursor","not-allowed");


}
function BadFeedbackhandler() {
    $(".response").show();
    $("div>p").show();
    $(".btn-asklater").show();
    $(".FeedbackData").css("height", "160");
    $(".doneFeedback").css("display", "none");
    $(".hideContent").css("display", "none");
    $(".Badfeedback").css("display", "none");
    $("#my-form").get(0).reset();
}

function BadFeedbackhandler2() {
    var radios = document.getElementsByName('options');
    for (var i = 0; i < radios.length; i++) {
        if (radios[i].checked) {
            SuccessFeedback();
            $(".Badfeedback").hide();
            $("#my-form").get(0).reset();
        }
        else {
            $("#btn-disable").prop("disabled", false);
        }
    }

}
var rad = document.getElementsByName('options');
rad.forEach(radio => {
    radio.addEventListener('change', (event) => {
        if (event.target.checked) {
            $("#btn-disable").css("opacity", "1");
            $("#btn-disable").css("cursor","auto");
        }
    });
});

let samp = "";
$(".btn-cart").click(function () {
    if ($(this).text() === "Add to Cart") {
        $(this).text("Added");
    }
    else {
        $(this).text("Add to Cart");

    }
    samp = $(this).text();
});

function OpenCartModalPopup() {
    let main = document.querySelector(".nav");
    let popup = document.querySelector(".popup");
    let feedback = document.getElementById("Feedback");
    popup.style.display = "block";
    main.setAttribute("inert", "");
    feedback.setAttribute("inert", "");
    document.body.style.overflowY = "hidden";
}
function closePop() {
    let main = document.querySelector(".nav");
    let popup = document.querySelector(".popup");
    let feedback = document.getElementById("Feedback");
    document.body.style.overflowY = "scroll";
    main.removeAttribute("inert");
    popup.style.display = "none";
    feedback.removeAttribute("inert");
    $("#emptyMsg").hide();
    $(".CartHeader").hide();
    $(".OrderPopUP").hide();
    $(".sbt-order").hide();
    let orderPop = document.querySelector(".OrderPopUP");
    orderPop.classList.remove("OrderPopUP");
    location.reload();

}

function addToCart(itemName, price) {


    let tableBody = document.getElementById("cartBody");
    let newRow = document.createElement("tr");
    let rows = tableBody.getElementsByTagName("tr");
    let btn = document.createElement("p");


    for (let i = 0; i < rows.length; i++) {
        let cellItem = rows[i].getElementsByTagName("td")[0].innerText;
        if (cellItem === itemName) {
            let qtyinput = rows[i].getElementsByTagName("input")[0];
            qtyinput.value = parseInt(qtyinput.value) + 1;
            return;
        }
    }
    newRow.innerHTML = `
    <td scope="row" id="name">${itemName}</td>
    <td><input type="number" min="1" max="10" class="quality" style="margin-top: 5px""></td>
    <td>${price}</td>
    <td><input type="button" style="background-color: red;
    border: red;
    margin-top: 5px" value="&times;" onclick="RemoveItem(this) "></td>    `;
    tableBody.appendChild(newRow);
    $("#imageEmp").hide();
    $(".cartTable").show();
    document.getElementById("btnOrder").style.display = "block";
    $(".sbt-order").css({
        "display": "flex",
        "flex-direction": "column",
        "align-items": "center",
        "justify-content": "center"
    });
    
}

       
let lastConfrim = "";

function orderConfrimPopup(event) {
    event.preventDefault();
    let quality = parseInt(document.querySelector(".quality").value);
    let missing = false;
    if (isNaN(quality) || quality < 1) {
        
        let tableBody = document.getElementById("cartBody");
    
    let rows = tableBody.getElementsByTagName("tr");
    if(rows.length>0)
    {
        let one = rows[0].querySelector(".quality");
        if(one)
        {
                       one.focus();
                       $("#btnOrder").prop("disabled",true);
        }
          
    }    
    
        exit();
        $(".OrderPopUP").hide();
        let orderPop = document.querySelector(".OrderPopUP");
        orderPop.classList.remove("OrderPopUP");
        $(".quality").focus();
    }
    let qua = document.querySelectorAll(".quality")
    let misingValue = null;
    qua.forEach(input => {
        let val = parseInt(input.value);

        if (isNaN(val) || val < 1) {
            missing = true;
            misingValue = input;
        }

    });
    if (missing) {
        alert("Missing Quality values ");
        misingValue.focus();
    }
    else {
        $(".OrderPopUP").show().addClass("OrderPopUP");
        $("#frmpopup").get(0).reset();
        
    }
    let orderPop = document.querySelector(".OrderPopUP");
    orderPop.classList.remove("OrderPopUP");
    void orderPop.offsetHeight;
    orderPop.classList.add("OrderPopUP");
    let named = document.getElementById("name").innerText;
    lastConfrim = named;
}


function RemoveItem(itemName) {

    let tableBody = document.getElementById("cartBody");
    let del = tableBody.deleteRow(itemName);
    let row = tableBody.getElementsByTagName("tr");

    if (row.length === 0) {
        $("#btnOrder").hide();
        $(".cartTable").hide();
        $("#emptyMsg").show().text("Cart is Empty");
    }
}

function Starters() {
    $(".Starters-type").show();
    $(".Non-Veg").hide();
    $(".Desertss").hide();
    $("#Starters_1").css("color", "red");
    $("#Starters_2").removeAttr("style");
    $("#Starters_3").removeAttr("style");
}
function NonVeg(ele) {

    $(".Starters-type").hide();
    $(".Starters-type").remove("style");
    $(".Non-Veg").show();
    $(".Desertss").hide();
    $("#Starters_1").removeAttr("style");
    $("#Starters_2").css("color", "red");
    $("#Starters_3").removeAttr("style");
    $(".one,.Two").addClass("Non-Veg-animation");
    $(".Four").addClass("Non-Veg-animation2");
    $(".Five").addClass("DesertAnimation3");
}
function Deserts(ele) {

    $(".Starters-type").hide();
    $("#Starters_1").removeAttr("style");
    $(".Desertss").show();
    $("#Starters_2").removeAttr("style");
    $("#Starters_3").css("color", "red");
    $(".Non-Veg").hide();
    $(".Six").addClass("DesertAnimation1");
    $(".seven").addClass("DesertAnimation2");
    $(".Eight").addClass("DesertAnimation3");
}