<?php

header('content-Type: text/xml');

echo '<response>';

$iteam = $_GET['iteam'];
$iteamArray = array('burger', 'pizza', 'milk', 'bread', 'coke');
if(in_array($iteam, $iteamArray)){
    echo "Nice, we do have  a ".$iteam." in stock";
} elseif($iteam==""){
    echo "Enter something";
} else{
    echo "Sorry, we dont have a ".$iteam." avilable in stock";      
}


echo '</response>';

?>