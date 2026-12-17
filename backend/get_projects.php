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

if(!empty($data->user_email)){
    $email = trim($data->user_email);

    // Sirf is email wale projects nikalna, latest sabse upar
    $stmt = $pdo->prepare("SELECT * FROM projects WHERE user_email = :email ORDER BY created_at DESC");
    $stmt->bindParam(':email', $email);
    $stmt->execute();

    $projects = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode(["status" => "success", "data" => $projects]);
} else {
    echo json_encode(["status" => "error", "message" => "User email is missing"]);
}
?>