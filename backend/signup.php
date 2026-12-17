<?php 
header("Access-Control-Allow-Origin: http://manancreates.infinityfree.io");
// OPTIONS method bhi add kiya taaki CORS preflight error na aaye
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Database Connection
$host = 'YOUR_DB_HOST';
$dbname = 'YOUR_DB_NAME';
$user  = 'YOUR_DB_NAME';
$pass = 'YOUR_DB_PASSWORD';

try{
    $pdo = new PDO("mysql:host=$host;dbname=$dbname",$user,$pass);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
}catch(PDOException $e){
    echo json_encode(["status" => "error", "message" => "Database Connection failed"]);
    exit;
}

$data = json_decode(file_get_contents("php://input"));

// Yahan 'otp' bhi check kar rahe hain
if(isset($data->name) && isset($data->email) && isset($data->password) && isset($data->otp)){
    
    $name = htmlspecialchars(trim($data->name), ENT_QUOTES, 'UTF-8');
    $email = htmlspecialchars(trim($data->email), ENT_QUOTES, 'UTF-8');
    $password = trim($data->password);
    $otp = trim($data->otp);

    // --- NAYA LOGIC: OTP Verify karna ---
    $otpStmt = $pdo->prepare("SELECT otp FROM email_verification WHERE email = :email");
    $otpStmt->execute(['email' => $email]);
    $otpRow = $otpStmt->fetch(PDO::FETCH_ASSOC);

    // Agar email mil gayi aur OTP match ho gaya
    if($otpRow && $otpRow['otp'] == $otp) {
        
        $hashed_password = password_hash($password, PASSWORD_DEFAULT);
        $auth_token = bin2hex(random_bytes(32));
        
        try{
            $stmt = $pdo->prepare("INSERT INTO users(name, email, password, auth_token) VALUES(:name, :email, :password, :auth_token)");
            
            $stmt->bindParam(':name', $name);
            $stmt->bindParam(':email', $email);
            $stmt->bindParam(':password', $hashed_password);
            $stmt->bindParam(':auth_token', $auth_token);

            if($stmt->execute()){
                
                // Account successfully banne ke baad, OTP ko temporary table se delete kar do
                $delStmt = $pdo->prepare("DELETE FROM email_verification WHERE email = :email");
                $delStmt->execute(['email' => $email]);

                echo json_encode([
                    "status" => "success",
                    "message" => "Signup successful",
                    "token" => $auth_token,
                    "name" => $name 
                ]);
            }
        }catch(PDOException $e){
            if($e->getCode() == 23000){
                echo json_encode(["status" => "error","message" => "Email already exists"]);
            }else{
                echo json_encode(["status" => "error","message" => $e->getMessage()]);
            }
        }

    } else {
        // Agar OTP galat hai
        echo json_encode(["status" => "error", "message" => "Invalid OTP. Please try again."]);
    }
}else{
    echo json_encode(["status" => "error","message" => "Invalid data"]);
}
?>