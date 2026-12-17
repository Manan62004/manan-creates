<?php 
header("Access-Control-Allow-Origin: http://manancreates.infinityfree.io");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit();
}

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

if(isset($data->email) && isset($data->otp) && isset($data->new_password)){
    $email = trim($data->email);
    $otp = trim($data->otp);
    $new_password = trim($data->new_password);

    // Database mein check karo ki kya is email par yahi OTP hai?
    $stmt = $pdo->prepare("SELECT id FROM users WHERE email = :email AND otp = :otp");
    $stmt->bindParam(':email', $email);
    $stmt->bindParam(':otp', $otp);
    $stmt->execute();

    if($stmt->rowCount() > 0){
        // Agar OTP sahi hai, toh naya password hash karo
        $hashed_password = password_hash($new_password, PASSWORD_DEFAULT);

        // Password update karo aur OTP ko wapas NULL kar do (security ke liye)
        $updateStmt = $pdo->prepare("UPDATE users SET password = :password, otp = NULL WHERE email = :email");
        $updateStmt->bindParam(':password', $hashed_password);
        $updateStmt->bindParam(':email', $email);
        $updateStmt->execute();

        echo json_encode(["status" => "success", "message" => "Password updated successfully! Please login."]);
    } else {
        echo json_encode(["status" => "error", "message" => "Invalid OTP. Please try again."]);
    }
} else {
    echo json_encode(["status" => "error", "message" => "Please fill all fields"]);
}
?>