/* ─── Blood Types ──────────────────────────────────────────────────────────── */

export const BLOOD_TYPES = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

export const SUPPORTED_KARNATAKA_DISTRICTS = ["Bengaluru", "Hassan", "Shivamogga", "Mangaluru", "Udupi"];

export const KARNATAKA_DISTRICT_COORDS = {
  Bengaluru: { latitude: 12.9716, longitude: 77.5946 },
  Hassan: { latitude: 13.0101, longitude: 76.1033 },
  Shivamogga: { latitude: 13.9299, longitude: 75.5681 },
  Mangaluru: { latitude: 12.9141, longitude: 74.856 },
  Udupi: { latitude: 13.3409, longitude: 74.7421 },
};

/* ─── All India States & Districts ─────────────────────────────────────────── */

export const INDIA_LOCATIONS = {
  "Andhra Pradesh": ["Visakhapatnam","Vijayawada","Guntur","Tirupati","Kurnool","Nellore","Kakinada","Rajahmundry","Kadapa","Anantapur","Eluru","Ongole","Srikakulam","Vizianagaram","Chittoor"],
  "Arunachal Pradesh": ["Itanagar","Naharlagun","Pasighat","Tawang","Ziro","Bomdila","Tezu","Roing","Aalo","Changlang"],
  "Assam": ["Guwahati","Dibrugarh","Silchar","Jorhat","Nagaon","Tinsukia","Tezpur","Bongaigaon","Sivasagar","Karimganj","Goalpara","Dhubri","Barpeta","Lakhimpur","Hailakandi"],
  "Bihar": ["Patna","Gaya","Bhagalpur","Muzaffarpur","Purnia","Darbhanga","Arrah","Begusarai","Katihar","Munger","Chapra","Hajipur","Sasaram","Bettiah","Motihari"],
  "Chhattisgarh": ["Raipur","Bhilai","Bilaspur","Korba","Durg","Rajnandgaon","Jagdalpur","Raigarh","Ambikapur","Dhamtari","Kanker","Kawardha","Mahasamund","Janjgir","Kondagaon"],
  "Goa": ["Panaji","Margao","Vasco da Gama","Mapusa","Ponda","Bicholim","Canacona","Quepem","Sanquelim","Sanguem"],
  "Gujarat": ["Ahmedabad","Surat","Vadodara","Rajkot","Bhavnagar","Jamnagar","Junagadh","Gandhinagar","Anand","Nadiad","Bharuch","Morbi","Mehsana","Surendranagar","Navsari","Patan","Botad"],
  "Haryana": ["Faridabad","Gurugram","Panipat","Ambala","Yamunanagar","Rohtak","Hisar","Karnal","Sonipat","Panchkula","Bhiwani","Sirsa","Bahadurgarh","Jind","Thanesar"],
  "Himachal Pradesh": ["Shimla","Dharamsala","Mandi","Solan","Kullu","Bilaspur","Hamirpur","Una","Chamba","Nahan","Palampur","Sundarnagar","Kangra","Sirmaur","Kinnaur"],
  "Jharkhand": ["Ranchi","Jamshedpur","Dhanbad","Bokaro","Hazaribagh","Deoghar","Phusro","Giridih","Ramgarh","Medininagar","Chaibasa","Dumka","Chirkunda","Pakur","Simdega"],
  "Karnataka": ["Bengaluru","Mysuru","Hubballi","Mangaluru","Kalaburagi","Belagavi","Davanagere","Ballari","Shivamogga","Tumakuru","Vijayapura","Bidar","Hassan","Chitradurga","Udupi","Raichur","Dharwad"],
  "Kerala": ["Thiruvananthapuram","Kochi","Kozhikode","Thrissur","Kollam","Kannur","Alappuzha","Palakkad","Kottayam","Malappuram","Ernakulam","Idukki","Wayanad","Kasaragod","Pathanamthitta"],
  "Madhya Pradesh": ["Bhopal","Indore","Jabalpur","Gwalior","Ujjain","Sagar","Ratlam","Satna","Murwara","Dewas","Rewa","Singrauli","Burhanpur","Khandwa","Chhindwara","Vidisha","Shivpuri"],
  "Maharashtra": ["Mumbai","Pune","Nagpur","Thane","Nashik","Aurangabad","Solapur","Amravati","Kolhapur","Nanded","Sangli","Malegaon","Jalgaon","Akola","Latur","Dhule","Ahmednagar","Chandrapur","Parbhani","Hingoli"],
  "Manipur": ["Imphal","Thoubal","Bishnupur","Churachandpur","Ukhrul","Senapati","Tamenglong","Jiribam","Kakching","Chandel"],
  "Meghalaya": ["Shillong","Tura","Jowai","Nongstoin","Baghmara","Williamnagar","Resubelpara","Ampati","Khliehriat","Mawkyrwat"],
  "Mizoram": ["Aizawl","Lunglei","Champhai","Serchhip","Kolasib","Lawngtlai","Mamit","Saiha","Hnahthial","Khawzawl"],
  "Nagaland": ["Kohima","Dimapur","Mokokchung","Tuensang","Wokha","Mon","Zunheboto","Phek","Longleng","Peren"],
  "Odisha": ["Bhubaneswar","Cuttack","Rourkela","Brahmapur","Sambalpur","Puri","Balasore","Bhadrak","Baripada","Jharsuguda","Koraput","Jeypore","Kendrapara","Angul","Dhenkanal","Paradip"],
  "Punjab": ["Ludhiana","Amritsar","Jalandhar","Patiala","Bathinda","Mohali","Pathankot","Hoshiarpur","Batala","Moga","Firozpur","Sangrur","Kapurthala","Faridkot","Gurdaspur"],
  "Rajasthan": ["Jaipur","Jodhpur","Kota","Bikaner","Ajmer","Udaipur","Bhilwara","Alwar","Bharatpur","Sikar","Sri Ganganagar","Pali","Barmer","Chittorgarh","Nagaur","Tonk","Sawai Madhopur"],
  "Sikkim": ["Gangtok","Namchi","Gyalshing","Mangan","Ravangla","Singtam","Jorethang","Rangpo","Rongli","Chungthang"],
  "Tamil Nadu": ["Chennai","Coimbatore","Madurai","Tiruchirappalli","Salem","Tirunelveli","Tiruppur","Vellore","Erode","Thoothukudi","Dindigul","Thanjavur","Ranipet","Sivakasi","Karur","Udhagamandalam","Hosur","Nagercoil","Kanchipuram","Cuddalore"],
  "Telangana": ["Hyderabad","Warangal","Nizamabad","Khammam","Karimnagar","Ramagundam","Mahbubnagar","Nalgonda","Adilabad","Suryapet","Miryalaguda","Siddipet","Bhongir","Vikarabad","Mancherial"],
  "Tripura": ["Agartala","Udaipur","Dharmanagar","Kailasahar","Belonia","Sabroom","Ambassa","Bishramganj","Kumarghat","Khowai"],
  "Uttar Pradesh": ["Lucknow","Kanpur","Agra","Varanasi","Meerut","Prayagraj","Ghaziabad","Noida","Bareilly","Aligarh","Moradabad","Saharanpur","Gorakhpur","Faizabad","Jhansi","Muzaffarnagar","Mathura","Firozabad","Rampur","Shahjahanpur"],
  "Uttarakhand": ["Dehradun","Haridwar","Roorkee","Haldwani","Rudrapur","Kashipur","Rishikesh","Kotdwar","Ramnagar","Mussoorie","Nainital","Almora","Pithoragarh","Bageshwar","Chamoli"],
  "West Bengal": ["Kolkata","Howrah","Durgapur","Asansol","Siliguri","Bardhaman","Malda","Baharampur","Habra","Kharagpur","Shantipur","Darjeeling","Cooch Behar","Haldia","Midnapore","Bankura","Purulia","Jalpaiguri"],
  "Andaman & Nicobar Islands": ["Port Blair","Diglipur","Mayabunder","Car Nicobar","Rangat","Ferrargunj","Bambooflat","Wimberlygunj","Long Island","Neil Island"],
  "Chandigarh": ["Chandigarh","Manimajra","Panchkula","Mohali","Kharar","Zirakpur","Mullanpur","Naya Gaon","Dhanas","Raipur Kalan"],
  "Dadra & Nagar Haveli and Daman & Diu": ["Daman","Diu","Silvassa","Amli","Khanvel","Naroli","Samarvarni","Masat","Dadra","Nani Daman"],
  "Delhi": ["New Delhi","North Delhi","South Delhi","East Delhi","West Delhi","Central Delhi","Dwarka","Rohini","Shahdara","Noida Extension","Pitampura","Saket","Lajpat Nagar","Connaught Place","Janakpuri"],
  "Jammu & Kashmir": ["Srinagar","Jammu","Anantnag","Baramulla","Sopore","Kathua","Udhampur","Kupwara","Pulwama","Bandipora","Ganderbal","Kulgam","Shopian","Ramban","Doda"],
  "Ladakh": ["Leh","Kargil","Nubra","Zanskar","Drass","Sankoo","Padum","Nobra","Turtuk","Hanle"],
  "Lakshadweep": ["Kavaratti","Agatti","Minicoy","Amini","Andrott","Kalpeni","Kiltan","Chetlat","Bitra","Kadmat"],
  "Puducherry": ["Puducherry","Karaikal","Mahe","Yanam","Ozhukarai","Villianur","Ariyankuppam","Nettapakkam","Bahour","Mannadipet"],
};

