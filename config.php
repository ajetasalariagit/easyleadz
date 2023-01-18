<?php 
require_once __DIR__ . "/vendor/autoload.php";
$mongo = new MongoDB\Client("mongodb://localhost:27017");
$db = $mongo->easy_internal_crm;
$collection = $db->extension_data;
