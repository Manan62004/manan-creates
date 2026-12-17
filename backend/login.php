<?php 
// CORS headers for react frontend
header("Access-Control-Allow-Origin: http://manancreates.infinityfree.io");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Content-Type: application/json");

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Database Connection
$host = 'YOUR_DB_HOST';
$dbname = 'YOUR_DB_NAME'; // Sahi database
$user  = 'YOUR_DB_NAME';
$pass = 'YOUR_DB_PASSWORD';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname", $user, $pass);
    // Yahan ATTR_ERRMODE sahi se set hai
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch(PDOException $e) {
    echo json_encode(["status" => "error", "message" => "Database Connection failed"]);
    exit;
}

$data = json_decode(file_get_contents("php://input"));

if(isset($data->email) && isset($data->password)){
    $email = trim($data->email);
    $password = trim($data->password);

    try {
        $stmt = $pdo->prepare("SELECT * FROM users WHERE email = :email");
        $stmt->bindParam(':email', $email);
        $stmt->execute();

        if($stmt->rowCount() > 0){
            $db_user = $stmt->fetch(PDO::FETCH_ASSOC);
            
            if(password_verify($password, $db_user['password'])){
                echo json_encode([
                    "status" => "success",
                    "message" => "Login successful",
                    "token" => $db_user['auth_token'],
                    "name" => $db_user['name']
                ]);
            } else {
                echo json_encode(["status" => "error", "message" => "Invalid Password"]);
            }
        } else {
            echo json_encode(["status" => "error", "message" => "Email not found. Please register first."]);
        }
    } catch(PDOException $e) {
        echo json_encode(["status" => "error", "message" => $e->getMessage()]);
    }
} else {
    echo json_encode(["status" => "error", "message" => "Please enter email and password"]);
}
?>