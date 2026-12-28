(function () {
  'use strict';

  const canvas = document.getElementById('game');
  const ctx = canvas.getContext('2d');
  const scoreEl = document.getElementById('score');
  const bestEl = document.getElementById('best');
  const startBtn = document.getElementById('startBtn');
  const pauseBtn = document.getElementById('pauseBtn');

  const COLS = 20;
  const ROWS = 20;
  const CELL = canvas.width / COLS;
  const BASE_SPEED = 130;   // ملی چرکە لە هەر هەنگاو
  const MIN_SPEED = 60;     // خێراترین ڕێژە
  const POINTS_PER_FOOD = 10;

  let snake = [];
  let dir = { x: 1, y: 0 };
  let nextDir = { x: 1, y: 0 };
  let food = { x: 0, y: 0 };
  let score = 0;
  let speed = BASE_SPEED;
  let timer = null;
  let running = false;
  let paused = false;

  // ---------- باشترین سکۆر (localStorage) ----------
  function loadBest() {
    try {
      return Number(localStorage.getItem('snakeBest')) || 0;
    } catch (e) {
      return 0;
    }
  }

  function saveBest(value) {
    try {
      localStorage.setItem('snakeBest', String(value));
    } catch (e) {
      // ئەگەر وێبگەڕ ڕێگەی نەدا، یاری بەبێ پاشەکەوت کار دەکات
    }
  }