export const ALL_STATES = Object.keys(INDIA_LOCATIONS).sort();

/* ─── Data Generator Source Names ──────────────────────────────────────────── */

export const HOSPITAL_NAMES = [
  "Apollo","Fortis","AIIMS","Max Super Specialty","Manipal","Narayana Health",
  "Lilavati","KEM","Ruby Hall","KIMS","Global","Care","Columbia Asia",
  "Yashoda","Rainbow","Sir Ganga Ram","Medanta","Tata Memorial",
  "Christian Medical","Amrita Institute",
];

export const DONOR_FIRSTNAMES_M = [
  "Rahul","Amit","Vikram","Suresh","Arjun","Deepak","Manoj","Rajesh",
  "Sanjay","Arun","Praveen","Kiran","Naveen","Anand","Rohit","Ganesh",
  "Sunil","Ajay","Ramesh","Vinod",
];

export const DONOR_FIRSTNAMES_F = [
  "Priya","Sneha","Anita","Kavya","Meera","Sunita","Pooja","Rekha",
  "Lakshmi","Divya","Sona","Asha","Nisha","Geeta","Ritu","Preeti",
  "Swati","Manju","Usha","Radha",
];

export const DONOR_LASTNAMES = [
  "Sharma","Kumar","Singh","Patel","Gupta","Nair","Iyer","Rao","Reddy",
  "Verma","Joshi","Menon","Das","Jain","Mishra","Pillai","Bhat",
  "Chauhan","Tiwari","Pandey",
];

