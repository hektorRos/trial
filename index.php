<?php
$user = $_GET["user"];
echo $user;

if($user == "1") {
    echo "<h1> Du är användare 1</h1>";
}

else if($user == "2"){
    echo "<h1> Du är änvandare 2</h1>";
}

else{
    echo "<h1> Okänd användare</h1>";
}
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>

</body>
</html>