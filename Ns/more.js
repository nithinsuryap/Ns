// CENTER NAME – HEARTBEAT GLOW
const glow = 15 + 5 * Math.sin(Date.now() / 500);
ctx.font = "38px monospace";
ctx.fillStyle = "#ffd1e8";
ctx.shadowColor = "#ff9acb";
ctx.shadowBlur = glow;
ctx.fillText("PRIYA", canvas.width / 2, canvas.height / 2);
ctx.shadowBlur = 0;