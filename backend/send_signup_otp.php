<?php
header("Access-Control-Allow-Origin: http://manancreates.infinityfree.io");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') { http_response_code(200); exit(); }

require 'PHPMailer/src/Exception.php';
require 'PHPMailer/src/PHPMailer.php';
require 'PHPMailer/src/SMTP.php';

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

$host = 'YOUR_DB_HOST'; $dbname = 'YOUR_DB_NAME'; $user = 'YOUR_DB_NAME'; $pass = 'YOUR_DB_PASSWORD';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname", $user, $pass);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch(PDOException $e) {
    echo json_encode(["status" => "error", "message" => "Database error"]); exit;
}

$data = json_decode(file_get_contents("php://input"));
if(isset($data->email)){
    $email = trim($data->email);

    // Check kariye ki email pehle se users table mein toh nahi hai
    $stmt = $pdo->prepare("SELECT id FROM users WHERE email = :email");
    $stmt->execute(['email' => $email]);
    if($stmt->rowCount() > 0){
        echo json_encode(["status" => "error", "message" => "Email already registered. Please login."]);
        exit;
    }

    $otp = rand(100000, 999999);

    // OTP ko temporary table mein save karein (REPLACE use kiya hai taaki purana OTP overwrite ho jaye)
    $stmt = $pdo->prepare("REPLACE INTO email_verification (email, otp) VALUES (:email, :otp)");
    $stmt->execute(['email' => $email, 'otp' => $otp]);

    // PHPMailer Setup
    $mail = new PHPMailer(true);
    try {
        $mail->isSMTP();
        $mail->Host = 'smtp.gmail.com';
        $mail->SMTPAuth = true;
        $mail->Username = 'manangupta796@gmail.com'; 
        $mail->Password  = 'YOUR_MAIL_PASSWORD'; 
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;
        $mail->Port = 465;
        $mail->SMTPOptions = array(
            'ssl' => array('verify_peer' => false, 'verify_peer_name' => false, 'allow_self_signed' => true)
        );

        $mail->setFrom('manangupta796@gmail.com', 'Manan Creates');
        $mail->addAddress($email);
        $mail->isHTML(true);
        $mail->Subject = 'Verify your Email - Manan Creates';
        $mail->Body = "Welcome to Manan Creates!<br><br>Your signup verification OTP is: <b>$otp</b>";

        $mail->send();
        echo json_encode(["status" => "success", "message" => "OTP sent to your email for verification."]);
    } catch (Exception $e) {
        echo json_encode(["status" => "error", "message" => "Failed to send email."]);
    }
} else {
    echo json_encode(["status" => "error", "message" => "Email required."]);
}
?>