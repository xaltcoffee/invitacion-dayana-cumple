'use client';

import React, { useEffect, useRef } from 'react';

export default function FlappyBird() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    const scrn = canvasRef.current;
    const sctx = scrn.getContext('2d');
    if (!sctx) return;

    const RAD = Math.PI / 180;
    let frames = 0;
    let dx = 2;
    let lastTime = performance.now();

    const state = {
      curr: 0,
      getReady: 0,
      Play: 1,
      gameOver: 2,
    };

    const SFX = {
      start: new Audio('/game/sfx/start.wav'),
      flap: new Audio('/game/sfx/flap.wav'),
      score: new Audio('/game/sfx/score.wav'),
      hit: new Audio('/game/sfx/hit.wav'),
      die: new Audio('/game/sfx/die.wav'),
      played: false,
    };

    const safePlay = (audio: HTMLAudioElement) => {
      audio.currentTime = 0; // Reset audio to start
      audio.play().catch((e) => {
        console.log("Audio playback blocked by browser until user interaction.");
      });
    };

    const gnd = {
      sprite: new Image(),
      x: 0,
      y: 0,
      draw: function () {
        this.y = scrn.height - this.sprite.height;
        sctx.drawImage(this.sprite, this.x, this.y);
      },
      update: function (dt) {
        if (state.curr !== state.Play) return;
        const frameMultiplier = dt * 60;
        this.x -= dx * frameMultiplier;
        this.x = this.x % (this.sprite.width / 2);
      },
    };

    const bg = {
      sprite: new Image(),
      x: 0,
      y: 0,
      draw: function () {
        const scale = Math.min(scrn.width / this.sprite.width, scrn.height / this.sprite.height);
        const w = this.sprite.width * scale;
        const h = this.sprite.height * scale;
        const x = (scrn.width - w) / 2;
        const y = (scrn.height - h) / 2;
        sctx.globalAlpha = 0.5; // Increased opacity for better visibility
        sctx.drawImage(this.sprite, x, y, w, h);
        sctx.globalAlpha = 1.0;
      },
    };

    const pipe = {
      top: { sprite: new Image() },
      bot: { sprite: new Image() },
      gap: 85,
      moved: true,
      pipes: [],
      draw: function () {
        for (let i = 0; i < this.pipes.length; i++) {
          const p = this.pipes[i];
          sctx.drawImage(this.top.sprite, p.x, p.y);
          sctx.drawImage(
            this.bot.sprite,
            p.x,
            p.y + this.top.sprite.height + this.gap
          );
        }
      },
      update: function (dt) {
        if (state.curr !== state.Play) return;
        // Use frames for spawn timing, but distance movement is time-based
        if (frames % 100 === 0) {
          this.pipes.push({
            x: scrn.width,
            y: -210 * Math.min(Math.random() + 1, 1.8),
          });
        }
        const frameMultiplier = dt * 60;
        this.pipes.forEach((p) => {
          p.x -= dx * frameMultiplier;
        });

        if (this.pipes.length && this.pipes[0].x < -this.top.sprite.width) {
          this.pipes.shift();
          this.moved = true;
        }
      },
    };

    const bird = {
      animations: [
        { sprite: new Image() },
        { sprite: new Image() },
        { sprite: new Image() },
        { sprite: new Image() },
      ],
      rotation: 0,
      x: 50,
      y: 100,
      speed: 0,
      gravity: 0.125,
      thrust: 3.6,
      frame: 0,
      draw: function () {
        const h = this.animations[this.frame].sprite.height;
        const w = this.animations[this.frame].sprite.width;
        sctx.save();
        sctx.translate(this.x, this.y);
        sctx.rotate(this.rotation * RAD);
        sctx.drawImage(this.animations[this.frame].sprite, -w / 2, -h / 2);
        sctx.restore();
      },
      update: function (dt) {
        const r = this.animations[0].sprite.width / 2;
        const frameMultiplier = dt * 60; // Normalizes physics to 60fps
        switch (state.curr) {
          case state.getReady:
            this.rotation = 0;
            this.y += frames % 10 === 0 ? Math.sin(frames * RAD) : 0;
            this.frame += frames % 10 === 0 ? 1 : 0;
            break;
          case state.Play:
            this.frame += frames % 5 === 0 ? 1 : 0;
            this.y += this.speed * frameMultiplier;
            this.setRotation();
            this.speed += this.gravity * frameMultiplier;
            if (this.y + r >= gnd.y || this.collisioned()) {
              state.curr = state.gameOver;
            }
            break;
          case state.gameOver:
            this.frame = 1;
            if (this.y + r < gnd.y) {
              this.y += this.speed * frameMultiplier;
              this.setRotation();
              this.speed += (this.gravity * 2) * frameMultiplier;
            } else {
              this.speed = 0;
              this.y = gnd.y - r;
              this.rotation = 90;
              if (!SFX.played) {
                safePlay(SFX.die);
                SFX.played = true;
              }
            }
            break;
        }
        this.frame = this.frame % this.animations.length;
      },
      flap: function () {
        if (this.y > 0) {
          safePlay(SFX.flap);
          this.speed = -this.thrust;
        }
      },
      setRotation: function () {
        if (this.speed <= 0) {
          this.rotation = Math.max(-25, (-25 * this.speed) / (-1 * this.thrust));
        } else if (this.speed > 0) {
          this.rotation = Math.min(90, (90 * this.speed) / (this.thrust * 2));
        }
      },
      collisioned: function () {
        if (!pipe.pipes.length) return false;
        const bSprite = this.animations[0].sprite;
        const x = pipe.pipes[0].x;
        const y = pipe.pipes[0].y;
        const r = bSprite.height / 4 + bSprite.width / 4;
        const roof = y + pipe.top.sprite.height;
        const floor = roof + pipe.gap;
        const w = pipe.top.sprite.width;
        if (this.x + r >= x) {
          if (this.x + r < x + w) {
            if (this.y - r <= roof || this.y + r >= floor) {
              safePlay(SFX.hit);
              return true;
            }
          } else if (pipe.moved) {
            UI.score.curr++;
            safePlay(SFX.score);
            pipe.moved = false;
          }
        }
        return false;
      },
    };

    const UI = {
      getReady: { sprite: new Image() },
      gameOver: { sprite: new Image() },
      tap: [{ sprite: new Image() }, { sprite: new Image() }],
      score: {
        curr: 0,
        best: 0,
      },
      draw: function () {
        switch (state.curr) {
          case state.getReady:
            const y = (scrn.height - this.getReady.sprite.height) / 2;
            const x = (scrn.width - this.getReady.sprite.width) / 2;
            const tx = (scrn.width - this.tap[0].sprite.width) / 2;
            const ty = y + this.getReady.sprite.height - this.tap[0].sprite.height;
            sctx.drawImage(this.getReady.sprite, x, y);
            sctx.drawImage(this.tap[this.frame].sprite, tx, ty);
            break;
          case state.gameOver:
            const gy = (scrn.height - this.gameOver.sprite.height) / 2;
            const gx = (scrn.width - this.gameOver.sprite.width) / 2;
            const gtx = (scrn.width - this.tap[0].sprite.width) / 2;
            const gty = gy + this.gameOver.sprite.height - this.tap[0].sprite.height;
            sctx.drawImage(this.gameOver.sprite, gx, gy);
            sctx.drawImage(this.tap[this.frame].sprite, gtx, gty);
            break;
        }
        this.drawScore();
      },
      drawScore: function () {
        sctx.fillStyle = '#FFFFFF';
        sctx.strokeStyle = '#000000';
        switch (state.curr) {
          case state.Play:
            sctx.lineWidth = 2;
            sctx.font = '35px Squada One';
            sctx.fillText(this.score.curr, scrn.width / 2 - 5, 50);
            sctx.strokeText(this.score.curr, scrn.width / 2 - 5, 50);
            break;
          case state.gameOver:
            sctx.lineWidth = 2;
            sctx.font = '28px Squada One';
            const sc = `SCORE :     ${this.score.curr}`;
            try {
              this.score.best = Math.max(this.score.curr, parseInt(localStorage.getItem('best') || '0'));
              localStorage.setItem('best', this.score.best.toString());
              const bs = `BEST  :     ${this.score.best}`;
              sctx.fillText(sc, scrn.width / 2 - 60, scrn.height / 2 - 10);
              sctx.strokeText(sc, scrn.width / 2 - 60, scrn.height / 2 - 10);
              sctx.fillText(bs, scrn.width / 2 - 60, scrn.height / 2 + 20);
              sctx.strokeText(bs, scrn.width / 2 - 60, scrn.height / 2 + 20);
            } catch (e) {
              sctx.fillText(sc, scrn.width / 2 - 65, scrn.height / 2 + 5);
              sctx.strokeText(sc, scrn.width / 2 - 65, scrn.height / 2 + 5);
            }
            break;
        }
      },
      update: function () {
        if (state.curr === state.Play) return;
        this.frame += frames % 10 === 0 ? 1 : 0;
        this.frame = this.frame % this.tap.length;
      },
      frame: 0,
    };

    gnd.sprite.src = '/game/img/ground.png';
    bg.sprite.src = '/img/sinfondo.png';
    pipe.top.sprite.src = '/game/img/toppipe.png';
    pipe.bot.sprite.src = '/game/img/botpipe.png';
    UI.gameOver.sprite.src = '/game/img/go.png';
    UI.getReady.sprite.src = '/game/img/getready.png';
    UI.tap[0].sprite.src = '/game/img/tap/t0.png';
    UI.tap[1].sprite.src = '/game/img/tap/t1.png';
    bird.animations[0].sprite.src = '/game/img/bird/b0.png';
    bird.animations[1].sprite.src = '/game/img/bird/b1.png';
    bird.animations[2].sprite.src = '/game/img/bird/b2.png';
    bird.animations[3].sprite.src = '/game/img/bird/b0.png';

    function gameLoop(time) {
      const now = time || performance.now();
      const dt = (now - lastTime) / 1000;
      lastTime = now;

      // Cap dt to avoid huge jumps after tab switching or lag spikes
      const cappedDt = Math.min(dt, 0.1);

      update(cappedDt);
      draw();
      frames++;
      requestAnimationFrame(gameLoop);
    }

    function update(dt) {
      bird.update(dt);
      gnd.update(dt);
      pipe.update(dt);
      UI.update();
    }

    function draw() {
      // K-Pop Gradient Background instead of solid blue
      const grad = sctx.createLinearGradient(0, 0, 0, scrn.height);
      grad.addColorStop(0, '#05010d');
      grad.addColorStop(1, '#2e004f');
      sctx.fillStyle = grad;
      sctx.fillRect(0, 0, scrn.width, scrn.height);
      bg.draw();
      pipe.draw();
      bird.draw();
      gnd.draw();
      UI.draw();
    }

    const handleInput = () => {
      switch (state.curr) {
        case state.getReady:
          state.curr = state.Play;
          safePlay(SFX.start);
          break;
        case state.Play:
          bird.flap();
          break;
        case state.gameOver:
          state.curr = state.getReady;
          bird.speed = 0;
          bird.y = 100;
          pipe.pipes = [];
          UI.score.curr = 0;
          SFX.played = false;
          break;
      }
    };

    scrn.addEventListener('pointerdown', handleInput);
    window.addEventListener('keydown', (e) => {
      if (e.keyCode === 32 || e.keyCode === 87 || e.keyCode === 38) {
        handleInput();
      }
    });

    requestAnimationFrame(gameLoop);

    return () => {
      scrn.removeEventListener('pointerdown', handleInput);
    };
  }, []);

  return <canvas ref={canvasRef} width="276" height="414" className="w-full h-full object-contain" style={{ touchAction: 'none' }} />;
}
