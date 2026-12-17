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

if(!empty($data->name) && !empty($data->email) && !empty($data->service) && !empty($data->message)) {
    
    $name = htmlspecialchars(trim($data->name));
    $email = htmlspecialchars(trim($data->email));
    $service = htmlspecialchars(trim($data->service));
    $budget = htmlspecialchars(trim($data->budget));
    $message = htmlspecialchars(trim($data->message));

    // 1. Data ko database mein save karna
    $stmt = $pdo->prepare("INSERT INTO client_inquiries (name, email, service, budget, message) VALUES (:name, :email, :service, :budget, :message)");
    $stmt->execute(['name' => $name, 'email' => $email, 'service' => $service, 'budget' => $budget, 'message' => $message]);

    // 2. PHPMailer Setup
    $mail = new PHPMailer(true);
    try {
        $mail->isSMTP();
        $mail->Host = 'smtp.gmail.com';
        $mail->SMTPAuth = true;
        
        // YAHAN APNA EMAIL AUR 16-LETTER APP PASSWORD DAALEIN
        $mail->Username = 'manangupta796@gmail.com'; 
        $mail->Password  = 'YOUR_MAIL_PASSWORD'; 
        
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;
        $mail->Port = 465;
        $mail->SMTPOptions = array('ssl' => array('verify_peer' => false, 'verify_peer_name' => false, 'allow_self_signed' => true));
        $mail->setFrom('manangupta796@gmail.com', 'Manan Creates');

        // --- EMAIL 1: Client ko Auto-Reply ---
        $mail->addAddress($email, $name);
        $mail->isHTML(true);
        $mail->Subject = 'Got your project request! | Manan Creates';
        $mail->Body = "Hi $name,<br><br>Thank you for reaching out! I have successfully received your details regarding the <b>$service</b> project.<br><br>I am reviewing your requirements and will get back to you within 24 hours to discuss how we can bring your vision to life.<br><br>Looking forward to creating something amazing together!<br><br>Best,<br>Manan Gupta";
        $mail->send();

        // --- EMAIL 2: Aapko Notification (Lead details) ---
        $mail->clearAddresses(); // Purani email hata do
        $mail->addAddress('manangupta796@gmail.com', 'Manan Gupta'); // Yahan aapke main inbox mein aayegi
        $mail->Subject = "New Lead: $name wants a $service";
        $mail->Body = "<b>New Project Request!</b><br><br><b>Name:</b> $name<br><b>Email:</b> $email<br><b>Service:</b> $service<br><b>Budget:</b> $budget<br><b>Message:</b> $message";
        $mail->send();

        echo json_encode(["status" => "success", "message" => "Request sent successfully!"]);
    } catch (Exception $e) {
        echo json_encode(["status" => "error", "message" => "Form saved, but auto-reply failed."]);
    }
} else {
    echo json_encode(["status" => "error", "message" => "Please fill all required fields."]);
}
?>