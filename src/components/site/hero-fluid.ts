type Field = Float32Array<ArrayBuffer>;

function clamp(value: number, min: number, max: number) {
    return Math.min(max, Math.max(min, value));
}

export class HeroFluid {
    private readonly length: number;
    private readonly divergence: Field;
    private readonly grain: Field;
    private pressure: Field;
    private nextPressure: Field;
    private horizontal: Field;
    private nextHorizontal: Field;
    private vertical: Field;
    private nextVertical: Field;
    private density: Field;
    private nextDensity: Field;

    constructor(
        private readonly width: number,
        private readonly height: number,
    ) {
        this.length = width * height;
        this.divergence = new Float32Array(this.length);
        this.grain = Float32Array.from(
            this.divergence,
            () => 0.85 + Math.random() * 0.3,
        );
        this.pressure = new Float32Array(this.length);
        this.nextPressure = new Float32Array(this.length);
        this.horizontal = new Float32Array(this.length);
        this.nextHorizontal = new Float32Array(this.length);
        this.vertical = new Float32Array(this.length);
        this.nextVertical = new Float32Array(this.length);
        this.density = new Float32Array(this.length);
        this.nextDensity = new Float32Array(this.length);
    }

    splat(x: number, y: number, dx: number, dy: number, turn: number) {
        const radius = 3.85;
        const minX = Math.max(1, Math.floor(x - radius * 3));
        const maxX = Math.min(this.width - 2, Math.ceil(x + radius * 3));
        const minY = Math.max(1, Math.floor(y - radius * 3));
        const maxY = Math.min(this.height - 2, Math.ceil(y + radius * 3));

        for (let row = minY; row <= maxY; row++) {
            for (let col = minX; col <= maxX; col++) {
                const ox = (col - x) / radius;
                const oy = (row - y) / radius;
                const influence = Math.exp(-0.7 * (ox * ox + oy * oy));
                const index = row * this.width + col;
                this.horizontal[index] += (dx - oy * turn) * influence * 0.7;
                this.vertical[index] += (dy + ox * turn) * influence * 0.7;
                this.density[index] = Math.min(
                    2,
                    this.density[index] + influence ** 2 * 0.39,
                );
            }
        }
    }

    step(dt: number) {
        this.advectVelocity(dt);
        this.projectVelocity();
        const decay = Math.exp(-dt * 1.8);

        for (let y = 1; y < this.height - 1; y++) {
            for (let x = 1; x < this.width - 1; x++) {
                const i = y * this.width + x;
                const sourceX = x - this.horizontal[i] * dt;
                const sourceY = y - this.vertical[i] * dt;
                const diffuse =
                    (this.density[i - 1] +
                        this.density[i + 1] +
                        this.density[i - this.width] +
                        this.density[i + this.width]) *
                    0.25;
                this.nextDensity[i] =
                    (0.87 * this.sample(this.density, sourceX, sourceY) +
                        0.13 * diffuse) *
                    decay;
            }
        }

        [this.density, this.nextDensity] = [this.nextDensity, this.density];
    }

    paint(image: ImageData) {
        for (let index = 0; index < this.length; index++) {
            const pixel = index * 4;
            image.data[pixel] =
                image.data[pixel + 1] =
                image.data[pixel + 2] =
                    158;
            image.data[pixel + 3] =
                78 *
                (1 - Math.exp(-this.density[index] * 1.28)) *
                this.grain[index];
        }
    }

    private sample(field: Field, x: number, y: number) {
        const sx = clamp(x, 0, this.width - 1.001);
        const sy = clamp(y, 0, this.height - 1.001);
        const left = Math.floor(sx);
        const top = Math.floor(sy);
        const u = sx - left;
        const v = sy - top;
        const i = top * this.width + left;
        const j = i + this.width;
        return (
            (field[i] * (1 - u) + field[i + 1] * u) * (1 - v) +
            (field[j] * (1 - u) + field[j + 1] * u) * v
        );
    }

    private advectVelocity(dt: number) {
        const decay = Math.exp(-dt * 1.1);

        for (let y = 1; y < this.height - 1; y++) {
            for (let x = 1; x < this.width - 1; x++) {
                const i = y * this.width + x;
                const sourceX = x - this.horizontal[i] * dt;
                const sourceY = y - this.vertical[i] * dt;
                this.nextHorizontal[i] =
                    this.sample(this.horizontal, sourceX, sourceY) * decay;
                this.nextVertical[i] =
                    this.sample(this.vertical, sourceX, sourceY) * decay;
            }
        }
        [this.horizontal, this.nextHorizontal] = [
            this.nextHorizontal,
            this.horizontal,
        ];
        [this.vertical, this.nextVertical] = [this.nextVertical, this.vertical];
    }

    private projectVelocity() {
        const { width, height } = this;
        this.pressure.fill(0);

        for (let y = 1; y < height - 1; y++) {
            for (let x = 1; x < width - 1; x++) {
                const i = y * width + x;
                this.divergence[i] =
                    (this.horizontal[i + 1] -
                        this.horizontal[i - 1] +
                        this.vertical[i + width] -
                        this.vertical[i - width]) *
                    0.5;
            }
        }

        for (let iteration = 0; iteration < 8; iteration++) {
            for (let y = 1; y < height - 1; y++) {
                for (let x = 1; x < width - 1; x++) {
                    const i = y * width + x;
                    this.nextPressure[i] =
                        (this.pressure[i - 1] +
                            this.pressure[i + 1] +
                            this.pressure[i - width] +
                            this.pressure[i + width] -
                            this.divergence[i]) *
                        0.25;
                }
            }
            [this.pressure, this.nextPressure] = [
                this.nextPressure,
                this.pressure,
            ];
        }

        for (let y = 1; y < height - 1; y++) {
            for (let x = 1; x < width - 1; x++) {
                const i = y * width + x;
                this.horizontal[i] -=
                    (this.pressure[i + 1] - this.pressure[i - 1]) * 0.5;
                this.vertical[i] -=
                    (this.pressure[i + width] - this.pressure[i - width]) * 0.5;
            }
        }
    }
}
