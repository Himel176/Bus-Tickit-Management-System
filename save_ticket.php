<?php
// ১. ডাটাবেস কানেকশন ফাইল ইনক্লুড করা
include 'config.php';

// ২. ফ্রন্টএন্ড থেকে আসা ডেটা চেক করা
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // জাভাস্ক্রিপ্ট থেকে পাঠানো ডেটা রিসিভ করা
    $busName = $_POST['bus_id']; // এখানে বাসের নাম বা আইডি আসবে
    $passengerName = $_POST['name'];
    $gender = $_POST['gender'];
    $phone = $_POST['phone'];
    $nid = $_POST['nid'];
    $fromPlace = $_POST['from_place'];
    $toPlace = $_POST['to_place'];
    
    // একাধিক সিটকে কমা দিয়ে আলাদা করে অ্যারেতে নেওয়া (যেমন: A1, A2)
    $seats = explode(',', $_POST['seats']); 

    // ৩. প্রথমে প্যাসেঞ্জার তথ্য Passengers টেবিলে সেভ করা
    // এখানে আমরা IGNORE ব্যবহার করছি যাতে একই NID থাকলে নতুন করে ইনসার্ট না হয়
    $sql_p = "INSERT INTO Passengers (Name, Gender, Phone, NID) 
              VALUES ('$passengerName', '$gender', '$phone', '$nid')
              ON DUPLICATE KEY UPDATE Name='$passengerName'";
    
    if ($conn->query($sql_p) === TRUE) {
        // নতুন ইনসার্ট হওয়া প্যাসেঞ্জারের আইডি নেওয়া
        $passengerID = $conn->insert_id;
        if($passengerID == 0){
            // যদি প্যাসেঞ্জার আগে থেকেই থাকে, তবে তার আইডি খুঁজে বের করা
            $res = $conn->query("SELECT PassengerID FROM Passengers WHERE NID='$nid'");
            $row = $res->fetch_assoc();
            $passengerID = $row['PassengerID'];
        }

        $successCount = 0;
        $errorSeats = [];

        // ৪. প্রতিটি সিটের জন্য আলাদা টিকিট এন্ট্রি (Loop for Multi-seat)
        foreach ($seats as $seatNumber) {
            $seatNumber = trim($seatNumber); // বাড়তি স্পেস রিমুভ করা
            
            // ডাটাবেসে টিকিট সেভ করার কুয়েরি (P5: Concurrency Control)
            $sql_t = "INSERT INTO Tickets (BusID, PassengerID, SeatNumber, FromPlace, ToPlace) 
                      VALUES ((SELECT BusID FROM Buses WHERE OperatorName='$busName' LIMIT 1), 
                              '$passengerID', '$seatNumber', '$fromPlace', '$toPlace')";
            
            if ($conn->query($sql_t) === TRUE) {
                $successCount++;
            } else {
                // যদি সিটটি আগে থেকেই অন্য কেউ বুক করে ফেলে (Duplicate Entry)
                $errorSeats[] = $seatNumber;
            }
        }

        // ৫. ইউজারকে রেজাল্ট জানানো
        if ($successCount == count($seats)) {
            echo "Success: All " . $successCount . " seats reserved successfully!";
        } elseif ($successCount > 0) {
            echo "Partial Success: " . $successCount . " seats reserved. But seats (" . implode(',', $errorSeats) . ") were already taken.";
        } else {
            echo "Error: Sorry, these seats are already booked by someone else.";
        }
    } else {
        echo "Error in Passenger Registration: " . $conn->error;
    }
}

// কানেকশন বন্ধ করা
$conn->close();
?>