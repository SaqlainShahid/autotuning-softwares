import React, { useEffect, useRef } from 'react';

const HexagonBackground = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let animationFrameId;
        const startTime = Date.now();
        let devicePixelRatio = window.devicePixelRatio || 1;

        const resize = () => {
            devicePixelRatio = window.devicePixelRatio || 1;
            const { width, height } = canvas.getBoundingClientRect();
            canvas.width = Math.round(width * devicePixelRatio);
            canvas.height = Math.round(height * devicePixelRatio);
            ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
        };

        window.addEventListener('resize', resize);
        resize();

        const drawHexagon = (x, y, size) => {
            ctx.beginPath();
            for (let i = 0; i < 6; i += 1) {
                const angle = ((60 * i - 30) * Math.PI) / 180;
                const px = x + size * Math.cos(angle);
                const py = y + size * Math.sin(angle);
                if (i === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.stroke();
        };

        const render = () => {
            const t = (Date.now() - startTime) / 1000;
            const width = canvas.width / devicePixelRatio;
            const height = canvas.height / devicePixelRatio;

            ctx.clearRect(0, 0, width, height);

            ctx.fillStyle = '#030308';
            ctx.fillRect(0, 0, width, height);

            const hexSize = 22;
            const hexWidth = Math.sqrt(3) * hexSize;
            const hexHeight = 2 * hexSize;
            const xDist = hexWidth;
            const yDist = hexHeight * 0.75;

            const rows = Math.ceil(height / yDist) + 3;
            const cols = Math.ceil(width / xDist) + 3;

            ctx.lineWidth = 0.75;
            ctx.lineJoin = 'round';
            ctx.lineCap = 'round';

            const offsetX = xDist / 2;
            const offsetY = hexHeight / 2;

            for (let row = -2; row < rows; row += 1) {
                for (let col = -2; col < cols; col += 1) {
                    let x = col * xDist + offsetX;
                    const y = row * yDist + offsetY;

                    if (row % 2 !== 0) {
                        x += xDist / 2;
                    }

                    const dx = x - width / 2;
                    const dy = y - height / 2;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    const wave = Math.sin(dist * 0.012 - t * 1.75);
                    const pulse = Math.pow(0.5 + 0.5 * wave, 4);
                    const opacity = 0.04 + 0.24 * pulse;

                    ctx.strokeStyle = `rgba(0, 242, 255, ${opacity})`;
                    drawHexagon(x, y, hexSize);
                }
            }

            const vignette = ctx.createRadialGradient(
                width / 2,
                height / 2,
                Math.min(width, height) * 0.12,
                width / 2,
                height / 2,
                Math.max(width, height) * 0.7,
            );

            vignette.addColorStop(0, 'rgba(3, 3, 8, 0)');
            vignette.addColorStop(1, 'rgba(3, 3, 8, 0.72)');
            ctx.fillStyle = vignette;
            ctx.fillRect(0, 0, width, height);

            animationFrameId = requestAnimationFrame(render);
        };

        render();

        return () => {
            window.removeEventListener('resize', resize);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                zIndex: 0,
                pointerEvents: 'none',
            }}
        />
    );
};

export default HexagonBackground;