/* ─── Navigation ───────────────────────────────────────────────────────────── */

export const NAV_ITEMS = [
  { key: "dashboard",    label: "Dashboard",    icon: "◈",  path: "/" },
  { key: "find-blood",   label: "Find Blood",   icon: "🔍", path: "/find-blood" },
  { key: "local-donors", label: "Local Donors", icon: "🩸", path: "/local-donors" },
  { key: "hospitals",    label: "Hospitals",     icon: "🏥", path: "/hospitals" },
  { key: "donate",       label: "Donate",        icon: "💉", path: "/donate" },
  { key: "track",        label: "Track",         icon: "📍", path: "/track" },
];

/* Role-specific dashboard nav items — shown conditionally */
export const ROLE_NAV_ITEMS = {
  donor:     { key: "my-dashboard", label: "My Dashboard", icon: "🩸", path: "/dashboard/donor" },
  hospital:  { key: "my-dashboard", label: "My Dashboard", icon: "🏥", path: "/dashboard/hospital" },
  bloodbank: { key: "my-dashboard", label: "My Dashboard", icon: "🏦", path: "/dashboard/bloodbank" },
  admin:     { key: "my-dashboard", label: "Admin Panel",  icon: "⚙️", path: "/dashboard/admin" },
};

export const PAGE_SUBTITLES = {
  "/":              "Real-time blood management overview",
  "/find-blood":    "Locate nearest blood banks & donors",
  "/local-donors":  "Browse & contact verified local donors near you",
  "/donate":        "Register as a blood donor",
  "/hospitals":     "Partner hospital blood inventory",
  "/track":         "Live location & availability tracker",
  "/dashboard/donor":    "Your donor profile & activity",
  "/dashboard/hospital": "Manage blood requests & inventory",
  "/dashboard/bloodbank":"Blood bank operations",
  "/dashboard/admin":    "System administration & analytics",
};

