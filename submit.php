<?php 

header('Access-Control-Allow-Origin: *');

header('Access-Control-Allow-Methods: GET, POST');

header("Access-Control-Allow-Headers: *");

require_once('config.php');

if($_POST){
  $my_data = json_decode($_POST['data']);
  //echo"<pre>"; print_r($my_data); die;
    if ( $collection->insertMany($my_data) ) {
    echo json_encode([
      'status' => 1,
       'message' => 'Data inserted successfully'
      ]);
  }else{
      echo json_encode([
      'status' => 0,
       'message' => 'something went wrong'
      ]);
  }
}

?>