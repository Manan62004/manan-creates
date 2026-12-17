<?php 
header("Access-Control-Allow-Origin: http://manancreates.infinityfree.io");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit();
}

// PHPMailer library ko link karna
require 'PHPMailer/src/Exception.php';
require 'PHPMailer/src/PHPMailer.php';
require 'PHPMailer/src/SMTP.php';

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

$host = 'YOUR_DB_HOST';
$dbname = 'YOUR_DB_NAME';
$user  = 'YOUR_DB_NAME';
$pass = 'YOUR_DB_PASSWORD';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname", $user, $pass);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch(PDOException $e) {
    echo json_encode(["status" => "error", "message" => "Database Connection failed"]);
    exit;
}

$data = json_decode(file_get_contents("php://input"));

if(isset($data->email)){
    $email = trim($data->email);

    // Check karo ki email database mein hai ya nahi
    $stmt = $pdo->prepare("SELECT id, name FROM users WHERE email = :email");
    $stmt->bindParam(':email', $email);
    $stmt->execute();

    if($stmt->rowCount() > 0){
        $userRow = $stmt->fetch(PDO::FETCH_ASSOC);
        $userName = $userRow['name'];
        
        // 6-digit ka random OTP generate karna
        $otp = rand(100000, 999999);

        // OTP ko database mein save karna
        $updateStmt = $pdo->prepare("UPDATE users SET otp = :otp WHERE email = :email");
        $updateStmt->bindParam(':otp', $otp);
        $updateStmt->bindParam(':email', $email);
        $updateStmt->execute();

        // Email bhejna
        $mail = new PHPMailer(true);
        try {
            $mail->isSMTP();
            $mail->Host       = 'smtp.gmail.com';
            $mail->SMTPAuth   = true;
            
            // YAHAN APNI DETAILS DAALEIN
            $mail->Username   = 'manangupta796@gmail.com'; 
            $mail->Password  = 'YOUR_GMAIL_PASSWORD'; // Aapka 16-letter ka password bina spaces ke
            
            $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;
            $mail->Port       = 465;

            $mail->SMTPOptions = array(
                'ssl' => array(
                    'verify_peer' => false,
                    'verify_peer_name' => false,
                    'allow_self_signed' => true
                )
            );

            $mail->setFrom('manangupta796@gmail.com','Manan Creates');

            // Sender aur Receiver ki details
            $mail->setFrom('manangupta796@gmail.com', 'Manan Creates');
            $mail->addAddress($email, $userName);

            $mail->isHTML(true);
            $mail->Subject = 'Your Password Reset OTP';
            $mail->Body    = "Hello $userName,<br><br>Your OTP for password reset is: <b>$otp</b><br><br>Please do not share this with anyone.";

            $mail->send();
            echo json_encode(["status" => "success", "message" => "OTP sent to your email"]);
        } catch (Exception $e) {
            echo json_encode(["status" => "error", "message" => "Email sending failed: {$mail->ErrorInfo}"]);
        }
    } else {
        echo json_encode(["status" => "error", "message" => "Email not found in our records."]);
    }
} else {
    echo json_encode(["status" => "error", "message" => "Please provide an email address."]);
}
?>