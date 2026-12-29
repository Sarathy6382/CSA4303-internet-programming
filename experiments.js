window.experiments = [
  {
    number: 1,
    sourceNumber: "1",
    title: "Campus Library",
    summary: "Search books and study material, manage borrowing, and track late fines.",
    roles: ["Student", "Librarian"],
    features: ["Book search and inventory", "Borrow history and due dates", "Study materials by year and semester"],
    entity: "Book",
    fields: [["title", "Book title", "text"], ["author", "Author", "text"], ["subject", "Subject", "text"]]
  },
  {
    number: 2,
    sourceNumber: "2",
    title: "Hotel Room Booking",
    summary: "Find rooms by destination and dates, then manage reservations.",
    roles: ["Guest", "Administrator"],
    features: ["Room availability", "Booking history", "Room and price management"],
    entity: "Booking",
    fields: [["guest", "Guest name", "text"], ["destination", "Destination", "text"], ["checkIn", "Check-in", "date"], ["checkOut", "Check-out", "date"]]
  },
  {
    number: 3,
    sourceNumber: "3",
    title: "Bus Ticket Booking",
    summary: "Search routes, view buses, choose seats, and keep ticket records.",
    roles: ["Passenger", "Administrator"],
    features: ["Search by route and date", "Seat and schedule management", "Ticket history"],
    entity: "Ticket",
    fields: [["passenger", "Passenger name", "text"], ["from", "From", "text"], ["to", "To", "text"], ["travelDate", "Travel date", "date"], ["seat", "Seat number", "text"]]
  },
  {
    number: 4,
    sourceNumber: "4",
    title: "Train Reservation",
    summary: "Look up trains and record passenger reservations and PNR details.",
    roles: ["Passenger", "Administrator"],
    features: ["Train and seat availability", "Passenger reservations", "PNR and cancellation records"],
    entity: "Reservation",
    fields: [["passenger", "Passenger name", "text"], ["origin", "Origin station", "text"], ["destination", "Destination station", "text"], ["journeyDate", "Journey date", "date"], ["pnr", "PNR number", "text"]]
  },
  {
    number: 5,
    sourceNumber: "5",
    title: "Flight Reservation",
    summary: "Search flights and save passenger, seat, and ticket information.",
    roles: ["Traveler", "Administrator"],
    features: ["Search by destination and date", "Seat selection", "Ticket and booking status"],
    entity: "Flight booking",
    fields: [["passenger", "Passenger name", "text"], ["from", "From", "text"], ["to", "To", "text"], ["flightDate", "Flight date", "date"], ["seat", "Seat or class", "text"]]
  },
  {
    number: 6,
    sourceNumber: "6",
    title: "Cake Ordering",
    summary: "Browse cakes and record custom orders with delivery details.",
    roles: ["Customer", "Administrator"],
    features: ["Cake catalog and categories", "Custom size and message", "Order status"],
    entity: "Cake order",
    fields: [["customer", "Customer name", "text"], ["cake", "Cake name", "text"], ["size", "Size", "text"], ["message", "Cake message", "text"], ["deliveryDate", "Delivery date", "date"]]
  },
  {
    number: 7,
    sourceNumber: "7",
    title: "Beauty Parlour Appointments",
    summary: "Browse salon services and arrange appointments with a stylist.",
    roles: ["Customer", "Salon manager"],
    features: ["Service and stylist selection", "Appointment calendar", "Reservation history"],
    entity: "Appointment",
    fields: [["customer", "Customer name", "text"], ["service", "Service", "text"], ["stylist", "Stylist", "text"], ["date", "Appointment date", "date"], ["time", "Appointment time", "text"]]
  },
  {
    number: 8,
    sourceNumber: "8",
    title: "Hospital Appointment",
    summary: "Search doctors and record patient appointments by specialty.",
    roles: ["Patient", "Hospital administrator"],
    features: ["Doctor and specialty search", "Appointment scheduling", "Appointment status"],
    entity: "Appointment",
    fields: [["patient", "Patient name", "text"], ["doctor", "Doctor name", "text"], ["specialty", "Specialty", "text"], ["date", "Appointment date", "date"], ["location", "Location", "text"]]
  },
  {
    number: 9,
    sourceNumber: "9",
    title: "TechSavvy Electronics Store",
    summary: "Browse categorized gadgets and keep simple product and order records.",
    roles: ["Customer", "Administrator"],
    features: ["Product catalog and search", "Cart and order records", "Product inventory management"],
    entity: "Product",
    fields: [["name", "Product name", "text"], ["category", "Category", "text"], ["brand", "Brand", "text"], ["price", "Price", "number"], ["stock", "Stock", "number"]]
  },
  {
    number: 10,
    sourceNumber: "10",
    title: "StyleHub Fashion Store",
    summary: "Explore clothing and accessories by category, size, and price.",
    roles: ["Customer", "Administrator"],
    features: ["Product categories and filters", "Wishlist and order records", "Product management"],
    entity: "Product",
    fields: [["name", "Product name", "text"], ["category", "Category", "text"], ["size", "Size", "text"], ["price", "Price", "number"], ["stock", "Stock", "number"]]
  },
  {
    number: 11,
    sourceNumber: "11",
    title: "Home Finder",
    summary: "List and search properties by location, type, and budget.",
    roles: ["Buyer", "Seller", "Agent"],
    features: ["Property listings", "Location and price search", "Viewing requests"],
    entity: "Property",
    fields: [["title", "Property title", "text"], ["location", "Location", "text"], ["type", "Property type", "text"], ["price", "Price", "number"], ["contact", "Agent contact", "text"]]
  },
  {
    number: 12,
    sourceNumber: "12",
    title: "InsureEasy",
    summary: "Keep sample insurance policy and customer records in one place.",
    roles: ["Customer", "Agent", "Administrator"],
    features: ["Policy information", "Customer and agent records", "Due date reminders"],
    entity: "Policy",
    fields: [["customer", "Customer name", "text"], ["policyType", "Policy type", "text"], ["policyNumber", "Policy number", "text"], ["premium", "Premium", "number"], ["dueDate", "Due date", "date"]]
  },
  {
    number: 13,
    sourceNumber: "13",
    title: "BlossomGifts",
    summary: "Display flower and gift products and record scheduled deliveries.",
    roles: ["Customer", "Administrator"],
    features: ["Product categories", "Delivery date selection", "Order summary"],
    entity: "Gift order",
    fields: [["customer", "Customer name", "text"], ["item", "Flower or gift", "text"], ["occasion", "Occasion", "text"], ["price", "Price", "number"], ["deliveryDate", "Delivery date", "date"]]
  },
  {
    number: 14,
    sourceNumber: "14",
    title: "ReNewMarket",
    summary: "Create and browse listings for second-hand goods.",
    roles: ["Buyer", "Seller", "Administrator"],
    features: ["Category-based listings", "Price and item details", "Transaction status"],
    entity: "Listing",
    fields: [["title", "Item title", "text"], ["category", "Category", "text"], ["condition", "Condition", "text"], ["price", "Price", "number"], ["seller", "Seller name", "text"]]
  },
  {
    number: 15,
    sourceNumber: "15",
    title: "EasyToll",
    summary: "Manage toll passes, vehicle details, and payment records.",
    roles: ["Driver", "Toll gate user", "Administrator"],
    features: ["Vehicle and toll pass details", "Pass approval", "Toll transaction history"],
    entity: "Toll pass",
    fields: [["owner", "Owner name", "text"], ["vehicle", "Vehicle number", "text"], ["passType", "Pass type", "text"], ["amount", "Amount", "number"], ["validUntil", "Valid until", "date"]]
  },
  {
    number: 16,
    sourceNumber: "16",
    title: "ComplainEase",
    summary: "Submit complaints and track their status through resolution.",
    roles: ["User", "Officer", "Administrator"],
    features: ["Complaint submission", "Status updates", "Officer assignment"],
    entity: "Complaint",
    fields: [["name", "Complainant name", "text"], ["category", "Category", "text"], ["location", "Location", "text"], ["description", "Description", "text"], ["status", "Status", "text"]]
  },
  {
    number: 17,
    sourceNumber: "17",
    title: "VoteOnline",
    summary: "Manage sample election candidates, voters, and voting results.",
    roles: ["Voter", "Election administrator"],
    features: ["Candidate and election lists", "Voter allocation", "Result overview"],
    entity: "Candidate",
    fields: [["name", "Candidate name", "text"], ["election", "Election", "text"], ["ward", "Ward", "text"], ["party", "Party or group", "text"]]
  },
  {
    number: 18,
    sourceNumber: "18",
    title: "AgriMart",
    summary: "List agricultural supplies and record customer orders.",
    roles: ["Farmer", "Customer", "Administrator"],
    features: ["Agricultural product catalog", "Cart and order records", "Shipping status"],
    entity: "Product",
    fields: [["name", "Product name", "text"], ["category", "Category", "text"], ["description", "Description", "text"], ["price", "Price", "number"], ["stock", "Stock", "number"]]
  },
  {
    number: 19,
    sourceNumber: "19",
    title: "VetCure Consultation",
    summary: "Record animal health questions and responses from doctors.",
    roles: ["Farmer", "Doctor"],
    features: ["Consultation requests", "Doctor responses", "Animal and disease records"],
    entity: "Consultation",
    fields: [["farmer", "Farmer name", "text"], ["animal", "Animal", "text"], ["symptoms", "Symptoms", "text"], ["doctor", "Doctor name", "text"], ["status", "Status", "text"]]
  },
  {
    number: 20,
    sourceNumber: "20",
    title: "RentRide",
    summary: "Browse vehicles and record rental requests and dates.",
    roles: ["Renter", "Administrator"],
    features: ["Vehicle search", "Rental booking", "Vehicle and booking management"],
    entity: "Rental",
    fields: [["customer", "Customer name", "text"], ["vehicle", "Vehicle", "text"], ["location", "Pickup location", "text"], ["startDate", "Start date", "date"], ["endDate", "End date", "date"]]
  },
  {
    number: 21,
    sourceNumber: "21",
    title: "Job Vacancy Portal",
    summary: "Post vacancies and keep track of candidate applications.",
    roles: ["Job seeker", "Director", "Administrator"],
    features: ["Vacancy search and filters", "Online applications", "Applicant records"],
    entity: "Vacancy",
    fields: [["title", "Job title", "text"], ["company", "Company", "text"], ["location", "Location", "text"], ["category", "Category", "text"], ["closingDate", "Closing date", "date"]]
  },
  {
    number: 22,
    sourceNumber: "22",
    title: "Solid Waste Management",
    summary: "Track garbage bins, collection routes, drivers, and reports.",
    roles: ["Public user", "Driver", "Administrator"],
    features: ["Bin records", "Collection routes", "Complaint tracking"],
    entity: "Garbage bin",
    fields: [["binId", "Bin ID", "text"], ["location", "Location", "text"], ["capacity", "Capacity", "number"], ["driver", "Assigned driver", "text"], ["status", "Collection status", "text"]]
  },
  {
    number: 23,
    sourceNumber: "23",
    title: "Blood Donor Management",
    summary: "Find donor and blood-bank records by blood group and location.",
    roles: ["Donor", "Hospital"],
    features: ["Donor registration", "Blood group search", "Blood-bank status"],
    entity: "Donor",
    fields: [["name", "Donor name", "text"], ["bloodGroup", "Blood group", "text"], ["location", "Location", "text"], ["phone", "Phone", "text"], ["lastDonation", "Last donation", "date"]]
  },
  {
    number: 24,
    sourceNumber: "24",
    title: "Wanderlust Travels",
    summary: "Organize travel listings and customer accommodation bookings.",
    roles: ["Traveler", "Administrator"],
    features: ["Destination and travel details", "Accommodation records", "Booking management"],
    entity: "Travel booking",
    fields: [["traveler", "Traveler name", "text"], ["destination", "Destination", "text"], ["travelDate", "Travel date", "date"], ["accommodation", "Accommodation", "text"], ["guests", "Guests", "number"]]
  },
  {
    number: 25,
    sourceNumber: "25",
    title: "Roadside Assistance",
    summary: "Find nearby mechanics and record roadside service requests.",
    roles: ["Driver", "Mechanic", "Administrator"],
    features: ["Mechanic directory", "Location-based requests", "Customer feedback"],
    entity: "Service request",
    fields: [["customer", "Customer name", "text"], ["vehicle", "Vehicle", "text"], ["location", "Location", "text"], ["issue", "Issue", "text"], ["mechanic", "Mechanic", "text"]]
  },
  {
    number: 26,
    sourceNumber: "26",
    title: "Traffic Challan Management",
    summary: "Create traffic cases and let vehicle owners view their challans.",
    roles: ["Vehicle owner", "Police", "Administrator"],
    features: ["Traffic case entry", "Proof and vehicle details", "Challan status"],
    entity: "Traffic case",
    fields: [["owner", "Vehicle owner", "text"], ["vehicle", "Vehicle number", "text"], ["violation", "Violation", "text"], ["fine", "Fine amount", "number"], ["date", "Case date", "date"]]
  },
  {
    number: 27,
    sourceNumber: "27",
    title: "Bus Pass Management",
    summary: "Apply for student and route passes and track validity.",
    roles: ["Passenger", "Conductor", "Administrator"],
    features: ["Pass application", "Route details", "Renewal and verification"],
    entity: "Bus pass",
    fields: [["name", "Passenger name", "text"], ["passType", "Pass type", "text"], ["schoolOrWork", "School or workplace", "text"], ["route", "Route", "text"], ["validUntil", "Valid until", "date"]]
  },
  {
    number: 28,
    sourceNumber: "28",
    title: "ArtistryHub Portfolio",
    summary: "Showcase an artist biography, artworks, events, and contact details.",
    roles: ["Artist", "Visitor"],
    features: ["Artist profile", "Artwork portfolio", "Events and inquiries"],
    entity: "Artwork",
    fields: [["title", "Artwork title", "text"], ["medium", "Medium", "text"], ["year", "Year", "number"], ["description", "Description", "text"], ["imageUrl", "Image URL", "url"]]
  },
  {
    number: 29,
    sourceNumber: "28 (duplicate)",
    title: "Event Information Page",
    summary: "Present event speakers, venue, schedule, purpose, and registration.",
    roles: ["Organizer", "Attendee"],
    features: ["Event schedule", "Speaker details", "Registration list"],
    entity: "Registration",
    fields: [["attendee", "Attendee name", "text"], ["email", "Email", "email"], ["event", "Event name", "text"], ["session", "Session", "text"]]
  },
  {
    number: 30,
    sourceNumber: "30",
    title: "IJSSE Journal Website",
    summary: "Organize journal pages and sample article submissions.",
    roles: ["Author", "Reviewer", "Editor"],
    features: ["Author and reviewer access", "Manuscript tracking", "Journal issue records"],
    entity: "Manuscript",
    fields: [["title", "Article title", "text"], ["author", "Author", "text"], ["category", "Journal section", "text"], ["submitted", "Submission date", "date"], ["status", "Status", "text"]]
  },
  {
    number: 31,
    sourceNumber: "31",
    title: "Ko-Matha Dairy Farm",
    summary: "Track dairy stock, products, customer purchases, and vendors.",
    roles: ["Administrator", "Customer", "Vendor"],
    features: ["Product and stock records", "Customer orders", "Daily and monthly reports"],
    entity: "Dairy product",
    fields: [["product", "Product", "text"], ["vendor", "Vendor", "text"], ["quantity", "Quantity", "number"], ["price", "Price", "number"], ["date", "Stock date", "date"]]
  },
  {
    number: 32,
    sourceNumber: "32",
    title: "Ram Infotech Laptop Sales and Service",
    summary: "Manage laptop stock, sales, customer service, and repair requests.",
    roles: ["Customer", "Administrator", "Technician"],
    features: ["Laptop catalog", "Service requests", "Stock and sales records"],
    entity: "Laptop service",
    fields: [["customer", "Customer name", "text"], ["model", "Laptop model", "text"], ["issue", "Service issue", "text"], ["serviceDate", "Service date", "date"], ["status", "Status", "text"]]
  },
  {
    number: 33,
    sourceNumber: "33",
    title: "KodaikanalEats Restaurant Booking",
    summary: "Search restaurants and record table reservations and guest details.",
    roles: ["Customer", "Restaurant administrator"],
    features: ["Restaurant and cuisine search", "Table reservations", "Restaurant details"],
    entity: "Table booking",
    fields: [["customer", "Customer name", "text"], ["restaurant", "Restaurant", "text"], ["guests", "Number of guests", "number"], ["date", "Booking date", "date"], ["time", "Booking time", "text"]]
  },
  {
    number: 34,
    sourceNumber: "34",
    title: "LearnWell Tuition Centre",
    summary: "Manage courses, teachers, students, and tuition registrations.",
    roles: ["Student", "Teacher", "Administrator"],
    features: ["Course and subject listings", "Online registration", "Fees and announcements"],
    entity: "Course registration",
    fields: [["student", "Student name", "text"], ["subject", "Subject", "text"], ["teacher", "Teacher", "text"], ["mode", "Online or offline", "text"], ["startDate", "Start date", "date"]]
  },
  {
    number: 35,
    sourceNumber: "35",
    title: "Bus Pass Renewal",
    summary: "Create and renew route and student passes with conductor verification.",
    roles: ["Passenger", "Conductor", "Administrator"],
    features: ["Pass application and renewal", "Route information", "Pass verification"],
    entity: "Pass application",
    fields: [["name", "Passenger name", "text"], ["passType", "Pass type", "text"], ["route", "Route", "text"], ["schoolOrWork", "School or workplace", "text"], ["renewalDate", "Renewal date", "date"]]
  },
  {
    number: 36,
    sourceNumber: "36",
    title: "EduConnect Teaching Platform",
    summary: "Organize courses, teacher allocation, and learning schedules.",
    roles: ["Student", "Teacher", "Administrator"],
    features: ["Course catalog", "Subject allocation", "Class time management"],
    entity: "Course",
    fields: [["title", "Course title", "text"], ["teacher", "Teacher", "text"], ["subject", "Subject", "text"], ["schedule", "Class schedule", "text"], ["fee", "Course fee", "number"]]
  },
  {
    number: 37,
    sourceNumber: "36 (duplicate)",
    title: "BookHaven Online Bookstore",
    summary: "Browse book categories and manage simple cart and catalog records.",
    roles: ["Customer", "Administrator"],
    features: ["Book catalog and search", "Category filtering", "Cart and order details"],
    entity: "Book",
    fields: [["title", "Book title", "text"], ["author", "Author", "text"], ["genre", "Genre", "text"], ["price", "Price", "number"], ["stock", "Stock", "number"]]
  },
  {
    number: 38,
    sourceNumber: "37",
    title: "MyProfessionalShowcase Portfolio",
    summary: "Present a professional profile, projects, resume, and contact form.",
    roles: ["Professional", "Visitor"],
    features: ["Skills and biography", "Project portfolio", "Resume and inquiries"],
    entity: "Portfolio project",
    fields: [["title", "Project title", "text"], ["role", "Role", "text"], ["technology", "Technology", "text"], ["year", "Year", "number"], ["link", "Project link", "url"]]
  },
  {
    number: 39,
    sourceNumber: "38",
    title: "Gourmet Haven Restaurant",
    summary: "Show restaurant information, menu items, and table reservations.",
    roles: ["Guest", "Restaurant administrator"],
    features: ["Menu categories", "Restaurant contact details", "Table reservations"],
    entity: "Menu item",
    fields: [["name", "Dish name", "text"], ["category", "Category", "text"], ["description", "Description", "text"], ["price", "Price", "number"], ["availability", "Available", "text"]]
  },
  {
    number: 40,
    sourceNumber: "39",
    title: "Simple Online Store",
    summary: "List products, filter a catalog, and track cart and order records.",
    roles: ["Customer", "Administrator"],
    features: ["Product catalog", "Cart and quantity records", "Order status"],
    entity: "Product",
    fields: [["name", "Product name", "text"], ["category", "Category", "text"], ["brand", "Brand", "text"], ["price", "Price", "number"], ["availability", "Availability", "text"]]
  },
  {
    number: 41,
    sourceNumber: "40",
    title: "Travel Blog",
    summary: "Publish travel stories, destinations, photos, and reader comments.",
    roles: ["Blogger", "Reader"],
    features: ["Destination categories", "Travel article records", "Reader engagement"],
    entity: "Blog post",
    fields: [["title", "Post title", "text"], ["destination", "Destination", "text"], ["category", "Category", "text"], ["date", "Travel date", "date"], ["story", "Short story", "text"]]
  },
  {
    number: 42,
    sourceNumber: "41",
    title: "Digital Recipe Book",
    summary: "Save and search recipes with ingredients and cooking instructions.",
    roles: ["Cook", "Reader"],
    features: ["Recipe search and categories", "Ingredients and instructions", "Ratings and comments"],
    entity: "Recipe",
    fields: [["name", "Recipe name", "text"], ["cuisine", "Cuisine", "text"], ["prepTime", "Preparation time", "text"], ["servings", "Servings", "number"], ["ingredients", "Ingredients", "textarea"], ["instructions", "Cooking instructions", "textarea"]]
  },
  {
    number: 43,
    sourceNumber: "42",
    title: "Electricity Bill Payment",
    summary: "Calculate a sample electricity bill and keep payment records.",
    roles: ["Customer", "Administrator"],
    features: ["Domestic and commercial tariffs", "Due date and late fine", "Payment history"],
    entity: "Electricity bill",
    fields: [["customer", "Customer name", "text"], ["connectionType", "Connection type", "select", ["Domestic", "Commercial"]], ["units", "Units used", "number"], ["dueDate", "Due date", "date"], ["paid", "Amount paid", "number"]]
  },
  {
    number: 44,
    sourceNumber: "43",
    title: "Placement Examination",
    summary: "Schedule exams, list candidates, and record sample results.",
    roles: ["Candidate", "Administrator"],
    features: ["Exam schedule", "Candidate access", "Scores and result list"],
    entity: "Exam result",
    fields: [["candidate", "Candidate name", "text"], ["exam", "Exam name", "text"], ["schedule", "Exam date", "date"], ["score", "Score", "number"], ["status", "Result status", "text"]]
  },
  {
    number: 45,
    sourceNumber: "44",
    title: "Painting Ratings and Reviews",
    summary: "Display paintings and collect customer ratings and feedback.",
    roles: ["Artist", "Customer", "Administrator"],
    features: ["Painting listings", "One-to-five-star ratings", "Review summary"],
    entity: "Painting review",
    fields: [["painting", "Painting title", "text"], ["reviewer", "Reviewer name", "text"], ["rating", "Rating (1-5)", "number"], ["comment", "Comment", "text"], ["date", "Review date", "date"]]
  },
  {
    number: 46,
    sourceNumber: "45",
    title: "Income Tax Calculator",
    summary: "Enter income and deductions to calculate a sample tax breakdown.",
    roles: ["Employee", "Administrator"],
    features: ["Income and deduction inputs", "Tax slab calculation", "Net income summary"],
    entity: "Tax calculation",
    fields: [["employee", "Employee name", "text"], ["grossMonthly", "Monthly gross pay", "number"], ["hraMonthly", "Monthly HRA", "number"], ["pensionMonthly", "Monthly pension", "number"], ["insuranceMonthly", "Monthly insurance", "number"]]
  },
  {
    number: 47,
    sourceNumber: "46",
    title: "Phone Bill Payment",
    summary: "View phone bill details and record sample payments and due dates.",
    roles: ["Customer", "Administrator"],
    features: ["Monthly bill details", "Payment records", "Due date reminders"],
    entity: "Phone bill",
    fields: [["customer", "Customer name", "text"], ["phone", "Phone number", "text"], ["amount", "Bill amount", "number"], ["dueDate", "Due date", "date"], ["paymentDate", "Payment date", "date"]]
  }
];
