/*    All Categories     */

var defaultOption = document.querySelector('.defaultOption');
var expand = document.querySelector('.expand');
var ul = document.querySelector('.ul');

defaultOption.onclick= function(){
    ul.classList.toggle('active');
}

expand.onclick = function(){
    ul.classList.toggle('active');
}

function selectOption(listItem){
    var value = listItem.innerHTML;
    defaultOption.innerHTML = value;
    ul.classList.toggle('active');
}






//Image

const mainImage = document.getElementById('main-image');

const smallImages = document.querySelectorAll('.small-img');

smallImages.forEach(function(image) {
  image.addEventListener('click', function() {
    mainImage.src = this.src;
  });
});



// Content
// Content for each tab
const contents = {
  description: "<p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Optio repellat ex soluta beatae. Laborum eaque fuga doloribus, suscipit recusandae, voluptas qui enim, non vitae magnam excepturi perspiciatis quis ipsam accusamus fugiat totam nisi? Quidem labore quasi repudiandae facere dolorum sapiente ullam, eos cumque esse vero suscipit ea ut beatae in incidunt. Nemo voluptas perferendis tenetur unde aliquam at aspernatur quae necessitatibus dolorem ex neque vel, doloribus sequi repudiandae ullam exercitationem quibusdam autem, qui voluptatibus explicabo ad.</p>",
  reviews: `
<ul>
  <li><strong>Jane D.</strong>: "Excellent quality and fast shipping!"</li>
  <li><strong>Mike S.</strong>: "Very satisfied with my purchase. Will buy again."</li>
  <li><strong>Emma R.</strong>: "Good value for the price."</li>
</ul>`,
  shipping: `
<p>We offer worldwide shipping with the following options:</p>
<ul>
  <li><strong>Standard Shipping:</strong> Estimated delivery in 5-7 business days.</li>
  <li><strong>Express Shipping:</strong> Delivery within 2-3 business days (additional cost applies).</li>
  <li><strong>Free Shipping:</strong> On orders over $50.</li>
</ul>
<p>Once your order is shipped, you will receive a confirmation email with tracking details.</p>`,
  about: `
<p>We are a trusted seller with over 10 years of experience in providing quality products. Our mission is to deliver excellent customer service and high-quality items at affordable prices.</p>
<p>Contact us anytime for support or questions about our products!</p>`
};

// Select all list items
const items = document.querySelectorAll('.nav-item');
const contentDiv = document.getElementById('content-area');

// Add click event to each item
items.forEach(item => {
  item.addEventListener('click', () => {
    // Remove 'active' from all
    items.forEach(i => i.classList.remove('active'));
    // Add 'active' to clicked
    item.classList.add('active');
    // Show content
    const key = item.getAttribute('data-content');
    contentDiv.innerHTML = contents[key];
  });
});

// Initialize first tab as active
items[0].classList.add('active');
items[0].click();






//Read more

function toggleContent() {
    var hiddenDiv = document.getElementById("hiddenContent");
    var p = document.querySelector("button");

    if (hiddenDiv.style.display === "none") {
      hiddenDiv.style.display = "inline";
      p.textContent = "Show Less";
    } else {
      hiddenDiv.style.display = "none";
      p.textContent = "Read More";
    }
  }

  function showBtn(){
    var btn = document.getElementsByClassName('.toggleBtn');
    var content = document.querySelector(content);

    if(contents != 'description'){
      btn.style.display = 'none';
    }
  }