<!DOCTYPE html>
<html lang="en">
<?php /* Shared page header: <head>, preloader, scroll bar and top navigation */ ?>
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title><?= $pageTitle ?></title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../style7.css" >
</head>
<body class="loading">

  <div id="preloader" aria-label="Loading Slam Dunk Archive">
    <div class="court-loader">
      <div class="basketball"></div>
      <div class="court-shadow"></div>
    </div>
    <div class="loader-title">SLAM <span>DUNK</span></div>
    <div class="loader-bar-wrap">
      <div class="loader-bar-fill"></div>
    </div>
    <div class="loader-sub">Preparing Tip-Off...</div>
  </div>

  <div id="scrollProgress"></div>

  <header>
    <a href="#" class="brand">SLAM <span>DUNK</span></a>
    <nav>
      <ul>
<?php foreach ($navigation['nav'] as $item): ?>
        <li><a href="<?= $item['href'] ?>"><?= $item['label'] ?></a></li>
<?php endforeach; ?>
      </ul>
    </nav>
  </header>
