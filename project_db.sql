-- ১. ডাটাবেস তৈরি এবং ব্যবহার
CREATE DATABASE IF NOT EXISTS BusProject;
USE BusProject;

-- ২. পুরোনো টেবিল থাকলে মুছে ফেলা (যাতে নতুন স্ট্রাকচার ঠিকভাবে তৈরি হয়)
SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS Tickets;
DROP TABLE IF EXISTS Passengers;
DROP TABLE IF EXISTS Buses;
DROP TABLE IF EXISTS Districts;
SET FOREIGN_KEY_CHECKS = 1;

-- ৩. বাংলাদেশের ৬৪টি জেলা রাখার টেবিল
CREATE TABLE Districts (
    DistrictID INT PRIMARY KEY AUTO_INCREMENT,
    DistrictName VARCHAR(50) UNIQUE NOT NULL
);

-- ৪. বাসের তথ্য রাখার টেবিল (P3: Complex Relationships)
CREATE TABLE Buses (
    BusID INT PRIMARY KEY AUTO_INCREMENT,
    OperatorName VARCHAR(100) NOT NULL,
    BusType VARCHAR(50),
    TotalSeats INT DEFAULT 40
);

-- ৫. যাত্রীদের তথ্য (NID এবং Gender সহ)
CREATE TABLE Passengers (
    PassengerID INT PRIMARY KEY AUTO_INCREMENT,
    Name VARCHAR(100) NOT NULL,
    Gender ENUM('Male', 'Female', 'Other') NOT NULL,
    Phone VARCHAR(15) NOT NULL,
    NID VARCHAR(20) UNIQUE NOT NULL -- P5: Data Integrity (NID ডুপ্লিকেট হবে না)
);

-- ৬. টিকিট বুকিং টেবিল (Multi-seat এবং Concurrency Control)
CREATE TABLE Tickets (
    TicketID INT PRIMARY KEY AUTO_INCREMENT,
    BusID INT,
    PassengerID INT,
    SeatNumber VARCHAR(10) NOT NULL,
    FromPlace VARCHAR(50),
    ToPlace VARCHAR(50),
    BookingTime TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (BusID) REFERENCES Buses(BusID),
    FOREIGN KEY (PassengerID) REFERENCES Passengers(PassengerID),
    -- একটি বাসে একটি সিট যেন দ্বিতীয়বার বুক না হয় (P5 Logic)
    UNIQUE KEY unique_bus_seat (BusID, SeatNumber) 
);

-- ৭. সব বাস কোম্পানি ইনসার্ট করা
INSERT INTO Buses (OperatorName, BusType) VALUES 
('Shyamoli NR Travels', 'AC - Business Class'),
('Hanif Enterprise', 'Non-AC Deluxe'),
('Green Line', 'Double Decker AC'),
('Golden Line', 'Scania Luxury AC'),
('SB Super Deluxe', 'Non-AC'),
('Chitra Express', 'Economy Class'),
('Ena Transport', 'Hyundai AC'),
('Desh Travels', 'Hino 1J AC');

-- ৮. কিছু প্রধান জেলা ইনসার্ট করা (বাকিগুলো আপনি ফ্রন্টএন্ড ড্রপডাউন থেকে পাবেন)
INSERT INTO Districts (DistrictName) VALUES 
('Dhaka'), ('Chittagong'), ('Sylhet'), ('Rajshahi'), 
('Khulna'), ('Barisal'), ('Rangpur'), ('Mymensingh'), ('Cox\'s Bazar');

-- ৯. ডেটা চেক করার জন্য কুয়েরি
SELECT * FROM Buses;