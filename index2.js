
// See All

var toggleButton = document.getElementById('toggleButton');
var categoryList = document.getElementById('categoryList');
var categories = categoryList.querySelectorAll('.category-item');

// Initially hide categories after the 3rd
const initialVisibleCount = 4;
for (let i = initialVisibleCount; i < categories.length; i++) {
categories[i].classList.add('hidden');
}

toggleButton.addEventListener('click', () => {
const isExpanded = toggleButton.textContent === 'See Less';

if (isExpanded) {
    // Collapse
    for (let i = initialVisibleCount; i < categories.length; i++) {
    categories[i].classList.add('hidden');
    }
    toggleButton.textContent = 'See All';
} else {
    // Expand
    for (let i = initialVisibleCount; i < categories.length; i++) {
    categories[i].classList.remove('hidden');
    }
    toggleButton.textContent = 'See Less';
}
});


//Brands see all


const toggleButton1 = document.getElementById('toggleButton1');
const brandList = document.getElementById('brandList');
const brands = brandList.querySelectorAll('.brand-item');

const brandVisibleCount = 5;

// Initially hide brands after the 5th
for (let i = brandVisibleCount; i < brands.length; i++) {
  brands[i].classList.add('hidden');
}

toggleButton1.addEventListener('click', () => {
  const isExpanded = toggleButton1.textContent === 'See Less';

  if (isExpanded) {
    // Collapse: hide remaining items
    for (let i = brandVisibleCount; i < brands.length; i++) {
      brands[i].classList.add('hidden');
    }
    toggleButton1.textContent = 'See All';
  } else {
    // Expand: show all items
    for (let i = brandVisibleCount; i < brands.length; i++) {
      brands[i].classList.remove('hidden');
    }
    toggleButton1.textContent = 'See Less';
  }
});



//Feature see all


const toggleButton2 = document.getElementById('toggleButton2');
const featureList = document.getElementById('featureList');
const feature = featureList.querySelectorAll('.feature-item');

const featureVisibleCount = 5;

// Initially hide brands after the 5th
for (let i = featureVisibleCount; i < feature.length; i++) {
  feature[i].classList.add('hidden');
}

toggleButton2.addEventListener('click', () => {
  const isExpanded = toggleButton2.textContent === 'See Less';

  if (isExpanded) {
    // Collapse: hide remaining items
    for (let i = featureVisibleCount; i < feature.length; i++) {
      feature[i].classList.add('hidden');
    }
    toggleButton2.textContent = 'See All';
  } else {
    // Expand: show all items
    for (let i = featureVisibleCount; i < feature.length; i++) {
      feature[i].classList.remove('hidden');
    }
    toggleButton2.textContent = 'See Less';
  }
});


/*    Price range     */

const rangevalue = document.querySelector(".slider .price-slider");
const rangeInputvalue = document.querySelectorAll(".range-input input");

// Set the price gap
let priceGap = 500;

// Adding event listeners to price input elements
const priceInputvalue = document.querySelectorAll(".price-input input");
for (let i = 0; i < priceInputvalue.length; i++) {
    priceInputvalue[i].addEventListener("input", e => {

        // Parse min and max values of the range input
        let minp = parseInt(priceInputvalue[0].value);
        let maxp = parseInt(priceInputvalue[1].value);
        let diff = maxp - minp

        if (minp < 0) {
            alert("minimum price cannot be less than 0");
            priceInputvalue[0].value = 0;
            minp = 0;
        }

        // Validate the input values
        if (maxp > 10000) {
            alert("maximum price cannot be greater than 10000");
            priceInputvalue[1].value = 10000;
            maxp = 10000;
        }

        if (minp > maxp - priceGap) {
            priceInputvalue[0].value = maxp - priceGap;
            minp = maxp - priceGap;

            if (minp < 0) {
                priceInputvalue[0].value = 0;
                minp = 0;
            }
        }

        // Check if the price gap is met and max price is within the range
        if (diff >= priceGap && maxp <= rangeInputvalue[1].max) {
            if (e.target.className === "min-input") {
                rangeInputvalue[0].value = minp;
                let value1 = rangeInputvalue[0].max;
                rangevalue.style.left = `${(minp / value1) * 100}%`;
            }
            else {
                rangeInputvalue[1].value = maxp;
                let value2 = rangeInputvalue[1].max;
                rangevalue.style.right = `${100 - (maxp / value2) * 100}%`;
            }
        }
    });

    // Add event listeners to range input elements
    for (let i = 0; i < rangeInputvalue.length; i++) {
        rangeInputvalue[i].addEventListener("input", e => {
            let minVal = parseInt(rangeInputvalue[0].value);
            let maxVal = parseInt(rangeInputvalue[1].value);

            let diff = maxVal - minVal
            
            // Check if the price gap is exceeded
            if (diff < priceGap) {
            
                // Check if the input is the min range input
                if (e.target.className === "min-range") {
                    rangeInputvalue[0].value = maxVal - priceGap;
                }
                else {
                    rangeInputvalue[1].value = minVal + priceGap;
                }
            }
            else {
            
                // Update price inputs and range progress
                priceInputvalue[0].value = minVal;
                priceInputvalue[1].value = maxVal;
                rangevalue.style.left = `${(minVal / rangeInputvalue[0].max) * 100}%`;
                rangevalue.style.right = `${100 - (maxVal / rangeInputvalue[1].max) * 100}%`;
            }
        });
    }
}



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




/*    Category-Featured     */


var defaultOption1 = document.querySelector('.defaultOption1');
var expand1 = document.querySelector('.expand1');
var ul1 = document.querySelector('.ul1');

defaultOption1.onclick= function(){
    ul1.classList.toggle('active');
}

expand1.onclick = function(){
    ul1.classList.toggle('active');
}

function selectOption(listItem){
    var value = listItem.innerHTML;
    defaultOption1.innerHTML = value;
    ul1.classList.toggle('active');
}


/*    Category-Show More     */


var defaultOption2 = document.querySelector('.defaultOption2');
var expand2 = document.querySelector('.expand2');
var ul2 = document.querySelector('.ul2');

defaultOption2.onclick= function(){
    ul2.classList.toggle('active');
}

expand2.onclick = function(){
    ul2.classList.toggle('active');
}

function selectOption(listItem){
    var value = listItem.innerHTML;
    defaultOption2.innerHTML = value;
    ul2.classList.toggle('active');
}
