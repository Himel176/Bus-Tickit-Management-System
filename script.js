// ৬৪ জেলার তালিকা
const districts = [
    "Dhaka", "Chittagong", "Rajshahi", "Khulna", "Barisal", "Sylhet", "Rangpur", "Mymensingh",
    "Bagerhat", "Bandarban", "Barguna", "Bhola", "Bogura", "Brahmanbaria", "Chandpur", "Chapainawabganj",
    "Chuadanga", "Cumilla", "Cox's Bazar", "Dinajpur", "Faridpur", "Feni", "Gaibandha", "Gazipur",
    "Gopalganj", "Habiganj", "Jamalpur", "Jashore", "Jhalokati", "Jhenaidah", "Joypurhat", "Khagrachhari",
    "Kishoreganj", "Kurigram", "Kushtia", "Lakshmipur", "Lalmonirhat", "Madaripur", "Magura", "Manikganj",
    "Meherpur", "Moulvibazar", "Munshiganj", "Naogaon", "Narail", "Narayanganj", "Narsingdi", "Natore",
    "Netrokona", "Nilphamari", "Noakhali", "Pabna", "Panchagarh", "Patuakhali", "Pirojpur", "Rajbari",
    "Rangamati", "Satkhira", "Shariatpur", "Sherpur", "Sirajganj", "Sunamganj", "Tangail", "Thakurgaon"
];

// বাস কোম্পানিগুলোর ডেটা
const busData = [
    { name: "Shyamoli NR Travels", img: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=400" },
    { name: "Hanif Enterprise", img: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=400" },
    { name: "Green Line", img: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=400" },
    { name: "Golden Line", img: "https://images.unsplash.com/photo-1590333746438-283fd2282aa3?auto=format&fit=crop&w=400" },
    { name: "SB Super Deluxe", img: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=400" },
    { name: "Chitra Express", img: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=400" }
];

let selectedSeats = []; // একাধিক সিট রাখার অ্যারে
let currentBus = "";

// জেলাগুলো লোড করা
const loadDistricts = () => {
    const from = document.getElementById('from_place');
    const to = document.getElementById('to_place');
    districts.sort().forEach(d => {
        from.innerHTML += `<option value="${d}">${d}</option>`;
        to.innerHTML += `<option value="${d}">${d}</option>`;
    });
}
loadDistricts();

// বাস খোঁজার ফাংশন
function searchBus() {
    const from = document.getElementById('from_place').value;
    const to = document.getElementById('to_place').value;
    
    if(!from || !to) {
        alert("Please select both Departure and Destination."); 
        return;
    }

    document.getElementById('bus-list').style.display = 'block';
    const container = document.getElementById('bus-cards-container');
    container.innerHTML = '';

    busData.forEach(bus => {
        container.innerHTML += `
            <div class="bus-card">
                <img src="${bus.img}" class="bus-img-thumb">
                <div class="bus-info">
                    <h3>${bus.name}</h3>
                    <p><i class="fa-solid fa-route"></i> ${from} to ${to}</p>
                </div>
                <button class="select-btn" onclick="showSeats('${bus.name}')">Select Seat</button>
            </div>`;
    });
}

// সিট দেখানোর ফাংশন (একাধিক সিলেকশন লজিক সহ)
function showSeats(bus) {
    currentBus = bus;
    selectedSeats = []; // রিসেট
    document.getElementById('booking-section').style.display = 'block';
    const grid = document.getElementById('seats');
    grid.innerHTML = '';

    for(let i=1; i<=16; i++) {
        let s = document.createElement('div');
        s.className = 'seat'; 
        s.innerText = 'A' + i;
        
        // সিট ক্লিক করার লজিক
        s.onclick = function() {
            if(!this.classList.contains('occupied')) {
                if(this.classList.contains('selected')) {
                    this.classList.remove('selected');
                    // অ্যারে থেকে সিট বাদ দেওয়া
                    selectedSeats = selectedSeats.filter(item => item !== this.innerText);
                } else {
                    this.classList.add('selected');
                    // অ্যারেতে সিট যোগ করা
                    selectedSeats.push(this.innerText);
                }
            }
        };
        grid.appendChild(s);
    }
    // স্মুথ স্ক্রল
    window.scrollTo({top: document.getElementById('booking-section').offsetTop, behavior: 'smooth'});
}

// টিকেট জেনারেট এবং কনফার্মেশন
function generateTicket() {
    const name = document.getElementById('p_name').value;
    const phone = document.getElementById('p_contact').value;
    const nid = document.getElementById('p_nid').value;
    const gender = document.getElementById('p_gender').value;

    if(!name || !phone || !nid || selectedSeats.length === 0) { 
        alert("Please complete all passenger details and select at least one seat!"); 
        return; 
    }

    document.getElementById('ticket-print-area').style.display = 'block';
    const seatList = selectedSeats.join(', '); // সব সিটকে কমা দিয়ে আলাদা করা

    const content = (type) => `
        <div style="text-align:center; border-bottom: 2px solid #000; padding-bottom:10px;">
            <h1 style="color:#800000; margin:0;">${currentBus}</h1>
            <p><strong>Official ${type} Copy</strong></p>
        </div>
        <div style="display:flex; justify-content:space-between; margin-top:20px;">
            <div>
                <p><strong>Passenger:</strong> ${name} (${gender})</p>
                <p><strong>Phone:</strong> ${phone}</p>
                <p><strong>NID:</strong> ${nid}</p>
            </div>
            <div style="text-align:right;">
                <p><strong>Route:</strong> ${document.getElementById('from_place').value} - ${document.getElementById('to_place').value}</p>
                <p><strong>Seats:</strong> <span style="font-size:1.2rem; color:#800000; font-weight:bold;">${seatList}</span></p>
                <p><strong>Total Seats:</strong> ${selectedSeats.length}</p>
                <p><strong>Date:</strong> ${new Date().toLocaleDateString()}</p>
            </div>
        </div>
        <div style="font-weight: bold; color: #800000; font-size: 1.1rem; border: 2px solid #800000; display: inline-block; padding: 5px 15px; margin-top: 15px; border-radius: 5px;">
            HELPLINE: 01772670725
        </div>
    `;

    document.getElementById('passenger-copy').innerHTML = content("Passenger");
    document.getElementById('counter-copy').innerHTML = content("Counter");
    
    // টিকেট এরিয়াতে স্ক্রল করা
    window.scrollTo({top: document.getElementById('ticket-print-area').offsetTop, behavior: 'smooth'});
}