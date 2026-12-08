<?php
$namn = $_GET["name"];
$ålder = $_GET["age"];
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>
    <h1>Hello, <?php echo $namn; ?>!</h1>
    <p>You are <?php echo $ålder; ?> years old.</p>
</body>
</html>