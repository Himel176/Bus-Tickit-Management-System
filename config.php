<?php
// ডাটাবেস কানেকশন সেটিংস
$host = "localhost";
$user = "root";        // XAMPP এর ডিফল্ট ইউজার
$pass = "";            // XAMPP এর ডিফল্ট পাসওয়ার্ড ফাঁকা থাকে
$dbname = "BusProject"; // আপনার নতুন ডাটাবেসের নাম

// কানেকশন তৈরি করা
$conn = new mysqli($host, $user, $pass, $dbname);

// কানেকশন চেক করা (K1: Engineering Knowledge)
if ($conn->connect_error) {
    // কানেকশন ফেল করলে এরর মেসেজ দেখাবে
    die("Database Connection Failed: " . $conn->connect_error);
}

// বাংলা ফ্রন্ট বা স্পেশাল ক্যারেক্টার সাপোর্টের জন্য UTF-8 সেট করা
$conn->set_charset("utf8");

// সাকসেস মেসেজ (চেক করার জন্য, পরে চাইলে কমেন্ট করে রাখতে পারেন)
// echo "Database Connected Successfully!"; 
?>