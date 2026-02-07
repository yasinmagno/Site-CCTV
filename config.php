<?php
/**
 * Configuração MySQL - ProtecVision
 * 
 * INSTRUÇÕES:
 * 1. Verifique se as credenciais abaixo estão corretas
 * 2. Salve este arquivo como: config.php
 * 3. Coloque em: C:\xampp\htdocs\protecvision\
 */

// Configurações do Banco de Dados MySQL
define('DB_HOST', 'localhost');          // Servidor (geralmente localhost)
define('DB_NAME', 'protecvision');       // Nome do banco de dados
define('DB_USER', 'root');               // Usuário (padrão: root)
define('DB_PASS', '123456');                   // Senha (padrão: vazia no XAMPP)
define('DB_CHARSET', 'utf8mb4');         // Codificação

// Configurações do Site
define('SITE_URL', 'http://localhost/protecvision');
define('ADMIN_EMAIL', 'contacto@protecvision.co.mz');

// Fuso horário
date_default_timezone_set('Africa/Maputo');

// Classe de Conexão com MySQL
class Database {
    private static $instance = null;
    private $conn;
    
    private function __construct() {
        try {
            $dsn = "mysql:host=" . DB_HOST . ";dbname=" . DB_NAME . ";charset=" . DB_CHARSET;
            $options = [
                PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES   => false,
            ];
            
            $this->conn = new PDO($dsn, DB_USER, DB_PASS, $options);
            
        } catch(PDOException $e) {
            error_log("Erro de conexão: " . $e->getMessage());
            die("Erro ao conectar com a base de dados. Verifique as configurações.");
        }
    }
    
    public static function getInstance() {
        if (self::$instance === null) {
            self::$instance = new self();
        }
        return self::$instance;
    }
    
    public function getConnection() {
        return $this->conn;
    }
    
    private function __clone() {}
    
    public function __wakeup() {
        throw new Exception("Cannot unserialize singleton");
    }
}

// Função auxiliar para obter conexão
function getDB() {
    return Database::getInstance()->getConnection();
}

// Função para limpar dados de entrada
function limparInput($data) {
    $data = trim($data);
    $data = stripslashes($data);
    $data = htmlspecialchars($data, ENT_QUOTES, 'UTF-8');
    return $data;
}

// Função para validar email
function validarEmail($email) {
    return filter_var($email, FILTER_VALIDATE_EMAIL);
}

// Função para validar telefone moçambicano
function validarTelefone($telefone) {
    $tel = preg_replace('/[^0-9+]/', '', $telefone);
    return preg_match('/^(\+258)?[8][0-9]{8}$/', $tel);
}

// Função para enviar email
function enviarEmail($para, $assunto, $mensagem) {
    $headers = "From: " . ADMIN_EMAIL . "\r\n";
    $headers .= "Reply-To: " . ADMIN_EMAIL . "\r\n";
    $headers .= "Content-Type: text/html; charset=UTF-8\r\n";
    
    return mail($para, $assunto, $mensagem, $headers);
}

// Configurações de erro (desabilite em produção)
if (isset($_SERVER['SERVER_NAME']) && $_SERVER['SERVER_NAME'] === 'localhost') {
    error_reporting(E_ALL);
    ini_set('display_errors', 1);
} else {
    error_reporting(0);
    ini_set('display_errors', 0);
}

// Habilitar CORS (se necessário)
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

// Função helper para respostas JSON
function jsonResponse($success, $message, $data = null) {
    header('Content-Type: application/json; charset=utf-8');
    $response = [
        'sucesso' => $success,
        'mensagem' => $message
    ];
    if ($data !== null) {
        $response['dados'] = $data;
    }
    echo json_encode($response, JSON_UNESCAPED_UNICODE);
    exit;
}
?>