/* ─── Coordinate Lookup ────────────────────────────────────────────────────── */

export const STATE_COORDS_LAT = {
  "Andhra Pradesh": 15.9, "Arunachal Pradesh": 28.2, "Assam": 26.2,
  "Bihar": 25.1, "Chhattisgarh": 21.3, "Goa": 15.3, "Gujarat": 23.0,
  "Haryana": 29.1, "Himachal Pradesh": 31.1, "Jharkhand": 23.3,
  "Karnataka": 14.5, "Kerala": 10.0, "Madhya Pradesh": 22.9,
  "Maharashtra": 19.7, "Manipur": 24.7, "Meghalaya": 25.5,
  "Mizoram": 23.2, "Nagaland": 26.2, "Odisha": 20.9, "Punjab": 31.1,
  "Rajasthan": 27.0, "Sikkim": 27.5, "Tamil Nadu": 11.1,
  "Telangana": 17.4, "Tripura": 23.9, "Uttar Pradesh": 26.8,
  "Uttarakhand": 30.1, "West Bengal": 22.6, "Delhi": 28.6,
  "Andaman & Nicobar Islands": 11.7, "Chandigarh": 30.7,
  "Jammu & Kashmir": 33.7, "Ladakh": 34.2, "Lakshadweep": 10.6,
  "Puducherry": 11.9, "Dadra & Nagar Haveli and Daman & Diu": 20.4,
};

export const STATE_COORDS_LNG = {
  "Andhra Pradesh": 79.7, "Arunachal Pradesh": 94.7, "Assam": 92.9,
  "Bihar": 85.3, "Chhattisgarh": 82.2, "Goa": 74.1, "Gujarat": 72.6,
  "Haryana": 76.1, "Himachal Pradesh": 77.2, "Jharkhand": 85.3,
  "Karnataka": 75.7, "Kerala": 76.2, "Madhya Pradesh": 78.7,
  "Maharashtra": 75.7, "Manipur": 93.9, "Meghalaya": 91.4,
  "Mizoram": 92.7, "Nagaland": 94.6, "Odisha": 85.1, "Punjab": 75.3,
  "Rajasthan": 74.2, "Sikkim": 88.5, "Tamil Nadu": 78.7,
  "Telangana": 79.1, "Tripura": 91.7, "Uttar Pradesh": 80.9,
  "Uttarakhand": 79.5, "West Bengal": 87.9, "Delhi": 77.2,
  "Andaman & Nicobar Islands": 92.6, "Chandigarh": 76.8,
  "Jammu & Kashmir": 75.3, "Ladakh": 77.6, "Lakshadweep": 72.6,
  "Puducherry": 79.8, "Dadra & Nagar Haveli and Daman & Diu": 73.0,
};
