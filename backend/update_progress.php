<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') { http_response_code(200); exit(); }

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require 'PHPMailer/src/Exception.php';
require 'PHPMailer/src/PHPMailer.php';
require 'PHPMailer/src/SMTP.php';

$data = json_decode(file_get_contents("php://input"));

if(isset($data->id) && isset($data->progress)) {
    $host = 'YOUR_DB_HOST'; $dbname = 'YOUR_DB_NAME'; $user = 'YOUR_DB_NAME'; $pass = 'YOUR_DB_PASSWORD';
    
    try {
        $pdo = new PDO("mysql:host=$host;dbname=$dbname", $user, $dbpass);
        $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        
        // 1. Database mein progress update kar rahe hain
        $sample_url = isset($data->sample_url) ? $data->sample_url : '';
        $updateStmt = $pdo->prepare("UPDATE client_inquiries SET progress = ?, sample_url = ? WHERE id = ?");
        $updateStmt->execute([$data->progress, $sample_url, $data->id]);

        // 2. Client ki details nikal rahe hain mail bhejne ke liye
        $stmt = $pdo->prepare("SELECT name, email, service, final_amount FROM client_inquiries WHERE id = ?");
        $stmt->execute([$data->id]);
        $client = $stmt->fetch(PDO::FETCH_ASSOC);

        if($client) {
            $mail = new PHPMailer(true);
            try {
                $mail->isSMTP();
                $mail->Host       = 'smtp.gmail.com';
                $mail->SMTPAuth   = true;
                $mail->Username   = 'manangupta796@gmail.com'; 
                $mail->Password  = 'YOUR_GMAIL_PASSWORD'; // Aapka App Password
                $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;
                $mail->Port       = 465;

                $mail->setFrom('manangupta796@gmail.com', 'Manan Creates');
                $mail->addAddress($client['email'], $client['name']);

                $mail->isHTML(true);
                $mail->Subject = "Project Update: {$data->progress}% Completed - Manan Creates";
                
                // Agar 100% ho gaya hai, toh email ka message badal jayega
                $extraMessage = "";
                if($data->progress == 100) {
                    $extraMessage = "<p style='color: #28a745; font-size: 16px; font-weight: bold;'>🎉 Great news! Your project is 100% ready.</p>
                                     <p>Please log in to your dashboard to review the sample work and complete the final payment of <strong>₹{$client['final_amount']}</strong> to receive your final original files.</p>";
                    if(!empty($sample_url)){
                        $extraMessage .= "<p><a href='{$sample_url}' style='color: #0dcaf0; font-weight: bold;'>Click here to view your sample work</a></p>";
                    }
                } else {
                     $extraMessage = "<p>I am currently working on your project and making great progress. It is now <strong>{$data->progress}%</strong> complete!</p>";
                }

                $mail->Body = "
                    <div style='font-family: Arial, sans-serif; color: #333; max-width: 600px; padding: 20px; border: 1px solid #ddd; border-radius: 10px;'>
                        <h2 style='color: #0dcaf0; text-align: center;'>Progress Update 🚀</h2>
                        <p>Hi <strong>{$client['name']}</strong>,</p>
                        <p>Just a quick update regarding your <strong>{$client['service']}</strong> project.</p>
                        
                        <div style='background: #f8f9fa; padding: 15px; border-left: 4px solid #0dcaf0; margin: 20px 0;'>
                            <h3 style='margin: 0; color: #333;'>Current Progress: <span style='color: #0dcaf0;'>{$data->progress}%</span></h3>
                        </div>
                        
                        {$extraMessage}
                        
                        <p style='text-align: center; margin-top: 30px;'>
                            <a href='http://manancreates.infinityfree.io/dashboard' style='background: #111; color: #0dcaf0; padding: 12px 25px; text-decoration: none; border-radius: 5px; font-weight: bold; border: 1px solid #0dcaf0;'>Go to Dashboard</a>
                        </p>
                        <hr style='border: none; border-top: 1px solid #eee; margin-top: 30px;' />
                        <p style='font-size: 12px; color: #888; text-align: center;'>Best Regards,<br><strong>Manan Creates</strong></p>
                    </div>
                ";

                $mail->send();
            } catch (Exception $e) {
                // Email fail ho jaye toh bhi database toh update ho hi jayega
            }
            
            echo json_encode(["status" => "success"]);
        }
    } catch(PDOException $e) {
        echo json_encode(["status" => "error", "message" => "Database error: " . $e->getMessage()]);
    }
}
?>